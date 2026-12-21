"""HEROS integration."""
from __future__ import annotations

import asyncio
import logging
from datetime import date, timedelta
from typing import Any, Optional

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.components.frontend import (
    async_remove_panel,
    async_register_built_in_panel,
)
from homeassistant.components.persistent_notification import (
    async_create as notify_create,
)
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import CONF_SCAN_INTERVAL
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.exceptions import HomeAssistantError
import homeassistant.helpers.config_validation as cv
from homeassistant.helpers import issue_registry as ir
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.util import dt as dt_util

from .bytewatt_client import ByteWattClient
from .api.foxess_v2 import DEFAULT_POLL_INTERVAL as FOXESS_V2_POLL_INTERVAL
from .api.foxess_v2 import (
    FOXESS_V2_DEBUG_COMMANDS,
    FoxESSV2Error,
    async_create_foxess_v2_client,
)
from .coordinator import ByteWattDataUpdateCoordinator
from .forecast_history import async_test_forecast_history_source, forecast_history_source_from_config
from .policy_charge import PolicyChargeSchedule
from .policy_charge_store import PolicyChargeScheduleStore
from .pricing import PricingRateGroup, PricingRateRecord, PricingRule
from .pricing_store import PricingScheduleStore
from .roi import InstallationCostEntry, RepaymentScheduleEntry, RoiSettings, VppRateEntry
from .roi_store import RoiSettingsStore
from .reporting import ByteWattReportHistory, build_forecast_snapshot, build_reporting_payload
from .archive_jobs import ArchiveJobController
from .settings_manager import SettingsManager, SettingsValidationError
from .topology import DiscoveredInverter
from .const import (
    DOMAIN,
    CONF_PROVIDER,
    CONF_FOXESS_V2_WASM_PATH,
    PROVIDER_BYTEWATT,
    PROVIDER_FOXESS_MODBUS,
    PROVIDER_FOXESS_V1,
    PROVIDER_FOXESS_V2,
    CONF_USERNAME,
    CONF_PASSWORD,
    CONF_FORECAST_PROVIDER,
    CONF_SOLAR_INSTALLATION_DATE,
    CONF_BATTERY_INSTALLATION_DATE,
    CONF_FORECAST_GENERATION_TODAY_ENTITY,
    CONF_FORECAST_GENERATION_TOMORROW_ENTITY,
    CONF_FORECAST_GENERATION_THIS_HOUR_ENTITY,
    CONF_FORECAST_GENERATION_NEXT_HOUR_ENTITY,
    CONF_FORECAST_GENERATION_REMAINING_TODAY_ENTITY,
    CONF_FORECAST_POWER_NOW_ENTITY,
    CONF_FORECAST_POWER_IN_1_HOUR_ENTITY,
    CONF_FORECAST_POWER_IN_12_HOURS_ENTITY,
    CONF_FORECAST_POWER_IN_24_HOURS_ENTITY,
    CONF_FORECAST_PEAK_TODAY_ENTITY,
    CONF_FORECAST_PEAK_TOMORROW_ENTITY,
    CONF_SOLAR_FORECAST_ENTITY,
    CONF_BATTERY_PROVIDER,
    CONF_BATTERY_PERCENTAGE_ENTITY,
    CONF_BATTERY_POWER_ENTITY,
    CONF_BATTERY_TEMPERATURE_ENTITY,
    CONF_BATTERY_VOLTAGE_ENTITY,
    CONF_BATTERY_CURRENT_ENTITY,
    CONF_BATTERY_CYCLES_ENTITY,
    CONF_BATTERY_STATE_OF_HEALTH_ENTITY,
    CONF_BATTERY_USABLE_CAPACITY_ENTITY,
    CONF_BATTERY_REMAINING_CAPACITY_ENTITY,
    CONF_BATTERY_STATE_OF_HEALTH_PERCENT_ENTITY,
    CONF_BATTERY_WEAR_COST_ENTITY,
    CONF_TOTAL_BATTERY_CHARGE_ENTITY,
    CONF_TOTAL_BATTERY_DISCHARGE_ENTITY,
    CONF_PV_CHARGING_BATTERY_ENTITY,
    CONF_GRID_BATTERY_CHARGE_ENTITY,
    CONF_BATTERY_CHARGED_TODAY_ENTITY,
    CONF_BATTERY_DISCHARGED_TODAY_ENTITY,
    CONF_BATTERY_HERO_MAPPING,
    CONF_SOLAR_HERO_MAPPING,
    CONF_PANEL_THEME,
    CONF_FORECAST_HISTORY_PROVIDER,
    CONF_FORECAST_HISTORY_API_KEY,
    CONF_FORECAST_HISTORY_LATITUDE,
    CONF_FORECAST_HISTORY_LONGITUDE,
    CONF_FORECAST_HISTORY_DECLINATION,
    CONF_FORECAST_HISTORY_AZIMUTH,
    CONF_FORECAST_HISTORY_KWP,
    CONF_FORECAST_HISTORY_DAMPING,
    CONF_FORECAST_HISTORY_HORIZON,
    CONF_RECOVERY_ENABLED,
    CONF_HEARTBEAT_INTERVAL,
    CONF_MAX_DATA_AGE,
    CONF_STALE_CHECKS_THRESHOLD,
    CONF_NOTIFY_ON_RECOVERY,
    CONF_DIAGNOSTICS_MODE,
    CONF_AUTO_RECONNECT_TIME,
    DEFAULT_SCAN_INTERVAL,
    DEFAULT_RECOVERY_ENABLED,
    DEFAULT_HEARTBEAT_INTERVAL,
    DEFAULT_MAX_DATA_AGE,
    DEFAULT_STALE_CHECKS_THRESHOLD,
    DEFAULT_NOTIFY_ON_RECOVERY,
    DEFAULT_DIAGNOSTICS_MODE,
    DEFAULT_AUTO_RECONNECT_TIME,
    SERVICE_SET_DISCHARGE_TIME,
    SERVICE_SET_DISCHARGE_START_TIME,
    SERVICE_SET_CHARGE_START_TIME,
    SERVICE_SET_CHARGE_END_TIME,
    SERVICE_SET_MINIMUM_SOC,
    SERVICE_SET_CHARGE_CAP,
    SERVICE_UPDATE_BATTERY_SETTINGS,
    SERVICE_START_FORCE_CHARGE,
    SERVICE_STOP_FORCE_CHARGE,
    SERVICE_FORCE_RECONNECT,
    SERVICE_HEALTH_CHECK,
    SERVICE_REFRESH_STATE,
    SERVICE_TOGGLE_DIAGNOSTICS,
    ATTR_END_DISCHARGE,
    ATTR_START_DISCHARGE,
    ATTR_START_CHARGE,
    ATTR_END_CHARGE,
    ATTR_MINIMUM_SOC,
    ATTR_CHARGE_CAP,
    SERVICE_SET_GRID_FEEDIN_ENABLED,
    SERVICE_SET_GRID_FEEDIN_CUTOFF_SOC,
    SERVICE_UPDATE_GRID_FEEDIN_SLOT,
    SERVICE_PRICING_UPSERT_RULE,
    SERVICE_PRICING_REMOVE_RULE,
    SERVICE_PRICING_SET_HOLIDAYS,
    SERVICE_PRICING_UPSERT_GROUP,
    SERVICE_PRICING_REMOVE_GROUP,
    SERVICE_PRICING_UPSERT_RECORD,
    SERVICE_PRICING_REMOVE_RECORD,
    SERVICE_SET_PANEL_THEME,
    SERVICE_SET_FORECAST_MAPPING,
    SERVICE_SET_FORECAST_HISTORY_SOURCE,
    SERVICE_TEST_FORECAST_HISTORY_SOURCE,
    SERVICE_SET_BATTERY_MAPPING,
    SERVICE_SET_HERO_MAPPING,
    SERVICE_POLICY_CHARGE_SAVE,
    SERVICE_ROI_SAVE_SETTINGS,
    SERVICE_ROI_UPSERT_REPAYMENT,
    SERVICE_ROI_REMOVE_REPAYMENT,
    SERVICE_ROI_UPSERT_VPP_RATE,
    SERVICE_ROI_REMOVE_VPP_RATE,
    SERVICE_ROI_UPSERT_INSTALLATION_COST,
    SERVICE_ROI_REMOVE_INSTALLATION_COST,
    ATTR_FEEDIN_ENABLED,
    ATTR_FEEDIN_CUTOFF_SOC,
    ATTR_FEEDIN_SLOT,
    ATTR_FEEDIN_START,
    ATTR_FEEDIN_END,
    ATTR_FEEDIN_POWER,
    ATTR_ENTRY_ID,
    ATTR_RULE_ID,
    ATTR_GROUP_ID,
    ATTR_RECORD_ID,
    ATTR_RECORD_TYPE,
    ATTR_EFFECTIVE_DATE,
    ATTR_EFFECTIVE_START_DATE,
    ATTR_EFFECTIVE_TIME,
    ATTR_EFFECTIVE_END_DATE,
    ATTR_EFFECTIVE_END_TIME,
    ATTR_PRICING_TYPE,
    ATTR_PROVIDER,
    ATTR_PLAN_NAME,
    ATTR_LABEL,
    ATTR_IMPORT_RATE,
    ATTR_EXPORT_RATE,
    ATTR_EXPORT_TIER_1_LIMIT,
    ATTR_EXPORT_TIER_1_RATE,
    ATTR_EXPORT_TIER_2_RATE,
    ATTR_SUPPLY_CHARGE,
    ATTR_CONTROLLED_LOAD_1,
    ATTR_CONTROLLED_LOAD_2,
    ATTR_CONTROLLED_LOAD_RATE,
    ATTR_ADDITIONAL_CHARGE,
    ATTR_DAILY_CONNECTION_CHARGE,
    ATTR_DYNAMIC_IMPORT_PRICE_ENTITY,
    ATTR_DYNAMIC_NEXT_IMPORT_PRICE_ENTITY,
    ATTR_DYNAMIC_EXPORT_PRICE_ENTITY,
    ATTR_OTHER_CHARGES,
    ATTR_HOLIDAY_ONLY,
    ATTR_DAYS_OF_WEEK,
    ATTR_DAY_TYPES,
    ATTR_NOTES,
    ATTR_HOLIDAY_DATES,
    ATTR_HOLIDAY_SOURCE,
    ATTR_REGION,
    ATTR_POLICY_ENABLED,
    ATTR_POLICY_NAME,
    ATTR_IMMEDIATE_CUTOFF_SOC,
    ATTR_ROWS,
    ATTR_SOLAR_INSTALLATION_COST,
    ATTR_BATTERY_INSTALLATION_COST,
    ATTR_CURRENCY,
    ATTR_REPAYMENT_ID,
    ATTR_REPAYMENT_AMOUNT,
    ATTR_REPAYMENT_FREQUENCY,
    ATTR_VPP_RATE_ID,
    ATTR_VPP_CENTS_PER_KWH,
    ATTR_INSTALLATION_COST_ID,
    ATTR_INSTALLATION_DESCRIPTION,
    ATTR_INSTALLATION_AMOUNT,
    signal_pricing_changed,
    signal_policy_charge_changed,
    CONF_HOST_SYSTEM_ID,
    CONF_HOST_SYS_SN,
    CURRENT_ENTRY_VERSION,
    FEEDIN_MAX_SLOTS,
    FEEDIN_MAX_POWER_W,
)

_LOGGER = logging.getLogger(__name__)

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

PLATFORMS = ["sensor", "number", "time", "switch", "button", "select"]
FOXESS_V2_PLATFORMS = ["sensor", "select"]

PANEL_COMPONENT_NAME = "heros-panel-979"
PANEL_FRONTEND_URL_PATH = "heros"
PANEL_MODULE_URL = "/local/community/heros/heros-panel.js?v=979"
PANEL_CONFIG = {
    "title": "HEROS (Home Energy Reporting & Optimisation System)",
    "subtitle": "Live energy control, custom theming, and provider-aware dashboards.",
    "theme": "cyberpunk",
    "entity_prefix": "heros",
    "settings_target": "select.heros_settings_target",
    "theme_art_url": "",
    "theme_art_size": "cover",
    "theme_art_position": "center center",
    "theme_art_opacity": "0.18",
    "forecast_provider": "none",
    "forecast_generation_today_entity": "",
    "forecast_generation_tomorrow_entity": "",
    "forecast_generation_this_hour_entity": "",
    "forecast_generation_next_hour_entity": "",
    "forecast_generation_remaining_today_entity": "",
    "forecast_power_now_entity": "",
    "forecast_power_in_1_hour_entity": "",
    "forecast_power_in_12_hours_entity": "",
    "forecast_power_in_24_hours_entity": "",
    "forecast_peak_today_entity": "",
    "forecast_peak_tomorrow_entity": "",
    "solar_forecast_entity": "",
    "forecast_history_provider": "forecast_solar",
    "forecast_history_api_key": "",
    "forecast_history_latitude": "",
    "forecast_history_longitude": "",
    "forecast_history_declination": "",
    "forecast_history_azimuth": "",
    "forecast_history_kwp": "",
    "forecast_history_damping": "",
    "forecast_history_horizon": "",
    "battery_provider": "bytewatt_web",
    "battery_percentage_entity": "",
    "battery_power_entity": "",
    "battery_temperature_entity": "",
    "battery_voltage_entity": "",
    "battery_current_entity": "",
    "battery_cycles_entity": "",
    "battery_state_of_health_entity": "",
    "battery_usable_capacity_entity": "",
    "battery_remaining_capacity_entity": "",
    "battery_state_of_health_percent_entity": "",
    "battery_wear_cost_entity": "",
    "total_battery_charge_entity": "",
    "total_battery_discharge_entity": "",
    "pv_charging_battery_entity": "",
    "grid_battery_charge_entity": "",
    "battery_charged_today_entity": "",
    "battery_discharged_today_entity": "",
}
PANEL_CUSTOM_CONFIG = {
    "_panel_custom": {
        "name": PANEL_COMPONENT_NAME,
        "module_url": PANEL_MODULE_URL,
        "embed_iframe": False,
        "trust_external": False,
    }
}
PANEL_PROVIDER_LABELS = {
    PROVIDER_BYTEWATT: "Bytewatt",
    PROVIDER_FOXESS_V1: "FoxESS_v1",
    PROVIDER_FOXESS_V2: "FoxESS_v2",
    PROVIDER_FOXESS_MODBUS: "FoxESS_Modbus",
}
FOXESS_V2_DEBUG_WS_TYPE = "heros/foxess_v2_debug_query"
FOXESS_V2_REDACTED_KEYS = {
    "account",
    "accesstoken",
    "authorization",
    "batteryid",
    "deviceid",
    "email",
    "id",
    "inverterid",
    "mac",
    "password",
    "phone",
    "plantid",
    "refreshedtoken",
    "serialnumber",
    "sessiontoken",
    "sn",
    "token",
    "userid",
}

# Services are domain-level; registered once via hass.services.has_service() guard.


# ---------------------------------------------------------------------------
# Setup / unload / migrate
# ---------------------------------------------------------------------------

async def async_setup(hass: HomeAssistant, config: dict) -> bool:
    hass.data.setdefault(DOMAIN, {})
    # Register domain services at integration load time so the panel can call
    # them even if the config entry setup path is still catching up.
    if not hass.services.has_service(DOMAIN, SERVICE_SET_PANEL_THEME):
        _register_panel_theme_service(hass)
    if not hass.services.has_service(DOMAIN, SERVICE_SET_FORECAST_MAPPING):
        _register_forecast_mapping_service(hass)
    if not hass.services.has_service(DOMAIN, SERVICE_SET_FORECAST_HISTORY_SOURCE):
        _register_forecast_history_services(hass)
    if not hass.services.has_service(DOMAIN, SERVICE_SET_BATTERY_MAPPING):
        _register_battery_mapping_service(hass)
    if not hass.services.has_service(DOMAIN, SERVICE_SET_HERO_MAPPING):
        _register_hero_mapping_service(hass)
    _register_foxess_v2_debug_websocket(hass)
    _register_archive_query_websocket(hass)
    _register_archive_cancel_service(hass)
    return True


def _register_frontend_panel(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Register the built-in sidebar panel and load its module."""
    domain_data = hass.data.setdefault(DOMAIN, {})

    # Replace the existing registration so integration reloads use the current
    # cache-busted module URL instead of retaining the prior build.
    async_remove_panel(hass, PANEL_FRONTEND_URL_PATH, warn_if_unknown=False)
    async_register_built_in_panel(
        hass,
        component_name="custom",
        sidebar_title="HEROS",
        sidebar_icon="mdi:solar-power-variant",
        frontend_url_path=PANEL_FRONTEND_URL_PATH,
        config={
            **PANEL_CONFIG,
            "entry_id": entry.entry_id,
            "provider": PANEL_PROVIDER_LABELS.get(
                entry.data.get(CONF_PROVIDER),
                str(entry.data.get(CONF_PROVIDER, "Configured provider")).title(),
            ),
            CONF_FORECAST_PROVIDER: entry.data.get(CONF_FORECAST_PROVIDER, "none"),
            CONF_SOLAR_INSTALLATION_DATE: (entry.options or {}).get(CONF_SOLAR_INSTALLATION_DATE, entry.data.get(CONF_SOLAR_INSTALLATION_DATE, "2026-09-06")),
            CONF_BATTERY_INSTALLATION_DATE: (entry.options or {}).get(CONF_BATTERY_INSTALLATION_DATE, entry.data.get(CONF_BATTERY_INSTALLATION_DATE, "2026-09-06")),
            CONF_FORECAST_GENERATION_TODAY_ENTITY: entry.data.get(CONF_FORECAST_GENERATION_TODAY_ENTITY, ""),
            CONF_FORECAST_GENERATION_TOMORROW_ENTITY: entry.data.get(CONF_FORECAST_GENERATION_TOMORROW_ENTITY, ""),
            CONF_FORECAST_GENERATION_THIS_HOUR_ENTITY: entry.data.get(CONF_FORECAST_GENERATION_THIS_HOUR_ENTITY, ""),
            CONF_FORECAST_GENERATION_NEXT_HOUR_ENTITY: entry.data.get(CONF_FORECAST_GENERATION_NEXT_HOUR_ENTITY, ""),
            CONF_FORECAST_GENERATION_REMAINING_TODAY_ENTITY: entry.data.get(CONF_FORECAST_GENERATION_REMAINING_TODAY_ENTITY, ""),
            CONF_FORECAST_POWER_NOW_ENTITY: entry.data.get(CONF_FORECAST_POWER_NOW_ENTITY, ""),
            CONF_FORECAST_POWER_IN_1_HOUR_ENTITY: entry.data.get(CONF_FORECAST_POWER_IN_1_HOUR_ENTITY, ""),
            CONF_FORECAST_POWER_IN_12_HOURS_ENTITY: entry.data.get(CONF_FORECAST_POWER_IN_12_HOURS_ENTITY, ""),
            CONF_FORECAST_POWER_IN_24_HOURS_ENTITY: entry.data.get(CONF_FORECAST_POWER_IN_24_HOURS_ENTITY, ""),
            CONF_FORECAST_PEAK_TODAY_ENTITY: entry.data.get(CONF_FORECAST_PEAK_TODAY_ENTITY, ""),
            CONF_FORECAST_PEAK_TOMORROW_ENTITY: entry.data.get(CONF_FORECAST_PEAK_TOMORROW_ENTITY, ""),
            CONF_SOLAR_FORECAST_ENTITY: entry.data.get(CONF_SOLAR_FORECAST_ENTITY, ""),
            CONF_FORECAST_HISTORY_PROVIDER: entry.data.get(CONF_FORECAST_HISTORY_PROVIDER, "forecast_solar"),
            CONF_FORECAST_HISTORY_API_KEY: "configured" if entry.data.get(CONF_FORECAST_HISTORY_API_KEY) else "",
            CONF_FORECAST_HISTORY_LATITUDE: entry.data.get(CONF_FORECAST_HISTORY_LATITUDE, ""),
            CONF_FORECAST_HISTORY_LONGITUDE: entry.data.get(CONF_FORECAST_HISTORY_LONGITUDE, ""),
            CONF_FORECAST_HISTORY_DECLINATION: entry.data.get(CONF_FORECAST_HISTORY_DECLINATION, ""),
            CONF_FORECAST_HISTORY_AZIMUTH: entry.data.get(CONF_FORECAST_HISTORY_AZIMUTH, ""),
            CONF_FORECAST_HISTORY_KWP: entry.data.get(CONF_FORECAST_HISTORY_KWP, ""),
            CONF_FORECAST_HISTORY_DAMPING: entry.data.get(CONF_FORECAST_HISTORY_DAMPING, ""),
            CONF_FORECAST_HISTORY_HORIZON: entry.data.get(CONF_FORECAST_HISTORY_HORIZON, ""),
            CONF_BATTERY_PROVIDER: entry.data.get(
                CONF_BATTERY_PROVIDER,
                entry.data.get(CONF_PROVIDER, "bytewatt_web"),
            ),
            CONF_BATTERY_POWER_ENTITY: entry.data.get(CONF_BATTERY_POWER_ENTITY, ""),
            CONF_BATTERY_TEMPERATURE_ENTITY: entry.data.get(CONF_BATTERY_TEMPERATURE_ENTITY, ""),
            CONF_BATTERY_VOLTAGE_ENTITY: entry.data.get(CONF_BATTERY_VOLTAGE_ENTITY, ""),
            CONF_BATTERY_CURRENT_ENTITY: entry.data.get(CONF_BATTERY_CURRENT_ENTITY, ""),
            CONF_BATTERY_CYCLES_ENTITY: entry.data.get(CONF_BATTERY_CYCLES_ENTITY, ""),
            CONF_BATTERY_STATE_OF_HEALTH_ENTITY: entry.data.get(CONF_BATTERY_STATE_OF_HEALTH_ENTITY, ""),
            CONF_BATTERY_USABLE_CAPACITY_ENTITY: entry.data.get(CONF_BATTERY_USABLE_CAPACITY_ENTITY, ""),
            CONF_BATTERY_REMAINING_CAPACITY_ENTITY: entry.data.get(CONF_BATTERY_REMAINING_CAPACITY_ENTITY, ""),
            CONF_BATTERY_STATE_OF_HEALTH_PERCENT_ENTITY: entry.data.get(CONF_BATTERY_STATE_OF_HEALTH_PERCENT_ENTITY, ""),
            CONF_BATTERY_WEAR_COST_ENTITY: entry.data.get(CONF_BATTERY_WEAR_COST_ENTITY, ""),
            CONF_TOTAL_BATTERY_CHARGE_ENTITY: entry.data.get(CONF_TOTAL_BATTERY_CHARGE_ENTITY, ""),
            CONF_TOTAL_BATTERY_DISCHARGE_ENTITY: entry.data.get(CONF_TOTAL_BATTERY_DISCHARGE_ENTITY, ""),
            CONF_PV_CHARGING_BATTERY_ENTITY: entry.data.get(CONF_PV_CHARGING_BATTERY_ENTITY, ""),
            CONF_GRID_BATTERY_CHARGE_ENTITY: entry.data.get(CONF_GRID_BATTERY_CHARGE_ENTITY, ""),
            CONF_BATTERY_CHARGED_TODAY_ENTITY: entry.data.get(CONF_BATTERY_CHARGED_TODAY_ENTITY, ""),
            CONF_BATTERY_DISCHARGED_TODAY_ENTITY: entry.data.get(CONF_BATTERY_DISCHARGED_TODAY_ENTITY, ""),
            CONF_BATTERY_HERO_MAPPING: entry.data.get(CONF_BATTERY_HERO_MAPPING, "{}"),
            CONF_SOLAR_HERO_MAPPING: entry.data.get(CONF_SOLAR_HERO_MAPPING, "{}"),
            "theme": entry.data.get(CONF_PANEL_THEME, PANEL_CONFIG["theme"]),
            **PANEL_CUSTOM_CONFIG,
        },
        show_in_sidebar=True,
        update=True,
    )
    domain_data["frontend_panel_registered"] = True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up HEROS from a config entry."""
    # Config-entry reloads are the normal development workflow for this
    # integration. Register the read-only debug command here as well as at
    # global setup so it remains available after that reload path.
    _register_foxess_v2_debug_websocket(hass)
    provider = entry.data.get(CONF_PROVIDER, PROVIDER_BYTEWATT)
    if provider == PROVIDER_FOXESS_V2:
        return await _async_setup_foxess_v2_entry(hass, entry)
    if provider != PROVIDER_BYTEWATT:
        raise HomeAssistantError(f"Provider {provider!r} is not implemented yet")

    username = entry.data[CONF_USERNAME]
    password = entry.data[CONF_PASSWORD]
    host_system_id = entry.data.get(CONF_HOST_SYSTEM_ID, "")
    host_sys_sn = entry.data.get(CONF_HOST_SYS_SN, "")

    options = entry.options or {}
    scan_interval = options.get(
        CONF_SCAN_INTERVAL,
        entry.data.get(CONF_SCAN_INTERVAL, DEFAULT_SCAN_INTERVAL),
    )

    recovery_options = {
        CONF_RECOVERY_ENABLED:        options.get(CONF_RECOVERY_ENABLED, DEFAULT_RECOVERY_ENABLED),
        CONF_HEARTBEAT_INTERVAL:      options.get(CONF_HEARTBEAT_INTERVAL, DEFAULT_HEARTBEAT_INTERVAL),
        CONF_MAX_DATA_AGE:            options.get(CONF_MAX_DATA_AGE, DEFAULT_MAX_DATA_AGE),
        CONF_STALE_CHECKS_THRESHOLD:  options.get(CONF_STALE_CHECKS_THRESHOLD, DEFAULT_STALE_CHECKS_THRESHOLD),
        CONF_NOTIFY_ON_RECOVERY:      options.get(CONF_NOTIFY_ON_RECOVERY, DEFAULT_NOTIFY_ON_RECOVERY),
        CONF_DIAGNOSTICS_MODE:        options.get(CONF_DIAGNOSTICS_MODE, DEFAULT_DIAGNOSTICS_MODE),
        CONF_AUTO_RECONNECT_TIME:     options.get(CONF_AUTO_RECONNECT_TIME, DEFAULT_AUTO_RECONNECT_TIME),
    }

    client = ByteWattClient(
        hass, username, password,
        host_system_id=host_system_id,
        host_sys_sn=host_sys_sn,
    )
    manager = SettingsManager(hass, client.api_client, entry.entry_id)
    pricing_store = PricingScheduleStore(hass, entry.entry_id)
    policy_charge_store = PolicyChargeScheduleStore(hass, entry.entry_id)
    coordinator = ByteWattDataUpdateCoordinator(
        hass,
        client=client,
        scan_interval=scan_interval,
        entry_id=entry.entry_id,
        options=recovery_options,
    )

    hass.data[DOMAIN][entry.entry_id] = {
        "client": client,
        "coordinator": coordinator,
        "manager": manager,
        "pricing_store": pricing_store,
        "policy_charge_store": policy_charge_store,
        "config": dict(entry.data),
        "options": dict(entry.options or {}),
    }

    # Register the panel before network refreshes so HEROS remains available even
    # while backend data is still catching up during Home Assistant startup.
    _register_frontend_panel(hass, entry)

    inverters: list[DiscoveredInverter] = []
    try:
        raw_inverters = await client.fetch_inverter_list()
    except Exception as ex:
        _LOGGER.debug("Could not fetch inverter inventory during setup: %s", ex)
        raw_inverters = []
    if raw_inverters:
        inverters = [DiscoveredInverter.from_api_response(inv) for inv in raw_inverters]
        hass.data[DOMAIN][entry.entry_id]["inverters"] = inverters
        if not host_system_id and len(inverters) == 1:
            host_system_id = inverters[0].system_id
            host_sys_sn = inverters[0].sys_sn
            client.api_client.host_system_id = host_system_id
            client.api_client.host_sys_sn = host_sys_sn
            hass.config_entries.async_update_entry(
                entry,
                data={
                    **entry.data,
                    CONF_HOST_SYSTEM_ID: host_system_id,
                    CONF_HOST_SYS_SN: host_sys_sn,
                },
            )

    # If host is now configured, clear any leftover repair issue from prior runs.
    # If it's still empty, _check_host_inverter_repair_issue may raise one.
    if host_system_id:
        ir.async_delete_issue(hass, DOMAIN, _host_inverter_issue_id(entry.entry_id))
    else:
        _check_host_inverter_repair_issue(hass, entry, client)

    await coordinator.async_config_entry_first_refresh()

    if recovery_options[CONF_RECOVERY_ENABLED]:
        await coordinator.start_heartbeat()
        # Ensure heartbeat is stopped even if a later setup step raises before
        # async_unload_entry would otherwise clean it up.
        entry.async_on_unload(_stop_heartbeat_factory(coordinator))
        _LOGGER.info(
            "ByteWatt heartbeat monitoring started (interval: %ss, stale threshold: %ss)",
            recovery_options[CONF_HEARTBEAT_INTERVAL],
            recovery_options[CONF_MAX_DATA_AGE],
        )

    if not hass.services.has_service(DOMAIN, SERVICE_FORCE_RECONNECT):
        _register_services(hass)
    else:
        if not hass.services.has_service(DOMAIN, SERVICE_SET_PANEL_THEME):
            _register_panel_theme_service(hass)
        if not hass.services.has_service(DOMAIN, SERVICE_SET_FORECAST_MAPPING):
            _register_forecast_mapping_service(hass)
        if not hass.services.has_service(DOMAIN, SERVICE_SET_FORECAST_HISTORY_SOURCE):
            _register_forecast_history_services(hass)
        if not hass.services.has_service(DOMAIN, SERVICE_SET_BATTERY_MAPPING):
            _register_battery_mapping_service(hass)
        if not hass.services.has_service(DOMAIN, SERVICE_SET_HERO_MAPPING):
            _register_hero_mapping_service(hass)
        if not hass.services.has_service(DOMAIN, "ensure_report_history"):
            _register_history_service(hass)

    await _resume_archive_after_setup(hass, entry.entry_id)
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)

    # Reload the entry whenever the user changes options (currently just
    # scan_interval). Without this, edits via the Configure dialog would
    # silently have no effect on the running coordinator.
    entry.async_on_unload(entry.add_update_listener(_async_options_updated))

    _register_frontend_panel(hass, entry)
    _schedule_archive_maintenance(hass, entry)
    return True


async def _async_setup_foxess_v2_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up the read-only FoxESS Cloud V2 transport."""
    options = entry.options or {}
    scan_interval = FOXESS_V2_POLL_INTERVAL
    recovery_options = {
        CONF_RECOVERY_ENABLED:        options.get(CONF_RECOVERY_ENABLED, DEFAULT_RECOVERY_ENABLED),
        CONF_HEARTBEAT_INTERVAL:      options.get(CONF_HEARTBEAT_INTERVAL, DEFAULT_HEARTBEAT_INTERVAL),
        CONF_MAX_DATA_AGE:            options.get(CONF_MAX_DATA_AGE, DEFAULT_MAX_DATA_AGE),
        CONF_STALE_CHECKS_THRESHOLD:  options.get(CONF_STALE_CHECKS_THRESHOLD, DEFAULT_STALE_CHECKS_THRESHOLD),
        CONF_NOTIFY_ON_RECOVERY:      options.get(CONF_NOTIFY_ON_RECOVERY, DEFAULT_NOTIFY_ON_RECOVERY),
        CONF_DIAGNOSTICS_MODE:        options.get(CONF_DIAGNOSTICS_MODE, DEFAULT_DIAGNOSTICS_MODE),
        CONF_AUTO_RECONNECT_TIME:     options.get(CONF_AUTO_RECONNECT_TIME, DEFAULT_AUTO_RECONNECT_TIME),
    }

    try:
        client = await async_create_foxess_v2_client(
            hass,
            entry.data[CONF_USERNAME],
            entry.data[CONF_PASSWORD],
            entry.data.get(CONF_FOXESS_V2_WASM_PATH),
        )
        plants = await client.discover_plants(force=True)
    except (KeyError, FoxESSV2Error) as err:
        raise HomeAssistantError("FoxESS_v2 setup failed") from err

    coordinator = ByteWattDataUpdateCoordinator(
        hass,
        client=client,
        scan_interval=scan_interval,
        entry_id=entry.entry_id,
        options=recovery_options,
    )
    pricing_store = PricingScheduleStore(hass, entry.entry_id)
    policy_charge_store = PolicyChargeScheduleStore(hass, entry.entry_id)

    hass.data.setdefault(DOMAIN, {})[entry.entry_id] = {
        "client": client,
        "coordinator": coordinator,
        "pricing_store": pricing_store,
        "policy_charge_store": policy_charge_store,
        "provider": PROVIDER_FOXESS_V2,
        "plants": plants,
        "config": dict(entry.data),
        "options": dict(entry.options or {}),
    }
    _register_frontend_panel(hass, entry)
    if not hass.services.has_service(DOMAIN, SERVICE_FORCE_RECONNECT):
        _register_services(hass)
    await coordinator.async_config_entry_first_refresh()
    await _resume_archive_after_setup(hass, entry.entry_id)
    await hass.config_entries.async_forward_entry_setups(entry, FOXESS_V2_PLATFORMS)
    entry.async_on_unload(entry.add_update_listener(_async_options_updated))
    entry.async_on_unload(lambda: client.session.clear_credentials())
    if not hass.services.has_service(DOMAIN, "ensure_report_history"):
        _register_history_service(hass)
    _schedule_archive_maintenance(hass, entry)
    return True


def _date_range(start_date: str, end_date: str) -> list[str]:
    """Return inclusive YYYY-MM-DD dates between two bounds."""
    from datetime import datetime, timedelta

    start = datetime.strptime(start_date, "%Y-%m-%d").date()
    end = datetime.strptime(end_date, "%Y-%m-%d").date()
    if end < start:
        start, end = end, start
    days = []
    current = start
    while current <= end:
        days.append(current.isoformat())
        current += timedelta(days=1)
    return days


def _history_scope_targets(entry_data: dict[str, Any]) -> list[tuple[str, str, str]]:
    """Return the scopes that should be archived for this entry."""
    targets: list[tuple[str, str, str]] = [("all", "All systems", "")]
    seen: set[str] = {"all"}

    for inverter in entry_data.get("inverters") or []:
        if not isinstance(inverter, DiscoveredInverter):
            continue
        scope_key = str(inverter.sys_sn or inverter.system_id or "").strip()
        if not scope_key or scope_key in seen:
            continue
        seen.add(scope_key)
        label = str(inverter.display_name or scope_key).strip() or scope_key
        station_id = str(inverter.system_id or "").strip()
        targets.append((scope_key, label, station_id))

    return targets


def _archive_provider_supported(entry_data: dict[str, Any]) -> bool:
    """Return whether the configured provider exposes downloadable history."""
    return entry_data.get("provider") in {PROVIDER_BYTEWATT, PROVIDER_FOXESS_V2}


def _previous_two_complete_months() -> tuple[str, str]:
    """Return the first and last dates of the previous two calendar months."""
    current_month = dt_util.now().date().replace(day=1)
    previous_end = current_month - timedelta(days=1)
    previous_start = (previous_end.replace(day=1) - timedelta(days=1)).replace(day=1)
    return previous_start.isoformat(), previous_end.isoformat()


async def _monthly_archive_refresh(hass: HomeAssistant, entry_id: str) -> None:
    """Refresh the previous two complete months once per calendar month."""
    entry_data = hass.data.get(DOMAIN, {}).get(entry_id, {})
    if not _archive_provider_supported(entry_data):
        return
    history = ByteWattReportHistory(hass, entry_id)
    if not history.history_file.exists() and not history.archive_file.exists():
        return
    lock = entry_data.setdefault("history_archive_lock", asyncio.Lock())
    if lock.locked():
        return
    controller = _archive_controller(hass, entry_id)
    if controller.task is not None and not controller.task.done():
        return
    month_key = dt_util.now().date().strftime("%Y-%m")
    async with lock:
        state = await history.async_archive_state()
        if state.get("monthly_refresh_key") == month_key:
            return
        await history.async_update_archive_state({
            "status": "monthly_refresh_running",
            "monthly_refresh_started_at": dt_util.utcnow().isoformat(),
        })
        start_date, end_date = _previous_two_complete_months()
        entry_data["history_status"] = f"Refreshing archive {start_date} to {end_date}..."
        completed = True
        try:
            for scope_key, label, station_id in _history_scope_targets(entry_data):
                scope_completed = await _ensure_report_history_range(
                    hass,
                    entry_id,
                    scope_key=scope_key,
                    start_date=start_date,
                    end_date=end_date,
                    force=True,
                    label=label,
                    station_id=station_id,
                )
                if not scope_completed:
                    completed = False
        finally:
            await history.async_update_archive_state({
                "status": "ready" if completed else "paused_unavailable",
                "monthly_refresh_key": month_key if completed else state.get("monthly_refresh_key", ""),
                "monthly_refresh_completed_at": dt_util.utcnow().isoformat() if completed else "",
                "monthly_refresh_range": f"{start_date}/{end_date}",
            })


async def _daily_archive_backfill(hass: HomeAssistant, entry_id: str) -> None:
    """Store completed report days without requiring the Reports page to open."""
    entry_data = hass.data.get(DOMAIN, {}).get(entry_id, {})
    if not _archive_provider_supported(entry_data):
        return
    yesterday = dt_util.now().date() - timedelta(days=1)
    lock = entry_data.setdefault("history_archive_lock", asyncio.Lock())
    if lock.locked():
        return
    controller = _archive_controller(hass, entry_id)
    if controller.task is not None and not controller.task.done():
        return
    async with lock:
        history = controller.history
        state = await history.async_archive_state()
        completed_through = str(state.get("daily_archive_completed_through") or "")
        pending_start = str(state.get("daily_archive_start_date") or "")
        if completed_through:
            start = date.fromisoformat(completed_through) + timedelta(days=1)
        elif pending_start:
            start = date.fromisoformat(pending_start)
        else:
            latest_dates = []
            for scope_key, _, _ in _history_scope_targets(entry_data):
                dates = await history.async_record_dates(scope_key)
                completed_dates = [date.fromisoformat(day) for day in dates
                                   if day <= yesterday.isoformat()]
                if completed_dates:
                    latest_dates.append(max(completed_dates))
            start = min(latest_dates) + timedelta(days=1) if latest_dates else yesterday
            await history.async_update_archive_state({"daily_archive_start_date": start.isoformat()})
        if start > yesterday:
            return
        # Keep each job within the archive controller's ten-year date limit.
        end = min(yesterday, start + timedelta(days=3652))
        completed = True
        for scope_key, label, station_id in _history_scope_targets(entry_data):
            try:
                scope_completed = await _ensure_report_history_range(
                    hass, entry_id, scope_key=scope_key,
                    start_date=start.isoformat(), end_date=end.isoformat(),
                    label=label, station_id=station_id,
                )
                completed = completed and scope_completed
            except RuntimeError:
                # A user-started report download won the controller between checks.
                return
        if completed:
            await history.async_update_archive_state({
                "daily_archive_completed_through": end.isoformat(),
                "daily_archive_start_date": "",
            })


async def _run_daily_archive_backfill(hass: HomeAssistant, entry_id: str) -> None:
    """Log maintenance errors so the next scheduled attempt can retry."""
    try:
        await _daily_archive_backfill(hass, entry_id)
    except Exception:  # noqa: BLE001
        _LOGGER.exception("HEROS daily archive backfill failed for %s", entry_id)


def _schedule_archive_maintenance(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Reconcile completed days and older months without changing live polling."""
    entry_data = hass.data.get(DOMAIN, {}).get(entry.entry_id)
    if not entry_data or not _archive_provider_supported(entry_data):
        return
    if entry_data.get("history_archive_unsub"):
        return

    async def _tick(_now) -> None:
        await _run_daily_archive_backfill(hass, entry.entry_id)
        await _monthly_archive_refresh(hass, entry.entry_id)

    entry_data["history_archive_unsub"] = async_track_time_interval(
        hass,
        _tick,
        timedelta(hours=1),
    )
    hass.async_create_task(_run_daily_archive_backfill(hass, entry.entry_id))
def _archive_controller(hass: HomeAssistant, entry_id: str) -> ArchiveJobController:
    """Get the sole runtime controller for this loaded HEROS entry."""
    entry_data = hass.data[DOMAIN].get(entry_id)
    if not isinstance(entry_data, dict) or entry_data.get("client") is None:
        raise HomeAssistantError("HEROS entry is not ready")
    controller = entry_data.get("archive_controller")
    if controller is not None:
        return controller
    history = ByteWattReportHistory(hass, entry_id)

    def scope_details(scope: str) -> tuple[str, str]:
        for key, label, station in _history_scope_targets(entry_data):
            if key == scope:
                return label, station
        return scope, ""

    async def fetch(scope: str, day: str) -> dict[str, Any] | None:
        _, station = scope_details(scope)
        return await entry_data["client"].get_battery_data(
            station_id=station or None,
            report_date=day,
            include_realtime=day == dt_util.now().date().isoformat()
                and entry_data.get("provider") != PROVIDER_FOXESS_V2,
            sys_sn=None if scope == "all" else scope,
        )

    def build(data: dict[str, Any], scope: str, day: str) -> dict[str, Any]:
        label, _ = scope_details(scope)
        return build_reporting_payload(
            data, aggregate=scope == "all", label=label,
            forecast=build_forecast_snapshot(
                hass, {**entry_data.get("config", {}), **entry_data.get("options", {})},
            ),
        )

    def changed(state: dict[str, Any]) -> None:
        status = str(state.get("status") or "idle")
        entry_data["history_status"] = (
            f"Archive {status}: {state.get('progress', '0/0')} days"
        )

    controller = ArchiveJobController(history, fetch, build, changed)
    entry_data["archive_controller"] = controller
    return controller


async def _ensure_report_history_range(
    hass: HomeAssistant,
    entry_id: str,
    *,
    scope_key: str,
    start_date: str,
    end_date: str,
    force: bool = False,
    label: str | None = None,
    station_id: str = "",
) -> bool:
    """Start a bounded job and wait for it when called by background maintenance."""
    controller = _archive_controller(hass, entry_id)
    await controller.start(scope_key, start_date, end_date, force=force,
                           action="refresh_range" if force else "download_missing")
    if controller.task is not None:
        await controller.task
    state = await controller.history.async_archive_state()
    return state.get("status") == "completed"


async def _launch_archive_service_job(
    hass: HomeAssistant, entry_id: str, scope_key: str,
    start_date: str, end_date: str, force: bool, action: str = "download_missing",
) -> None:
    """Return promptly for long jobs so the pressed button can become Cancel."""
    controller = _archive_controller(hass, entry_id)
    try:
        await controller.start(scope_key, start_date, end_date, force=force,
                               action=action)
    except RuntimeError as err:
        # Overview and an embedded Reports card can request the same archive
        # range during their initial render.  The first request owns the job;
        # later identical requests are already satisfied by that in-flight job
        # and must not surface a user-facing error toast.
        if "already running" not in str(err).lower():
            raise
        state = await controller.history.async_archive_state()
        same_range = (
            str(state.get("current_scope") or "") == scope_key
            and str(state.get("requested_start_date") or "") == start_date
            and str(state.get("requested_end_date") or "") == end_date
        )
        if not same_range:
            raise
        _LOGGER.debug("Coalesced duplicate archive request for %s (%s..%s)", entry_id, start_date, end_date)
        return
    if start_date == end_date and controller.task is not None:
        await controller.task


async def _resume_archive_after_setup(hass: HomeAssistant, entry_id: str) -> None:
    """Migrate once, then continue a job left running by an unclean stop."""
    controller = _archive_controller(hass, entry_id)
    try:
        result = await controller.history.async_ensure_ready()
        _LOGGER.info("HEROS archive ready for %s: migration %s, %s source records",
                     entry_id, result.get("status"), result.get("source_records"))
        await controller.recover()
    except Exception as err:  # noqa: BLE001
        hass.data[DOMAIN][entry_id]["history_status"] = (
            f"Archive migration or recovery failed: {type(err).__name__}: {err}"
        )[:300]
        _LOGGER.exception("HEROS archive migration or job recovery failed for %s", entry_id)


def _stop_heartbeat_factory(coordinator):
    """Return a sync callback that schedules stop_heartbeat — for async_on_unload."""
    def _stop():
        coordinator.hass.async_create_task(coordinator.stop_heartbeat())
    return _stop


async def _async_options_updated(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Reload the entry so option changes (e.g. scan_interval) take effect."""
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    entry_data = hass.data[DOMAIN].get(entry.entry_id)
    provider = entry.data.get(CONF_PROVIDER, PROVIDER_BYTEWATT)
    platforms = FOXESS_V2_PLATFORMS if provider == PROVIDER_FOXESS_V2 else PLATFORMS

    # Warn the user if they have unsaved pending changes that will be lost
    if entry_data:
        archive_controller = entry_data.get("archive_controller")
        if archive_controller is not None:
            await archive_controller.interrupt_for_unload()
        archive_unsub = entry_data.pop("history_archive_unsub", None)
        if callable(archive_unsub):
            archive_unsub()
        manager: SettingsManager | None = entry_data.get("manager")
        if manager is not None and manager.has_pending():
            count = manager.pending_count()
            _LOGGER.warning(
                "Unloading with %d pending settings change(s) still staged — these will be lost",
                count,
            )
            try:
                notify_create(
                    hass,
                    f"ByteWatt integration is unloading with {count} unsaved setting "
                    f"change(s) staged. These have been discarded.",
                    title="ByteWatt: pending changes lost",
                    notification_id=f"bytewatt_pending_lost_{entry.entry_id}",
                )
            except (AttributeError, TypeError) as ex:
                _LOGGER.debug("Could not create pending-lost notification: %s", ex)

        coordinator = entry_data.get("coordinator")
        if coordinator:
            await coordinator.stop_heartbeat()
            _LOGGER.info("ByteWatt heartbeat monitoring stopped")

        client = entry_data.get("client")
        session = getattr(client, "session", None)
        clear_credentials = getattr(session, "clear_credentials", None)
        if callable(clear_credentials):
            clear_credentials()

    unload_ok = all(
        await asyncio.gather(
            *[
                hass.config_entries.async_forward_entry_unload(entry, platform)
                for platform in platforms
            ]
        )
    )
    if unload_ok:
        hass.data[DOMAIN].pop(entry.entry_id, None)
    return unload_ok


async def async_migrate_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Migrate older config entries to the current schema.

    v1 → v2: introduces ``host_system_id`` / ``host_sys_sn`` (added when the
    Host inverter selection step was added). Try to populate them
    automatically when only one inverter exists; otherwise raise a repair
    issue prompting the user to reconfigure.

    v2 → v3: adds the extended forecast mapping slots so Solar Setup can
    preserve the richer forecast.solar metrics on reload.

    v3 → v4: adds optional Forecast.Solar historic-average source settings
    used for benchmark/backfill testing.
    """
    _LOGGER.info("Migrating ByteWatt entry from v%s to v%s", entry.version, CURRENT_ENTRY_VERSION)

    if entry.version < 2:
        new_data = dict(entry.data)
        new_data.setdefault(CONF_HOST_SYSTEM_ID, "")
        new_data.setdefault(CONF_HOST_SYS_SN, "")
        new_data.setdefault(CONF_FORECAST_PROVIDER, "none")
        new_data.setdefault(CONF_FORECAST_GENERATION_TODAY_ENTITY, "")
        new_data.setdefault(CONF_FORECAST_GENERATION_TOMORROW_ENTITY, "")
        new_data.setdefault(CONF_FORECAST_GENERATION_THIS_HOUR_ENTITY, "")
        new_data.setdefault(CONF_FORECAST_GENERATION_NEXT_HOUR_ENTITY, "")
        new_data.setdefault(CONF_FORECAST_GENERATION_REMAINING_TODAY_ENTITY, "")
        new_data.setdefault(CONF_FORECAST_POWER_NOW_ENTITY, "")
        new_data.setdefault(CONF_FORECAST_POWER_IN_1_HOUR_ENTITY, "")
        new_data.setdefault(CONF_FORECAST_POWER_IN_12_HOURS_ENTITY, "")
        new_data.setdefault(CONF_FORECAST_POWER_IN_24_HOURS_ENTITY, "")
        new_data.setdefault(CONF_FORECAST_PEAK_TODAY_ENTITY, "")
        new_data.setdefault(CONF_FORECAST_PEAK_TOMORROW_ENTITY, "")
        new_data.setdefault(CONF_SOLAR_FORECAST_ENTITY, "")
        new_data.setdefault(CONF_FORECAST_HISTORY_PROVIDER, "forecast_solar")
        new_data.setdefault(CONF_FORECAST_HISTORY_API_KEY, "")
        new_data.setdefault(CONF_FORECAST_HISTORY_LATITUDE, "")
        new_data.setdefault(CONF_FORECAST_HISTORY_LONGITUDE, "")
        new_data.setdefault(CONF_FORECAST_HISTORY_DECLINATION, "")
        new_data.setdefault(CONF_FORECAST_HISTORY_AZIMUTH, "")
        new_data.setdefault(CONF_FORECAST_HISTORY_KWP, "")
        new_data.setdefault(CONF_FORECAST_HISTORY_DAMPING, "")
        new_data.setdefault(CONF_FORECAST_HISTORY_HORIZON, "")

        # Track inverter count explicitly so the post-migration decision
        # below doesn't depend on whether a variable got bound inside a
        # try-block (the previous walrus-via-locals() pattern was brittle).
        inverter_count: Optional[int] = None

        if not new_data[CONF_HOST_SYSTEM_ID]:
            client = ByteWattClient(
                hass,
                new_data[CONF_USERNAME],
                new_data[CONF_PASSWORD],
            )
            try:
                logged_in = await client.initialize()
                if logged_in:
                    inverters = await client.fetch_inverter_list()
                    inverter_count = len(inverters)
                    if inverter_count == 1:
                        new_data[CONF_HOST_SYSTEM_ID] = inverters[0].get("systemId", "")
                        new_data[CONF_HOST_SYS_SN] = inverters[0].get("sysSn", "")
                        _LOGGER.info(
                            "Auto-selected single inverter %s as Host",
                            new_data[CONF_HOST_SYS_SN],
                        )
                    elif inverter_count == 0:
                        _LOGGER.warning(
                            "Migration found no inverters on the account — "
                            "grid feed-in will be unavailable. Reconfigure if you add one."
                        )
                    else:
                        _LOGGER.info(
                            "Migration found %d inverters; user must pick the Host",
                            inverter_count,
                        )
                else:
                    _LOGGER.warning(
                        "Could not log in during migration; "
                        "host_system_id stays empty and a repair issue will be raised"
                    )
            except Exception as ex:  # noqa: BLE001 — migration must never crash
                _LOGGER.warning("Migration could not fetch inverter list: %s", ex)

        # Raise a repair issue only when we KNOW there are multiple inverters
        # and we still don't have a host. Login failures (inverter_count is
        # None) and 0-inverter accounts don't reach this — they get warning
        # logs above.
        if (
            not new_data[CONF_HOST_SYSTEM_ID]
            and inverter_count is not None
            and inverter_count > 1
        ):
            _create_host_inverter_repair_issue(hass, entry.entry_id)

        # Backfill unique_id from the username (matching what the config
        # flow now sets for new installs) so dedup checks recognise this
        # entry on subsequent re-add attempts.
        unique_id = (entry.unique_id or new_data[CONF_USERNAME].lower())
        hass.config_entries.async_update_entry(
            entry,
            data=new_data,
            unique_id=unique_id,
            version=CURRENT_ENTRY_VERSION,
        )
    elif entry.version < 3:
        new_data = dict(entry.data)
        new_data.setdefault(CONF_FORECAST_PROVIDER, "none")
        new_data.setdefault(CONF_FORECAST_GENERATION_TODAY_ENTITY, "")
        new_data.setdefault(CONF_FORECAST_GENERATION_TOMORROW_ENTITY, "")
        new_data.setdefault(CONF_FORECAST_GENERATION_THIS_HOUR_ENTITY, "")
        new_data.setdefault(CONF_FORECAST_GENERATION_NEXT_HOUR_ENTITY, "")
        new_data.setdefault(CONF_FORECAST_GENERATION_REMAINING_TODAY_ENTITY, "")
        new_data.setdefault(CONF_FORECAST_POWER_NOW_ENTITY, "")
        new_data.setdefault(CONF_FORECAST_POWER_IN_1_HOUR_ENTITY, "")
        new_data.setdefault(CONF_FORECAST_POWER_IN_12_HOURS_ENTITY, "")
        new_data.setdefault(CONF_FORECAST_POWER_IN_24_HOURS_ENTITY, "")
        new_data.setdefault(CONF_FORECAST_PEAK_TODAY_ENTITY, "")
        new_data.setdefault(CONF_FORECAST_PEAK_TOMORROW_ENTITY, "")
        new_data.setdefault(CONF_SOLAR_FORECAST_ENTITY, "")
        new_data.setdefault(CONF_FORECAST_HISTORY_PROVIDER, "forecast_solar")
        new_data.setdefault(CONF_FORECAST_HISTORY_API_KEY, "")
        new_data.setdefault(CONF_FORECAST_HISTORY_LATITUDE, "")
        new_data.setdefault(CONF_FORECAST_HISTORY_LONGITUDE, "")
        new_data.setdefault(CONF_FORECAST_HISTORY_DECLINATION, "")
        new_data.setdefault(CONF_FORECAST_HISTORY_AZIMUTH, "")
        new_data.setdefault(CONF_FORECAST_HISTORY_KWP, "")
        new_data.setdefault(CONF_FORECAST_HISTORY_DAMPING, "")
        new_data.setdefault(CONF_FORECAST_HISTORY_HORIZON, "")
        hass.config_entries.async_update_entry(entry, data=new_data, version=CURRENT_ENTRY_VERSION)
    elif entry.version < 4:
        new_data = dict(entry.data)
        new_data.setdefault(CONF_FORECAST_HISTORY_PROVIDER, "forecast_solar")
        new_data.setdefault(CONF_FORECAST_HISTORY_API_KEY, "")
        new_data.setdefault(CONF_FORECAST_HISTORY_LATITUDE, "")
        new_data.setdefault(CONF_FORECAST_HISTORY_LONGITUDE, "")
        new_data.setdefault(CONF_FORECAST_HISTORY_DECLINATION, "")
        new_data.setdefault(CONF_FORECAST_HISTORY_AZIMUTH, "")
        new_data.setdefault(CONF_FORECAST_HISTORY_KWP, "")
        new_data.setdefault(CONF_FORECAST_HISTORY_DAMPING, "")
        new_data.setdefault(CONF_FORECAST_HISTORY_HORIZON, "")
        hass.config_entries.async_update_entry(entry, data=new_data, version=CURRENT_ENTRY_VERSION)

    return True


# ---------------------------------------------------------------------------
# Repair issues
# ---------------------------------------------------------------------------

def _host_inverter_issue_id(entry_id: str) -> str:
    return f"host_inverter_required_{entry_id}"


def _create_host_inverter_repair_issue(hass: HomeAssistant, entry_id: str) -> None:
    """Tell the user to reconfigure to pick the Host inverter."""
    ir.async_create_issue(
        hass,
        DOMAIN,
        issue_id=_host_inverter_issue_id(entry_id),
        is_fixable=False,
        severity=ir.IssueSeverity.WARNING,
        translation_key="host_inverter_required",
    )


def _check_host_inverter_repair_issue(
    hass: HomeAssistant, entry: ConfigEntry, client: ByteWattClient
) -> None:
    """Recheck after setup if host_system_id is empty AND an inverter has
    appeared on the account (e.g. user added one between HA restarts).

    Skips when the repair issue is already raised — otherwise we'd re-login
    on every restart even though the user has been told to reconfigure.
    coordinator.async_config_entry_first_refresh() is doing its own login
    moments after setup; this background check is purely about issue state.
    """
    issue_id = _host_inverter_issue_id(entry.entry_id)
    if ir.async_get(hass).async_get_issue(DOMAIN, issue_id) is not None:
        return  # Already telling the user to reconfigure; no extra login needed.

    async def _check():
        try:
            if not await client.initialize():
                return
            inverters = await client.fetch_inverter_list()
            # >= 1 because async_setup_entry only called this when
            # host_system_id is empty — any inverter at all is enough to
            # justify prompting the user to pick one.
            if len(inverters) >= 1:
                _create_host_inverter_repair_issue(hass, entry.entry_id)
        except Exception as ex:  # noqa: BLE001
            _LOGGER.debug("Could not check inverter count for repair issue: %s", ex)

    # Tie the task to the entry so HA cancels it if the entry unloads mid-check.
    entry.async_create_task(hass, _check())


# ---------------------------------------------------------------------------
# Services — registered once at domain level, accept optional entry_id
# ---------------------------------------------------------------------------

def _sanitize_foxess_v2_debug(value: Any) -> Any:
    """Redact identifiers and secrets before returning provider debug payloads."""
    if isinstance(value, dict):
        sanitized: dict[str, Any] = {}
        for key, item in value.items():
            normalized = str(key).lower().replace("_", "").replace("-", "")
            if normalized in FOXESS_V2_REDACTED_KEYS or normalized.endswith("token"):
                sanitized[str(key)] = "[redacted]"
            else:
                sanitized[str(key)] = _sanitize_foxess_v2_debug(item)
        return sanitized
    if isinstance(value, list):
        return [_sanitize_foxess_v2_debug(item) for item in value]
    return value


def _entry_id_from_message(hass: HomeAssistant, msg: dict[str, Any]) -> str:
    requested = str(msg.get(ATTR_ENTRY_ID) or "").strip()
    entries = _configured_entry_ids(hass)
    if requested:
        if requested not in entries:
            raise HomeAssistantError(f"Unknown HEROS entry_id {requested!r}. Configured entries: {entries}")
        return requested
    if len(entries) == 1:
        return entries[0]
    if not entries:
        raise HomeAssistantError("No HEROS integration is configured")
    raise HomeAssistantError(f"Multiple HEROS integrations are configured; pass entry_id. Available: {entries}")


ARCHIVE_QUERY_WS_TYPE = "heros/archive_query"


def _register_archive_query_websocket(hass: HomeAssistant) -> None:
    domain_data = hass.data.setdefault(DOMAIN, {})
    if domain_data.get("archive_query_websocket_registered"):
        return

    @websocket_api.websocket_command({
        vol.Required("type"): ARCHIVE_QUERY_WS_TYPE,
        vol.Required("scope_key"): cv.string,
        vol.Required("start_date"): cv.string,
        vol.Required("end_date"): cv.string,
        vol.Optional(ATTR_ENTRY_ID): cv.string,
    })
    @websocket_api.async_response
    async def handle_archive_query(hass: HomeAssistant,
                                   connection: websocket_api.ActiveConnection,
                                   msg: dict[str, Any]) -> None:
        try:
            if not connection.user.is_admin:
                raise HomeAssistantError("Administrator permission is required")
            entry_id = _entry_id_from_message(hass, msg)
            scope = str(msg["scope_key"])
            history = ByteWattReportHistory(hass, entry_id)
            records = await history.async_range_reports(
                scope, str(msg["start_date"]), str(msg["end_date"]),
            )
            connection.send_result(msg["id"], {
                "version": 2, "source": "sqlite",
                "scopes": {scope: {"records": records}},
            })
        except Exception as err:  # noqa: BLE001
            connection.send_error(msg["id"], "archive_query_failed", str(err))

    websocket_api.async_register_command(hass, handle_archive_query)
    domain_data["archive_query_websocket_registered"] = True


def _register_archive_cancel_service(hass: HomeAssistant) -> None:
    if hass.services.has_service(DOMAIN, "cancel_report_history"):
        return

    async def handle_cancel(call: ServiceCall) -> None:
        target = call.data.get(ATTR_ENTRY_ID)
        targets = [entry_id for entry_id, entry_data in hass.data.get(DOMAIN, {}).items()
                   if isinstance(entry_data, dict) and entry_data.get("client")
                   and (not target or target == entry_id)]
        if not targets:
            raise HomeAssistantError("No HEROS archive job is available")
        for entry_id in targets:
            controller = _archive_controller(hass, entry_id)
            if not await controller.cancel(str(call.data.get("job_id") or "") or None):
                raise HomeAssistantError("No matching HEROS archive job is running")

    hass.services.async_register(
        DOMAIN, "cancel_report_history", handle_cancel,
        schema=vol.Schema({vol.Optional(ATTR_ENTRY_ID): cv.string,
                           vol.Optional("job_id"): cv.string}),
    )


def _register_foxess_v2_debug_websocket(hass: HomeAssistant) -> None:
    domain_data = hass.data.setdefault(DOMAIN, {})
    if domain_data.get("foxess_v2_debug_websocket_registered"):
        return

    @websocket_api.websocket_command({
        vol.Required("type"): FOXESS_V2_DEBUG_WS_TYPE,
        vol.Required("command"): vol.In(sorted(FOXESS_V2_DEBUG_COMMANDS)),
        vol.Optional(ATTR_ENTRY_ID): cv.string,
    })
    @websocket_api.async_response
    async def handle_foxess_v2_debug_query(
        hass: HomeAssistant,
        connection: websocket_api.ActiveConnection,
        msg: dict[str, Any],
    ) -> None:
        """Run an explicitly selected, read-only diagnostic command."""
        try:
            if not connection.user.is_admin:
                raise HomeAssistantError("Administrator permission is required")
            entry_id = _entry_id_from_message(hass, msg)
            entry_data = hass.data[DOMAIN][entry_id]
            command = str(msg["command"])
            client = entry_data.get("client")
            coordinator = entry_data.get("coordinator")
            if command == "connection_status":
                result = {
                    "command": command,
                    "provider": entry_data.get("provider", "unknown"),
                    "client_available": client is not None,
                    "coordinator_available": coordinator is not None,
                    "last_updated": (getattr(coordinator, "data", None) or {}).get(
                        "last_updated", "unknown"
                    ),
                }
            else:
                if entry_data.get("provider") != PROVIDER_FOXESS_V2:
                    raise HomeAssistantError("Selected HEROS entry is not a FoxESS_v2 entry")
                if client is None or not hasattr(client, "debug_query"):
                    raise HomeAssistantError("FoxESS_v2 debug client is unavailable")
                if command == "refresh_telemetry":
                    if coordinator is None:
                        raise HomeAssistantError("FoxESS_v2 coordinator is unavailable")
                    await coordinator.async_request_refresh()
                    result = {
                        "command": command,
                        "telemetry": getattr(coordinator, "data", {}),
                    }
                else:
                    result = await client.debug_query(command)
        except Exception as err:
            # Returning a result avoids Home Assistant replacing an integration
            # diagnostic with its unhelpful generic WebSocket error.
            # Diagnostic commands are read-only and their exception text is
            # needed to distinguish a local handler failure from FoxESS API
            # authentication or device-discovery failures.
            message = str(err) or type(err).__name__
            connection.send_result(msg["id"], {
                "error": {"type": type(err).__name__, "message": message},
            })
            return
        connection.send_result(msg["id"], {
            "entry_id": entry_id,
            "command": command,
            "result": _sanitize_foxess_v2_debug(result),
        })

    websocket_api.async_register_command(hass, handle_foxess_v2_debug_query)
    domain_data["foxess_v2_debug_websocket_registered"] = True


def _configured_entry_ids(hass: HomeAssistant) -> list[str]:
    """Return only real config-entry IDs stored under hass.data[DOMAIN]."""
    return [
        entry_id
        for entry_id, entry_data in hass.data.get(DOMAIN, {}).items()
        if isinstance(entry_data, dict)
        and (
            entry_data.get("coordinator") is not None
            or entry_data.get("manager") is not None
            or entry_data.get("pricing_store") is not None
            or entry_data.get("policy_charge_store") is not None
        )
    ]


def _registered_entry_ids(hass: HomeAssistant) -> list[str]:
    """Return configured HEROS config-entry IDs, even before runtime data is ready."""
    return [entry.entry_id for entry in hass.config_entries.async_entries(DOMAIN)]


def _resolve_entry_id(hass: HomeAssistant, call: ServiceCall) -> str | None:
    """Use the explicit entry_id if given; otherwise the first configured entry."""
    requested = str(call.data.get(ATTR_ENTRY_ID) or "").strip()
    entries = _configured_entry_ids(hass)
    if requested:
        if requested not in entries:
            raise HomeAssistantError(
                f"Unknown ByteWatt entry_id {requested!r}. Configured entries: {entries}"
            )
        return requested
    if len(entries) == 1:
        return entries[0]
    if not entries:
        raise HomeAssistantError("No ByteWatt integration is configured")
    raise HomeAssistantError(
        f"Multiple ByteWatt integrations are configured — pass entry_id to "
        f"disambiguate. Available: {entries}"
    )


def _resolve_registered_entry_id(hass: HomeAssistant, call: ServiceCall) -> str:
    """Resolve against configured HEROS entries even when runtime stores have not populated yet."""
    requested = str(call.data.get(ATTR_ENTRY_ID) or "").strip()
    entries = _registered_entry_ids(hass)
    if requested:
        if requested not in entries:
            raise HomeAssistantError(
                f"Unknown HEROS entry_id {requested!r}. Registered entries: {entries}"
            )
        return requested
    if len(entries) == 1:
        return entries[0]
    if not entries:
        raise HomeAssistantError("No HEROS integration is configured")
    raise HomeAssistantError(
        f"Multiple HEROS integrations are configured — pass entry_id to "
        f"disambiguate. Available: {entries}"
    )


def _manager_for(hass: HomeAssistant, call: ServiceCall) -> SettingsManager:
    entry_id = _resolve_entry_id(hass, call)
    return hass.data[DOMAIN][entry_id]["manager"]


def _coordinator_for(hass: HomeAssistant, call: ServiceCall) -> ByteWattDataUpdateCoordinator:
    entry_id = _resolve_entry_id(hass, call)
    return hass.data[DOMAIN][entry_id]["coordinator"]


def _pricing_store_for(hass: HomeAssistant, call: ServiceCall) -> tuple[PricingScheduleStore, str]:
    entry_id = _resolve_entry_id(hass, call)
    entry_data = hass.data[DOMAIN][entry_id]
    store = entry_data.get("pricing_store")
    if store is None:
        store = PricingScheduleStore(hass, entry_id)
        entry_data["pricing_store"] = store
    return store, entry_id


def _roi_store_for(hass: HomeAssistant, call: ServiceCall) -> tuple[RoiSettingsStore, str]:
    """Return the ROI store, allowing only an existing retained ROI file."""
    requested = str(call.data.get(ATTR_ENTRY_ID) or "").strip()
    entry_ids = _configured_entry_ids(hass)
    if requested:
        entry_id = requested
    elif len(entry_ids) == 1:
        entry_id = entry_ids[0]
    elif not entry_ids:
        raise HomeAssistantError("No HEROS entry is configured")
    else:
        raise HomeAssistantError("entry_id is required when more than one HEROS entry is configured")
    domain_data = hass.data.setdefault(DOMAIN, {})
    entry_data = domain_data.get(entry_id)
    if not isinstance(entry_data, dict):
        entry_data = {}
        domain_data[entry_id] = entry_data
    store = entry_data.get("roi_store")
    if store is None:
        candidate = RoiSettingsStore(hass, entry_id)
        if not candidate.file.exists() and entry_id not in entry_ids:
            raise HomeAssistantError(f"Unknown HEROS entry_id {entry_id!r}")
        store = candidate
        entry_data["roi_store"] = store
    return store, entry_id
def _policy_charge_store_for(
    hass: HomeAssistant, call: ServiceCall
) -> tuple[PolicyChargeScheduleStore, str]:
    entry_id = _resolve_entry_id(hass, call)
    entry_data = hass.data[DOMAIN][entry_id]
    store = entry_data.get("policy_charge_store")
    if store is None:
        store = PolicyChargeScheduleStore(hass, entry_id)
        entry_data["policy_charge_store"] = store
    return store, entry_id


def _notify_pricing_changed(hass: HomeAssistant, entry_id: str) -> None:
    async_dispatcher_send(hass, signal_pricing_changed(entry_id))


def _notify_policy_charge_changed(hass: HomeAssistant, entry_id: str) -> None:
    async_dispatcher_send(hass, signal_policy_charge_changed(entry_id))


def _policy_charge_scope_payload(hass: HomeAssistant, entry_id: str) -> dict[str, str]:
    entry_data = hass.data.get(DOMAIN, {}).get(entry_id, {})
    scope = entry_data.get("settings_scope")
    if scope is not None and getattr(scope, "aggregate", False):
        return {
            "scope_key": "all",
            "scope_label": "All systems",
            "system_id": "",
            "sys_sn": "All",
        }
    if scope is not None:
        system_id = str(getattr(scope, "effective_system_id", "") or getattr(scope, "system_id", "") or "").strip()
        sys_sn = str(getattr(scope, "settings_sys_sn", "") or getattr(scope, "sys_sn", "") or "").strip()
        label = str(getattr(scope, "label", "") or sys_sn or system_id or "Selected system").strip()
        return {
            "scope_key": system_id or sys_sn or "all",
            "scope_label": label or "Selected system",
            "system_id": system_id,
            "sys_sn": sys_sn or "All",
        }
    manager = entry_data.get("manager")
    system_id = str(getattr(manager, "current_settings_target_id", "") or "").strip()
    sys_sn = str(getattr(manager, "current_settings_target_sys_sn", "") or "").strip()
    if not system_id and not sys_sn:
        return {
            "scope_key": "all",
            "scope_label": "All systems",
            "system_id": "",
            "sys_sn": "All",
        }
    return {
        "scope_key": system_id or sys_sn,
        "scope_label": sys_sn or system_id,
        "system_id": system_id,
        "sys_sn": sys_sn or "All",
    }


def _register_panel_theme_service(hass: HomeAssistant) -> None:
    """Register the panel theme service when older service tables are already loaded."""
    if hass.services.has_service(DOMAIN, SERVICE_SET_PANEL_THEME):
        return

    async def handle_set_panel_theme(call: ServiceCall) -> None:
        entry_id = _resolve_registered_entry_id(hass, call)
        theme = str(call.data.get(CONF_PANEL_THEME) or "").strip()
        if not theme:
            raise HomeAssistantError("panel_theme is required")
        entry = hass.config_entries.async_get_entry(entry_id)
        if entry is None:
            raise HomeAssistantError(f"Unknown entry_id {entry_id!r}")
        hass.config_entries.async_update_entry(
            entry,
            data={
                **entry.data,
                CONF_PANEL_THEME: theme,
            },
        )
        await hass.config_entries.async_reload(entry.entry_id)

    hass.services.async_register(
        DOMAIN,
        SERVICE_SET_PANEL_THEME,
        handle_set_panel_theme,
        schema=vol.Schema({vol.Required(CONF_PANEL_THEME): cv.string, vol.Optional(ATTR_ENTRY_ID): cv.string}),
    )


async def _handle_set_forecast_mapping(hass: HomeAssistant, call: ServiceCall) -> None:
    entry_id = _resolve_entry_id(hass, call)
    entry = hass.config_entries.async_get_entry(entry_id)
    if entry is None:
        raise HomeAssistantError(f"Unknown entry_id {entry_id!r}")
    new_data = {
        **entry.data,
        CONF_FORECAST_PROVIDER: str(call.data.get(CONF_FORECAST_PROVIDER) or "none").strip() or "none",
        CONF_FORECAST_GENERATION_TODAY_ENTITY: str(call.data.get(CONF_FORECAST_GENERATION_TODAY_ENTITY) or "").strip(),
        CONF_FORECAST_GENERATION_TOMORROW_ENTITY: str(call.data.get(CONF_FORECAST_GENERATION_TOMORROW_ENTITY) or "").strip(),
        CONF_FORECAST_GENERATION_THIS_HOUR_ENTITY: str(call.data.get(CONF_FORECAST_GENERATION_THIS_HOUR_ENTITY) or "").strip(),
        CONF_FORECAST_GENERATION_NEXT_HOUR_ENTITY: str(call.data.get(CONF_FORECAST_GENERATION_NEXT_HOUR_ENTITY) or "").strip(),
        CONF_FORECAST_GENERATION_REMAINING_TODAY_ENTITY: str(call.data.get(CONF_FORECAST_GENERATION_REMAINING_TODAY_ENTITY) or "").strip(),
        CONF_FORECAST_POWER_NOW_ENTITY: str(call.data.get(CONF_FORECAST_POWER_NOW_ENTITY) or "").strip(),
        CONF_FORECAST_POWER_IN_1_HOUR_ENTITY: str(call.data.get(CONF_FORECAST_POWER_IN_1_HOUR_ENTITY) or "").strip(),
        CONF_FORECAST_POWER_IN_12_HOURS_ENTITY: str(call.data.get(CONF_FORECAST_POWER_IN_12_HOURS_ENTITY) or "").strip(),
        CONF_FORECAST_POWER_IN_24_HOURS_ENTITY: str(call.data.get(CONF_FORECAST_POWER_IN_24_HOURS_ENTITY) or "").strip(),
        CONF_FORECAST_PEAK_TODAY_ENTITY: str(call.data.get(CONF_FORECAST_PEAK_TODAY_ENTITY) or "").strip(),
        CONF_FORECAST_PEAK_TOMORROW_ENTITY: str(call.data.get(CONF_FORECAST_PEAK_TOMORROW_ENTITY) or "").strip(),
        CONF_SOLAR_FORECAST_ENTITY: str(call.data.get(CONF_SOLAR_FORECAST_ENTITY) or "").strip(),
    }
    hass.config_entries.async_update_entry(entry, data=new_data)
    await hass.config_entries.async_reload(entry.entry_id)


def _register_forecast_mapping_service(hass: HomeAssistant) -> None:
    """Register the forecast mapping persistence service when service tables already exist."""
    if hass.services.has_service(DOMAIN, SERVICE_SET_FORECAST_MAPPING):
        return

    async def handle_set_forecast_mapping(call: ServiceCall) -> None:
        await _handle_set_forecast_mapping(hass, call)

    hass.services.async_register(
        DOMAIN,
        SERVICE_SET_FORECAST_MAPPING,
        handle_set_forecast_mapping,
        schema=vol.Schema({
            vol.Required(CONF_FORECAST_PROVIDER): cv.string,
            vol.Optional(CONF_FORECAST_GENERATION_TODAY_ENTITY): cv.string,
            vol.Optional(CONF_FORECAST_GENERATION_TOMORROW_ENTITY): cv.string,
            vol.Optional(CONF_FORECAST_GENERATION_THIS_HOUR_ENTITY): cv.string,
            vol.Optional(CONF_FORECAST_GENERATION_NEXT_HOUR_ENTITY): cv.string,
            vol.Optional(CONF_FORECAST_GENERATION_REMAINING_TODAY_ENTITY): cv.string,
            vol.Optional(CONF_FORECAST_POWER_NOW_ENTITY): cv.string,
            vol.Optional(CONF_FORECAST_POWER_IN_1_HOUR_ENTITY): cv.string,
            vol.Optional(CONF_FORECAST_POWER_IN_12_HOURS_ENTITY): cv.string,
            vol.Optional(CONF_FORECAST_POWER_IN_24_HOURS_ENTITY): cv.string,
            vol.Optional(CONF_FORECAST_PEAK_TODAY_ENTITY): cv.string,
            vol.Optional(CONF_FORECAST_PEAK_TOMORROW_ENTITY): cv.string,
            vol.Optional(CONF_SOLAR_FORECAST_ENTITY): cv.string,
            vol.Optional(ATTR_ENTRY_ID): cv.string,
        }),
    )


def _forecast_history_service_schema(require_key_fields: bool) -> vol.Schema:
    required = vol.Required if require_key_fields else vol.Optional
    return vol.Schema({
        vol.Optional(CONF_FORECAST_HISTORY_PROVIDER, default="forecast_solar"): cv.string,
        vol.Optional(CONF_FORECAST_HISTORY_API_KEY): cv.string,
        required(CONF_FORECAST_HISTORY_LATITUDE): vol.Coerce(float),
        required(CONF_FORECAST_HISTORY_LONGITUDE): vol.Coerce(float),
        required(CONF_FORECAST_HISTORY_DECLINATION): vol.Coerce(float),
        required(CONF_FORECAST_HISTORY_AZIMUTH): vol.Coerce(float),
        required(CONF_FORECAST_HISTORY_KWP): vol.Coerce(float),
        vol.Optional(CONF_FORECAST_HISTORY_DAMPING): vol.Coerce(float),
        vol.Optional(CONF_FORECAST_HISTORY_HORIZON): cv.string,
        vol.Optional(ATTR_ENTRY_ID): cv.string,
    })


def _forecast_history_payload_from_call(entry: ConfigEntry, call: ServiceCall) -> dict[str, Any]:
    payload = {
        **entry.data,
        **{
            key: call.data[key]
            for key in (
                CONF_FORECAST_HISTORY_PROVIDER,
                CONF_FORECAST_HISTORY_API_KEY,
                CONF_FORECAST_HISTORY_LATITUDE,
                CONF_FORECAST_HISTORY_LONGITUDE,
                CONF_FORECAST_HISTORY_DECLINATION,
                CONF_FORECAST_HISTORY_AZIMUTH,
                CONF_FORECAST_HISTORY_KWP,
                CONF_FORECAST_HISTORY_DAMPING,
                CONF_FORECAST_HISTORY_HORIZON,
            )
            if key in call.data
        },
    }
    return payload


async def _handle_set_forecast_history_source(hass: HomeAssistant, call: ServiceCall) -> None:
    entry_id = _resolve_entry_id(hass, call)
    entry = hass.config_entries.async_get_entry(entry_id)
    if entry is None:
        raise HomeAssistantError(f"Unknown entry_id {entry_id!r}")
    payload = _forecast_history_payload_from_call(entry, call)
    try:
        source = forecast_history_source_from_config(payload)
    except (KeyError, TypeError, ValueError) as err:
        raise HomeAssistantError(f"Forecast history source is incomplete: {err}") from err
    new_data = {
        **entry.data,
        CONF_FORECAST_HISTORY_PROVIDER: source.provider,
        CONF_FORECAST_HISTORY_API_KEY: source.api_key,
        CONF_FORECAST_HISTORY_LATITUDE: source.latitude,
        CONF_FORECAST_HISTORY_LONGITUDE: source.longitude,
        CONF_FORECAST_HISTORY_DECLINATION: source.declination,
        CONF_FORECAST_HISTORY_AZIMUTH: source.azimuth,
        CONF_FORECAST_HISTORY_KWP: source.kwp,
        CONF_FORECAST_HISTORY_DAMPING: "" if source.damping is None else source.damping,
        CONF_FORECAST_HISTORY_HORIZON: source.horizon,
    }
    hass.config_entries.async_update_entry(entry, data=new_data)
    if entry_id in hass.data.get(DOMAIN, {}):
        hass.data[DOMAIN][entry_id]["config"] = dict(new_data)
    await hass.config_entries.async_reload(entry.entry_id)


async def _handle_test_forecast_history_source(hass: HomeAssistant, call: ServiceCall) -> None:
    entry_id = _resolve_entry_id(hass, call)
    entry = hass.config_entries.async_get_entry(entry_id)
    if entry is None:
        raise HomeAssistantError(f"Unknown entry_id {entry_id!r}")
    payload = _forecast_history_payload_from_call(entry, call)
    try:
        source = forecast_history_source_from_config(payload)
        result = await async_test_forecast_history_source(hass, source)
    except (KeyError, TypeError, ValueError) as err:
        raise HomeAssistantError(f"Forecast history source is incomplete: {err}") from err
    except Exception as err:  # pragma: no cover - HA surfaces the provider error.
        raise HomeAssistantError(f"Forecast history source test failed: {err}") from err

    status = "successful" if result["ok"] else "failed"
    counts = result.get("sample_counts") or {}
    notify_create(
        hass,
        (
            f"Forecast.Solar historic-average test {status}.\n\n"
            f"HTTP status: {result.get('status')}\n"
            f"Message: {result.get('message_text') or result.get('message_type') or 'n/a'}\n"
            f"Samples: watts={counts.get('watts', 0)}, watt_hours={counts.get('watt_hours', 0)}, "
            f"watt_hours_day={counts.get('watt_hours_day', 0)}"
        ),
        title="HEROS Forecast History Test",
        notification_id="heros_forecast_history_test",
    )


def _register_forecast_history_services(hass: HomeAssistant) -> None:
    """Register Forecast.Solar historic-average settings and test services."""
    if not hass.services.has_service(DOMAIN, SERVICE_SET_FORECAST_HISTORY_SOURCE):
        hass.services.async_register(
            DOMAIN,
            SERVICE_SET_FORECAST_HISTORY_SOURCE,
            _handle_set_forecast_history_source,
            schema=_forecast_history_service_schema(require_key_fields=True),
        )
    if not hass.services.has_service(DOMAIN, SERVICE_TEST_FORECAST_HISTORY_SOURCE):
        hass.services.async_register(
            DOMAIN,
            SERVICE_TEST_FORECAST_HISTORY_SOURCE,
            _handle_test_forecast_history_source,
            schema=_forecast_history_service_schema(require_key_fields=False),
        )


async def _handle_set_battery_mapping(hass: HomeAssistant, call: ServiceCall) -> None:
    entry_id = _resolve_entry_id(hass, call)
    entry = hass.config_entries.async_get_entry(entry_id)
    if entry is None:
        raise HomeAssistantError(f"Unknown entry_id {entry_id!r}")
    new_data = {
        **entry.data,
        CONF_BATTERY_PROVIDER: str(call.data.get(CONF_BATTERY_PROVIDER) or "bytewatt_web").strip() or "bytewatt_web",
        CONF_BATTERY_PERCENTAGE_ENTITY: str(call.data.get(CONF_BATTERY_PERCENTAGE_ENTITY) or "").strip(),
        CONF_BATTERY_POWER_ENTITY: str(call.data.get(CONF_BATTERY_POWER_ENTITY) or "").strip(),
        CONF_BATTERY_TEMPERATURE_ENTITY: str(call.data.get(CONF_BATTERY_TEMPERATURE_ENTITY) or "").strip(),
        CONF_BATTERY_VOLTAGE_ENTITY: str(call.data.get(CONF_BATTERY_VOLTAGE_ENTITY) or "").strip(),
        CONF_BATTERY_CURRENT_ENTITY: str(call.data.get(CONF_BATTERY_CURRENT_ENTITY) or "").strip(),
        CONF_BATTERY_CYCLES_ENTITY: str(call.data.get(CONF_BATTERY_CYCLES_ENTITY) or "").strip(),
        CONF_BATTERY_STATE_OF_HEALTH_ENTITY: str(call.data.get(CONF_BATTERY_STATE_OF_HEALTH_ENTITY) or "").strip(),
        CONF_BATTERY_USABLE_CAPACITY_ENTITY: str(call.data.get(CONF_BATTERY_USABLE_CAPACITY_ENTITY) or "").strip(),
        CONF_BATTERY_REMAINING_CAPACITY_ENTITY: str(call.data.get(CONF_BATTERY_REMAINING_CAPACITY_ENTITY) or "").strip(),
        CONF_BATTERY_STATE_OF_HEALTH_PERCENT_ENTITY: str(call.data.get(CONF_BATTERY_STATE_OF_HEALTH_PERCENT_ENTITY) or "").strip(),
        CONF_BATTERY_WEAR_COST_ENTITY: str(call.data.get(CONF_BATTERY_WEAR_COST_ENTITY) or "").strip(),
        CONF_TOTAL_BATTERY_CHARGE_ENTITY: str(call.data.get(CONF_TOTAL_BATTERY_CHARGE_ENTITY) or "").strip(),
        CONF_TOTAL_BATTERY_DISCHARGE_ENTITY: str(call.data.get(CONF_TOTAL_BATTERY_DISCHARGE_ENTITY) or "").strip(),
        CONF_PV_CHARGING_BATTERY_ENTITY: str(call.data.get(CONF_PV_CHARGING_BATTERY_ENTITY) or "").strip(),
        CONF_GRID_BATTERY_CHARGE_ENTITY: str(call.data.get(CONF_GRID_BATTERY_CHARGE_ENTITY) or "").strip(),
        CONF_BATTERY_CHARGED_TODAY_ENTITY: str(call.data.get(CONF_BATTERY_CHARGED_TODAY_ENTITY) or "").strip(),
        CONF_BATTERY_DISCHARGED_TODAY_ENTITY: str(call.data.get(CONF_BATTERY_DISCHARGED_TODAY_ENTITY) or "").strip(),
    }
    hass.config_entries.async_update_entry(entry, data=new_data)
    await hass.config_entries.async_reload(entry.entry_id)


def _register_battery_mapping_service(hass: HomeAssistant) -> None:
    if hass.services.has_service(DOMAIN, SERVICE_SET_BATTERY_MAPPING):
        return

    async def handle_set_battery_mapping(call: ServiceCall) -> None:
        await _handle_set_battery_mapping(hass, call)

    hass.services.async_register(
        DOMAIN,
        SERVICE_SET_BATTERY_MAPPING,
        handle_set_battery_mapping,
        schema=vol.Schema({
            vol.Required(CONF_BATTERY_PROVIDER): cv.string,
            vol.Optional(CONF_BATTERY_PERCENTAGE_ENTITY): cv.string,
            vol.Optional(CONF_BATTERY_POWER_ENTITY): cv.string,
            vol.Optional(CONF_BATTERY_TEMPERATURE_ENTITY): cv.string,
            vol.Optional(CONF_BATTERY_VOLTAGE_ENTITY): cv.string,
            vol.Optional(CONF_BATTERY_CURRENT_ENTITY): cv.string,
            vol.Optional(CONF_BATTERY_CYCLES_ENTITY): cv.string,
            vol.Optional(CONF_BATTERY_STATE_OF_HEALTH_ENTITY): cv.string,
            vol.Optional(CONF_BATTERY_USABLE_CAPACITY_ENTITY): cv.string,
            vol.Optional(CONF_BATTERY_REMAINING_CAPACITY_ENTITY): cv.string,
            vol.Optional(CONF_BATTERY_STATE_OF_HEALTH_PERCENT_ENTITY): cv.string,
            vol.Optional(CONF_BATTERY_WEAR_COST_ENTITY): cv.string,
            vol.Optional(CONF_TOTAL_BATTERY_CHARGE_ENTITY): cv.string,
            vol.Optional(CONF_TOTAL_BATTERY_DISCHARGE_ENTITY): cv.string,
            vol.Optional(CONF_PV_CHARGING_BATTERY_ENTITY): cv.string,
            vol.Optional(CONF_GRID_BATTERY_CHARGE_ENTITY): cv.string,
            vol.Optional(CONF_BATTERY_CHARGED_TODAY_ENTITY): cv.string,
            vol.Optional(CONF_BATTERY_DISCHARGED_TODAY_ENTITY): cv.string,
            vol.Optional(ATTR_ENTRY_ID): cv.string,
        }),
    )


async def _handle_set_hero_mapping(hass: HomeAssistant, call: ServiceCall) -> None:
    entry_id = _resolve_entry_id(hass, call)
    entry = hass.config_entries.async_get_entry(entry_id)
    if entry is None:
        raise HomeAssistantError(f"Unknown entry_id {entry_id!r}")
    new_data = {
        **entry.data,
        CONF_BATTERY_HERO_MAPPING: str(call.data.get(CONF_BATTERY_HERO_MAPPING) or "{}").strip() or "{}",
        CONF_SOLAR_HERO_MAPPING: str(call.data.get(CONF_SOLAR_HERO_MAPPING) or "{}").strip() or "{}",
    }
    if entry_id in hass.data.get(DOMAIN, {}):
        hass.data[DOMAIN][entry_id]["config"] = dict(new_data)
        hass.data[DOMAIN][entry_id]["options"] = dict(entry.options or {})
    hass.config_entries.async_update_entry(entry, data=new_data)
    await hass.config_entries.async_reload(entry.entry_id)


def _register_hero_mapping_service(hass: HomeAssistant) -> None:
    if hass.services.has_service(DOMAIN, SERVICE_SET_HERO_MAPPING):
        return

    async def handle_set_hero_mapping(call: ServiceCall) -> None:
        await _handle_set_hero_mapping(hass, call)

    hass.services.async_register(
        DOMAIN,
        SERVICE_SET_HERO_MAPPING,
        handle_set_hero_mapping,
        schema=vol.Schema({
            vol.Optional(CONF_BATTERY_HERO_MAPPING): cv.string,
            vol.Optional(CONF_SOLAR_HERO_MAPPING): cv.string,
            vol.Optional(ATTR_ENTRY_ID): cv.string,
        }),
    )


async def _submit_battery_service(
    hass: HomeAssistant, call: ServiceCall, **fields: Any
) -> bool:
    """Service-call entry point: validate + PUT one or more battery fields.

    Uses submit_battery_one_shot so the service does NOT touch the user's
    UI-staged pending changes. Service-call fire-and-forget UX is preserved
    while keeping the Submit-button flow's pending dict isolated.
    """
    manager = _manager_for(hass, call)
    result = await manager.submit_battery_one_shot(fields)
    if not result.battery_attempted:
        return True
    if not result.battery_ok:
        detail = result.battery_error or "see logs for details"
        raise HomeAssistantError(f"Battery settings update failed: {detail}")
    return True


def _register_history_service(hass: HomeAssistant) -> None:
    """Register report-history download service even when core services already exist."""
    async def handle(call: ServiceCall) -> None:
        target_entry = call.data.get(ATTR_ENTRY_ID)
        scope_key = str(call.data.get("scope_key") or "all").strip() or "all"
        start_date = str(call.data.get("start_date") or "").strip()
        end_date = str(call.data.get("end_date") or "").strip()
        force = bool(call.data.get("force", False))
        action = str(call.data.get("action") or ("refresh_range" if force else "download_missing"))
        if not start_date or not end_date:
            raise HomeAssistantError("start_date and end_date are required")
        target_entry_ids = [
            entry_id for entry_id, entry_data in hass.data[DOMAIN].items()
            if isinstance(entry_data, dict) and entry_data.get("coordinator")
            and (not target_entry or entry_id == target_entry)
        ]
        if not target_entry_ids:
            raise HomeAssistantError("No HEROS entries are loaded")
        for entry_id in target_entry_ids:
            await _launch_archive_service_job(
                hass, entry_id, scope_key, start_date, end_date, force, action,
            )

    schema = vol.Schema({
        vol.Required("scope_key"): cv.string,
        vol.Required("start_date"): cv.string,
        vol.Required("end_date"): cv.string,
        vol.Optional("force", default=False): cv.boolean,
        vol.Optional("action"): cv.string,
        vol.Optional(ATTR_ENTRY_ID): cv.string,
    })
    hass.services.async_register(DOMAIN, "ensure_report_history", handle, schema=schema)

def _register_services(hass: HomeAssistant) -> None:
    """Register all domain-level services."""

    # ---------- Battery: single-field convenience services ----------

    async def handle_set_discharge_time(call: ServiceCall) -> None:
        await _submit_battery_service(
            hass, call, discharge_end_time=call.data.get(ATTR_END_DISCHARGE),
        )

    async def handle_set_discharge_start_time(call: ServiceCall) -> None:
        await _submit_battery_service(
            hass, call, discharge_start_time=call.data.get(ATTR_START_DISCHARGE),
        )

    async def handle_set_charge_start_time(call: ServiceCall) -> None:
        await _submit_battery_service(
            hass, call, charge_start_time=call.data.get(ATTR_START_CHARGE),
        )

    async def handle_set_charge_end_time(call: ServiceCall) -> None:
        await _submit_battery_service(
            hass, call, charge_end_time=call.data.get(ATTR_END_CHARGE),
        )

    async def handle_set_minimum_soc(call: ServiceCall) -> None:
        await _submit_battery_service(
            hass, call, minimum_soc=call.data.get(ATTR_MINIMUM_SOC),
        )

    async def handle_set_charge_cap(call: ServiceCall) -> None:
        await _submit_battery_service(
            hass, call, charge_cap=call.data.get(ATTR_CHARGE_CAP),
        )

    async def handle_update_battery_settings(call: ServiceCall) -> None:
        await _submit_battery_service(
            hass, call,
            discharge_start_time=call.data.get(ATTR_START_DISCHARGE),
            discharge_end_time=call.data.get(ATTR_END_DISCHARGE),
            charge_start_time=call.data.get(ATTR_START_CHARGE),
            charge_end_time=call.data.get(ATTR_END_CHARGE),
            minimum_soc=call.data.get(ATTR_MINIMUM_SOC),
            charge_cap=call.data.get(ATTR_CHARGE_CAP),
        )

    async def handle_start_force_charge(call: ServiceCall) -> None:
        manager = _manager_for(hass, call)
        policy_store, entry_id = _policy_charge_store_for(hass, call)
        scope_payload = _policy_charge_scope_payload(hass, entry_id)
        charge_cap = call.data.get(ATTR_CHARGE_CAP, 100)
        original_system_id = getattr(manager._client, "host_system_id", "") or ""  # noqa: SLF001
        original_sys_sn = getattr(manager._client, "host_sys_sn", "") or ""  # noqa: SLF001
        manager._client.host_system_id = scope_payload["system_id"]  # noqa: SLF001
        manager._client.host_sys_sn = "" if scope_payload["scope_key"] == "all" else scope_payload["sys_sn"]  # noqa: SLF001
        try:
            result = await manager.start_force_charge_with_feedback(int(charge_cap))
        finally:
            manager._client.host_system_id = original_system_id  # noqa: SLF001
            manager._client.host_sys_sn = original_sys_sn  # noqa: SLF001
        ok = bool(result.get("ok"))
        if not ok:
            detail = str(result.get("message") or "Force charge request failed")
            await policy_store.async_record_feedback(
                scope_key=scope_payload["scope_key"],
                action="start_force_charge",
                ok=False,
                message=detail,
                charging_now=False,
            )
            _notify_policy_charge_changed(hass, entry_id)
            raise HomeAssistantError(detail)
        await policy_store.async_record_feedback(
            scope_key=scope_payload["scope_key"],
            action="start_force_charge",
            ok=True,
            message=str(result.get("message") or "Force charge started"),
            charging_now=True,
        )
        _notify_policy_charge_changed(hass, entry_id)
        coordinator = hass.data[DOMAIN][entry_id].get("coordinator")
        if coordinator:
            await coordinator.async_request_refresh()

    async def handle_stop_force_charge(call: ServiceCall) -> None:
        manager = _manager_for(hass, call)
        policy_store, entry_id = _policy_charge_store_for(hass, call)
        scope_payload = _policy_charge_scope_payload(hass, entry_id)
        original_system_id = getattr(manager._client, "host_system_id", "") or ""  # noqa: SLF001
        original_sys_sn = getattr(manager._client, "host_sys_sn", "") or ""  # noqa: SLF001
        manager._client.host_system_id = scope_payload["system_id"]  # noqa: SLF001
        manager._client.host_sys_sn = "" if scope_payload["scope_key"] == "all" else scope_payload["sys_sn"]  # noqa: SLF001
        try:
            result = await manager.stop_force_charge_with_feedback()
        finally:
            manager._client.host_system_id = original_system_id  # noqa: SLF001
            manager._client.host_sys_sn = original_sys_sn  # noqa: SLF001
        ok = bool(result.get("ok"))
        if not ok:
            detail = str(result.get("message") or "Stop charge request failed")
            await policy_store.async_record_feedback(
                scope_key=scope_payload["scope_key"],
                action="stop_force_charge",
                ok=False,
                message=detail,
                charging_now=True,
            )
            _notify_policy_charge_changed(hass, entry_id)
            raise HomeAssistantError(detail)
        await policy_store.async_record_feedback(
            scope_key=scope_payload["scope_key"],
            action="stop_force_charge",
            ok=True,
            message=str(result.get("message") or "Force charge stopped"),
            charging_now=False,
        )
        _notify_policy_charge_changed(hass, entry_id)
        coordinator = hass.data[DOMAIN][entry_id].get("coordinator")
        if coordinator:
            await coordinator.async_request_refresh()

    # ---------- Grid feed-in ----------

    async def handle_set_grid_feedin_enabled(call: ServiceCall) -> None:
        manager = _manager_for(hass, call)
        try:
            manager.stage_feedin("enabled", call.data[ATTR_FEEDIN_ENABLED])
        except SettingsValidationError as ex:
            raise HomeAssistantError(str(ex)) from ex
        result = await manager.submit()
        if not result.feedin_ok:
            detail = result.feedin_error or "see logs for details"
            raise HomeAssistantError(f"Grid feed-in enable update failed: {detail}")

    async def handle_set_grid_feedin_cutoff_soc(call: ServiceCall) -> None:
        manager = _manager_for(hass, call)
        try:
            manager.stage_feedin("cutoff_soc", call.data[ATTR_FEEDIN_CUTOFF_SOC])
        except SettingsValidationError as ex:
            raise HomeAssistantError(str(ex)) from ex
        result = await manager.submit()
        if not result.feedin_ok:
            detail = result.feedin_error or "see logs for details"
            raise HomeAssistantError(f"Grid feed-in cutoff SOC update failed: {detail}")

    async def handle_update_grid_feedin_slot(call: ServiceCall) -> None:
        slot_1based = call.data[ATTR_FEEDIN_SLOT]
        slot_index = int(slot_1based) - 1
        start = call.data.get(ATTR_FEEDIN_START)
        end = call.data.get(ATTR_FEEDIN_END)
        power = call.data.get(ATTR_FEEDIN_POWER)
        if start is None and end is None and power is None:
            _LOGGER.debug("update_grid_feedin_slot called with no fields — nothing to do")
            return
        manager = _manager_for(hass, call)
        try:
            if start is not None:
                manager.stage_feedin_slot(slot_index, "start", start)
            if end is not None:
                manager.stage_feedin_slot(slot_index, "end", end)
            if power is not None:
                manager.stage_feedin_slot(slot_index, "power", power)
        except SettingsValidationError as ex:
            raise HomeAssistantError(str(ex)) from ex
        result = await manager.submit()
        if not result.feedin_ok:
            detail = result.feedin_error or "see logs for details"
            raise HomeAssistantError(f"Grid feed-in slot update failed: {detail}")

    # ---------- Maintenance ----------

    async def handle_force_reconnect(call: ServiceCall) -> None:
        _LOGGER.warning("Manual reconnect triggered for ByteWatt integration")
        target_entry = call.data.get(ATTR_ENTRY_ID)
        reconnected = False
        for entry_id, entry_data in hass.data[DOMAIN].items():
            if target_entry and entry_id != target_entry:
                continue
            coordinator = entry_data.get("coordinator")
            if not coordinator:
                continue
            try:
                await coordinator._perform_recovery()
                reconnected = True
                _LOGGER.info("Recovery completed for entry %s", entry_id)
            except Exception as err:  # noqa: BLE001 — surface in notification
                _LOGGER.error("Failed to recover entry %s: %s", entry_id, err)
        if not reconnected:
            _LOGGER.error("No active ByteWatt integrations found to reconnect")

    async def handle_health_check(call: ServiceCall) -> None:
        results = {}
        target_entry = call.data.get(ATTR_ENTRY_ID)
        for entry_id, entry_data in hass.data[DOMAIN].items():
            if target_entry and entry_id != target_entry:
                continue
            coordinator = entry_data.get("coordinator")
            if coordinator:
                results[entry_id] = await coordinator.run_health_check()
        if not results:
            _LOGGER.error("No ByteWatt integrations found for health check")
            return
        summary_lines = []
        for entry_id, result in results.items():
            status = result.get("connection_status", "unknown")
            auth_ok = result.get("authentication", {}).get("success", False)
            api_ok = all(c.get("success", False) for c in result.get("api_checks", {}).values())
            summary_lines.append(
                f"Integration {entry_id}: {status} — "
                f"Authentication: {'OK' if auth_ok else 'FAIL'}, "
                f"API: {'OK' if api_ok else 'FAIL'}"
            )
        try:
            notify_create(
                hass,
                "\n".join(summary_lines),
                title="HEROS Health Check Results",
                notification_id="bytewatt_health_check",
            )
        except (AttributeError, TypeError) as ex:
            _LOGGER.error("Could not create health check notification: %s", ex)

    async def handle_toggle_diagnostics(call: ServiceCall) -> None:
        enable = call.data.get("enable")
        target_entry = call.data.get(ATTR_ENTRY_ID)
        results = {}
        for entry_id, entry_data in hass.data[DOMAIN].items():
            if target_entry and entry_id != target_entry:
                continue
            coordinator = entry_data.get("coordinator")
            if coordinator:
                results[entry_id] = coordinator.toggle_diagnostics_mode(enable)
        if results:
            enabled_now = list(results.values())[0].get("diagnostics_mode", False)
            try:
                notify_create(
                    hass,
                    f"Diagnostics mode: {'enabled' if enabled_now else 'disabled'}",
                    title="HEROS Diagnostics",
                    notification_id="bytewatt_diagnostics",
                )
            except (AttributeError, TypeError) as ex:
                _LOGGER.error("Could not create diagnostics notification: %s", ex)
        else:
            _LOGGER.error("No ByteWatt integrations found to toggle diagnostics")

    async def handle_set_panel_theme(call: ServiceCall) -> None:
        entry_id = _resolve_registered_entry_id(hass, call)
        theme = str(call.data.get(CONF_PANEL_THEME) or "").strip()
        if not theme:
            raise HomeAssistantError("panel_theme is required")
        entry = hass.config_entries.async_get_entry(entry_id)
        if entry is None:
            raise HomeAssistantError(f"Unknown entry_id {entry_id!r}")
        hass.config_entries.async_update_entry(
            entry,
            data={
                **entry.data,
                CONF_PANEL_THEME: theme,
            },
        )
        await hass.config_entries.async_reload(entry.entry_id)

    async def handle_ensure_report_history(call: ServiceCall) -> None:
        target_entry = call.data.get(ATTR_ENTRY_ID)
        scope_key = str(call.data.get("scope_key") or "all").strip() or "all"
        start_date = str(call.data.get("start_date") or "").strip()
        end_date = str(call.data.get("end_date") or "").strip()
        force = bool(call.data.get("force", False))
        action = str(call.data.get("action") or ("refresh_range" if force else "download_missing"))
        if not start_date or not end_date:
            raise HomeAssistantError("start_date and end_date are required")
        target_entry_ids = [
            entry_id
            for entry_id, entry_data in hass.data[DOMAIN].items()
            if isinstance(entry_data, dict) and entry_data.get("coordinator")
            and (not target_entry or entry_id == target_entry)
        ]
        if not target_entry_ids:
            raise HomeAssistantError("No HEROS entries are loaded")

        for entry_id in target_entry_ids:
            await _launch_archive_service_job(
                hass, entry_id, scope_key, start_date, end_date, force, action,
            )

    async def handle_pricing_upsert_rule(call: ServiceCall) -> None:
        store, entry_id = _pricing_store_for(hass, call)
        rule = PricingRule.from_dict({
            "rule_id": call.data.get(ATTR_RULE_ID),
            "effective_date": call.data.get(ATTR_EFFECTIVE_DATE),
            "effective_end_date": call.data.get(ATTR_EFFECTIVE_END_DATE),
            "start_time": call.data.get(ATTR_EFFECTIVE_TIME) or "00:00",
            "end_time": call.data.get(ATTR_EFFECTIVE_END_TIME) or "",
            "pricing_type": call.data.get(ATTR_PRICING_TYPE) or "fixed",
            "provider": call.data.get(ATTR_PROVIDER) or "",
            "label": call.data.get(ATTR_LABEL) or "",
            "import_rate": call.data.get(ATTR_IMPORT_RATE),
            "export_rate": call.data.get(ATTR_EXPORT_RATE),
            "supply_charge": call.data.get(ATTR_SUPPLY_CHARGE),
            "controlled_load_1": call.data.get(ATTR_CONTROLLED_LOAD_1),
            "controlled_load_2": call.data.get(ATTR_CONTROLLED_LOAD_2),
            "additional_charge": call.data.get(ATTR_ADDITIONAL_CHARGE),
            "holiday_only": call.data.get(ATTR_HOLIDAY_ONLY, False),
            "days_of_week": call.data.get(ATTR_DAYS_OF_WEEK) or [],
            "notes": call.data.get(ATTR_NOTES) or "",
            "metadata": {
                "region": call.data.get(ATTR_REGION) or "",
                "holiday_source": call.data.get(ATTR_HOLIDAY_SOURCE) or "",
            },
        })
        await store.async_upsert_rule(rule)
        _notify_pricing_changed(hass, entry_id)

    async def handle_pricing_remove_rule(call: ServiceCall) -> None:
        store, entry_id = _pricing_store_for(hass, call)
        rule_id = str(call.data.get(ATTR_RULE_ID) or "").strip()
        if not rule_id:
            raise HomeAssistantError("rule_id is required")
        await store.async_remove_rule(rule_id)
        _notify_pricing_changed(hass, entry_id)

    async def handle_roi_save_settings(call: ServiceCall) -> None:
        store, _ = _roi_store_for(hass, call)
        existing = await store.async_settings()
        await store.async_save(RoiSettings(
            solar_installation_cost=call.data.get(ATTR_SOLAR_INSTALLATION_COST, existing.solar_installation_cost),
            battery_installation_cost=call.data.get(ATTR_BATTERY_INSTALLATION_COST, existing.battery_installation_cost),
            currency=call.data.get(ATTR_CURRENCY, existing.currency),
            repayments=existing.repayments,
            vpp_rates=existing.vpp_rates,
            installation_costs=existing.installation_costs,
        ))

    async def handle_roi_upsert_repayment(call: ServiceCall) -> None:
        store, _ = _roi_store_for(hass, call)
        await store.async_upsert_repayment(RepaymentScheduleEntry(
            entry_id=call.data.get(ATTR_REPAYMENT_ID) or "",
            effective_start_date=call.data.get(ATTR_EFFECTIVE_START_DATE),
            effective_end_date=call.data.get("effective_end_date"),
            description=call.data.get("description") or "",
            amount=call.data.get(ATTR_REPAYMENT_AMOUNT),
            frequency=call.data.get(ATTR_REPAYMENT_FREQUENCY) or "weekly",
            repayment_period=call.data.get("repayment_period") or "",
            is_recurring=call.data.get("is_recurring", True),
            notes=call.data.get(ATTR_NOTES) or "",
        ))

    async def handle_roi_remove_repayment(call: ServiceCall) -> None:
        store, _ = _roi_store_for(hass, call)
        await store.async_remove_repayment(str(call.data.get(ATTR_REPAYMENT_ID) or ""))

    async def handle_roi_upsert_vpp_rate(call: ServiceCall) -> None:
        store, _ = _roi_store_for(hass, call)
        await store.async_upsert_vpp_rate(VppRateEntry(
            entry_id=call.data.get(ATTR_VPP_RATE_ID) or "",
            provider=call.data.get(ATTR_PROVIDER),
            effective_start_date=call.data.get(ATTR_EFFECTIVE_START_DATE),
            cents_per_kwh=call.data.get(ATTR_VPP_CENTS_PER_KWH),
        ))

    async def handle_roi_remove_vpp_rate(call: ServiceCall) -> None:
        store, _ = _roi_store_for(hass, call)
        await store.async_remove_vpp_rate(str(call.data.get(ATTR_VPP_RATE_ID) or ""))

    async def handle_roi_upsert_installation_cost(call: ServiceCall) -> None:
        store, _ = _roi_store_for(hass, call)
        await store.async_upsert_installation_cost(InstallationCostEntry(
            entry_id=call.data.get(ATTR_INSTALLATION_COST_ID) or "",
            effective_start_date=call.data.get(ATTR_EFFECTIVE_START_DATE),
            description=call.data.get(ATTR_INSTALLATION_DESCRIPTION),
            amount=call.data.get(ATTR_INSTALLATION_AMOUNT),
        ))

    async def handle_roi_remove_installation_cost(call: ServiceCall) -> None:
        store, _ = _roi_store_for(hass, call)
        await store.async_remove_installation_cost(str(call.data.get(ATTR_INSTALLATION_COST_ID) or ""))
    async def handle_pricing_upsert_group(call: ServiceCall) -> None:
        store, entry_id = _pricing_store_for(hass, call)
        try:
            group = PricingRateGroup.from_dict({
                "group_id": call.data.get(ATTR_GROUP_ID),
                "label": call.data.get(ATTR_LABEL) or "",
                "provider": call.data.get(ATTR_PROVIDER) or "",
                "plan_name": call.data.get(ATTR_PLAN_NAME) or "",
                "effective_start_date": call.data.get(ATTR_EFFECTIVE_START_DATE),
                "pricing_type": call.data.get(ATTR_PRICING_TYPE) or "fixed",
                "daily_connection_charge": call.data.get(ATTR_DAILY_CONNECTION_CHARGE),
                "subscription_fee": call.data.get("subscription_fee"),
                "subscription_period": call.data.get("subscription_period") or "monthly",
                "dynamic_import_price_entity": call.data.get(ATTR_DYNAMIC_IMPORT_PRICE_ENTITY) or "",
                "dynamic_next_import_price_entity": call.data.get(ATTR_DYNAMIC_NEXT_IMPORT_PRICE_ENTITY) or "",
                "dynamic_export_price_entity": call.data.get(ATTR_DYNAMIC_EXPORT_PRICE_ENTITY) or "",
                "other_charges": call.data.get(ATTR_OTHER_CHARGES) or "",
                "notes": call.data.get(ATTR_NOTES) or "",
            })
        except ValueError as err:
            raise HomeAssistantError(str(err)) from err
        try:
            await store.async_upsert_group(group)
        except ValueError as err:
            raise HomeAssistantError(str(err)) from err
        _notify_pricing_changed(hass, entry_id)

    async def handle_pricing_remove_group(call: ServiceCall) -> None:
        store, entry_id = _pricing_store_for(hass, call)
        group_id = str(call.data.get(ATTR_GROUP_ID) or "").strip()
        if not group_id:
            raise HomeAssistantError("group_id is required")
        await store.async_remove_group(group_id)
        _notify_pricing_changed(hass, entry_id)

    async def handle_pricing_upsert_record(call: ServiceCall) -> None:
        store, entry_id = _pricing_store_for(hass, call)
        group_id = str(call.data.get(ATTR_GROUP_ID) or "").strip()
        if not group_id:
            raise HomeAssistantError("group_id is required")
        day_types = call.data.get(ATTR_DAY_TYPES) or []
        if isinstance(day_types, str):
            day_types = [item.strip() for item in day_types.split(",") if item.strip()]
        sell_tiers = {}
        if call.data.get(ATTR_EXPORT_TIER_1_LIMIT) is not None:
            sell_tiers["tier_1_limit_kwh"] = call.data.get(ATTR_EXPORT_TIER_1_LIMIT)
        if call.data.get(ATTR_EXPORT_TIER_1_RATE) is not None:
            sell_tiers["tier_1_rate"] = call.data.get(ATTR_EXPORT_TIER_1_RATE)
        if call.data.get(ATTR_EXPORT_TIER_2_RATE) is not None:
            sell_tiers["tier_2_rate"] = call.data.get(ATTR_EXPORT_TIER_2_RATE)
        try:
            record = PricingRateRecord.from_dict({
                "record_id": call.data.get(ATTR_RECORD_ID),
                "record_type": call.data.get(ATTR_RECORD_TYPE) or "buy",
                "label": call.data.get(ATTR_LABEL) or "",
                "day_types": day_types,
                "start_time": call.data.get(ATTR_EFFECTIVE_TIME) or "00:00",
                "end_time": call.data.get(ATTR_EFFECTIVE_END_TIME) or "23:59",
                "import_rate": call.data.get(ATTR_IMPORT_RATE),
                "export_rate": call.data.get(ATTR_EXPORT_RATE) if call.data.get(ATTR_EXPORT_RATE) is not None else call.data.get(ATTR_EXPORT_TIER_1_RATE),
                "controlled_load_rate": call.data.get(ATTR_CONTROLLED_LOAD_RATE),
                "other_charges": call.data.get(ATTR_OTHER_CHARGES) or "",
                "notes": call.data.get(ATTR_NOTES) or "",
                "metadata": {"sell_tiers": sell_tiers} if sell_tiers else {},
            })
        except ValueError as err:
            raise HomeAssistantError(str(err)) from err
        try:
            await store.async_upsert_record(group_id=group_id, record=record)
        except ValueError as err:
            raise HomeAssistantError(str(err)) from err
        _notify_pricing_changed(hass, entry_id)

    async def handle_pricing_remove_record(call: ServiceCall) -> None:
        store, entry_id = _pricing_store_for(hass, call)
        group_id = str(call.data.get(ATTR_GROUP_ID) or "").strip()
        record_id = str(call.data.get(ATTR_RECORD_ID) or "").strip()
        if not group_id:
            raise HomeAssistantError("group_id is required")
        if not record_id:
            raise HomeAssistantError("record_id is required")
        await store.async_remove_record(group_id=group_id, record_id=record_id)
        _notify_pricing_changed(hass, entry_id)

    async def handle_pricing_set_holidays(call: ServiceCall) -> None:
        store, entry_id = _pricing_store_for(hass, call)
        holiday_dates = call.data.get(ATTR_HOLIDAY_DATES) or []
        if isinstance(holiday_dates, str):
            holiday_dates = [item.strip() for item in holiday_dates.split(",") if item.strip()]
        await store.async_set_holidays(
            holiday_dates=list(holiday_dates),
            holiday_source=str(call.data.get(ATTR_HOLIDAY_SOURCE) or ""),
            region=str(call.data.get(ATTR_REGION) or ""),
        )
        _notify_pricing_changed(hass, entry_id)

    async def handle_policy_charge_save(call: ServiceCall) -> None:
        store, entry_id = _policy_charge_store_for(hass, call)
        scope_payload = _policy_charge_scope_payload(hass, entry_id)
        rows = call.data.get(ATTR_ROWS) or []
        if not isinstance(rows, list):
            raise HomeAssistantError("rows must be a list")
        schedule = PolicyChargeSchedule.from_dict({
            **scope_payload,
            "policy_enabled": call.data.get(ATTR_POLICY_ENABLED, False),
            "policy_name": call.data.get(ATTR_POLICY_NAME) or "Battery Charge",
            "immediate_cutoff_soc": call.data.get(ATTR_IMMEDIATE_CUTOFF_SOC, 100),
            "charging_now": False,
            "rows": rows,
        })
        await store.async_upsert_scope(schedule)
        _notify_policy_charge_changed(hass, entry_id)
        entry_data = hass.data[DOMAIN][entry_id]
        manager = entry_data.get("manager")
        coordinator = hass.data[DOMAIN][entry_id].get("coordinator")
        if schedule.policy_enabled and manager is not None:
            battery_data = getattr(coordinator, "_last_battery_data", None) or {}
            soc_value = battery_data.get("soc") if isinstance(battery_data, dict) else None
            try:
                soc = float(soc_value) if soc_value is not None else None
            except (TypeError, ValueError):
                soc = None
            active_row = schedule.active_row(dt_util.now(), soc=soc, holiday_dates=set())
            if active_row is not None:
                original_system_id = getattr(manager._client, "host_system_id", "") or ""  # noqa: SLF001
                original_sys_sn = getattr(manager._client, "host_sys_sn", "") or ""  # noqa: SLF001
                manager._client.host_system_id = schedule.system_id  # noqa: SLF001
                manager._client.host_sys_sn = "" if schedule.scope_key == "all" else schedule.sys_sn  # noqa: SLF001
                try:
                    if coordinator is not None:
                        await coordinator._ensure_bytewatt_schedule_disabled(schedule.system_id, manager)  # noqa: SLF001
                    result = await manager.start_force_charge_with_feedback(
                        active_row.cutoff_soc,
                        allow_aggregate_fallback=schedule.scope_key == "all",
                    )
                finally:
                    manager._client.host_system_id = original_system_id  # noqa: SLF001
                    manager._client.host_sys_sn = original_sys_sn  # noqa: SLF001
                started = bool(result.get("ok"))
                await store.async_record_feedback(
                    scope_key=schedule.scope_key,
                    action="save_start_force_charge",
                    ok=started,
                    message=(
                        f"HEROS policy applied and started charging: {active_row.label} "
                        f"({active_row.start_time}-{active_row.end_time}, SOC {active_row.cutoff_soc}%)."
                        if started
                        else str(result.get("message") or "HEROS policy saved but charge start failed")
                    ),
                    charging_now=started,
                )
                _notify_policy_charge_changed(hass, entry_id)
            else:
                await store.async_record_feedback(
                    scope_key=schedule.scope_key,
                    action="save_no_active_charge_row",
                    ok=True,
                    message="Charge policy saved. No active row matches the current time/day/SOC.",
                    charging_now=False,
                )
                _notify_policy_charge_changed(hass, entry_id)
        if coordinator is not None:
            await coordinator.async_request_refresh()

    # ---------- Schemas ----------

    _time_schema = vol.All(cv.string)
    _soc_schema = vol.All(vol.Coerce(int), vol.Range(min=1, max=100))
    _feedin_power_schema = vol.All(vol.Coerce(int), vol.Range(min=0, max=FEEDIN_MAX_POWER_W))
    _entry_id_opt = {vol.Optional(ATTR_ENTRY_ID): cv.string}
    _history_schema = vol.Schema({
        vol.Required("scope_key"): cv.string,
        vol.Required("start_date"): cv.string,
        vol.Required("end_date"): cv.string,
        vol.Optional("force", default=False): cv.boolean,
        vol.Optional("action"): cv.string,
        **_entry_id_opt,
    })
    _pricing_rule_schema = vol.Schema({
        vol.Optional(ATTR_RULE_ID): cv.string,
        vol.Required(ATTR_EFFECTIVE_DATE): cv.string,
        vol.Optional(ATTR_EFFECTIVE_TIME, default="00:00"): cv.string,
        vol.Optional(ATTR_EFFECTIVE_END_DATE): cv.string,
        vol.Optional(ATTR_EFFECTIVE_END_TIME): cv.string,
        vol.Optional(ATTR_PRICING_TYPE, default="fixed"): vol.In(["fixed", "dynamic"]),
        vol.Optional(ATTR_PROVIDER, default=""): cv.string,
        vol.Optional(ATTR_LABEL, default=""): cv.string,
        vol.Optional(ATTR_IMPORT_RATE): vol.Coerce(float),
        vol.Optional(ATTR_EXPORT_RATE): vol.Coerce(float),
        vol.Optional(ATTR_SUPPLY_CHARGE): vol.Coerce(float),
        vol.Optional(ATTR_CONTROLLED_LOAD_1): vol.Coerce(float),
        vol.Optional(ATTR_CONTROLLED_LOAD_2): vol.Coerce(float),
        vol.Optional(ATTR_ADDITIONAL_CHARGE): vol.Coerce(float),
        vol.Optional(ATTR_HOLIDAY_ONLY, default=False): cv.boolean,
        vol.Optional(ATTR_DAYS_OF_WEEK, default=[]): vol.All(cv.ensure_list, [cv.string]),
        vol.Optional(ATTR_NOTES, default=""): cv.string,
        vol.Optional(ATTR_REGION, default=""): cv.string,
        vol.Optional(ATTR_HOLIDAY_SOURCE, default=""): cv.string,
        **_entry_id_opt,
    })
    _pricing_holiday_schema = vol.Schema({
        vol.Required(ATTR_HOLIDAY_DATES): vol.All(cv.ensure_list, [cv.string]),
        vol.Optional(ATTR_HOLIDAY_SOURCE, default=""): cv.string,
        vol.Optional(ATTR_REGION, default=""): cv.string,
        **_entry_id_opt,
    })
    _pricing_group_schema = vol.Schema({
        vol.Optional(ATTR_GROUP_ID): cv.string,
        vol.Optional(ATTR_LABEL, default=""): cv.string,
        vol.Optional(ATTR_PROVIDER, default=""): cv.string,
        vol.Optional(ATTR_PLAN_NAME, default=""): cv.string,
        vol.Required(ATTR_EFFECTIVE_START_DATE): cv.string,
        vol.Optional(ATTR_PRICING_TYPE, default="dynamic"): vol.In(["fixed", "dynamic"]),
        vol.Optional(ATTR_DAILY_CONNECTION_CHARGE): vol.Coerce(float),
        vol.Optional("subscription_fee"): vol.Coerce(float),
        vol.Optional("subscription_period", default="monthly"): vol.In(["monthly", "yearly"]),
        vol.Optional(ATTR_DYNAMIC_IMPORT_PRICE_ENTITY, default=""): cv.string,
        vol.Optional(ATTR_DYNAMIC_NEXT_IMPORT_PRICE_ENTITY, default=""): cv.string,
        vol.Optional(ATTR_DYNAMIC_EXPORT_PRICE_ENTITY, default=""): cv.string,
        vol.Optional(ATTR_OTHER_CHARGES, default=""): cv.string,
        vol.Optional(ATTR_NOTES, default=""): cv.string,
        **_entry_id_opt,
    })
    _pricing_record_schema = vol.Schema({
        vol.Required(ATTR_GROUP_ID): cv.string,
        vol.Optional(ATTR_RECORD_ID): cv.string,
        vol.Optional(ATTR_RECORD_TYPE, default="buy"): vol.In(["buy", "sell"]),
        vol.Optional(ATTR_LABEL, default=""): cv.string,
        vol.Required(ATTR_DAY_TYPES): vol.All(cv.ensure_list, [cv.string]),
        vol.Required(ATTR_EFFECTIVE_TIME): cv.string,
        vol.Required(ATTR_EFFECTIVE_END_TIME): cv.string,
        vol.Optional(ATTR_IMPORT_RATE): vol.Coerce(float),
        vol.Optional(ATTR_EXPORT_RATE): vol.Coerce(float),
        vol.Optional(ATTR_EXPORT_TIER_1_LIMIT): vol.Coerce(float),
        vol.Optional(ATTR_EXPORT_TIER_1_RATE): vol.Coerce(float),
        vol.Optional(ATTR_EXPORT_TIER_2_RATE): vol.Coerce(float),
        vol.Optional(ATTR_CONTROLLED_LOAD_RATE): vol.Coerce(float),
        vol.Optional(ATTR_OTHER_CHARGES, default=""): cv.string,
        vol.Optional(ATTR_NOTES, default=""): cv.string,
        **_entry_id_opt,
    })
    _policy_charge_save_schema = vol.Schema({
        vol.Optional(ATTR_POLICY_ENABLED, default=False): cv.boolean,
        vol.Optional(ATTR_POLICY_NAME, default="Battery Charge"): cv.string,
        vol.Optional(ATTR_IMMEDIATE_CUTOFF_SOC, default=100): _soc_schema,
        vol.Optional(ATTR_ROWS, default=[]): list,
        **_entry_id_opt,
    })

    hass.services.async_register(
        DOMAIN, SERVICE_SET_DISCHARGE_TIME, handle_set_discharge_time,
        schema=vol.Schema({vol.Required(ATTR_END_DISCHARGE): _time_schema, **_entry_id_opt}),
    )
    hass.services.async_register(
        DOMAIN, SERVICE_SET_DISCHARGE_START_TIME, handle_set_discharge_start_time,
        schema=vol.Schema({vol.Required(ATTR_START_DISCHARGE): _time_schema, **_entry_id_opt}),
    )
    hass.services.async_register(
        DOMAIN, SERVICE_SET_CHARGE_START_TIME, handle_set_charge_start_time,
        schema=vol.Schema({vol.Required(ATTR_START_CHARGE): _time_schema, **_entry_id_opt}),
    )
    hass.services.async_register(
        DOMAIN, SERVICE_SET_CHARGE_END_TIME, handle_set_charge_end_time,
        schema=vol.Schema({vol.Required(ATTR_END_CHARGE): _time_schema, **_entry_id_opt}),
    )
    hass.services.async_register(
        DOMAIN, SERVICE_SET_MINIMUM_SOC, handle_set_minimum_soc,
        schema=vol.Schema({vol.Required(ATTR_MINIMUM_SOC): _soc_schema, **_entry_id_opt}),
    )
    hass.services.async_register(
        DOMAIN, SERVICE_SET_CHARGE_CAP, handle_set_charge_cap,
        schema=vol.Schema({vol.Required(ATTR_CHARGE_CAP): _soc_schema, **_entry_id_opt}),
    )
    hass.services.async_register(
        DOMAIN, SERVICE_UPDATE_BATTERY_SETTINGS, handle_update_battery_settings,
        schema=vol.Schema({
            vol.Optional(ATTR_START_DISCHARGE): _time_schema,
            vol.Optional(ATTR_END_DISCHARGE): _time_schema,
            vol.Optional(ATTR_START_CHARGE): _time_schema,
            vol.Optional(ATTR_END_CHARGE): _time_schema,
            vol.Optional(ATTR_MINIMUM_SOC): _soc_schema,
            vol.Optional(ATTR_CHARGE_CAP): _soc_schema,
            **_entry_id_opt,
        }),
    )
    hass.services.async_register(
        DOMAIN, SERVICE_START_FORCE_CHARGE, handle_start_force_charge,
        schema=vol.Schema({
            vol.Optional(ATTR_CHARGE_CAP, default=100): _soc_schema,
            **_entry_id_opt,
        }),
    )
    hass.services.async_register(
        DOMAIN, SERVICE_STOP_FORCE_CHARGE, handle_stop_force_charge,
        schema=vol.Schema(_entry_id_opt),
    )
    hass.services.async_register(
        DOMAIN, SERVICE_SET_GRID_FEEDIN_ENABLED, handle_set_grid_feedin_enabled,
        schema=vol.Schema({vol.Required(ATTR_FEEDIN_ENABLED): cv.boolean, **_entry_id_opt}),
    )
    hass.services.async_register(
        DOMAIN, SERVICE_SET_GRID_FEEDIN_CUTOFF_SOC, handle_set_grid_feedin_cutoff_soc,
        schema=vol.Schema({
            vol.Required(ATTR_FEEDIN_CUTOFF_SOC): vol.All(vol.Coerce(int), vol.Range(min=0, max=100)),
            **_entry_id_opt,
        }),
    )
    hass.services.async_register(
        DOMAIN, SERVICE_UPDATE_GRID_FEEDIN_SLOT, handle_update_grid_feedin_slot,
        schema=vol.Schema({
            vol.Required(ATTR_FEEDIN_SLOT): vol.All(vol.Coerce(int), vol.Range(min=1, max=FEEDIN_MAX_SLOTS)),
            vol.Optional(ATTR_FEEDIN_START): _time_schema,
            vol.Optional(ATTR_FEEDIN_END): _time_schema,
            vol.Optional(ATTR_FEEDIN_POWER): _feedin_power_schema,
            **_entry_id_opt,
        }),
    )
    hass.services.async_register(
        DOMAIN, SERVICE_FORCE_RECONNECT, handle_force_reconnect,
        schema=vol.Schema(_entry_id_opt),
    )
    hass.services.async_register(
        DOMAIN, SERVICE_HEALTH_CHECK, handle_health_check,
        schema=vol.Schema(_entry_id_opt),
    )
    hass.services.async_register(
        DOMAIN, SERVICE_TOGGLE_DIAGNOSTICS, handle_toggle_diagnostics,
        schema=vol.Schema({vol.Optional("enable"): cv.boolean, **_entry_id_opt}),
    )
    async def handle_refresh_state(call: ServiceCall) -> None:
        coordinator = _coordinator_for(hass, call)
        await coordinator.async_request_refresh()

    hass.services.async_register(
        DOMAIN, SERVICE_REFRESH_STATE, handle_refresh_state,
        schema=vol.Schema({**_entry_id_opt}),
    )
    _register_panel_theme_service(hass)
    _register_forecast_mapping_service(hass)
    _register_forecast_history_services(hass)
    _register_battery_mapping_service(hass)
    hass.services.async_register(
        DOMAIN, SERVICE_PRICING_UPSERT_RULE, handle_pricing_upsert_rule,
        schema=_pricing_rule_schema,
    )
    hass.services.async_register(
        DOMAIN, SERVICE_PRICING_REMOVE_RULE, handle_pricing_remove_rule,
        schema=vol.Schema({vol.Required(ATTR_RULE_ID): cv.string, **_entry_id_opt}),
    )
    hass.services.async_register(
        DOMAIN, SERVICE_PRICING_SET_HOLIDAYS, handle_pricing_set_holidays,
        schema=_pricing_holiday_schema,
    )
    hass.services.async_register(
        DOMAIN, SERVICE_POLICY_CHARGE_SAVE, handle_policy_charge_save,
        schema=_policy_charge_save_schema,
    )
    hass.services.async_register(
        DOMAIN, SERVICE_ROI_SAVE_SETTINGS, handle_roi_save_settings,
        schema=vol.Schema({
            vol.Optional(ATTR_SOLAR_INSTALLATION_COST): vol.Coerce(float),
            vol.Optional(ATTR_BATTERY_INSTALLATION_COST): vol.Coerce(float),
            vol.Optional(ATTR_CURRENCY, default="AUD"): cv.string,
            **_entry_id_opt,
        }),
    )
    hass.services.async_register(
        DOMAIN, SERVICE_ROI_UPSERT_REPAYMENT, handle_roi_upsert_repayment,
        schema=vol.Schema({
            vol.Optional(ATTR_REPAYMENT_ID): cv.string,
            vol.Required(ATTR_EFFECTIVE_START_DATE): cv.string,
            vol.Optional("effective_end_date"): cv.string,
            vol.Optional("description", default=""): cv.string,
            vol.Required(ATTR_REPAYMENT_AMOUNT): vol.Coerce(float),
            vol.Optional(ATTR_REPAYMENT_FREQUENCY, default="weekly"): vol.In(["weekly", "fortnightly", "monthly", "yearly"]),
            vol.Optional("repayment_period"): vol.In(["weekly", "fortnightly", "monthly", "yearly"]),
            vol.Optional("is_recurring", default=True): cv.boolean,
            vol.Optional(ATTR_NOTES, default=""): cv.string,
            **_entry_id_opt,
        }),
    )
    hass.services.async_register(
        DOMAIN, SERVICE_ROI_REMOVE_REPAYMENT, handle_roi_remove_repayment,
        schema=vol.Schema({vol.Required(ATTR_REPAYMENT_ID): cv.string, **_entry_id_opt}),
    )
    hass.services.async_register(
        DOMAIN, SERVICE_ROI_UPSERT_VPP_RATE, handle_roi_upsert_vpp_rate,
        schema=vol.Schema({
            vol.Optional(ATTR_VPP_RATE_ID): cv.string,
            vol.Required(ATTR_PROVIDER): cv.string,
            vol.Required(ATTR_EFFECTIVE_START_DATE): cv.string,
            vol.Required(ATTR_VPP_CENTS_PER_KWH): vol.Coerce(float),
            **_entry_id_opt,
        }),
    )
    hass.services.async_register(
        DOMAIN, SERVICE_ROI_REMOVE_VPP_RATE, handle_roi_remove_vpp_rate,
        schema=vol.Schema({vol.Required(ATTR_VPP_RATE_ID): cv.string, **_entry_id_opt}),
    )
    hass.services.async_register(
        DOMAIN, SERVICE_ROI_UPSERT_INSTALLATION_COST, handle_roi_upsert_installation_cost,
        schema=vol.Schema({
            vol.Optional(ATTR_INSTALLATION_COST_ID): cv.string,
            vol.Required(ATTR_EFFECTIVE_START_DATE): cv.string,
            vol.Required(ATTR_INSTALLATION_DESCRIPTION): cv.string,
            vol.Required(ATTR_INSTALLATION_AMOUNT): vol.Coerce(float),
            **_entry_id_opt,
        }),
    )
    hass.services.async_register(
        DOMAIN, SERVICE_ROI_REMOVE_INSTALLATION_COST, handle_roi_remove_installation_cost,
        schema=vol.Schema({vol.Required(ATTR_INSTALLATION_COST_ID): cv.string, **_entry_id_opt}),
    )
    hass.services.async_register(
        DOMAIN, SERVICE_PRICING_UPSERT_GROUP, handle_pricing_upsert_group,
        schema=_pricing_group_schema,
    )
    hass.services.async_register(
        DOMAIN, SERVICE_PRICING_REMOVE_GROUP, handle_pricing_remove_group,
        schema=vol.Schema({vol.Required(ATTR_GROUP_ID): cv.string, **_entry_id_opt}),
    )
    hass.services.async_register(
        DOMAIN, SERVICE_PRICING_UPSERT_RECORD, handle_pricing_upsert_record,
        schema=_pricing_record_schema,
    )
    hass.services.async_register(
        DOMAIN, SERVICE_PRICING_REMOVE_RECORD, handle_pricing_remove_record,
        schema=vol.Schema({
            vol.Required(ATTR_GROUP_ID): cv.string,
            vol.Required(ATTR_RECORD_ID): cv.string,
            **_entry_id_opt,
        }),
    )
    hass.services.async_register(
        DOMAIN, "ensure_report_history", handle_ensure_report_history,
        schema=_history_schema,
    )






