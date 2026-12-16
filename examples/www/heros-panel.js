import "./heros-policy-card.js?v=012";
import "./heros-debug-card.js?v=059";
import "./heros-report-card.js?v=725";

const HEROS_PANEL_BUILD = "977";
const HEROS_REPORT_CARD_MODULE_URL = "./heros-report-card.js?v=725";
// settings-metrics and data-settings-focus were removed from the rendered Settings page;
// retained here as contract markers while older panel tests and cached hosts transition.
const HEROS_PANEL_TAG = `heros-panel-${HEROS_PANEL_BUILD}`;
const HEROS_PANEL_THEME_KEY = "heros.panel.theme";
const HEROS_PANEL_PAGE_KEY = "heros.panel.page";
const HEROS_PANEL_PAGE_FRAGMENT_KEY = "heros_page";
const HEROS_PANEL_BATTERY_KEY = "heros.panel.battery";
const HEROS_PANEL_BATTERY_PREFERENCE_KEY = "heros.panel.battery.preference.v4";
const HEROS_PANEL_DEBUG_KEY = "heros.panel.debug";
const HEROS_PANEL_SHOW_VERSIONS_KEY = "heros.panel.show_versions";
const HEROS_PANEL_ENTRY_ID_KEY = "heros.panel.entry_id";
const HEROS_PANEL_RUNTIME_TRACE_KEY = "heros.panel.runtime_trace";
const HEROS_PANEL_SETUP_DISPLAY_KEY = "heros.panel.setup_display";
const HEROS_OVERVIEW_LAYOUT_KEY = "heros.panel.overview_layout";
const HEROS_INTERACTION_RENDER_HOLD_MS = 1800;
const HEROS_POLICY_FEEDBACK_MS = 5000;
const HEROS_POLICY_FILE_POLL_MS = 3000;
const HEROS_POLICY_LIVE_REFRESH_MS = 10000;
const HEROS_PRICING_PENDING_WRITE_MS = 120000;
const HEROS_PURCHASE_TARIFF_OTHER_VALUE = "__other_purchase_tariff__";
const HEROS_PURCHASE_TARIFF_OPTIONS = [
  "Peak",
  "Peak - Morning",
  "Peak - Evening",
  "Shoulder",
  "Shoulder - Morning",
  "Shoulder - Afternoon",
  "Shoulder - Evening",
  "Off-Peak",
  "Off-Peak - Morning",
  "Off-Peak - Afternoon",
  "Off-Peak - Evening",
  "Off-Peak - Overnight",
  "Off-Peak - Weekend",
  "Super Off-Peak",
  "Super Off-Peak - 10am-2pm",
  "Super Off-Peak - Overnight EV Charging",
  "CL1",
  "CL2",
  "Demand Charge - Peak",
  "Demand Charge - Anytime",
  "Feed-in Tariff - Standard",
  "Feed-in Tariff - Premium",
  "Feed-in Tariff - Time-varying",
  "Free Energy Window - 11am-2pm",
];
const HEROS_PANEL_THEMES = [
  { value: "midnight", label: "Midnight" },
  { value: "sunrise", label: "Sunrise" },
  { value: "neon", label: "Neon" },
  { value: "cyberpunk", label: "Cyberpunk" },
  { value: "minimalist", label: "Minimalist" },
];

const HEROS_FALLBACK_HOSTS = new WeakSet();
const HEROS_FALLBACK_CONTROLLERS = new WeakMap();
const HEROS_PANEL_PAGES = [
  { value: "overview", label: "Overview", icon: "◉" },
  { value: "policy", label: "Policy", icon: "▥" },
  { value: "report", label: "Reports", icon: "▤" },
  { value: "battery", label: "Battery", icon: "▣" },
  { value: "solar", label: "Solar", icon: "☀" },
  { value: "history", label: "History", icon: "↺" },
  { value: "pricing", label: "Pricing", icon: "$" },
  { value: "settings", label: "Settings", icon: "⚙" },
  { value: "forecast_setup", label: "Mapping", icon: "⚑" },
  { value: "debug", label: "Debug", icon: "◫" },
];

const HEROS_REPORT_CATALOG = [
  {
    category: "Operational",
    items: [
      { label: "Overview", built: true, view: "power" },
      { label: "Operational", built: true, view: "operational" },
      { label: "Daily Detail", built: true, view: "detail" },
      { label: "Trend", built: true, view: "trend" },
      { label: "Battery Compare", built: true, view: "battery-compare" },
      { label: "Battery Balance", built: true, view: "battery-balance" },
      { label: "Battery Flow", built: true, view: "battery-flow" },
      { label: "Peak Demand", built: true, view: "peak-demand" },
      { label: "Mode Timeline", built: true, view: "mode" },
    ],
  },
  {
    category: "Financial",
    items: [
      { label: "Profit", built: true, view: "profit" },
      { label: "Cost Summary", built: true, view: "cost-summary" },
      { label: "Energy Flow Value", built: true, view: "energy-flow" },
      { label: "Savings", built: true, view: "savings" },
      { label: "Load Shifting", built: true, view: "load-shifting" },
      { label: "Tariff Impact", built: true, view: "tariff" },
      { label: "Tariff vs Solar", built: true, view: "tariff-vs-solar" },
      { label: "Export Revenue", built: true, view: "export-revenue" },
      { label: "Self-Consumption Value", built: true, view: "self-consumption-value" },
    ],
  },
  {
    category: "Solar",
    items: [
      { label: "Solar Capture", built: true, view: "solar-capture" },
      { label: "Forecast Accuracy", built: true, view: "forecast-accuracy" },
      { label: "Self-Sufficiency", built: true, view: "self-sufficiency" },
      { label: "Predicted vs Actual", built: true, view: "predicted-actual" },
      { label: "Solar Compare", built: true, view: "solar-compare" },
    ],
  },
  {
    category: "Diagnostics",
    items: [
      { label: "Scope Health", built: true, view: "scope-health" },
      { label: "Export / Data", built: true, view: "export-data" },
      { label: "Period Compare", built: true, view: "day-compare" },
      { label: "Battery Export", built: true, view: "battery-export" },
      { label: "Export Compare", built: true, view: "export-compare" },
      { label: "Seasonal Trend", built: true, view: "seasonal-trend" },
      { label: "Anomaly", built: true, view: "anomaly" },
      { label: "Exception", built: true, view: "exception" },
    ],
  },
];

const HEROS_FORECAST_ENTITY_FIELDS = [
  {
    slot: "today",
    configKey: "forecast_generation_today_entity",
    label: "Today",
    fallbackKey: "forecast_generation_today",
    patterns: [
      /(^|\.)(forecast_?solar|solcast|solar).*?(today|energy_today|production_today|pv_today)$/i,
      /(^|\.).*?(today|energy_today|production_today|pv_today).*?(forecast|solar|solcast)/i,
      /(^|\.)energy_?production_?today$/i,
      /(^|\.)production_?today$/i,
    ],
  },
  {
    slot: "tomorrow",
    configKey: "forecast_generation_tomorrow_entity",
    label: "Tomorrow",
    fallbackKey: "forecast_generation_tomorrow",
    patterns: [
      /(^|\.)(forecast_?solar|solcast|solar).*?(tomorrow|energy_tomorrow|production_tomorrow|pv_tomorrow)$/i,
      /(^|\.).*?(tomorrow|energy_tomorrow|production_tomorrow|pv_tomorrow).*?(forecast|solar|solcast)/i,
      /(^|\.)energy_?production_?tomorrow$/i,
      /(^|\.)production_?tomorrow$/i,
    ],
  },
  {
    slot: "thisHour",
    configKey: "forecast_generation_this_hour_entity",
    label: "This hour",
    fallbackKey: "forecast_generation_this_hour",
    patterns: [
      /(^|\.)(forecast_?solar|solcast|solar).*?(this_hour|current_hour|hour).*?(forecast|energy|production)/i,
      /(^|\.).*?(this_hour|current_hour|hour).*?(forecast|solar|solcast)/i,
      /(^|\.)energy_?current_?hour$/i,
      /(^|\.)energy_?production_?current_?hour$/i,
    ],
  },
  {
    slot: "nextHour",
    configKey: "forecast_generation_next_hour_entity",
    label: "Next hour",
    fallbackKey: "forecast_generation_next_hour",
    patterns: [
      /(^|\.)(forecast_?solar|solcast|solar).*?(next_hour|hour_?ahead|in_?1_?hour|1h).*?(forecast|energy|production)/i,
      /(^|\.).*?(next_hour|hour_?ahead|in_?1_?hour|1h).*?(forecast|solar|solcast)/i,
      /(^|\.)energy_?next_?hour$/i,
      /(^|\.)energy_?production_?next_?hour$/i,
    ],
  },
  {
    slot: "remainingToday",
    configKey: "forecast_generation_remaining_today_entity",
    label: "Remaining today",
    fallbackKey: "forecast_generation_remaining_today",
    patterns: [
      /(^|\.)(forecast_?solar|solcast|solar).*?(remaining|rest|left).*?(today)/i,
      /(^|\.).*?(remaining|rest|left).*?(today).*?(forecast|solar|solcast)/i,
      /(^|\.).*?(remaining|rest|left).*?(forecast|solar|solcast)/i,
      /(^|\.).*?(today).*?(remaining|rest|left)/i,
      /(^|\.)energy_?production_?today_?remaining$/i,
    ],
  },
  {
    slot: "powerNow",
    configKey: "forecast_power_now_entity",
    label: "Power now",
    fallbackKey: "forecast_power_now",
    patterns: [
      /(^|\.)(forecast_?solar|solcast|solar).*?(power_?now|current_?power|now)$/i,
      /(^|\.).*?(power_?now|current_?power|now).*?(forecast|solar|solcast)/i,
      /(^|\.)power_?production_?now$/i,
    ],
  },
  {
    slot: "powerIn1Hour",
    configKey: "forecast_power_in_1_hour_entity",
    label: "Power in 1 hour",
    fallbackKey: "forecast_power_in_1_hour",
    patterns: [
      /(^|\.)(forecast_?solar|solcast|solar).*?(power.*(1_?hour|in_?1_?hour)|in_?1_?hour|1h)/i,
      /(^|\.).*?(power.*(1_?hour|in_?1_?hour)|in_?1_?hour|1h).*?(forecast|solar|solcast)/i,
      /(^|\.).*?(power|production).*(1_?hour|in_?1_?hour|1h|next_?hour|hour_?ahead).*?(forecast|solar|solcast)?/i,
      /(^|\.).*?(1_?hour|next_?hour|hour_?ahead|1h).*?(power|production)/i,
    ],
  },
  {
    slot: "powerIn12Hours",
    configKey: "forecast_power_in_12_hours_entity",
    label: "Power in 12 hours",
    fallbackKey: "forecast_power_in_12_hours",
    patterns: [
      /(^|\.)(forecast_?solar|solcast|solar).*?(power.*(12_?hours?|in_?12_?hours?)|in_?12_?hours?|12h)/i,
      /(^|\.).*?(power.*(12_?hours?|in_?12_?hours?)|in_?12_?hours?|12h).*?(forecast|solar|solcast)/i,
      /(^|\.)power_?production_?next_?12hours$/i,
      /(^|\.)power_?production_?next_?12_?hours$/i,
    ],
  },
  {
    slot: "powerIn24Hours",
    configKey: "forecast_power_in_24_hours_entity",
    label: "Power in 24 hours",
    fallbackKey: "forecast_power_in_24_hours",
    patterns: [
      /(^|\.)(forecast_?solar|solcast|solar).*?(power.*(24_?hours?|in_?24_?hours?)|in_?24_?hours?|24h)/i,
      /(^|\.).*?(power.*(24_?hours?|in_?24_?hours?)|in_?24_?hours?|24h).*?(forecast|solar|solcast)/i,
      /(^|\.)power_?production_?next_?24hours$/i,
      /(^|\.)power_?production_?next_?24_?hours$/i,
    ],
  },
  {
    slot: "peakToday",
    configKey: "forecast_peak_today_entity",
    label: "Peak time today",
    fallbackKey: "forecast_peak_today",
    patterns: [
      /(^|\.)(forecast_?solar|solcast|solar).*?(peak.*today|today.*peak|highest.*today)/i,
      /(^|\.).*(peak|highest).*(today)/i,
      /(^|\.).*(today).*(peak|highest)/i,
    ],
  },
  {
    slot: "peakTomorrow",
    configKey: "forecast_peak_tomorrow_entity",
    label: "Peak time tomorrow",
    fallbackKey: "forecast_peak_tomorrow",
    patterns: [
      /(^|\.)(forecast_?solar|solcast|solar).*?(peak.*tomorrow|tomorrow.*peak|highest.*tomorrow)/i,
      /(^|\.).*(peak|highest).*(tomorrow)/i,
      /(^|\.).*(tomorrow).*(peak|highest)/i,
    ],
  },
  {
    slot: "now",
    configKey: "solar_forecast_entity",
    label: "Live solar",
    fallbackKey: "solar_forecast",
    patterns: [
      /(^|\.)(forecast_?solar|solcast|solar).*?(now|power_now|current_power|forecast_now)/i,
      /(^|\.).*?(now|power_now|current_power).*?(forecast|solar|solcast)/i,
    ],
  },
];

const HEROS_BATTERY_ENTITY_FIELDS = [
  {
    slot: "percentage",
    configKey: "battery_percentage_entity",
    label: "Battery percentage",
    fallbackKey: "battery_percentage",
    sourceKey: "soc",
    patterns: [
      /(^|\.)battery_?(soc|state_of_charge|percentage|charge|level)$/i,
      /(^|\.).*(battery).*(soc|state of charge|percentage|charge|level)/i,
    ],
  },
  {
    slot: "power",
    configKey: "battery_power_entity",
    label: "Battery power",
    fallbackKey: "battery_power",
    sourceKey: "pbat",
    patterns: [
      /(^|\.)battery_?power$/i,
      /(^|\.).*(battery).*(power|charge power|discharge power)/i,
    ],
  },
  {
    slot: "temperature",
    configKey: "battery_temperature_entity",
    label: "Battery temperature",
    fallbackKey: "battery_temperature",
    sourceKey: "battery_temperature",
    patterns: [
      /(^|\.)battery_?temperature$/i,
      /(^|\.).*(battery).*(temperature|temp)/i,
    ],
  },
  {
    slot: "voltage",
    configKey: "battery_voltage_entity",
    label: "Battery voltage",
    fallbackKey: "battery_voltage",
    sourceKey: "battery_voltage",
    patterns: [
      /(^|\.)battery_?voltage$/i,
      /(^|\.).*(battery).*(voltage)/i,
    ],
  },
  {
    slot: "current",
    configKey: "battery_current_entity",
    label: "Battery current",
    fallbackKey: "battery_current",
    sourceKey: "battery_current",
    patterns: [
      /(^|\.)battery_?current$/i,
      /(^|\.).*(battery).*(current)/i,
    ],
  },
  {
    slot: "cycles",
    configKey: "battery_cycles_entity",
    label: "Battery cycles",
    fallbackKey: "battery_cycles",
    sourceKey: "battery_cycles",
    patterns: [
      /(^|\.)battery_?cycles$/i,
      /(^|\.).*(battery).*(cycle)/i,
    ],
  },
  {
    slot: "stateOfHealth",
    configKey: "battery_state_of_health_entity",
    label: "Battery state of health",
    fallbackKey: "battery_state_of_health",
    sourceKey: "battery_state_of_health",
    patterns: [
      /(^|\.)battery_?(state_?of_?health|soh)$/i,
      /(^|\.).*(battery).*(state of health|soh)/i,
    ],
  },
  {
    slot: "usableCapacity",
    configKey: "battery_usable_capacity_entity",
    label: "Battery usable capacity",
    fallbackKey: "battery_usable_capacity",
    sourceKey: "battery_usable_capacity",
    patterns: [
      /(^|\.)battery_?(usable_?capacity|capacity_?usable)$/i,
      /(^|\.).*(battery).*(usable capacity|capacity usable)/i,
    ],
  },
  {
    slot: "remainingCapacity",
    configKey: "battery_remaining_capacity_entity",
    label: "Battery remaining capacity",
    fallbackKey: "battery_remaining_capacity",
    sourceKey: "battery_remaining_capacity",
    patterns: [
      /(^|\.)battery_?(remaining_?capacity|capacity_?remaining)$/i,
      /(^|\.).*(battery).*(remaining capacity|capacity remaining)/i,
    ],
  },
  {
    slot: "stateOfHealthPercent",
    configKey: "battery_state_of_health_percent_entity",
    label: "Battery state of health %",
    fallbackKey: "battery_state_of_health_percent",
    sourceKey: "battery_state_of_health_percent",
    patterns: [
      /(^|\.)battery_?(state_?of_?health_?percent|soh_?percent)$/i,
      /(^|\.).*(battery).*(state of health percent|soh percent|soh %)/i,
    ],
  },
  {
    slot: "wearCost",
    configKey: "battery_wear_cost_entity",
    label: "Battery wear cost",
    fallbackKey: "battery_wear_cost",
    sourceKey: "battery_wear_cost",
    patterns: [
      /(^|\.)battery_?wear_?cost$/i,
      /(^|\.).*(battery).*(wear cost)/i,
    ],
  },
  {
    slot: "totalCharge",
    configKey: "total_battery_charge_entity",
    label: "Total battery charge",
    fallbackKey: "total_battery_charge",
    sourceKey: "Total_Battery_Charge",
    patterns: [
      /(^|\.)total_?battery_?charge$/i,
      /(^|\.).*(battery).*(total charge|charge total)/i,
    ],
  },
  {
    slot: "totalDischarge",
    configKey: "total_battery_discharge_entity",
    label: "Total battery discharge",
    fallbackKey: "total_battery_discharge",
    sourceKey: "Total_Battery_Discharge",
    patterns: [
      /(^|\.)total_?battery_?discharge$/i,
      /(^|\.).*(battery).*(total discharge|discharge total)/i,
    ],
  },
  {
    slot: "pvChargingBattery",
    configKey: "pv_charging_battery_entity",
    label: "PV charging battery",
    fallbackKey: "pv_charging_battery",
    sourceKey: "PV_Charging_Battery",
    patterns: [
      /(^|\.)pv_?charging_?battery$/i,
      /(^|\.).*(pv).*(battery).*?(charging)/i,
    ],
  },
  {
    slot: "gridBatteryCharge",
    configKey: "grid_battery_charge_entity",
    label: "Grid battery charge",
    fallbackKey: "grid_battery_charge",
    sourceKey: "Grid_Based_Battery_Charge",
    patterns: [
      /(^|\.)grid_?battery_?charge$/i,
      /(^|\.).*(grid).*(battery).*?(charge)/i,
    ],
  },
  {
    slot: "chargedToday",
    configKey: "battery_charged_today_entity",
    label: "Battery charged today",
    fallbackKey: "battery_charged_today",
    sourceKey: "Battery_Charged_Today",
    patterns: [
      /(^|\.)battery_?charged_?today$/i,
      /(^|\.).*(battery).*(charged today|today charged)/i,
    ],
  },
  {
    slot: "dischargedToday",
    configKey: "battery_discharged_today_entity",
    label: "Battery discharged today",
    fallbackKey: "battery_discharged_today",
    sourceKey: "Battery_Discharged_Today",
    patterns: [
      /(^|\.)battery_?discharged_?today$/i,
      /(^|\.).*(battery).*(discharged today|today discharged)/i,
    ],
  },
];

const HEROS_BATTERY_HERO_VALUE_FIELDS = [
  {
    key: "battery_soc",
    heroLabel: "Battery SOC",
    bytewattField: "soc",
    valueKind: "percent",
    scopeMode: "all_selected_per_battery",
  },
  {
    key: "battery_power",
    heroLabel: "Battery Power",
    bytewattField: "pbat",
    valueKind: "power",
    scopeMode: "all_selected_per_battery",
  },
  {
    key: "battery_load",
    heroLabel: "Battery Load",
    bytewattField: "pload",
    valueKind: "power",
    scopeMode: "all_selected_per_battery",
  },
  {
    key: "battery_grid",
    heroLabel: "Battery Grid",
    bytewattField: "pgrid",
    valueKind: "power",
    scopeMode: "all_selected_per_battery",
  },
  {
    key: "battery_feed_in",
    heroLabel: "Battery Feed In",
    bytewattField: "pgrid",
    valueKind: "feed_in",
    scopeMode: "all_selected_per_battery",
    derivedFrom: "Derived from pgrid",
  },
  {
    key: "battery_power_source",
    heroLabel: "Battery Power Source",
    bytewattField: "powerSource",
    valueKind: "text",
    scopeMode: "all_selected",
  },
  {
    key: "battery_force_charge_mode",
    heroLabel: "Battery Force Charge Mode",
    bytewattField: "forceChargeMode",
    valueKind: "boolean_text",
    scopeMode: "per_battery",
  },
];

const HEROS_SOLAR_HERO_VALUE_FIELDS = [
  {
    key: "solar_power",
    heroLabel: "Solar Power",
    bytewattField: "ppv",
    valueKind: "power",
    scopeMode: "all_selected_per_battery",
  },
  {
    key: "solar_mppt_1",
    heroLabel: "MPPT 1",
    bytewattField: "ppv1",
    valueKind: "power",
    scopeMode: "all_selected",
  },
  {
    key: "solar_mppt_2",
    heroLabel: "MPPT 2",
    bytewattField: "ppv2",
    valueKind: "power",
    scopeMode: "all_selected",
  },
  {
    key: "solar_mppt_3",
    heroLabel: "MPPT 3",
    bytewattField: "ppv3",
    valueKind: "power",
    scopeMode: "all_selected",
  },
  {
    key: "solar_mppt_4",
    heroLabel: "MPPT 4",
    bytewattField: "ppv4",
    valueKind: "power",
    scopeMode: "all_selected",
  },
];

const HEROS_BATTERY_HERO_FIELD_OPTIONS = [
  { value: "soc", label: "soc" },
  { value: "pbat", label: "pbat" },
  { value: "pload", label: "pload" },
  { value: "pgrid", label: "pgrid" },
  { value: "ppv", label: "ppv" },
  { value: "ppv1", label: "ppv1" },
  { value: "ppv2", label: "ppv2" },
  { value: "ppv3", label: "ppv3" },
  { value: "ppv4", label: "ppv4" },
  { value: "powerSource", label: "powerSource" },
  { value: "forceChargeMode", label: "forceChargeMode" },
];

const HEROS_BATTERY_HERO_SCOPE_OPTIONS = [
  { value: "all_selected_per_battery", label: "All Systems + Selected Battery + Per Battery" },
  { value: "all_selected", label: "All Systems + Selected Battery" },
  { value: "per_battery", label: "Per Battery" },
];

class HerosPanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
    this._foxessSetupLiveStates = {};
    this._foxessSetupDisplay = this._loadFoxessSetupDisplay();
    this._foxessSetupHydrated = false;
    this._theme = this._loadTheme();
    this._debugEnabled = this._loadDebugEnabled();
    this._showVersionNumbers = this._loadShowVersionNumbers();
    this._page = this._loadPage();
    this._renderHoldUntil = 0;
    this._batterySelectorHoldUntil = 0;
    this._batterySelectorOpen = false;
    this._pendingBatterySelection = "";
    this._batterySelectionPreference = this._loadBatterySelection();
    this._initialBatterySelectionApplied = false;
    this._batterySelectionCorrectionInFlight = false;
    this._forecastSelectorHoldUntil = 0;
    this._archiveDatePickerHoldUntil = 0;
    this._forecastSelectorOpenKey = "";
    this._forecastSaveStatus = null;
    this._forecastSetupDirty = false;
    this._forecastSetupDraft = null;
    this._forecastSetupExpanded = true;
    this._batterySetupExpanded = false;
    this._batterySaveStatus = null;
    this._batterySetupDirty = false;
    this._batterySetupDraft = null;
    this._batterySelectorOpenKey = "";
    this._heroMappingFieldSelectorOpenKey = "";
    this._heroMappingScopeSelectorOpenKey = "";
    this._pricingGroupSelectorOpen = false;
    this._pricingGroupEditorOpen = false;
    this._pricingRecordEditorMode = "";
    this._pricingTypeSelectorOpen = false;
    this._pricingHelpOpen = "";
    this._policyChargeEditorOpen = false;
    this._policyChargeDraft = {};
    this._policyChargeUiDirty = false;
    this._pricingUiGroupDraft = {};
    this._pricingUiRuleDrafts = {
      buy: this._pricingUiRuleDefaults("buy"),
      sell: this._pricingUiRuleDefaults("sell"),
    };
    this._pricingUiRuleDraft = this._pricingUiRuleDrafts.buy;
    this._deferredRenderTimer = null;
    this._pricingAutoCommitTimer = null;
    this._lastPricingAutoCommitSignature = "";
    this._pricingFocusedField = null;
    this._pricingFocusHoldUntil = 0;
    this._pricingFileLoadKey = "";
    this._pricingFileLoading = false;
    this._roiSettingsData = null;
    this._roiFileLoadKey = "";
    this._roiDraftDirty = false;
    this._roiSaveInFlight = false;
    this._roiForceRenderAfterLoad = false;
    this._archiveDateDraft = { scope: "", start: "", end: "" };
    this._archiveDownloadInFlight = null;
    this._policyChargeFileLoadKey = "";
    this._policyChargeFileLoading = false;
    this._policyChargeFileScheduleSet = null;
    this._policyChargeFileLoadedAt = 0;
    this._policyChargeLiveRefreshTimer = null;
    this._embeddedModuleLoads = {};
    this._embeddedModuleErrors = {};
    this._delegatedHandlersBound = false;
    this._boundLocationChange = this._handleLocationChange.bind(this);
    this._boundStorageChange = this._handleStorageChange.bind(this);
    this._boundRuntimeError = (event) => this._recordRuntimeTrace("error", event?.message || "Unknown browser error");
    this._boundUnhandledRejection = (event) => this._recordRuntimeTrace("rejection", event?.reason?.message || event?.reason || "Unhandled rejection");
    this._bindInteractiveControls();
  }

  setConfig(config) {
    this._config = config || {};
    this._rememberEntryId(this._config?.entry_id);
    this._syncStoredState();
    this._render();
  }

  set hass(hass) {
    const hadHass = Boolean(this._hass);
    const isFoxessSetup = this._page === "forecast_setup"
      && this._batteryProviderKey(this._config?.battery_provider) === "foxess_v2";
    if (isFoxessSetup && this._foxessSetupHydrated) {
      this._captureFoxessSetupLiveStates(hass);
      this._hass = hass;
      return;
    }
    const hasFoxessLiveValues = this._captureFoxessSetupLiveStates(hass);
    this._hass = hass;
    this._applyInitialBatterySelectionPreference();
    this._ensurePricingFileLoaded();
    this._ensurePolicyChargeFileLoaded();
    // The full legacy setup editor creates and destroys a large interactive tree on
    // every HA state update. The FoxESS view renders once after verified values
    // arrive, then retains those values when HA later supplies a partial update.
    if (isFoxessSetup) {
      if (!hasFoxessLiveValues) {
        return;
      }
      this._foxessSetupHydrated = true;
    }
    if (
      hadHass
      && this._page === "forecast_setup"
      && this._batteryProviderKey(this._config?.battery_provider) !== "foxess_v2"
    ) {
      return;
    }
    if (this._page === "pricing" && this._hasPricingUrlAction()) {
      this._processPricingUrlAction();
      this._render();
      return;
    }
    if (this._isSharedBatterySelectorHeld()) {
      if (this._updateEmbeddedPageInPlace()) {
        return;
      }
      this._holdRenderWindow(5000);
      return;
    }
    if (this._isForecastSelectorHeld()) {
      this._holdRenderWindow(5000);
      return;
    }
    if (this._updateEmbeddedPageInPlace()) {
      return;
    }
    if (this._shouldHoldRender()) {
      this._queueDeferredRender();
      return;
    }
    this._render();
  }

  set panel(panel) {
    if (this._panel === panel) {
      this._updateEmbeddedPageInPlace();
      return;
    }
    this._panel = panel;
    this._config = panel?.config || this._config;
    this._rememberEntryId(this._config?.entry_id);
    this._syncStoredState();
    this._render();
  }

  set narrow(narrow) {
    const nextNarrow = Boolean(narrow);
    if (this._narrow === nextNarrow) {
      return;
    }
    this._narrow = nextNarrow;
    this._render();
  }

  set route(route) {
    if (this._route === route) {
      return;
    }
    this._route = route;
    this._render();
  }

  connectedCallback() {
    window.addEventListener("hashchange", this._boundLocationChange);
    window.addEventListener("popstate", this._boundLocationChange);
    window.addEventListener("storage", this._boundStorageChange);
    window.addEventListener("error", this._boundRuntimeError, true);
    window.addEventListener("unhandledrejection", this._boundUnhandledRejection);
    this._policyScrollHandler = () => { this._policyScrollUntil = Date.now() + 1800; };
    this._policyTouchStartHandler = () => {
      this._policyTouchActive = true;
      this._policyScrollUntil = Date.now() + 1800;
    };
    this._policyTouchMoveHandler = () => {
      this._policyTouchActive = true;
      this._policyScrollUntil = Date.now() + 1800;
    };
    this._policyTouchEndHandler = () => {
      this._policyTouchActive = false;
      this._policyScrollUntil = Date.now() + 1800;
    };
    window.addEventListener("scroll", this._policyScrollHandler, { passive: true, capture: true });
    window.addEventListener("touchstart", this._policyTouchStartHandler, { passive: true, capture: true });
    window.addEventListener("touchmove", this._policyTouchMoveHandler, { passive: true, capture: true });
    window.addEventListener("touchend", this._policyTouchEndHandler, { passive: true, capture: true });
    window.addEventListener("touchcancel", this._policyTouchEndHandler, { passive: true, capture: true });
    this._layoutObserver = new ResizeObserver((entries) => {
      const width = Math.round(entries[0]?.contentRect?.width || this.getBoundingClientRect().width || 0);
      this.toggleAttribute("data-heros-narrow", width > 0 && width <= 700);
      this._syncViewportScale();
    });
    this._layoutObserver.observe(this);
    this._viewportScaleHandler = () => this._syncViewportScale();
    window.visualViewport?.addEventListener("resize", this._viewportScaleHandler);
    this._syncViewportScale();
    this._ensurePricingFileLoaded();
    this._ensurePolicyChargeFileLoaded();
    this._syncPolicyChargeLiveRefreshTimer();
    this._render();
  }

  disconnectedCallback() {
    this._layoutObserver?.disconnect();
    this._layoutObserver = null;
    window.visualViewport?.removeEventListener("resize", this._viewportScaleHandler);
    this._viewportScaleHandler = null;
    this.style.removeProperty("zoom");
    this._batterySelectorKeyboard?.abort();
    this._batterySelectorOpen = false;
    this._recordRuntimeTrace("disconnected", window.location.pathname + window.location.hash);
    window.removeEventListener("hashchange", this._boundLocationChange);
    window.removeEventListener("popstate", this._boundLocationChange);
    window.removeEventListener("storage", this._boundStorageChange);
    window.removeEventListener("error", this._boundRuntimeError, true);
    window.removeEventListener("unhandledrejection", this._boundUnhandledRejection);
    window.removeEventListener("scroll", this._policyScrollHandler, true);
    window.removeEventListener("touchstart", this._policyTouchStartHandler, true);
    window.removeEventListener("touchmove", this._policyTouchMoveHandler, true);
    window.removeEventListener("touchend", this._policyTouchEndHandler, true);
    window.removeEventListener("touchcancel", this._policyTouchEndHandler, true);
    this._clearPolicyChargeLiveRefreshTimer();
  }

  _syncViewportScale() {
    const viewport = window.visualViewport;
    if (!viewport || !Number.isFinite(viewport.width) || viewport.width <= 0) return;
    const layoutWidth = Number(window.innerWidth) || viewport.width;
    const ratio = layoutWidth / viewport.width;
    // HA's custom-panel shell can omit the mobile viewport meta behavior. In
    // that case the browser lays out a ~980px page and shrinks it into the
    // phone viewport; counter-scale only that unmistakable condition.
    const host112PhoneFallback = window.location.hostname === "10.0.0.112"
      && viewport.width <= 500 && layoutWidth <= 500;
    if (host112PhoneFallback) {
      // HA112's mobile custom-panel host applies an additional visual shrink
      // while reporting a normal CSS viewport. Counter it inside the panel so
      // the phone presentation fills the available width instead of becoming
      // an unreadable strip.
      // The HA112 mobile shell applies an additional ~0.3 visual scale after
      // layout. Use the measured inverse so the final rendered width is the
      // actual phone viewport, not a narrow unreadable strip.
      const phoneScale = 8;
      this.style.width = `${viewport.width / phoneScale}px`;
      this.style.maxWidth = `${viewport.width / phoneScale}px`;
      this.style.zoom = String(phoneScale);
      this.style.transform = "none";
      this.style.transformOrigin = "top left";
    } else if (ratio > 1.5) {
      const factor = String(Math.min(4, Math.max(1, ratio)));
      this.style.removeProperty("width");
      this.style.removeProperty("max-width");
      this.style.zoom = "1";
      this.style.transform = `scale(${factor})`;
      this.style.transformOrigin = "top left";
    } else {
      this.style.removeProperty("zoom");
      this.style.removeProperty("transform");
      this.style.removeProperty("transform-origin");
      this.style.removeProperty("width");
      this.style.removeProperty("max-width");
    }
  }

  _shouldHoldRender() {
    const activeElement = this.shadowRoot?.activeElement;
    return Date.now() < this._renderHoldUntil
      || this._isSharedBatterySelectorHeld()
      || this._isPricingInteractionTarget(activeElement)
      || this._roiDraftDirty
      || Boolean(activeElement?.closest?.(".roi-settings-card"))
      || this._isPricingEditorHeld()
      || this._isForecastInteractionTarget(activeElement)
      || this._isForecastSelectorHeld()
      || this._isArchiveDatePickerHeld()
      || Boolean(this._archiveDownloadInFlight);
  }

  _holdRenderWindow(duration = HEROS_INTERACTION_RENDER_HOLD_MS) {
    this._renderHoldUntil = Math.max(this._renderHoldUntil, Date.now() + duration);
    this._queueDeferredRender();
  }

  _holdBatterySelectorWindow(duration = 8000) {
    this._batterySelectorHoldUntil = Math.max(this._batterySelectorHoldUntil, Date.now() + duration);
  }

  _holdForecastWindow(duration = 8000) {
    this._forecastSelectorHoldUntil = Math.max(this._forecastSelectorHoldUntil, Date.now() + duration);
    this._holdRenderWindow(duration);
  }

  _holdArchiveDatePickerWindow(duration = 15000) {
    this._archiveDatePickerHoldUntil = Math.max(this._archiveDatePickerHoldUntil, Date.now() + duration);
    this._holdRenderWindow(duration);
  }

  _isArchiveDatePickerHeld() {
    if (Date.now() < this._archiveDatePickerHoldUntil) {
      return true;
    }
    const activeElement = this.shadowRoot?.activeElement || this.shadowRoot?.ownerDocument?.activeElement;
    return Boolean(activeElement?.matches?.("[data-archive-start], [data-archive-end]")
      || activeElement?.closest?.("[data-archive-start], [data-archive-end]"));
  }

  _openForecastSelector(key) {
    this._forecastSelectorOpenKey = String(key || "");
    this._holdForecastWindow();
    this._render();
  }
  _closeForecastSelector() {
    this._forecastSelectorOpenKey = "";
    this._holdForecastWindow(600);
    this._render();
  }

  _isPricingInteractionTarget(target) {
    return target?.dataset?.pricingField !== undefined
      || target?.dataset?.pricingHolidayField !== undefined
      || target?.dataset?.pricingGroupField !== undefined
      || target?.dataset?.pricingRuleField !== undefined
      || target?.dataset?.pricingRuleDay !== undefined;
  }

  _isPricingFillableTarget(target) {
    if (!target || !["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) {
      return false;
    }
    if (target.type === "hidden" || target.disabled || target.readOnly) {
      return false;
    }
    return target.dataset?.pricingGroupField !== undefined
      || target.dataset?.pricingRuleField !== undefined
      || target.dataset?.pricingHolidayField !== undefined
      || target.dataset?.pricingField !== undefined;
  }

  _rememberPricingFocusedField(target) {
    if (!this._isPricingFillableTarget(target)) {
      return;
    }
    this._pricingFocusedField = {
      pricingGroupField: target.dataset.pricingGroupField || "",
      pricingRuleField: target.dataset.pricingRuleField || "",
      pricingHolidayField: target.dataset.pricingHolidayField || "",
      pricingField: target.dataset.pricingField || "",
      pricingRecordType: target.dataset.pricingRecordType || "",
      name: target.getAttribute("name") || "",
      tagName: target.tagName,
    };
    this._pricingFocusHoldUntil = Math.max(this._pricingFocusHoldUntil, Date.now() + 15000);
    this._holdRenderWindow(15000);
  }

  _pricingFocusedFieldSelector() {
    const field = this._pricingFocusedField;
    if (!field) {
      return "";
    }
    const escapeCss = (value) => {
      if (typeof CSS !== "undefined" && typeof CSS.escape === "function") {
        return CSS.escape(String(value));
      }
      return String(value).replace(/["\\]/g, "\\$&");
    };
    const selectors = [];
    if (field.pricingGroupField) {
      selectors.push(`[data-pricing-group-field="${escapeCss(field.pricingGroupField)}"]`);
    }
    if (field.pricingRuleField) {
      selectors.push(`[data-pricing-rule-field="${escapeCss(field.pricingRuleField)}"]`);
    }
    if (field.pricingHolidayField) {
      selectors.push(`[data-pricing-holiday-field="${escapeCss(field.pricingHolidayField)}"]`);
    }
    if (field.pricingField) {
      selectors.push(`[data-pricing-field="${escapeCss(field.pricingField)}"]`);
    }
    if (field.pricingRecordType) {
      selectors.push(`[data-pricing-record-type="${escapeCss(field.pricingRecordType)}"]`);
    }
    if (field.name) {
      selectors.push(`[name="${escapeCss(field.name)}"]`);
    }
    return selectors.join("");
  }

  _restorePricingFocusedField() {
    if (!this.shadowRoot || !this._pricingFocusedField || Date.now() > this._pricingFocusHoldUntil) {
      return;
    }
    const selector = this._pricingFocusedFieldSelector();
    if (!selector) {
      return;
    }
    const target = this.shadowRoot.querySelector(selector);
    if (!this._isPricingFillableTarget(target)) {
      return;
    }
    window.setTimeout(() => {
      try {
        target.focus({ preventScroll: true });
      } catch (error) {
        // Ignore focus restore failures from unsupported input types.
      }
    }, 0);
  }

  _openNativeDatePicker(target) {
    // Keep native date inputs native. Calling showPicker from a shadow/HA panel can
    // make Chromium render the picker at the viewport origin instead of the field.
  }

  _isPricingEditorHeld() {
    if (Date.now() < this._renderHoldUntil) {
      return true;
    }
    if (!this.shadowRoot || this._page !== "pricing") {
      return false;
    }
    const editor = this.shadowRoot.querySelector(".pricing-group-card");
    if (!editor) {
      return false;
    }
    const activeElement = this.shadowRoot.activeElement || editor.ownerDocument?.activeElement;
    return editor.matches(":focus-within")
      || editor.contains(activeElement)
      || Boolean(editor.querySelector("[data-pricing-group-field]:focus, [data-pricing-rule-field]:focus, [data-pricing-rule-day]:focus"));
  }

  _queueDeferredRender() {
    if (this._deferredRenderTimer) {
      clearTimeout(this._deferredRenderTimer);
    }
    const delay = Math.max(0, this._renderHoldUntil - Date.now());
    this._deferredRenderTimer = window.setTimeout(() => {
      this._deferredRenderTimer = null;
      if (!this._shouldHoldRender()) {
        if (this._isSharedBatterySelectorHeld()) {
          if (this._updateEmbeddedPageInPlace()) {
            return;
          }
          this._holdRenderWindow(5000);
          return;
        }
        if (this._updateEmbeddedPageInPlace()) {
          return;
        }
        this._render();
      }
    }, delay + 10);
  }

  _loadFoxessSetupDisplay() {
    try {
      const value = JSON.parse(localStorage.getItem(HEROS_PANEL_SETUP_DISPLAY_KEY) || "{}");
      const sensor = value.sensor !== false;
      const provider = value.provider !== false;
      return { sensor: sensor || !provider, provider: provider || !sensor };
    } catch (error) {
      return { sensor: true, provider: true };
    }
  }

  _saveFoxessSetupDisplay(display) {
    this._foxessSetupDisplay = { sensor: Boolean(display.sensor), provider: Boolean(display.provider) };
    try { localStorage.setItem(HEROS_PANEL_SETUP_DISPLAY_KEY, JSON.stringify(this._foxessSetupDisplay)); } catch (error) {}
  }

  _loadTheme() {
    return this._config.theme || "midnight";
  }

  _loadPage() {
    try {
      const url = new URL(window.location.href);
      const hashPage = new URLSearchParams(String(url.hash || "").replace(/^#/, "")).get(HEROS_PANEL_PAGE_FRAGMENT_KEY);
      const queryPage = url.searchParams.get(HEROS_PANEL_PAGE_FRAGMENT_KEY);
      return this._normalizePage(
        hashPage || queryPage || localStorage.getItem(HEROS_PANEL_PAGE_KEY) || "overview",
      );
    } catch (error) {
      return "overview";
    }
  }

  _loadDebugEnabled() {
    try {
      return localStorage.getItem(HEROS_PANEL_DEBUG_KEY) === "true";
    } catch (error) {
      return false;
    }
  }

  _loadShowVersionNumbers() {
    try {
      const stored = localStorage.getItem(HEROS_PANEL_SHOW_VERSIONS_KEY);
      return stored === null ? true : stored === "true";
    } catch (error) {
      return true;
    }
  }
  _loadShowVersionNumbers() {
    try {
      const stored = localStorage.getItem(HEROS_PANEL_SHOW_VERSIONS_KEY);
      return stored === null ? true : stored === "true";
    } catch (error) {
      return true;
    }
  }
  _loadSettingsFocus() {
    try {
      return localStorage.getItem("heros.panel.settings.focus") || "entities";
    } catch (error) {
      return "entities";
    }
  }

  _cleanCssValue(value, fallback) {
    const text = String(value ?? fallback ?? "").replace(/[;\r\n]/g, "").trim();
    return text || fallback;
  }

  _cssUrl(value) {
    const text = String(value ?? "").trim();
    if (!text) {
      return "none";
    }
    if (/^url\(/i.test(text)) {
      return text;
    }
    const escaped = text.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
    return `url("${escaped}")`;
  }

  _themeStyleVars() {
    const artUrl = this._config.theme_art_url
      || this._config.theme_background_art_url
      || this._config.theme_panel_art_url
      || "";
    return [
      `--heros-panel-art-image: ${this._cssUrl(artUrl)};`,
      `--heros-panel-art-size: ${this._cleanCssValue(this._config.theme_art_size, "cover")};`,
      `--heros-panel-art-position: ${this._cleanCssValue(this._config.theme_art_position, "center center")};`,
      `--heros-panel-art-opacity: ${this._cleanCssValue(this._config.theme_art_opacity, "0.18")};`,
    ].join(" ");
  }

  _saveTheme(theme) {
    if (!this._hass) {
      return;
    }
    const entryId = this._entryId();
    if (!entryId) {
      console.warn("Skipping panel theme save because no active entry_id is available.");
      return;
    }
    this._config = {
      ...this._config,
      theme,
    };
    this._hass.callService("heros", "set_panel_theme", {
      entry_id: entryId,
      panel_theme: theme,
    }).catch((error) => {
      console.error("Failed to save panel theme", error);
    });
  }

  _savePage(page) {
    try {
      const normalizedPage = this._normalizePage(page);
      localStorage.setItem(HEROS_PANEL_PAGE_KEY, normalizedPage);
      this._syncPageUrl(normalizedPage);
    } catch (error) {
      // Ignore storage failures in private browsing / restricted environments.
    }
  }

  _loadBatterySelection() {
    try {
      const stored = String(localStorage.getItem(HEROS_PANEL_BATTERY_PREFERENCE_KEY) || "").trim();
      return stored;
    } catch (error) {
      return "";
    }
  }

  _saveBatterySelection(option) {
    try {
      localStorage.removeItem(HEROS_PANEL_BATTERY_KEY);
      localStorage.removeItem("heros.panel.battery.preference.v2");
      const value = String(option || "").trim();
      if (value) {
        localStorage.setItem(HEROS_PANEL_BATTERY_PREFERENCE_KEY, value);
      } else {
        localStorage.removeItem(HEROS_PANEL_BATTERY_PREFERENCE_KEY);
      }
    } catch (error) {}
  }

  _applyInitialBatterySelectionPreference() {
    if (!this._hass) return;
    if (this._initialBatterySelectionApplied) return;
    const selector = this._hass.states?.[this._settingsTargetId()];
    const options = this._sharedBatterySelectorOptions(selector);
    if (!options.includes("All systems")) return;
    this._initialBatterySelectionApplied = true;
    const saved = String(this._batterySelectionPreference || "").trim();
    const desired = options.includes(saved) ? saved : "All systems";
    const current = String(selector?.state || "").trim();
    if (current === desired) return;
    this._pendingBatterySelection = desired;
    this._holdBatterySelectorWindow(10000);
    this._syncEmbeddedSelectionStateInPlace();
    this._updateSharedBatterySelectorInPlace();
    this._batterySelectionCorrectionInFlight = true;
    void this._selectSharedBatteryOption(desired).finally(() => {
      this._batterySelectionCorrectionInFlight = false;
    });
  }
  _syncPageUrl(page) {
    try {
      const url = new URL(window.location.href);
      url.hash = `${HEROS_PANEL_PAGE_FRAGMENT_KEY}=${encodeURIComponent(this._normalizePage(page))}`;
      window.history.replaceState({}, "", url);
    } catch (error) {
      // Ignore URL sync failures in sandboxed or restricted environments.
    }
  }

  _saveDebugEnabled(enabled) {
    try {
      localStorage.setItem(HEROS_PANEL_DEBUG_KEY, enabled ? "true" : "false");
    } catch (error) {
      // Ignore storage failures in private browsing / restricted environments.
    }
  }

  _setShowVersionNumbers(enabled) {
    this._showVersionNumbers = Boolean(enabled);
    try { localStorage.setItem(HEROS_PANEL_SHOW_VERSIONS_KEY, this._showVersionNumbers ? "true" : "false"); } catch (error) {}
    this._render();
  }

  _saveSettingsFocus(focus) {
    try {
      localStorage.setItem("heros.panel.settings.focus", focus);
    } catch (error) {
      // Ignore storage failures in private browsing / restricted environments.
    }
  }

  _clearPolicyChargeLiveRefreshTimer() {
    if (this._policyChargeLiveRefreshTimer) {
      window.clearInterval(this._policyChargeLiveRefreshTimer);
      this._policyChargeLiveRefreshTimer = null;
    }
  }

  async _refreshPolicyChargeLiveValues() {
    if (this._page !== "policy") {
      return;
    }
    const entryId = this._entryId();
    if (!entryId) {
      return;
    }
    try {
      await this._hass?.callService?.("heros", "refresh_state", {
        entry_id: entryId,
      });
    } catch (error) {
      // Keep the page responsive if a refresh call fails briefly.
    }
    this._ensurePolicyChargeFileLoaded();
    this._render();
  }

  _syncPolicyChargeLiveRefreshTimer() {
    if (this._page !== "policy") {
      this._clearPolicyChargeLiveRefreshTimer();
      return;
    }
    if (this._policyChargeLiveRefreshTimer) {
      return;
    }
    this._policyChargeLiveRefreshTimer = window.setInterval(() => {
      this._refreshPolicyChargeLiveValues();
    }, HEROS_POLICY_LIVE_REFRESH_MS);
  }

  _loadPricingDraft() {
    return this._pricingDraftCache && typeof this._pricingDraftCache === "object"
      ? { ...this._pricingDraftCache }
      : {};
  }

  _isForecastInteractionTarget(target) {
    return target?.dataset?.forecastField !== undefined
      || target?.dataset?.forecastFieldToggle !== undefined
      || target?.dataset?.forecastFieldOption !== undefined;
  }

  _isForecastSelectorHeld() {
    if (Date.now() < this._forecastSelectorHoldUntil) {
      return true;
    }
    if (!this.shadowRoot) {
      return false;
    }
    const activeElement = this.shadowRoot.activeElement || this.shadowRoot.ownerDocument?.activeElement;
    if (this._isForecastInteractionTarget(activeElement)) {
      return true;
    }
    const selector = this.shadowRoot.querySelector("[data-forecast-field], [data-forecast-field-toggle], [data-forecast-field-option]");
    if (!selector) {
      return false;
    }
    return activeElement === selector
      || activeElement?.closest?.("[data-forecast-field]")
      || selector.matches(":focus")
      || selector.matches(":focus-within");
  }

  _savePricingDraft(draft) {
    this._pricingDraftCache = draft && typeof draft === "object" ? { ...draft } : {};
  }

  _clearPricingDraft() {
    this._pricingDraftCache = {};
  }

  _setTheme(theme) {
    this._theme = theme;
    this._saveTheme(theme);
    this._render();
  }

  _setPage(page) {
    const previousPage = this._page;
    this._page = this._normalizePage(page);
    if (this._page !== previousPage && this._batterySelectorOpen) {
      this._closeSharedBatterySelector();
    }
    if (this._page === "pricing" && previousPage !== "pricing") {
      this._invalidatePricingFileLoad();
    }
    this._savePage(this._page);
    this._syncPolicyChargeLiveRefreshTimer();
    this._render();
  }

  _setDebugEnabled(enabled) {
    const next = Boolean(enabled);
    this._debugEnabled = next;
    this._saveDebugEnabled(next);
    if (!next && this._page === "debug") {
      this._page = "overview";
      this._savePage("overview");
    }
    this._render();
  }

  _normalizePage(page) {
    const availablePages = this._availablePages();
    const requested = String(page || "overview").trim().toLowerCase();
    if (requested === "forecast") {
      return "solar";
    }
    return availablePages.some((item) => item.value === requested) ? requested : "overview";
  }

  _pageHref(page) {
    try {
      const url = new URL(window.location.href);
      url.hash = `${HEROS_PANEL_PAGE_FRAGMENT_KEY}=${encodeURIComponent(this._normalizePage(page))}`;
      return url.toString();
    } catch (error) {
      return `#${HEROS_PANEL_PAGE_FRAGMENT_KEY}=${encodeURIComponent(this._normalizePage(page))}`;
    }
  }

  _availablePages() {
    return HEROS_PANEL_PAGES.filter((page) => page.value !== "debug" || this._debugEnabled);
  }

  _syncStoredState() {
    this._theme = this._loadTheme();
    this._debugEnabled = this._loadDebugEnabled();
    this._showVersionNumbers = this._loadShowVersionNumbers();
    this._page = this._loadPage();
  }

  _handleLocationChange() {
    this._recordRuntimeTrace("route", window.location.pathname + window.location.hash);
    const nextPage = this._loadPage();
    if (nextPage !== this._page) {
      this._page = nextPage;
      if (this._page === "pricing") {
        this._invalidatePricingFileLoad();
      }
    }
    this._ensurePricingFileLoaded();
    this._render();
  }

  _handleStorageChange(event) {
    const key = String(event?.key || "");
    if (!key) {
      return;
    }
    const pageKey = HEROS_PANEL_PAGE_KEY;
    const debugKey = HEROS_PANEL_DEBUG_KEY;
    if (![pageKey, debugKey].includes(key)) {
      return;
    }
    this._syncStoredState();
    this._ensurePricingFileLoaded();
    this._ensurePolicyChargeFileLoaded();
    this._render();
  }

  _hasPricingUrlAction() {
    try {
      return Boolean(new URL(window.location.href).searchParams.get("heros_action"));
    } catch (error) {
      return false;
    }
  }

  _pricingEditorModeFromUrl() {
    try {
      const mode = new URL(window.location.href).searchParams.get("heros_editor");
      return String(mode || "").trim().toLowerCase();
    } catch (error) {
      return "";
    }
  }

  _processPricingUrlAction() {
    if (this._processingPricingUrlAction) {
      return;
    }
    let url;
    try {
      url = new URL(window.location.href);
    } catch (error) {
      return;
    }
    const action = url.searchParams.get("heros_action");
    if (!action) {
      return;
    }
    if (!this._hass) {
      return;
    }
    this._processingPricingUrlAction = true;
    try {
      const model = this._loadPricingUi();
      if (action === "add_group" || action === "update_group") {
        const group = {
          ...this._pricingUiGroupDefaults(),
          group_id: action === "update_group"
            ? String(url.searchParams.get("group_id") || model.activeGroupId || "").trim()
            : this._generateRuleId(),
          label: String(url.searchParams.get("group_label") || "").trim(),
          provider: "",
          effective_start_date: this._normalizePricingDate(url.searchParams.get("effective_start_date")),
          pricing_type: String(url.searchParams.get("pricing_type") || "dynamic").toLowerCase() === "fixed" ? "fixed" : "dynamic",
          daily_connection_charge: String(url.searchParams.get("daily_connection_charge") || "").trim(),
          other_charges: String(url.searchParams.get("other_charges") || "").trim(),
          notes: String(url.searchParams.get("notes") || "").trim(),
          rules: [],
        };
        group.label = group.label || `Rates from ${group.effective_start_date || "new group"}`;
        const existingGroup = (model.groups || []).find((item) => String(item.group_id || "") === String(group.group_id || ""));
        if (action === "update_group" && existingGroup?.effective_start_date) {
          group.effective_start_date = String(existingGroup.effective_start_date || "");
        }
        if (!group.effective_start_date) {
          model.warning = "Rate group effective start date is required.";
        } else if ((model.groups || []).some((item) => (
          String(item.effective_start_date || "") === group.effective_start_date
          && String(item.group_id || "") !== String(group.group_id || "")
        ))) {
          model.warning = `A rate group already starts on ${group.effective_start_date}. Delete it or choose a different start date.`;
        } else {
          group.rules = Array.isArray(existingGroup?.rules) ? existingGroup.rules : [];
          if (action === "update_group" && group.group_id) {
            model.groups = (model.groups || []).map((item) => (
              String(item.group_id || "") === String(group.group_id || "") ? group : item
            ));
          } else {
            model.groups = [...(model.groups || []), group];
          }
          model.activeGroupId = group.group_id;
          model.warning = "";
          this._pricingUiGroupDraft = {};
          this._callPricingGroupService(group);
        }
        this._savePricingUi(model);
      }
      if (action === "add_rule") {
        const group = this._pricingUiActiveGroup(model);
        const recordType = String(url.searchParams.get("record_type") || "buy").toLowerCase() === "sell" ? "sell" : "buy";
        if (!group) {
          model.warning = "Add or select a rate group before adding records.";
        } else {
          const rule = {
            ...this._pricingUiRuleDefaults(recordType),
            rule_id: this._generateRuleId(),
            label: String(url.searchParams.get("rule_label") || "").trim(),
            start_time: String(url.searchParams.get("start_time") || "").trim(),
            end_time: String(url.searchParams.get("end_time") || "").trim(),
            import_rate: String(url.searchParams.get("import_rate") || "").trim(),
            export_rate: String(url.searchParams.get("export_rate") || url.searchParams.get("export_tier_1_rate") || "").trim(),
            record_type: recordType,
          };
          const warning = this._pricingUiValidationForRule(group, rule);
          if (warning) {
            model.warning = warning;
          } else {
            group.rules = [...(Array.isArray(group.rules) ? group.rules : []), rule];
            model.warning = "";
            this._resetPricingUiRuleDraft(recordType);
            this._callPricingRecordService(group.group_id, rule).then(() => {
              const savedModel = this._loadPricingUi();
              savedModel.warning = "";
              this._savePricingUi(savedModel);
              if (this._page === "pricing") {
                this._render();
              }
            }).catch(() => {});
          }
        }
        this._savePricingUi(model);
      }
      window.history.replaceState({}, "", `${url.pathname}#${HEROS_PANEL_PAGE_FRAGMENT_KEY}=pricing`);
    } finally {
      this._processingPricingUrlAction = false;
    }
  }

  _pricingActionHref(action, values = {}) {
    const params = new URLSearchParams({
      heros_page: "pricing",
      heros_action: action,
      ...Object.fromEntries(Object.entries(values).map(([key, value]) => [key, String(value ?? "")])),
    });
    return `/heros?${params.toString()}#${HEROS_PANEL_PAGE_FRAGMENT_KEY}=pricing`;
  }

  _pricingEditorHref(mode = "modify") {
    const params = new URLSearchParams({
      heros_page: "pricing",
      heros_editor: String(mode || "modify"),
    });
    return `/heros?${params.toString()}#${HEROS_PANEL_PAGE_FRAGMENT_KEY}=pricing`;
  }

  _setPricingEditorUrl(mode = "modify") {
    try {
      const normalizedMode = String(mode || "modify").trim().toLowerCase() || "modify";
      const url = new URL(window.location.href);
      url.searchParams.set("heros_page", "pricing");
      url.searchParams.set("heros_editor", normalizedMode);
      url.hash = `${HEROS_PANEL_PAGE_FRAGMENT_KEY}=pricing`;
      window.history.replaceState({}, "", url.toString());
    } catch (error) {
      // Keep local editor state even if the browser blocks URL updates.
    }
  }

  _clearPricingEditorUrl() {
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete("heros_editor");
      url.searchParams.delete("heros_action");
      url.searchParams.set("heros_page", "pricing");
      url.hash = `${HEROS_PANEL_PAGE_FRAGMENT_KEY}=pricing`;
      window.history.replaceState({}, "", url.toString());
    } catch (error) {
      // Keep the saved data even if the browser blocks URL cleanup.
    }
  }

  _clearPricingUiEditorState({ clearUrl = true, releaseRenderHold = true } = {}) {
    this._pricingGroupSelectorOpen = false;
    this._pricingGroupEditorOpen = false;
    this._pricingRecordEditorMode = "";
    this._pricingUiGroupDraft = {};
    this._pricingUiForcedGroupType = "";
    this._pricingUiRuleDrafts = {
      buy: this._pricingUiRuleDefaults("buy"),
      sell: this._pricingUiRuleDefaults("sell"),
    };
    this._pricingUiRuleDraft = this._pricingUiRuleDrafts.buy;
    if (releaseRenderHold) this._renderHoldUntil = 0;
    if (clearUrl) this._clearPricingEditorUrl();
  }

  _pricingHelpContent(section) {
    const content = {
      group: [
        "Group: the label shown in the selector and summary card.",
        "Effective Date: when this rate group becomes active.",
        "Type: fixed or dynamic pricing mode.",
        "Daily Supply Charge (cents): the daily fixed charge for this group, entered in cents.",
        "Other charges: any extra notes or fees that apply to the group.",
        "Notes: free text for anything else you want to remember.",
      ],
      buy: [
        "Purchase tariff: choose a named tariff label or add a new one.",
        "Start: start time for the buy price window.",
        "End: end time for the buy price window.",
        "Import rate: the energy rate charged for this buy window.",
      ],
      policy_charge: [
        "Battery Charge maps to the Buy Price side of the policy flow.",
        "Charge Now and Stop Charging are immediate API actions; only one is shown at a time.",
        "Charge Policy turns scheduled charging on or off. When off, the schedule details are hidden.",
        "Add Charge Row opens a local row editor for charge start/end times and days.",
        "Save Charge stores the charge settings locally while we finalise the provider save path.",
      ],
      battery_hero_summary: [
        "Mapped Bytewatt field: use this selector when the current Bytewatt field is the wrong source for that hero value.",
        "Scope: use this selector when the value source is correct, but you want a different scope such as All Systems, Selected Battery, or Per Battery.",
        "Reset: restores one hero row back to its default field and scope.",
        "Reset All Battery Hero Overrides: clears every local battery hero override and returns the whole summary to defaults.",
        "Use these controls to test and compare Bytewatt mappings before we make any mapping permanent.",
      ],
      solar_hero_summary: [
        "Mapped Bytewatt field: use this selector when the current solar or MPPT field is the wrong Bytewatt source.",
        "Scope: use this selector when the field is correct, but you want a different scope such as All Systems, Selected Battery, or Per Battery.",
        "Reset: restores one solar row back to its default field and scope.",
        "Reset All Solar Hero Overrides: clears every local solar hero override and returns the whole summary to defaults.",
        "Use these controls to test solar power and MPPT mappings before we make any mapping permanent.",
      ],
      sell: [
        "Feed-in tariff: the label for the export price window.",
        "Start: start time for the sell price window.",
        "End: end time for the sell price window.",
        "First block up to (kWh): optional first block size for tiered export pricing.",
        "First block rate (cents/kWh): rate for the first export block.",
        "Remainder rate (cents/kWh): rate after the first export block.",
      ],
    };
    return Array.isArray(content[section]) ? content[section] : [];
  }

  _pricingDisplayType(value) {
    return String(value || "dynamic").trim().toLowerCase() === "fixed" ? "Fixed" : "Dynamic";
  }

  _pricingDisplayDayLabel(day) {
    if (day === "public_holiday") {
      return "Public holiday";
    }
    return String(day || "").toUpperCase();
  }

  _formatPricingTime(value, fallback = "") {
    const text = String(value || fallback || "").trim();
    const match = /^(\d{1,2}):(\d{2})$/.exec(text);
    if (!match) {
      return text;
    }
    const hour = Math.min(23, Math.max(0, Number(match[1])));
    const minute = Math.min(59, Math.max(0, Number(match[2])));
    const suffix = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;
    return `${String(displayHour).padStart(2, "0")}:${String(minute).padStart(2, "0")} ${suffix}`;
  }

  _pricingSummaryDayLabel(day) {
    if (day === "public_holiday") {
      return "Public holiday";
    }
    return String(day || "").slice(0, 3).toUpperCase();
  }

  _pricingWarningSection(message = "") {
    const text = String(message || "").toLowerCase();
    if (!text) {
      return "";
    }
    if (text.includes("group cannot be deleted")) {
      return "group";
    }
    if (text.includes("export rate") || text.includes("feed-in") || text.includes("sell ")) {
      return "sell";
    }
    if (text.includes("import rate") || text.includes("purchase tariff") || text.includes("buy ")) {
      return "buy";
    }
    if (text.includes("rule label") || text.includes("start time") || text.includes("end time") || text.includes("overlapping") || text.includes("record")) {
      return "records";
    }
    return "group";
  }

  _renderHelpButton(section, label) {
    const active = this._pricingHelpOpen === section;
    return `
      <button
        type="button"
        class="pricing-help-button ${active ? "is-active" : ""}"
        data-pricing-help="${section}"
        aria-expanded="${active ? "true" : "false"}"
        aria-label="${this._escapeHtml(label)} help"
      >
        ?
      </button>
    `;
  }

  _renderHelpPanel(section) {
    if (this._pricingHelpOpen !== section) {
      return "";
    }
    const items = this._pricingHelpContent(section);
    return `
      <div class="pricing-help-panel" role="note">
        ${items.map((item) => `<p>${this._escapeHtml(item)}</p>`).join("")}
      </div>
    `;
  }

  _normalizePricingDate(value) {
    const text = String(value || "").trim();
    if (!text) {
      return "";
    }
    const isoMatch = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (isoMatch) {
      return text;
    }
    const localMatch = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (localMatch) {
      const [, day, month, year] = localMatch;
      return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
    }
    return "";
  }

  _updatePricingActionLinks() {
    if (!this.shadowRoot) {
      return;
    }
    const groupDraft = this._readPricingUiGroupForm();
    const model = this._loadPricingUi();
    const activeGroup = this._pricingUiActiveGroup(model);
    const updateGroupLink = this.shadowRoot.querySelector('[data-pricing-action-link="update_group"]');
    if (updateGroupLink) {
      updateGroupLink.href = this._pricingActionHref("update_group", {
        group_id: activeGroup?.group_id || groupDraft.group_id,
        group_label: groupDraft.label,
        effective_start_date: activeGroup?.effective_start_date || groupDraft.effective_start_date,
        pricing_type: groupDraft.pricing_type,
        daily_connection_charge: groupDraft.daily_connection_charge,
        other_charges: groupDraft.other_charges,
        notes: groupDraft.notes,
      });
    }
    const groupLink = this.shadowRoot.querySelector('[data-pricing-action-link="add_group"]');
    if (groupLink) {
      groupLink.href = this._pricingActionHref("add_group", {
        group_label: groupDraft.label,
        effective_start_date: groupDraft.effective_start_date,
        pricing_type: groupDraft.pricing_type,
        daily_connection_charge: groupDraft.daily_connection_charge,
        other_charges: groupDraft.other_charges,
        notes: groupDraft.notes,
      });
    }
    ["buy", "sell"].forEach((recordType) => {
      const draft = this._readPricingUiRuleForm(recordType);
      const link = this.shadowRoot.querySelector(`[data-pricing-action-link="add_rule"][data-pricing-record-type="${recordType}"]`);
      if (link) {
        link.href = this._pricingActionHref("add_rule", {
          record_type: recordType,
          rule_label: draft.label,
          start_time: draft.start_time,
          end_time: draft.end_time,
          import_rate: draft.import_rate,
          export_rate: draft.export_rate,
        });
      }
    });
  }

  _refreshPricingActionLink(link) {
    if (!link?.dataset?.pricingActionLink) {
      return;
    }
    this._updatePricingActionLinks();
  }

  _submitPricingGroupForm(form, action) {
    if (!form) {
      return;
    }
    const group = this._readPricingUiGroupForm();
    const model = this._loadPricingUi();
    const activeGroup = this._pricingUiActiveGroup(model);
    const href = this._pricingActionHref(action, {
      group_id: action === "update_group" ? (activeGroup.group_id || group.group_id) : "",
      group_label: group.label,
      effective_start_date: group.effective_start_date,
      pricing_type: group.pricing_type,
      daily_connection_charge: group.daily_connection_charge,
      other_charges: group.other_charges,
      notes: group.notes,
    });
    window.location.href = href;
  }

  _isPricingAutoCommitRateReady(value) {
    const text = String(value ?? "").trim();
    return /^\d+(?:\.\d+)?$/.test(text) && Number(text) > 0;
  }

  _pricingAutoCommitSignature(kind, payload = {}) {
    return [
      kind,
      payload.group_id || "",
      payload.label || "",
      payload.effective_start_date || "",
      payload.plan_name || "",
      payload.start_time || "",
      payload.end_time || "",
      payload.import_rate || "",
      payload.export_rate || "",
    ].map((value) => String(value ?? "").trim()).join("|");
  }

  _pricingGroupReadyForAutoCommit(group) {
    return Boolean(
      String(group?.label || "").trim()
      && /^\d{4}-\d{2}-\d{2}$/.test(String(group?.effective_start_date || "").trim()),
    );
  }

  _pricingRuleReadyForAutoCommit(rule) {
    const recordType = String(rule?.record_type || "buy").toLowerCase() === "sell" ? "sell" : "buy";
    const hasCoreFields = Boolean(
      String(rule?.label || "").trim()
      && /^\d{2}:\d{2}$/.test(String(rule?.start_time || "").trim())
      && /^\d{2}:\d{2}$/.test(String(rule?.end_time || "").trim()),
    );
    if (!hasCoreFields) {
      return false;
    }
    if (recordType === "sell") {
      return this._isPricingAutoCommitRateReady(rule?.export_rate);
    }
    return this._isPricingAutoCommitRateReady(rule?.import_rate);
  }

  _schedulePricingAutoCommit(recordType = "") {
    // Disabled intentionally: pricing fields must behave like a normal form.
    // Saving happens only when the user chooses Save/Add.
  }

  _tryPricingAutoCommit(recordType = "") {
    if (this._page !== "pricing") {
      return false;
    }
    if (recordType) {
      const model = this._loadPricingUi();
      const group = this._pricingUiActiveGroup(model);
      if (!group) {
        return false;
      }
      const rule = this._readPricingUiRuleForm(recordType);
      if (!this._pricingRuleReadyForAutoCommit(rule)) {
        return false;
      }
      const warning = this._pricingUiValidationForRule(group, rule);
      if (warning) {
        return false;
      }
      const signature = this._pricingAutoCommitSignature(`rule:${recordType}`, {
        ...rule,
        group_id: group.group_id,
      });
      if (signature === this._lastPricingAutoCommitSignature) {
        return false;
      }
      this._lastPricingAutoCommitSignature = signature;
      this._handlePricingUiAddRule(recordType);
      return true;
    }

    const group = this._readPricingUiGroupForm();
    if (!this._pricingGroupReadyForAutoCommit(group)) {
      return false;
    }
    const model = this._loadPricingUi();
    if ((model.groups || []).some((item) => String(item.effective_start_date || "") === String(group.effective_start_date || ""))) {
      return false;
    }
    const signature = this._pricingAutoCommitSignature("group", group);
    if (signature === this._lastPricingAutoCommitSignature) {
      return false;
    }
    this._lastPricingAutoCommitSignature = signature;
    this._handlePricingUiAddGroup();
    return true;
  }

  _states() {
    return Object.values(this._hass?.states || {});
  }

  _recordRuntimeTrace(kind, detail) {
    try {
      const history = this._runtimeTrace();
      history.push({
        at: new Date().toISOString(),
        kind: String(kind || "event"),
        detail: String(detail || "").replace(/\s+/g, " ").slice(0, 300),
      });
      localStorage.setItem(HEROS_PANEL_RUNTIME_TRACE_KEY, JSON.stringify(history.slice(-8)));
    } catch (error) {
      // Tracing must never affect the panel if browser storage is unavailable.
    }
  }

  _runtimeTrace() {
    try {
      const parsed = JSON.parse(localStorage.getItem(HEROS_PANEL_RUNTIME_TRACE_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  _foxessSetupEntityIds() {
    return [
      "sensor.heros_pv_power",
      "sensor.heros_total_solar_generation",
      "sensor.heros_pv_generated_today",
      "sensor.heros_consumed_today",
      "sensor.heros_communication_status",
      "sensor.heros_operating_mode",
      "sensor.heros_alarm_state",
      "sensor.heros_battery_percentage",
      "sensor.heros_battery_voltage",
      "sensor.heros_battery_current",
      "sensor.heros_battery_temperature",
      "sensor.heros_battery_state_of_health",
      "sensor.heros_battery_cycles",
      "sensor.heros_battery_remaining_capacity",
      "sensor.heros_battery_charged_today",
      "sensor.heros_battery_discharged_today",
      "sensor.heros_house_consumption",
      "sensor.heros_eps_output_power",
      "sensor.heros_pv_string_1_voltage",
      "sensor.heros_pv_string_1_current",
      "sensor.heros_pv_string_2_voltage",
      "sensor.heros_pv_string_2_current",
      "sensor.heros_pv_string_3_voltage",
      "sensor.heros_pv_string_3_current",
      "sensor.heros_pv_string_4_voltage",

      "sensor.heros_pv_string_4_current",
      "sensor.heros_pv_string_1_power",
      "sensor.heros_pv_string_2_power",
      "sensor.heros_pv_string_3_power",
      "sensor.heros_pv_string_4_power",
      "sensor.heros_battery_capacity",
      "sensor.heros_battery_charging_power",
      "sensor.heros_battery_discharging_power",
      "sensor.heros_battery_max_charge_current",
      "sensor.heros_battery_max_discharge_current",
      "sensor.heros_grid_status",
      "sensor.heros_feedin_power",
      "sensor.heros_grid_consumption_power",
      "sensor.heros_ac_power",
      "sensor.heros_battery_usable_capacity",
      "sensor.heros_battery_power",
      "sensor.heros_total_battery_charge",
      "sensor.heros_total_battery_discharge",
      "sensor.heros_grid_consumption",
      "sensor.heros_grid_import_today",
      "sensor.heros_grid_power_consumption",
      "sensor.heros_feed_in_today",
      "sensor.heros_total_feed_in",
      "sensor.heros_grid_voltage",
      "sensor.heros_grid_current",
      "sensor.heros_grid_frequency",
      "sensor.heros_co2_reduction",
      "sensor.heros_trees_planted",
      "sensor.heros_last_update",
    ];
  }

  _captureFoxessSetupLiveStates(hass) {
    let found = false;
    const states = hass?.states || {};
    this._foxessSetupEntityIds().forEach((entityId) => {
      const state = states[entityId];
      if (state && state.state !== "unknown" && state.state !== "unavailable") {
        this._foxessSetupLiveStates[entityId] = state;
        found = true;
      }
    });
    return found;
  }

  _foxessSetupState(entityId) {
    const current = this._hass?.states?.[entityId]
      || this._states().find((item) => item?.entity_id === entityId);
    if (current && current.state !== "unknown" && current.state !== "unavailable") {
      return current;
    }
    return this._foxessSetupLiveStates[entityId] || current;
  }

  _configuredEntityId(key) {
    const entityId = String(this._config?.[key] || "").trim();
    return entityId || null;
  }

  _configuredEntityState(key, fallback = "Unavailable") {
    const entityId = this._configuredEntityId(key);
    if (!entityId) {
      return fallback;
    }
    return this._formatEntityState(this._hass?.states?.[entityId], fallback);
  }

  _entryId() {
    const entryId = String(this._config?.entry_id || "").trim();
    if (entryId && entryId !== "frontend_panel_registered") {
      this._rememberEntryId(entryId);
      return entryId;
    }
    return undefined;
  }

  _rememberEntryId(entryId) {
    const normalized = String(entryId || "").trim();
    if (!normalized || normalized === "frontend_panel_registered") {
      return;
    }
    this._lastKnownEntryId = normalized;
    try {
      localStorage.setItem(HEROS_PANEL_ENTRY_ID_KEY, normalized);
    } catch (error) {
      // Ignore storage failures in private browsing / restricted environments.
    }
  }

  _storedEntryId() {
    if (this._lastKnownEntryId) {
      return this._lastKnownEntryId;
    }
    try {
      const remembered = String(localStorage.getItem(HEROS_PANEL_ENTRY_ID_KEY) || "").trim();
      if (remembered) {
        this._lastKnownEntryId = remembered;
      }
      return remembered;
    } catch (error) {
      return "";
    }
  }

  _pricingStorageKey(baseKey) {
    const entryId = this._entryId() || this._storedEntryId() || "default";
    return `${baseKey}.${entryId}`;
  }

  _stateForConfiguredEntity(configKey, fallbackKey, domain = "sensor", fallback = "Unavailable") {
    const configured = this._configuredEntityState(configKey, null);
    if (configured !== null && configured !== undefined) {
      return configured;
    }
    return this._formattedState(fallbackKey, domain, fallback);
  }

  _forecastEntityCandidates() {
    const states = this._states();
    const pick = (patterns) => states.find((entity) => {
      if (!entity?.entity_id?.startsWith("sensor.")) {
        return false;
      }
      const haystack = [
        entity.entity_id,
        entity?.attributes?.friendly_name || "",
        entity?.attributes?.name || "",
        entity?.name || "",
      ]
        .map((value) => String(value || "").toLowerCase())
        .join(" ");
      return patterns.some((pattern) => pattern.test(haystack));
    });

    return HEROS_FORECAST_ENTITY_FIELDS.reduce((result, item) => {
      result[item.slot] = pick(item.patterns) || null;
      return result;
    }, {});
  }

  _forecastMappingState() {
    const candidates = this._forecastEntityCandidates();
    const configured = HEROS_FORECAST_ENTITY_FIELDS.reduce((result, item) => {
      result[item.slot] = this._configuredEntityId(item.configKey) || "";
      return result;
    }, {
      provider: this._config?.forecast_provider || "none",
    });
    const stored = this._loadForecastMapping();
    const storedWithConfigFallback = HEROS_FORECAST_ENTITY_FIELDS.reduce((result, item) => {
      result[item.slot] = stored[item.slot] || configured[item.slot] || "";
      return result;
    }, {
      provider: stored.provider || configured.provider,
    });
    const mapping = HEROS_FORECAST_ENTITY_FIELDS.map((item) => ({
      slot: item.slot,
      entityId: this._configuredEntityId(item.configKey) || storedWithConfigFallback[item.slot] || "",
      entity: this._configuredEntityId(item.configKey) || storedWithConfigFallback[item.slot]
        ? this._hass?.states?.[this._configuredEntityId(item.configKey) || storedWithConfigFallback[item.slot]]
        : null,
    }));

    return {
      provider: storedWithConfigFallback.provider || configured.provider,
      mapping,
      candidates,
      stored: storedWithConfigFallback,
    };
  }

  _forecastProviderSensorPatterns(provider) {
    switch (String(provider || "none")) {
      case "forecast_solar":
        return [
          /(^|\.)forecast_?solar/i,
          /(^|\.)(solar_)?forecast/i,
          /(^|\.)(forecast_generation|solar_forecast|forecast_power|forecast_peak)/i,
          /(^|\.)energy_production/i,
          /(^|\.)power_production/i,
          /(^|\.)current_hour/i,
          /(^|\.)next_hour/i,
          /(^|\.)remaining_today/i,
          /(^|\.)highest_peak_time/i,
          /estimated energy production.*today/i,
          /estimated energy production.*tomorrow/i,
          /estimated energy production.*this hour/i,
          /estimated energy production.*next hour/i,
          /estimated energy production.*remaining today/i,
          /estimated energy production.*remaining/i,
          /estimated energy production.*left/i,
          /estimated power production.*now/i,
          /estimated power production.*in 1 hour/i,
          /estimated power production.*1 hour/i,
          /estimated power production.*in 1h/i,
          /estimated power production.*in 12 hours/i,
          /estimated power production.*in 24 hours/i,
          /estimated power production.*peak.*today/i,
          /estimated power production.*peak.*tomorrow/i,
          /highest power peak time.*today/i,
          /highest power peak time.*tomorrow/i,
          /peak time.*today/i,
          /peak time.*tomorrow/i,
        ];
      case "solcast":
        return [
          /(^|\.)solcast/i,
          /(^|\.)(forecast_generation|solar_forecast|forecast_power|forecast_peak)/i,
        ];
      case "other":
      case "none":
      default:
        return [
          /(^|\.)(forecast_generation|solar_forecast|forecast_power|forecast_peak)/i,
        ];
    }
  }

  _forecastEntityCandidatesForProvider(forecastState) {
    const provider = String(forecastState?.stored?.provider || forecastState?.provider || "none");
    const patterns = this._forecastProviderSensorPatterns(provider);
    const seen = new Set();
    return this._states()
      .filter((entity) => entity?.entity_id?.startsWith("sensor."))
      .filter((entity) => {
        const haystack = [
          entity?.entity_id || "",
          entity?.attributes?.friendly_name || "",
          entity?.attributes?.name || "",
          entity?.name || "",
        ]
          .map((value) => String(value || "").toLowerCase())
          .join(" ");
        return patterns.some((pattern) => pattern.test(haystack));
      })
      .filter((entity) => {
        if (seen.has(entity.entity_id)) {
          return false;
        }
        seen.add(entity.entity_id);
        return true;
      })
      .map((entity) => ({
        value: entity.entity_id,
        label: `${entity.entity_id} · ${this._formatEntityState(entity, "Unavailable")}`,
      }))
      .sort((a, b) => a.label.localeCompare(b.label))
      .concat([
        {
          value: "",
          label: "Not set",
        },
      ]);
  }

  _forecastInferProviderFromMapping(mapping = {}) {
    const entityIds = HEROS_FORECAST_ENTITY_FIELDS
      .map((item) => String(mapping?.[item.slot] || "").trim())
      .filter(Boolean);
    if (!entityIds.length) {
      return "none";
    }
    const haystacks = entityIds.map((entityId) => {
      const entity = this._hass?.states?.[entityId];
      return [
        entityId,
        entity?.attributes?.friendly_name || "",
        entity?.attributes?.name || "",
        entity?.name || "",
      ]
        .map((value) => String(value || "").toLowerCase())
        .join(" ");
    });
    const providers = ["forecast_solar", "solcast"];
    let winner = { provider: "none", score: 0 };
    providers.forEach((provider) => {
      const patterns = this._forecastProviderSensorPatterns(provider);
      const score = haystacks.reduce((total, haystack) => (
        total + (patterns.some((pattern) => pattern.test(haystack)) ? 1 : 0)
      ), 0);
      if (score > winner.score) {
        winner = { provider, score };
      }
    });
    return winner.provider;
  }

  _loadForecastMapping() {
    if (this._forecastSetupDraft && typeof this._forecastSetupDraft === "object") {
      return this._forecastSetupDraft;
    }
    return HEROS_FORECAST_ENTITY_FIELDS.reduce((result, item) => {
      result[item.slot] = String(this._config?.[item.configKey] || "").trim();
      return result;
    }, {
      provider: String(this._config?.forecast_provider || "none").trim() || "none",
    });
  }

  _saveForecastMapping(mapping) {
    this._forecastSetupDraft = mapping && typeof mapping === "object" ? { ...mapping } : null;
  }

  _saveForecastDraftFromInputs() {
    if (!this.shadowRoot) {
      return null;
    }
    const mapping = {
      provider: this.shadowRoot.querySelector('[data-forecast-field="forecast_provider"]')?.value || "none",
    };
    HEROS_FORECAST_ENTITY_FIELDS.forEach((item) => {
      mapping[item.slot] = this.shadowRoot.querySelector(`[data-forecast-field="${item.configKey}"]`)?.value || "";
    });
    const seeded = this._forecastSeededMapping(mapping.provider, mapping);
    this._saveForecastMapping(seeded);
    this._holdForecastWindow(2500);
    this._queueDeferredRender();
    return seeded;
  }

  _forecastSeededMapping(provider, current = {}) {
    const next = {
      provider: String(provider || "none"),
    };
    if (next.provider === "none") {
      HEROS_FORECAST_ENTITY_FIELDS.forEach((item) => {
        next[item.slot] = String(current[item.slot] || "");
      });
      return next;
    }
    HEROS_FORECAST_ENTITY_FIELDS.forEach((item) => {
      const existing = String(current[item.slot] || "").trim();
      if (existing) {
        next[item.slot] = existing;
        return;
      }
      const states = this._states().filter((entity) => entity?.entity_id?.startsWith("sensor."));
      const candidate = states.find((entity) => {
        const haystack = [
          entity?.entity_id || "",
          entity?.attributes?.friendly_name || "",
          entity?.attributes?.name || "",
          entity?.name || "",
        ]
          .map((value) => String(value || "").toLowerCase())
          .join(" ");
        return item.patterns.some((pattern) => pattern.test(haystack));
      });
      next[item.slot] = candidate?.entity_id || "";
    });
    return next;
  }

  _forecastServicePayload(mapping) {
    const payload = {
      forecast_provider: String(mapping?.provider || "none"),
    };
    HEROS_FORECAST_ENTITY_FIELDS.forEach((item) => {
      payload[item.configKey] = String(mapping?.[item.slot] || "");
    });
    return payload;
  }

  async _saveForecastSetup() {
    const mapping = this._saveForecastDraftFromInputs();
    if (!mapping || !this._hass) {
      this._forecastSaveStatus = {
        type: "error",
        message: "Cannot save yet because Home Assistant is still loading HEROS.",
      };
      this._render();
      return;
    }
    const payload = this._forecastServicePayload(mapping);
    try {
      await this._hass.callService("heros", "set_forecast_mapping", {
        entry_id: this._entryId(),
        ...payload,
      });
      this._config = {
        ...this._config,
        ...payload,
      };
      this._forecastSaveStatus = {
        type: "success",
        message: `Saved ${HEROS_FORECAST_ENTITY_FIELDS.filter((item) => payload[item.configKey]).length} forecast mapping(s).`,
      };
      this._forecastSetupDirty = false;
      this._forecastSetupDraft = null;
      this._clearForecastSaveStatusSoon();
      this._holdForecastWindow(5000);
      this._render();
    } catch (error) {
      console.error("Failed to persist forecast mapping", error);
      this._forecastSaveStatus = {
        type: "error",
        message: this._formatErrorMessage(error, "Forecast mapping save failed."),
      };
      this._holdForecastWindow(5000);
      this._render();
    }
  }

  _forecastMappingKeyForField(key) {
    const entityField = HEROS_FORECAST_ENTITY_FIELDS.find((item) => item.configKey === key);
    if (entityField) {
      return entityField.slot;
    }
    return {
      forecast_provider: "provider",
    }[key] || key;
  }

  _saveForecastField(key, value) {
    const current = this._loadForecastMapping();
    const mappingKey = this._forecastMappingKeyForField(key);
    const next = {
      provider: current.provider || "none",
      [mappingKey]: String(value || ""),
    };
    HEROS_FORECAST_ENTITY_FIELDS.forEach((item) => {
      if (!(item.slot in next)) {
        next[item.slot] = current[item.slot] || "";
      }
    });
    const seeded = mappingKey === "provider"
      ? this._forecastSeededMapping(next.provider, next)
      : next;
    this._saveForecastMapping(seeded);
    this._forecastSetupDirty = true;
    this._forecastSaveStatus = null;
    this._forecastSelectorOpenKey = "";
    this._holdForecastWindow(1000);
    this._render();
  }

  _forecastResolvedEntityId(item) {
    return String(item?.entityId || item?.entity_id || "").trim();
  }

  _forecastEntityOptions(forecastState) {
    const providerFiltered = this._forecastEntityCandidatesForProvider(forecastState);
    const sourceOptions = providerFiltered.length > 1
      ? providerFiltered
      : this._states()
          .filter((entity) => entity?.entity_id?.startsWith("sensor."))
          .map((entity) => ({
            value: entity.entity_id,
            label: `${entity.entity_id} · ${this._formatEntityState(entity, "Unavailable")}`,
          }));
    const selectedIds = HEROS_FORECAST_ENTITY_FIELDS
      .map((item) => String(forecastState?.stored?.[item.slot] || "").trim())
      .filter(Boolean);
    const options = [];
    const seen = new Set();
    [...sourceOptions, ...selectedIds.map((entityId) => ({
      value: entityId,
      label: `${entityId} · configured`,
    }))].forEach((option) => {
      const value = String(option?.value || "").trim();
      if (seen.has(value)) {
        return;
      }
      seen.add(value);
      options.push({
        value,
        label: option?.label || value || "Not set",
      });
    });
    return options
      .filter((option) => option.value)
      .sort((a, b) => a.label.localeCompare(b.label))
      .concat([{ value: "", label: "Not set" }]);
  }

  _forecastSelectField(key, label, options, selectedValue) {
    const selected = String(selectedValue || "").trim();
    const selectedOption = options.find((option) => String(option.value) === selected);
    const selectedLabel = selectedOption?.label || "Not set";
    const isOpen = this._forecastSelectorOpenKey === key;
    return `
      <div class="forecast-field shared-selector">
        <input type="hidden" data-forecast-field="${this._escapeHtml(key)}" value="${this._escapeHtml(selected)}" />
        <div class="shared-selector__label">${this._escapeHtml(label)}</div>
        <div class="shared-selector__picker">
          <button
            type="button"
            class="shared-selector__control forecast-field__control"
            aria-haspopup="listbox"
            aria-expanded="${isOpen ? "true" : "false"}"
            data-forecast-field-toggle="${this._escapeHtml(key)}"
          >
            <span>${this._escapeHtml(selectedLabel)}</span>
          </button>
          ${isOpen ? `
            <div class="shared-selector__menu forecast-field__menu" role="listbox" aria-label="${this._escapeHtml(label)}">
              ${options.map((option) => {
                const optionValue = String(option.value);
                const selectedClass = optionValue === selected ? "is-selected" : "";
                return `
                  <button
                    type="button"
                    class="shared-selector__option ${selectedClass}"
                    role="option"
                    aria-selected="${optionValue === selected ? "true" : "false"}"
                    data-forecast-field-option="${this._escapeHtml(key)}"
                    data-forecast-field-value="${this._escapeHtml(optionValue)}"
                  >
                    ${this._escapeHtml(option.label)}
                  </button>
                `;
              }).join("")}
            </div>
          ` : ""}
        </div>
      </div>
    `;
  }

  _batteryProviderKey(provider) {
    const value = String(provider || "bytewatt_web").trim();
    return value === "bytewatt" ? "bytewatt_web" : value;
  }

  _connectionTypeLabel(provider) {
    switch (this._batteryProviderKey(provider)) {
      case "foxess_v2":
        return "FoxESS V2";
      case "foxess_v1":
        return "FoxESS V1";
      case "foxess_modbus":
        return "FoxESS Modbus";
      case "bytewatt_local":
        return "ByteWatt Local";
      case "other":
        return "Other / template";
      case "bytewatt_web":
      default:
        return "ByteWatt Web";
    }
  }

  _batteryProviderSensorPatterns(provider) {
    switch (this._batteryProviderKey(provider)) {
      case "foxess_v1":
      case "foxess_v2":
      case "foxess_modbus":
        return [/^sensor\.heros_/i];
      case "bytewatt_web":
      case "bytewatt_local":
        return [
          /(^|\.)battery_?(soc|state_?of_?charge|percentage|charge|level)$/i,
          /(^|\.).*battery.*(soc|state of charge|percentage|charge|level)/i,
          /(^|\.)battery_?power$/i,
          /(^|\.)battery_?temperature$/i,
          /(^|\.)battery_?voltage$/i,
          /(^|\.)battery_?current$/i,
          /(^|\.)battery_?cycles$/i,
          /(^|\.)battery_?(state_?of_?health|soh)$/i,
          /(^|\.)battery_?(usable_?capacity|remaining_?capacity)$/i,
          /(^|\.)battery_?(wear_?cost)$/i,
          /(^|\.)total_?battery_?(charge|discharge)$/i,
          /(^|\.)pv_?charging_?battery$/i,
          /(^|\.)grid_?battery_?charge$/i,
          /(^|\.)battery_?(charged|discharged)_?today$/i,
        ];
      case "other":
      default:
        return [
          /(^|\.).*battery.*/i,
          /(^|\.).*(soc|state_?of_?charge|percentage|level).*/i,
          /(^|\.).*(charge|discharge|wear|capacity|current|voltage|temperature|cycle|health).*/i,
        ];
    }
  }

  _batteryFieldLocked(provider) {
    return this._batteryProviderKey(provider) !== "other";
  }

  _batteryProviderLabel(provider) {
    switch (this._batteryProviderKey(provider)) {
      case "foxess_v2":
        return "FoxESS V2";
      case "foxess_v1":
        return "FoxESS V1";
      case "foxess_modbus":
        return "FoxESS Modbus";
      case "bytewatt_local":
        return "ByteWatt Local";
      case "other":
        return "Other / template";
      case "bytewatt_web":
      default:
        return "ByteWatt Web";
    }
  }

  _batteryProviderSourceLabel(provider, item) {
    if (["foxess_v1", "foxess_v2", "foxess_modbus"].includes(this._batteryProviderKey(provider))) {
      return `FoxESS telemetry not mapped -> Target sensor.heros_${item.fallbackKey}`;
    }
    return `Source data.${item.sourceKey || item.fallbackKey} -> Target sensor.heros_${item.fallbackKey}`;
  }

  _clearForecastSaveStatusSoon() {
    window.setTimeout(() => {
      if (this._forecastSetupDirty) {
        return;
      }
      this._forecastSaveStatus = null;
      this._render();
    }, 5000);
  }

  _clearBatterySaveStatusSoon() {
    window.setTimeout(() => {
      if (this._batterySetupDirty) {
        return;
      }
      this._batterySaveStatus = null;
      this._render();
    }, 5000);
  }

  _batteryFieldStoredValue(provider, item, stored = {}, configured = {}) {
    const value = String(stored[item.slot] || configured[item.slot] || "").trim();
    return this._batteryFieldLocked(provider) && this._isHerosManagedEntity({ entity_id: value }) ? "" : value;
  }

  _isHerosManagedEntity(entity) {
    return /\.[a-z0-9_]*heros(?:_|$)/i.test(entity?.entity_id || "");
  }

  _batteryProviderSourceSensors() {
    return this._states()
      .filter((entity) => entity?.entity_id?.startsWith("sensor."))
      .filter((entity) => !this._isHerosManagedEntity(entity));
  }

  _batteryEntityCandidatesForProvider(batteryState) {
    const provider = this._batteryProviderKey(batteryState?.stored?.provider || batteryState?.provider);
    const patterns = this._batteryProviderSensorPatterns(provider);
    const seen = new Set();
    return this._batteryProviderSourceSensors()
      .filter((entity) => {
        const haystack = [
          entity?.entity_id || "",
          entity?.attributes?.friendly_name || "",
          entity?.attributes?.name || "",
          entity?.name || "",
        ]
          .map((value) => String(value || "").toLowerCase())
          .join(" ");
        return patterns.some((pattern) => pattern.test(haystack));
      })
      .filter((entity) => {
        if (seen.has(entity.entity_id)) {
          return false;
        }
        seen.add(entity.entity_id);
        return true;
      })
      .map((entity) => ({
        value: entity.entity_id,
        label: `${entity.entity_id} · ${this._formatEntityState(entity, "Unavailable")}`,
      }))
      .sort((a, b) => a.label.localeCompare(b.label))
      .concat([{ value: "", label: "Not set" }]);
  }

  _batteryMappingState() {
    const configured = HEROS_BATTERY_ENTITY_FIELDS.reduce((result, item) => {
      result[item.slot] = this._configuredEntityId(item.configKey) || "";
      return result;
    }, {
      provider: this._batteryProviderKey(this._config?.battery_provider),
    });
    const stored = this._loadBatteryMapping();
    const storedWithConfigFallback = HEROS_BATTERY_ENTITY_FIELDS.reduce((result, item) => {
      result[item.slot] = this._batteryFieldStoredValue(result.provider, item, stored, configured);
      return result;
    }, {
      provider: this._batteryProviderKey(stored.provider || configured.provider),
    });
    const mapping = HEROS_BATTERY_ENTITY_FIELDS.map((item) => {
      const entityId = storedWithConfigFallback[item.slot] || "";
      return {
        slot: item.slot,
        entityId,
        entity: entityId ? this._hass?.states?.[entityId] : null,
      };
    });
    return {
      provider: this._batteryProviderKey(storedWithConfigFallback.provider || configured.provider),
      mapping,
      candidates: this._batteryEntityCandidatesForProvider({ stored: storedWithConfigFallback, provider: storedWithConfigFallback.provider }),
      stored: storedWithConfigFallback,
    };
  }

  _loadBatteryMapping() {
    if (this._batterySetupDraft && typeof this._batterySetupDraft === "object") {
      return this._batterySetupDraft;
    }
    return HEROS_BATTERY_ENTITY_FIELDS.reduce((result, item) => {
      result[item.slot] = String(this._config?.[item.configKey] || "").trim();
      return result;
    }, {
      provider: this._batteryProviderKey(this._config?.battery_provider),
    });
  }

  _saveBatteryMapping(mapping) {
    this._batterySetupDraft = mapping && typeof mapping === "object" ? { ...mapping } : null;
  }

  _loadBatteryHeroMapping() {
    try {
      const rawBattery = String(this._config?.battery_hero_mapping || "{}");
      const rawSolar = String(this._config?.solar_hero_mapping || "{}");
      const parsedBattery = rawBattery ? JSON.parse(rawBattery) : {};
      const parsedSolar = rawSolar ? JSON.parse(rawSolar) : {};
      return {
        ...(parsedBattery && typeof parsedBattery === "object" ? parsedBattery : {}),
        ...(parsedSolar && typeof parsedSolar === "object" ? parsedSolar : {}),
      };
    } catch (error) {
      return {};
    }
  }

  _splitHeroMappings(mapping = {}) {
    const batteryKeys = new Set(HEROS_BATTERY_HERO_VALUE_FIELDS.map((item) => item.key));
    const solarKeys = new Set(HEROS_SOLAR_HERO_VALUE_FIELDS.map((item) => item.key));
    const battery = {};
    const solar = {};
    Object.entries(mapping || {}).forEach(([key, value]) => {
      if (batteryKeys.has(key)) {
        battery[key] = value;
      } else if (solarKeys.has(key)) {
        solar[key] = value;
      }
    });
    return { battery, solar };
  }

  async _saveBatteryHeroMapping(mapping) {
    if (!this._hass) {
      this._batterySaveStatus = {
        type: "error",
        message: "Cannot save hero mappings yet because Home Assistant is still loading HEROS.",
      };
      this._render();
      return;
    }
    const split = this._splitHeroMappings(mapping || {});
    try {
      await this._hass.callService("heros", "set_hero_mapping", {
        entry_id: this._entryId(),
        battery_hero_mapping: JSON.stringify(split.battery),
        solar_hero_mapping: JSON.stringify(split.solar),
      });
      this._config = {
        ...this._config,
        battery_hero_mapping: JSON.stringify(split.battery),
        solar_hero_mapping: JSON.stringify(split.solar),
      };
      this._batterySaveStatus = {
        type: "success",
        message: "Saved hero mapping overrides.",
      };
      this._clearBatterySaveStatusSoon();
      this._render();
    } catch (error) {
      console.error("Failed to persist hero mappings", error);
      this._batterySaveStatus = {
        type: "error",
        message: this._formatErrorMessage(error, "Hero mapping save failed."),
      };
      this._render();
    }
  }

  _batteryHeroMappingDraft() {
    return this._loadBatteryHeroMapping();
  }

  _batteryHeroMappingEntry(definition) {
    const draft = this._batteryHeroMappingDraft();
    const override = draft?.[definition.key] || {};
    const field = String(override.bytewattField || definition.bytewattField);
    const scopeMode = String(override.scopeMode || definition.scopeMode);
    return {
      ...definition,
      activeField: field,
      activeScopeMode: scopeMode,
      usingOverride: field !== definition.bytewattField || scopeMode !== definition.scopeMode,
    };
  }

  _saveBatteryHeroOverride(definitionKey, override) {
    const current = this._batteryHeroMappingDraft();
    current[definitionKey] = override;
    void this._saveBatteryHeroMapping(current);
    this._holdRenderWindow(1000);
    this._render();
  }

  _clearBatteryHeroOverride(definitionKey) {
    const current = this._batteryHeroMappingDraft();
    delete current[definitionKey];
    void this._saveBatteryHeroMapping(current);
    this._holdRenderWindow(1000);
    this._render();
  }

  _clearAllBatteryHeroOverrides() {
    const current = this._batteryHeroMappingDraft();
    HEROS_BATTERY_HERO_VALUE_FIELDS.forEach((definition) => {
      delete current[definition.key];
    });
    void this._saveBatteryHeroMapping(current);
    this._holdRenderWindow(1000);
    this._render();
  }

  _clearAllSolarHeroOverrides() {
    const current = this._batteryHeroMappingDraft();
    HEROS_SOLAR_HERO_VALUE_FIELDS.forEach((definition) => {
      delete current[definition.key];
    });
    void this._saveBatteryHeroMapping(current);
    this._holdRenderWindow(1000);
    this._render();
  }

  _setBatteryHeroOverrideField(definitionKey, value) {
    const definition = HEROS_BATTERY_HERO_VALUE_FIELDS
      .concat(HEROS_SOLAR_HERO_VALUE_FIELDS)
      .find((item) => item.key === definitionKey);
    if (!definition) {
      return;
    }
    const mapping = this._batteryHeroMappingEntry(definition);
    this._saveBatteryHeroOverride(definition.key, {
      bytewattField: String(value || definition.bytewattField),
      scopeMode: mapping.activeScopeMode,
    });
    this._heroMappingFieldSelectorOpenKey = "";
  }

  _setBatteryHeroOverrideScope(definitionKey, value) {
    const definition = HEROS_BATTERY_HERO_VALUE_FIELDS
      .concat(HEROS_SOLAR_HERO_VALUE_FIELDS)
      .find((item) => item.key === definitionKey);
    if (!definition) {
      return;
    }
    const mapping = this._batteryHeroMappingEntry(definition);
    this._saveBatteryHeroOverride(definition.key, {
      bytewattField: mapping.activeField,
      scopeMode: String(value || definition.scopeMode),
    });
    this._heroMappingScopeSelectorOpenKey = "";
  }

  _batterySeededMapping(provider, current = {}) {
    const next = { provider: this._batteryProviderKey(provider) };
    if (next.provider === "none") {
      HEROS_BATTERY_ENTITY_FIELDS.forEach((item) => {
        next[item.slot] = String(current[item.slot] || "");
      });
      return next;
    }
    HEROS_BATTERY_ENTITY_FIELDS.forEach((item) => {
      const existing = String(current[item.slot] || "").trim();
      if (existing && (!this._batteryFieldLocked(next.provider) || !this._isHerosManagedEntity({ entity_id: existing }))) {
        next[item.slot] = existing;
        return;
      }
      const candidate = this._batteryProviderSourceSensors()
        .find((entity) => {
          const haystack = [
            entity?.entity_id || "",
            entity?.attributes?.friendly_name || "",
            entity?.attributes?.name || "",
            entity?.name || "",
          ]
            .map((value) => String(value || "").toLowerCase())
            .join(" ");
          return item.patterns.some((pattern) => pattern.test(haystack));
        });
      next[item.slot] = candidate?.entity_id || "";
    });
    return next;
  }

  _saveBatteryDraftFromInputs() {
    if (!this.shadowRoot) {
      return null;
    }
    const mapping = {
      provider: this._batteryProviderKey(this.shadowRoot.querySelector('[data-battery-field="battery_provider"]')?.value),
    };
    HEROS_BATTERY_ENTITY_FIELDS.forEach((item) => {
      mapping[item.slot] = this.shadowRoot.querySelector(`[data-battery-field="${item.configKey}"]`)?.value || "";
    });
    const seeded = this._batterySeededMapping(mapping.provider, mapping);
    this._saveBatteryMapping(seeded);
    this._holdRenderWindow(1000);
    this._queueDeferredRender();
    return seeded;
  }

  _batteryServicePayload(mapping) {
    const payload = {
      battery_provider: this._batteryProviderKey(mapping?.provider),
    };
    HEROS_BATTERY_ENTITY_FIELDS.forEach((item) => {
      const value = String(mapping?.[item.slot] || "").trim();
      payload[item.configKey] = this._batteryFieldLocked(payload.battery_provider) && this._isHerosManagedEntity({ entity_id: value })
        ? ""
        : value;
    });
    return payload;
  }

  async _saveBatterySetup() {
    const mapping = this._saveBatteryDraftFromInputs();
    if (!mapping || !this._hass) {
      this._batterySaveStatus = {
        type: "error",
        message: "Cannot save yet because Home Assistant is still loading HEROS.",
      };
      this._render();
      return;
    }
    const payload = this._batteryServicePayload(mapping);
    try {
      await this._hass.callService("heros", "set_battery_mapping", {
        entry_id: this._entryId(),
        ...payload,
      });
      this._config = {
        ...this._config,
        ...payload,
      };
      this._batterySaveStatus = {
        type: "success",
        message: `Saved ${HEROS_BATTERY_ENTITY_FIELDS.filter((item) => payload[item.configKey]).length} battery mapping(s).`,
      };
      this._batterySetupDirty = false;
      this._batterySetupDraft = null;
      this._clearBatterySaveStatusSoon();
      this._batterySetupExpanded = false;
      this._render();
    } catch (error) {
      console.error("Failed to persist battery mapping", error);
      this._batterySaveStatus = {
        type: "error",
        message: this._formatErrorMessage(error, "Battery mapping save failed."),
      };
      this._render();
    }
  }

  _batteryMappingKeyForField(key) {
    const entityField = HEROS_BATTERY_ENTITY_FIELDS.find((item) => item.configKey === key);
    if (entityField) {
      return entityField.slot;
    }
    return {
      battery_provider: "provider",
    }[key] || key;
  }

  _saveBatteryField(key, value) {
    const current = this._loadBatteryMapping();
    const mappingKey = this._batteryMappingKeyForField(key);
    const next = {
      provider: this._batteryProviderKey(current.provider),
      [mappingKey]: String(value || ""),
    };
    HEROS_BATTERY_ENTITY_FIELDS.forEach((item) => {
      if (!(item.slot in next)) {
        next[item.slot] = current[item.slot] || "";
      }
    });
    const seeded = mappingKey === "provider"
      ? this._batterySeededMapping(next.provider, next)
      : next;
    this._saveBatteryMapping(seeded);
    this._batterySetupDirty = true;
    this._batterySaveStatus = null;
    this._batterySelectorOpenKey = "";
    this._holdRenderWindow(1000);
    this._render();
  }

  async _saveConnectionType() {
    const provider = this._batteryProviderKey(this.shadowRoot?.querySelector('[data-connection-type-field="battery_provider"]')?.value || this._config?.battery_provider);
    try {
      await this._hass.callService("heros", "set_battery_mapping", {
        entry_id: this._entryId(),
        battery_provider: provider,
      });
      this._config = {
        ...this._config,
        battery_provider: provider,
      };
      this._batterySaveStatus = {
        type: "success",
        message: `Saved connection type: ${this._connectionTypeLabel(provider)}.`,
      };
      this._clearBatterySaveStatusSoon();
      this._render();
    } catch (error) {
      console.error("Failed to persist connection type", error);
      this._batterySaveStatus = {
        type: "error",
        message: this._formatErrorMessage(error, "Connection type save failed."),
      };
      this._render();
    }
  }

  _batteryEntityOptions(batteryState) {
    const providerFiltered = this._batteryEntityCandidatesForProvider(batteryState);
    const sourceOptions = providerFiltered.length > 1
      ? providerFiltered
      : this._batteryProviderSourceSensors()
          .map((entity) => ({
            value: entity.entity_id,
            label: `${entity.entity_id} · ${this._formatEntityState(entity, "Unavailable")}`,
          }));
    const selectedIds = HEROS_BATTERY_ENTITY_FIELDS
      .map((item) => String(batteryState?.stored?.[item.slot] || "").trim())
      .filter(Boolean);
    const options = [];
    const seen = new Set();
    [...sourceOptions, ...selectedIds.map((entityId) => ({
      value: entityId,
      label: `${entityId} · configured`,
    }))].forEach((option) => {
      const value = String(option?.value || "").trim();
      if (seen.has(value)) {
        return;
      }
      seen.add(value);
      options.push({
        value,
        label: option?.label || value || "Not set",
      });
    });
    return options
      .filter((option) => option.value)
      .sort((a, b) => a.label.localeCompare(b.label))
      .concat([{ value: "", label: "Not set" }]);
  }

  _batterySelectedItem(batteryState, slot) {
    const storedId = String(batteryState?.stored?.[slot] || "").trim();
    const discovered = batteryState?.mapping?.find((item) => item.slot === slot);
    if (storedId) {
      const byId = this._states().find((entity) => entity.entity_id === storedId);
      if (byId) {
        return { ...byId, entity_id: byId.entity_id };
      }
    }
    return discovered?.entity || null;
  }

  _batterySelectField(key, label, options, selectedValue, disabled = false, helperText = "", displayValue = "") {
    const selected = String(selectedValue || "").trim();
    const selectedOption = options.find((option) => String(option.value) === selected);
    const selectedLabel = String(displayValue || selectedOption?.label || "Not set");
    const isOpen = this._batterySelectorOpenKey === key;
    return `
      <div class="forecast-field shared-selector${disabled ? " is-locked" : ""}">
        <input type="hidden" data-battery-field="${this._escapeHtml(key)}" value="${this._escapeHtml(selected)}" />
        <div class="shared-selector__label">${this._escapeHtml(label)}</div>
        <div class="shared-selector__picker">
          <button
            type="button"
            class="shared-selector__control forecast-field__control${disabled ? " is-locked" : ""}"
            aria-haspopup="listbox"
            aria-expanded="${isOpen && !disabled ? "true" : "false"}"
            aria-disabled="${disabled ? "true" : "false"}"
            ${disabled ? "disabled" : ""}
            data-battery-field-toggle="${this._escapeHtml(key)}"
          >
            <span>${this._escapeHtml(selectedLabel)}</span>
          </button>
          ${isOpen && !disabled ? `
            <div class="shared-selector__menu forecast-field__menu" role="listbox" aria-label="${this._escapeHtml(label)}">
              ${options.map((option) => {
                const optionValue = String(option.value);
                const selectedClass = optionValue === selected ? "is-selected" : "";
                return `
                  <button
                    type="button"
                    class="shared-selector__option ${selectedClass}"
                    role="option"
                    aria-selected="${optionValue === selected ? "true" : "false"}"
                    data-battery-field-option="${this._escapeHtml(key)}"
                    data-battery-field-value="${this._escapeHtml(optionValue)}"
                  >
                    ${this._escapeHtml(option.label)}
                  </button>
                `;
              }).join("")}
            </div>
          ` : ""}
        </div>
        ${helperText ? `<div class="forecast-field__helper">${this._escapeHtml(helperText)}</div>` : ""}
      </div>
    `;
  }

  _forecastSelectedItem(forecastState, slot) {
    const storedId = String(forecastState?.stored?.[slot] || "").trim();
    const discovered = forecastState?.mapping?.find((item) => item.slot === slot);
    if (storedId) {
      const byId = this._states().find((entity) => entity.entity_id === storedId);
      if (byId) {
        return { ...byId, entity_id: byId.entity_id };
      }
      return { entity_id: storedId, state: "Unavailable", attributes: {} };
    }
    if (discovered?.entity) {
      return { ...discovered.entity, entity_id: discovered.entity.entity_id };
    }
    if (discovered?.entityId) {
      return { entity_id: discovered.entityId, state: "Unavailable", attributes: {} };
    }
    return null;
  }

  _forecastEntityDisplay(item) {
    if (!item) {
      return "Unavailable";
    }
    return item.entity_id || "Not set";
  }

  _forecastEntityValue(item) {
    if (!item) {
      return "Unavailable";
    }
    return `${item.entity_id || "Not set"} · ${this._formatEntityState(item, "Unavailable")}`;
  }

  _managedEntities() {
    return this._states().filter((entity) => this._isHerosManagedEntity(entity));
  }

  _entityCountByDomain(domain) {
    return this._managedEntities().filter((entity) => entity.entity_id.startsWith(`${domain}.`)).length;
  }

  _themeLabel() {
    return HEROS_PANEL_THEMES.find((theme) => theme.value === this._theme)?.label || "Midnight";
  }

  _connectionName() {
    const rawName =
      this._config?.provider_label ||
      this._config?.provider ||
      this._config?.connection_name ||
      this._config?.connection_label ||
      "HEROS";
    const normalized = String(rawName || "").trim();

    if (!normalized) {
      return "HEROS";
    }

    if (/^HEROS$/i.test(normalized)) {
      return "HEROS";
    }

    if (/^[a-z0-9_-]+$/i.test(normalized)) {
      return normalized
        .replace(/[_-]+/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());
    }

    return normalized;
  }

  _connectionStatus() {
    const provider = this._connectionName();
    if (!this._hass) {
      return { key: "checking", label: `Checking ${provider} connection`, detail: "Waiting for Home Assistant." };
    }
    const communication = this._entityByKey("communication_status");
    const communicationState = String(communication?.state || "").trim().toLowerCase();
    const providerReportsOffline = ["offline", "disconnected", "unavailable", "unknown", "error", "fault"].includes(communicationState);
    const lastUpdate = this._entityByKey("last_update");
    const lastUpdateState = String(lastUpdate?.state || "").trim();
    if (!lastUpdate || ["", "unavailable", "unknown", "none"].includes(lastUpdateState.toLowerCase())) {
      return { key: "checking", label: `Checking ${provider} connection`, detail: "Waiting for the first successful provider update." };
    }
    const updatedAt = Date.parse(lastUpdateState);
    if (!Number.isFinite(updatedAt)) {
      return { key: "delayed", label: `Connection status delayed — ${provider}`, detail: `Last update: ${lastUpdateState}` };
    }
    const ageSeconds = Math.max(0, (Date.now() - updatedAt) / 1000);
    if (ageSeconds > 300) {
      return { key: "disconnected", label: `Connection lost — ${provider}`, detail: `No provider update for ${Math.round(ageSeconds / 60)} minutes.` };
    }
    if (ageSeconds > 120) {
      return { key: "delayed", label: `Connection delayed — ${provider}`, detail: `Last provider update was ${Math.round(ageSeconds)} seconds ago.` };
    }
    if (providerReportsOffline) {
      return { key: "delayed", label: `Provider status unavailable — ${provider}`, detail: `HEROS received live telemetry ${Math.round(ageSeconds)} seconds ago, but the provider reported ${communicationState || "an unknown status"}.` };
    }
    return { key: "connected", label: `Connected to ${provider}`, detail: `Last provider update was ${Math.round(ageSeconds)} seconds ago.` };
  }
  _pageLabel() {
    return this._availablePages().find((page) => page.value === this._page)?.label || "Overview";
  }

  _entitySample(limit = 8) {
    return this._managedEntities()
      .slice(0, limit)
      .map((entity) => {
        const readableId = entity.entity_id.split(".").pop().replace(/^heros_/, "").replaceAll("_", " ");
        const label = entity.attributes?.friendly_name || entity.attributes?.name || readableId;
        return `<li><span title="${this._escapeHtml(entity.entity_id)}">${this._escapeHtml(label)}</span><strong>${this._escapeHtml(this._formatEntityState(entity))}</strong></li>`;
      })
      .join("");
  }

  _entityByKey(key, domain = "sensor") {
    const baseEntityId = `${domain}.heros_${key}`;
    return this._hass?.states?.[baseEntityId]
      || this._managedEntities().find((entity) => {
        if (!entity.entity_id.startsWith(`${domain}.`)) {
          return false;
        }
        const objectId = entity.entity_id.slice(domain.length + 1).replace(/_\d+$/, "");
        const keySuffix = `heros_${key}`;
        return objectId === keySuffix || objectId.endsWith(`_${keySuffix}`);
      });
  }

  _pricingScheduleEntity() {
    return this._entityByKey("pricing_schedule");
  }

  _pricingScheduleData() {
    const entity = this._pricingScheduleEntity();
    const attributes = entity?.attributes || {};
    const rules = Array.isArray(attributes.rules) ? attributes.rules : [];
    const groups = Array.isArray(attributes.groups) ? attributes.groups : [];
    const holidayDates = Array.isArray(attributes.holiday_dates) ? attributes.holiday_dates : [];
    const dateMap = attributes.date_map && typeof attributes.date_map === "object" ? attributes.date_map : {};
    const activeRule = attributes.active_rule && typeof attributes.active_rule === "object"
      ? attributes.active_rule
      : null;
    return {
      available: Boolean(entity),
      state: entity?.state || "Unavailable",
      ruleCount: Number(attributes.rule_count ?? rules.length ?? 0),
      holidayCount: Number(attributes.holiday_count ?? holidayDates.length ?? 0),
      holidaySource: String(attributes.holiday_source || "manual"),
      region: String(attributes.region || ""),
      holidayDates,
      dateMap,
      rules,
      groups,
      activeRule,
      activeGroup: attributes.active_group && typeof attributes.active_group === "object" ? attributes.active_group : null,
      updatedAt: String(attributes.updated_at || ""),
      activeType: String(attributes.active_type || ""),
      activeProvider: String(attributes.active_provider || ""),
    };
  }

  _pricingScheduleDataFromPayload(payload = {}) {
    const groups = Array.isArray(payload.groups) ? payload.groups : [];
    const holidayDates = Array.isArray(payload.holiday_dates) ? payload.holiday_dates : [];
    return {
      available: true,
      state: "Loaded",
      ruleCount: groups.reduce((total, group) => total + (Array.isArray(group?.records) ? group.records.length : 0), 0),
      holidayCount: holidayDates.length,
      holidaySource: String(payload.holiday_source || "manual"),
      region: String(payload.region || ""),
      holidayDates,
      dateMap: payload.date_map && typeof payload.date_map === "object" ? payload.date_map : {},
      rules: Array.isArray(payload.rules) ? payload.rules : [],
      groups,
      activeRule: null,
      activeGroup: groups[0] || null,
      updatedAt: String(payload.updated_at || payload.updated || ""),
      activeType: "",
      activeProvider: "",
    };
  }

  _pricingUiFromScheduleData(schedule) {
    const groups = Array.isArray(schedule.groups)
      ? schedule.groups.map((group) => this._pricingUiGroupFromBackendGroup(group))
      : [];
    const activeGroupId = schedule.activeGroup?.group_id
      || groups.find((group) => group.effective_start_date)?.group_id
      || groups[0]?.group_id
      || "";
    return {
      ...this._pricingUiDefaults(),
      groups,
      activeGroupId,
      backendAvailable: Boolean(schedule.available),
      backendUpdatedAt: schedule.updatedAt,
    };
  }

  _pricingUiRuleFromBackendRecord(record) {
    const metadata = record?.metadata && typeof record.metadata === "object" ? record.metadata : {};
    const sellTiers = metadata.sell_tiers && typeof metadata.sell_tiers === "object" ? metadata.sell_tiers : {};
    return {
      ...this._pricingUiRuleDefaults(),
      rule_id: String(record?.record_id || record?.rule_id || this._generateRuleId()),
      label: String(record?.label || ""),
      day_types: Array.isArray(record?.day_types) ? record.day_types : [],
      start_time: String(record?.start_time || "00:00"),
      end_time: String(record?.end_time || "23:59"),
      import_rate: record?.import_rate ?? "",
      export_rate: record?.export_rate ?? "",
      record_type: String(record?.record_type || "buy").toLowerCase() === "sell" ? "sell" : "buy",
      other_charges: String(record?.other_charges || ""),
      notes: String(record?.notes || ""),
    };
  }

  _pricingUiGroupFromBackendGroup(group) {
    return {
      ...this._pricingUiGroupDefaults(),
      group_id: String(group?.group_id || this._generateRuleId()),
      label: String(group?.label || ""),
      provider: String(group?.provider || ""),
      effective_start_date: String(group?.effective_start_date || ""),
      pricing_type: String(group?.pricing_type || "fixed").toLowerCase() === "fixed" ? "fixed" : "dynamic",
      daily_connection_charge: group?.daily_connection_charge ?? "",
      subscription_fee: group?.subscription_fee ?? "",
      subscription_period: String(group?.subscription_period || "monthly"),
      dynamic_import_price_entity: String(group?.dynamic_import_price_entity || ""),
      dynamic_next_import_price_entity: String(group?.dynamic_next_import_price_entity || ""),
      dynamic_export_price_entity: String(group?.dynamic_export_price_entity || ""),
      other_charges: String(group?.other_charges || ""),
      notes: String(group?.notes || ""),
      rules: Array.isArray(group?.records) ? group.records.map((record) => this._pricingUiRuleFromBackendRecord(record)) : [],
    };
  }

  _pricingUiFromBackendSchedule() {
    return this._pricingUiFromScheduleData(this._pricingScheduleData());
  }

  _ensureRoiSettingsLoaded() {
    if (this._page !== "pricing") return;
    const entryId = this._entryId();
    if (!entryId || (this._roiFileLoadKey === entryId && this._roiSettingsData && Array.isArray(this._roiSettingsData.installation_costs) && Array.isArray(this._roiSettingsData.repayments) && Array.isArray(this._roiSettingsData.vpp_rates))) return;
    this._roiFileLoadKey = entryId;
    window.fetch(`/local/heros/${encodeURIComponent(entryId)}/roi_settings.json?cb=${Date.now()}`, { cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((payload) => { if (payload && typeof payload === "object") { this._roiSettingsData = payload; if (this._roiForceRenderAfterLoad || !this._shouldHoldRender()) { this._roiForceRenderAfterLoad = false; this._render(); } } })
      .catch(() => {});
  }
  _pricingFileUrl() {
    const entryId = this._entryId();
    if (!entryId) {
      return "";
    }
    return `/local/heros/${encodeURIComponent(entryId)}/pricing_schedule.json?cb=${Date.now()}`;
  }

  _ensurePricingFileLoaded() {
    if (this._page !== "pricing") {
      return;
    }
    const url = this._pricingFileUrl();
    if (!url) {
      return;
    }
    const loadKey = url.split("?")[0];
    if (this._pricingFileLoadKey === loadKey) {
      return;
    }
    this._pricingFileLoadKey = loadKey;
    this._pricingFileLoading = true;
    this._render();
    window.fetch(url, { cache: "no-store" })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Pricing file unavailable: ${response.status}`);
        }
        return response.json();
      })
      .then((payload) => {
        const model = this._pricingUiFromScheduleData(this._pricingScheduleDataFromPayload(payload));
        this._pricingFileLoading = false;
        this._savePricingUiFromBackend(model, true);
        if (this._page === "pricing" && !this._shouldHoldRender()) {
          this._render();
        }
      })
      .catch((error) => {
        this._pricingFileLoading = false;
        console.debug("Pricing file not ready; using HA state fallback", error);
        if (this._page === "pricing" && !this._shouldHoldRender()) {
          this._render();
        }
      });
  }

  _invalidatePricingFileLoad() {
    this._pricingFileLoadKey = "";
  }

  _refreshPricingFileSoon(delayMs = 250) {
    if (this._page !== "pricing") {
      return;
    }
    window.setTimeout(() => {
      this._invalidatePricingFileLoad();
      this._ensurePricingFileLoaded();
    }, delayMs);
  }

  _policyChargeFileUrl() {
    const entryId = this._entryId();
    if (!entryId) {
      return "";
    }
    return `/local/heros/${encodeURIComponent(entryId)}/policy_charge_schedule.json?cb=${Date.now()}`;
  }

  _ensurePolicyChargeFileLoaded() {
    if (this._page !== "policy") {
      return;
    }
    const url = this._policyChargeFileUrl();
    if (!url) {
      return;
    }
    const loadKey = url.split("?")[0];
    const now = Date.now();
    if (
      this._policyChargeFileLoadKey === loadKey
      && this._policyChargeFileLoading
    ) {
      return;
    }
    if (
      this._policyChargeFileLoadKey === loadKey
      && now - this._policyChargeFileLoadedAt < HEROS_POLICY_FILE_POLL_MS
    ) {
      return;
    }
    this._policyChargeFileLoadKey = loadKey;
    this._policyChargeFileLoading = true;
    window.fetch(url, { cache: "no-store" })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Policy charge file unavailable: ${response.status}`);
        }
        return response.json();
      })
      .then((payload) => {
        this._policyChargeFileLoading = false;
        this._policyChargeFileLoadedAt = Date.now();
        this._policyChargeFileScheduleSet = payload && typeof payload === "object" ? payload : null;
        if (this._page === "policy" && !this._shouldHoldRender()) {
          this._render();
        }
      })
      .catch((error) => {
        this._policyChargeFileLoading = false;
        console.debug("Policy charge file not ready; using HA state fallback", error);
        if (this._page === "policy" && !this._shouldHoldRender()) {
          this._render();
        }
      });
  }

  _invalidatePolicyChargeFileLoad() {
    this._policyChargeFileLoadKey = "";
    this._policyChargeFileLoadedAt = 0;
  }

  _refreshPolicyChargeFileSoon(delayMs = 1200, attempts = 1) {
    if (this._page !== "policy") {
      return;
    }
    window.setTimeout(() => {
      this._invalidatePolicyChargeFileLoad();
      this._ensurePolicyChargeFileLoaded();
      if (attempts > 1) {
        this._refreshPolicyChargeFileSoon(HEROS_POLICY_FILE_POLL_MS, attempts - 1);
      }
    }, delayMs);
  }

  _pricingUiDefaults() {
    return {
      groups: [],
      activeGroupId: "",
      warning: "",
      backendUpdatedAt: "",
      localUpdatedAt: 0,
      pendingWriteUntil: 0,
    };
  }

  _stabilizePricingUiModel(model = {}) {
    const nextModel = {
      ...this._pricingUiDefaults(),
      ...(model || {}),
    };
    const groups = Array.isArray(nextModel.groups) ? nextModel.groups : [];
    nextModel.groups = groups;
    if (groups.length === 0) {
      nextModel.activeGroupId = "";
      return nextModel;
    }
    const selected = groups.find((group) => String(group?.group_id || "") === String(nextModel.activeGroupId || ""));
    if (selected) {
      nextModel.activeGroupId = String(selected.group_id || "");
      return nextModel;
    }
    const fallback = this._pricingMostRecentActiveGroup(groups) || groups[0] || null;
    nextModel.activeGroupId = String(fallback?.group_id || "");
    return nextModel;
  }

  _loadStoredPricingUi() {
    const parsed = this._pricingUiMemoryState && typeof this._pricingUiMemoryState === "object"
      ? this._pricingUiMemoryState
      : {};
    return this._stabilizePricingUiModel({
      ...this._pricingUiDefaults(),
      ...parsed,
      groups: Array.isArray(parsed.groups) ? parsed.groups : [],
    });
  }

  _loadPricingUi() {
    try {
      const parsed = this._loadStoredPricingUi();
      const backendModel = this._pricingUiFromBackendSchedule();
      if (backendModel.backendAvailable && backendModel.groups.length === 0 && (!Array.isArray(parsed.groups) || parsed.groups.length === 0)) {
        return this._stabilizePricingUiModel(backendModel);
      }
      if (!Array.isArray(parsed.groups) || parsed.groups.length === 0) {
        return this._stabilizePricingUiModel(backendModel);
      }
      if (Array.isArray(parsed.groups) && parsed.groups.length > 0) {
        return this._stabilizePricingUiModel({
          ...this._pricingUiDefaults(),
          ...parsed,
          backendAvailable: backendModel.backendAvailable,
        });
      }
      const backendGroups = Array.isArray(backendModel.groups) ? backendModel.groups : [];
      const parsedGroups = Array.isArray(parsed.groups) ? parsed.groups : [];
      const localUpdatedAt = Number(parsed.localUpdatedAt || 0);
      const pendingWriteUntil = Number(parsed.pendingWriteUntil || 0);
      const backendUpdatedAt = Date.parse(String(backendModel.backendUpdatedAt || ""));
      if (
        parsedGroups.length > 0
        && (
          Date.now() < pendingWriteUntil
          || (localUpdatedAt > 0 && (!Number.isFinite(backendUpdatedAt) || localUpdatedAt > backendUpdatedAt))
        )
      ) {
        return {
          ...this._pricingUiDefaults(),
          ...backendModel,
          ...parsed,
          backendAvailable: backendModel.backendAvailable,
          groups: parsedGroups,
        };
      }
      const mergedGroups = [...backendGroups];
      parsedGroups.forEach((group) => {
        const groupId = String(group?.group_id || "");
        if (!groupId) {
          mergedGroups.push(group);
          return;
        }
        const index = mergedGroups.findIndex((item) => String(item?.group_id || "") === groupId);
        if (index >= 0) {
          mergedGroups[index] = {
            ...mergedGroups[index],
            ...group,
          };
          return;
        }
        mergedGroups.push(group);
      });
      return this._stabilizePricingUiModel({
        ...this._pricingUiDefaults(),
        ...backendModel,
        ...parsed,
        backendAvailable: backendModel.backendAvailable,
        groups: mergedGroups,
      });
    } catch (error) {
      return this._stabilizePricingUiModel(this._pricingUiFromBackendSchedule());
    }
  }

  _savePricingUi(model) {
    const now = Date.now();
    this._pricingUiMemoryState = this._stabilizePricingUiModel({
      ...this._pricingUiDefaults(),
      ...(model || {}),
      groups: Array.isArray(model?.groups) ? model.groups : [],
      localUpdatedAt: now,
      pendingWriteUntil: now + HEROS_PRICING_PENDING_WRITE_MS,
    });
  }

  _savePricingUiFromBackend(model, authoritative = false) {
    const backendUpdatedAt = Date.parse(String(model?.backendUpdatedAt || ""));
    const existing = this._loadStoredPricingUi();
    const existingLocalUpdatedAt = Number(existing.localUpdatedAt || 0);
    const existingPendingWriteUntil = Number(existing.pendingWriteUntil || 0);
    const incomingGroups = Array.isArray(model?.groups) ? model.groups : [];
    const existingGroups = Array.isArray(existing.groups) ? existing.groups : [];
    if (!authoritative &&
      existingGroups.length > 0
      && (
        Date.now() < existingPendingWriteUntil
        || (existingLocalUpdatedAt > 0 && (!Number.isFinite(backendUpdatedAt) || existingLocalUpdatedAt > backendUpdatedAt))
      )
    ) {
      return;
    }
    const groupsToSave = incomingGroups;
    const activeGroupIdToSave = groupsToSave.length > 0
      ? String(model?.activeGroupId || existing.activeGroupId || groupsToSave[0]?.group_id || "")
      : "";
    this._pricingUiMemoryState = this._stabilizePricingUiModel({
      ...this._pricingUiDefaults(),
      ...(model || {}),
      groups: groupsToSave,
      activeGroupId: activeGroupIdToSave,
      localUpdatedAt: Number.isFinite(backendUpdatedAt) ? backendUpdatedAt : Date.now(),
      pendingWriteUntil: 0,
    });
    if (authoritative) {
      this._reconcilePricingUiEditorState(this._pricingUiMemoryState);
    }
  }

  _reconcilePricingUiEditorState(model) {
    const groups = Array.isArray(model?.groups) ? model.groups : [];
    const groupIds = new Set(groups.map((group) => String(group?.group_id || "")).filter(Boolean));
    const recordIds = new Set(groups.flatMap((group) => (
      Array.isArray(group?.rules) ? group.rules : []
    )).map((rule) => String(rule?.rule_id || "")).filter(Boolean));
    const draftGroupId = String(this._pricingUiGroupDraft?.group_id || "");
    const activeGroupId = String(model?.activeGroupId || "");
    const activeGroupMissing = Boolean(activeGroupId) && !groupIds.has(activeGroupId);
    const draftGroupMissing = Boolean(draftGroupId) && !groupIds.has(draftGroupId);
    if (!groups.length || activeGroupMissing || draftGroupMissing) {
      this._pricingGroupSelectorOpen = false;
      this._pricingGroupEditorOpen = false;
      this._pricingRecordEditorMode = "";
      this._pricingUiGroupDraft = {};
      this._pricingUiForcedGroupType = "";
      this._pricingUiRuleDrafts = {
        buy: this._pricingUiRuleDefaults("buy"),
        sell: this._pricingUiRuleDefaults("sell"),
      };
      this._pricingUiRuleDraft = this._pricingUiRuleDrafts.buy;
      this._clearPricingEditorUrl();
      return;
    }
    for (const recordType of ["buy", "sell"]) {
      const draft = this._pricingUiRuleDrafts?.[recordType];
      if (draft?.rule_id && !recordIds.has(String(draft.rule_id))) {
        this._pricingUiRuleDrafts[recordType] = this._pricingUiRuleDefaults(recordType);
      }
    }
    if (this._pricingUiRuleDraft?.rule_id && !recordIds.has(String(this._pricingUiRuleDraft.rule_id))) {
      this._pricingUiRuleDraft = this._pricingUiRuleDrafts?.[this._pricingRecordEditorMode] || this._pricingUiRuleDefaults();
    }
  }

  _pricingUiGroupDefaults() {
    return {
      group_id: "",
      label: "",
      provider: "",
      effective_start_date: "",
      pricing_type: "fixed",
      daily_connection_charge: "",
      subscription_fee: "",
      subscription_period: "monthly",
      other_charges: "",
      notes: "",
      rules: [],
    };
  }

  _pricingUiRuleDefaults(recordType = "buy") {
    const normalizedRecordType = String(recordType || "buy").toLowerCase() === "sell" ? "sell" : "buy";
    return {
      rule_id: "",
      label: normalizedRecordType === "sell" ? "Flat FIT" : "",
      day_types: normalizedRecordType === "sell" ? ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] : ["mon", "tue", "wed", "thu", "fri"],
      start_time: normalizedRecordType === "sell" ? "00:00" : "",
      end_time: normalizedRecordType === "sell" ? "23:59" : "",
      import_rate: "",
      export_rate: "",
      record_type: normalizedRecordType,
      other_charges: "",
      notes: "",
    };
  }

  _purchaseTariffOptions() {
    const storedOptions = this._customBuyDescriptions();
    const customOptions = [...(Array.isArray(this._pricingCustomTariffOptions) ? this._pricingCustomTariffOptions : []), ...storedOptions];
    return [...new Set([
      ...HEROS_PURCHASE_TARIFF_OPTIONS,
      ...customOptions.map((option) => String(option || "").trim()).filter(Boolean),
    ])];
  }

  _saveCustomPurchaseTariff(label) {
    const normalized = String(label || "").trim();
    if (!normalized) {
      return "";
    }
    const options = this._purchaseTariffOptions();
    if (!options.includes(normalized)) {
      this._pricingCustomTariffOptions = [...options, normalized]
        .filter((option) => !HEROS_PURCHASE_TARIFF_OPTIONS.includes(option));
      this._saveCustomBuyDescriptions(this._pricingCustomTariffOptions);
    }
    return normalized;
  }

  _handlePurchaseTariffOther(target) {
    if (target?.dataset?.pricingPurchaseTariffSelect === undefined || target.value !== HEROS_PURCHASE_TARIFF_OTHER_VALUE) return false;
    if (this._pricingOtherNavigationPending) return true;
    if (window.confirm("Add a custom Buy rate description in Settings?")) {
      this._pricingOtherNavigationPending = true;
      setTimeout(() => { this._pricingOtherNavigationPending = false; this._setPage("settings"); }, 0);
      return true;
    }
    const wrapper = target.parentElement;
    if (!wrapper || wrapper.querySelector("[data-pricing-custom-tariff]")) return true;
    target.hidden = true;
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Enter custom buy rate description";
    input.dataset.pricingCustomTariff = "";
    input.className = target.className;
    wrapper.appendChild(input);
    const finish = () => {
      const customLabel = this._saveCustomPurchaseTariff(input.value || "");
      if (customLabel) {
        const option = Array.from(target.options).find((item) => item.value === customLabel) || document.createElement("option");
        if (!option.parentElement) { option.value = customLabel; option.textContent = customLabel; target.insertBefore(option, target.querySelector(`option[value="${HEROS_PURCHASE_TARIFF_OTHER_VALUE}"]`)); }
        target.value = customLabel;
        this._syncPricingUiRuleDraft(target.dataset.pricingRecordType || "buy");
      } else target.value = "";
      input.remove(); target.hidden = false; this._updatePricingActionLinks();
    };
    input.addEventListener("keydown", (event) => { if (event.key === "Enter" && !event.isComposing && event.keyCode !== 229) { event.preventDefault(); finish(); } });
    input.addEventListener("blur", finish, { once: true });
    input.focus();
    return true;
  }

  _renderPurchaseTariffSelector(value = "") {
    const selectedValue = String(value || "").trim();
    const options = this._purchaseTariffOptions();
    const includesSelected = !selectedValue || options.includes(selectedValue);
    return `
      <select name="rule_label" data-pricing-purchase-tariff-select data-pricing-record-type="buy" data-pricing-rule-field="label">
        ${selectedValue && !includesSelected ? `<option value="${this._escapeHtml(selectedValue)}" selected>${this._escapeHtml(selectedValue)}</option>` : ""}
        <option value="" ${selectedValue ? "" : "selected"}>Select tariff</option>
        ${options.map((option) => `<option value="${this._escapeHtml(option)}" ${option === selectedValue ? "selected" : ""}>${this._escapeHtml(option)}</option>`).join("")}
        <option value="${HEROS_PURCHASE_TARIFF_OTHER_VALUE}">Other- Add to List</option>
      </select>
    `;
  }

  _pricingUiActiveGroup(model = this._loadPricingUi()) {
    const groups = Array.isArray(model.groups) ? model.groups : [];
    const today = this._pricingTodayDate();
    const selected = groups.find((group) => String(group.group_id || "") === String(model.activeGroupId || ""));
    if (selected) {
      return selected;
    }
    return this._pricingMostRecentActiveGroup(groups, today)
      || groups[0]
      || null;
  }

  _pricingTodayDate() {
    const now = new Date();
    const offsetMs = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
  }

  _pricingMostRecentActiveGroup(groups = [], today = this._pricingTodayDate()) {
    return [...(Array.isArray(groups) ? groups : [])]
      .filter((group) => group?.effective_start_date && String(group.effective_start_date) <= today)
      .sort((a, b) => String(b.effective_start_date || "").localeCompare(String(a.effective_start_date || "")))[0]
      || null;
  }

  _pricingGroupDraftType() {
    return this._pricingGroupDraftTypeValue || "dynamic";
  }

  _openPricingGroupSelector() {
    this._pricingGroupSelectorOpen = true;
    this._holdRenderWindow(8000);
    this._render();
  }

  _closePricingGroupSelector() {
    this._pricingGroupSelectorOpen = false;
    this._holdRenderWindow(600);
    this._render();
  }

  _renderPricingGroupSelector(groups = [], activeGroup = null) {
    const selectedGroupId = String(activeGroup?.group_id || "");
    const selectedLabel = activeGroup?.group_id
      ? `${activeGroup.effective_start_date || "No date"} — ${activeGroup.label || "No description"}`
      : "No rate group selected";
    const hasGroups = groups.length > 0;
    const dropdown = this._pricingGroupSelectorOpen && hasGroups
      ? `
          <div class="shared-selector__menu pricing-group-selector__menu" role="listbox" aria-label="Rate Group List">
            ${groups.map((group) => {
              const groupId = String(group.group_id || "");
              const selected = groupId === selectedGroupId;
              const label = `${group.effective_start_date || "No date"} — ${group.label || "No description"}`;
              return `
                <button
                  type="button"
                  class="shared-selector__option ${selected ? "is-selected" : ""}"
                  role="option"
                  aria-selected="${selected ? "true" : "false"}"
                  data-pricing-ui-select-group="${this._escapeHtml(groupId)}"
                >
                  ${this._escapeHtml(label)}
                </button>
              `;
            }).join("")}
          </div>
        `
      : "";
    return `
      <div class="pricing-group-selector-row">
        <div class="shared-selector pricing-group-selector">
          <div class="shared-selector__label" id="heros-pricing-group-label">Effective Date / Description</div>
          <div class="shared-selector__picker">
            <button
              type="button"
              class="shared-selector__control"
              aria-haspopup="listbox"
              aria-expanded="${this._pricingGroupSelectorOpen && hasGroups ? "true" : "false"}"
              aria-labelledby="heros-pricing-group-label"
              data-pricing-group-toggle
              ${hasGroups ? "" : "disabled"}
            >
              <span>${this._escapeHtml(selectedLabel)}</span>
            </button>
            ${dropdown}
          </div>
        </div>

      </div>
    `;
  }

  _savePricingGroupDraftType(value) {
    const pricingType = String(value || "dynamic").toLowerCase() === "fixed" ? "fixed" : "dynamic";
    this._pricingGroupDraftTypeValue = pricingType;
    return pricingType;
  }

  _renderPricingTypeSelector(value = "dynamic") {
    const current = String(value || "dynamic").toLowerCase() === "fixed" ? "fixed" : "dynamic";
    const label = current === "fixed" ? "Fixed" : "Dynamic";
    const options = [
      { value: "fixed", label: "Fixed" },
      { value: "dynamic", label: "Dynamic" },
    ];
    const dropdown = this._pricingTypeSelectorOpen
      ? `
          <div class="shared-selector__menu pricing-type-selector__menu" role="listbox" aria-label="Pricing type">
            ${options.map((option) => {
              const selected = option.value === current;
              return `
                <button
                  type="button"
                  class="shared-selector__option ${selected ? "is-selected" : ""}"
                  role="option"
                  aria-selected="${selected ? "true" : "false"}"
                  data-pricing-type-option="${option.value}"
                >
                  ${option.label}
                </button>
              `;
            }).join("")}
          </div>
        `
      : "";
    return `
      <div class="pricing-type-selector">
        <span>Type</span>
        <input type="hidden" data-pricing-group-field="pricing_type" value="${current}" />
        <div class="shared-selector__picker pricing-type-selector__picker">
          <button
            type="button"
            class="shared-selector__control pricing-type-selector__control"
            aria-haspopup="listbox"
            aria-expanded="${this._pricingTypeSelectorOpen ? "true" : "false"}"
            data-pricing-type-toggle
          >
            <span>${label}</span>
          </button>
          ${dropdown}
        </div>
      </div>
    `;
  }

  _readPricingUiGroupForm() {
    const defaults = this._pricingUiGroupDefaults();
    if (!this.shadowRoot) {
      return defaults;
    }
    const form = {};
    // There is a separate legacy pricing draft elsewhere in the panel. Read
    // only the active Electricity Rates editor so its hidden fields cannot
    // overwrite the visible group selection (for example Fixed -> Dynamic).
    const editor = this.shadowRoot.querySelector(".electricity-group-editor");
    (editor || this.shadowRoot).querySelectorAll("[data-pricing-group-field]").forEach((field) => {
      const key = field.dataset.pricingGroupField;
      if (key) {
        form[key] = String(field.value || "");
      }
    });
    const draftGroupId = String(this._pricingUiGroupDraft?.group_id || "").trim();
    const explicitPricingType = this.shadowRoot.querySelector(".electricity-group-editor [data-pricing-group-field=\"pricing_type\"]")?.value;
    return {
      ...defaults,
      ...form,
      group_id: String(form.group_id || draftGroupId || "").trim() || this._generateRuleId(),
      label: String(form.label || "").trim() || `Rates from ${form.effective_start_date || defaults.effective_start_date}`,
      provider: String(form.provider || "").trim(),
      effective_start_date: this._normalizePricingDate(form.effective_start_date || defaults.effective_start_date),
      pricing_type: String(explicitPricingType || form.pricing_type || this._pricingGroupDraftType() || defaults.pricing_type).trim().toLowerCase(),
      daily_connection_charge: String(form.daily_connection_charge || "").trim(),
      subscription_fee: String(form.subscription_fee || "").trim(),
      subscription_period: String(form.subscription_period || "monthly").trim(),
      dynamic_import_price_entity: String(form.dynamic_import_price_entity || "").trim(),
      dynamic_next_import_price_entity: String(form.dynamic_next_import_price_entity || "").trim(),
      dynamic_export_price_entity: String(form.dynamic_export_price_entity || "").trim(),
      other_charges: String(form.other_charges || "").trim(),
      notes: String(form.notes || "").trim(),
      rules: [],
    };
  }

  _syncPricingUiGroupDraft() {
    this._pricingUiGroupDraft = this._readPricingUiGroupForm();
    return this._pricingUiGroupDraft;
  }

  _readPricingUiRuleForm(recordType = "buy") {
    const normalizedRecordType = String(recordType || "buy").trim().toLowerCase() === "sell" ? "sell" : "buy";
    const defaults = this._pricingUiRuleDefaults(normalizedRecordType);
    if (!this.shadowRoot) {
      return defaults;
    }
    const form = {};
    const fieldSelector = `[data-pricing-rule-field][data-pricing-record-type="${normalizedRecordType}"]`;
    this.shadowRoot.querySelectorAll(fieldSelector).forEach((field) => {
      const key = field.dataset.pricingRuleField;
      if (!key) {
        return;
      }
      if (field.type === "checkbox") {
        return;
      }
      form[key] = String(field.value || "");
    });
    const daySelector = `[data-pricing-rule-day][data-pricing-record-type="${normalizedRecordType}"]:checked`;
    const dayTypes = Array.from(this.shadowRoot.querySelectorAll(daySelector))
      .map((field) => String(field.dataset.pricingRuleDay || ""))
      .filter(Boolean);
    const draftRuleId = String(this._pricingUiRuleDrafts?.[normalizedRecordType]?.rule_id || this._pricingUiRuleDraft?.rule_id || "").trim();
    return {
      ...defaults,
      ...form,
      rule_id: String(form.rule_id || draftRuleId || "").trim() || this._generateRuleId(),
      label: String(form.label || "").trim() || "Unnamed rate window",
      day_types: dayTypes.length ? dayTypes : defaults.day_types,
      start_time: String(form.start_time || defaults.start_time).trim(),
      end_time: String(form.end_time || defaults.end_time).trim(),
      import_rate: String(form.import_rate || "").trim(),
      export_rate: String(form.export_rate || "").trim(),
      record_type: normalizedRecordType,
      other_charges: String(form.other_charges || "").trim(),
      notes: String(form.notes || "").trim(),
    };
  }

  _syncPricingUiRuleDraft(recordType = "") {
    const normalizedRecordType = String(recordType || this._pricingUiRuleDraft?.record_type || "buy").toLowerCase() === "sell" ? "sell" : "buy";
    this._pricingUiRuleDrafts = {
      buy: {
        ...this._pricingUiRuleDefaults("buy"),
        ...(this._pricingUiRuleDrafts?.buy || {}),
      },
      sell: {
        ...this._pricingUiRuleDefaults("sell"),
        ...(this._pricingUiRuleDrafts?.sell || {}),
      },
    };
    this._pricingUiRuleDrafts[normalizedRecordType] = this._readPricingUiRuleForm(normalizedRecordType);
    this._pricingUiRuleDraft = this._pricingUiRuleDrafts[normalizedRecordType];
    return this._pricingUiRuleDraft;
  }

  _resetPricingUiRuleDraft(recordType = "") {
    const normalizedRecordType = String(recordType || this._pricingUiRuleDraft?.record_type || "buy").toLowerCase() === "sell" ? "sell" : "buy";
    this._pricingUiRuleDrafts = {
      ...(this._pricingUiRuleDrafts || {}),
      [normalizedRecordType]: this._pricingUiRuleDefaults(normalizedRecordType),
    };
    this._pricingUiRuleDraft = this._pricingUiRuleDrafts[normalizedRecordType];
  }

  _pricingTimeToMinutes(value) {
    const match = String(value || "").match(/^(\d{1,2}):(\d{2})$/);
    if (!match) {
      return null;
    }
    const hours = Number(match[1]);
    const minutes = Number(match[2]);
    if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
      return null;
    }
    return hours * 60 + minutes;
  }

  _pricingRuleSegments(rule) {
    const start = this._pricingTimeToMinutes(rule.start_time);
    const end = this._pricingTimeToMinutes(rule.end_time);
    if (start === null || end === null || start === end) {
      return [];
    }
    if (end > start) {
      return [{ start, end }];
    }
    return [
      { start, end: 1440 },
      { start: 0, end },
    ];
  }

  _pricingRulesOverlap(ruleA, ruleB) {
    const daysA = Array.isArray(ruleA.day_types) ? ruleA.day_types : [];
    const daysB = Array.isArray(ruleB.day_types) ? ruleB.day_types : [];
    if (!daysA.some((day) => daysB.includes(day))) {
      return false;
    }
    if (String(ruleA.record_type || "buy") !== String(ruleB.record_type || "buy")) {
      return false;
    }
    const segmentsA = this._pricingRuleSegments(ruleA);
    const segmentsB = this._pricingRuleSegments(ruleB);
    return segmentsA.some((a) => segmentsB.some((b) => a.start < b.end && b.start < a.end));
  }

  _pricingUiValidationForRule(group, candidateRule, existingRuleId = "") {
    const recordType = String(candidateRule.record_type || "buy").toLowerCase() === "sell" ? "sell" : "buy";
    if (recordType !== "sell" && (!candidateRule.label || !candidateRule.start_time || !candidateRule.end_time)) {
      return "Rule label, start time, and end time are required.";
    }
    if (this._pricingRuleSegments(candidateRule).length === 0) {
      return "Rule start and end time must be valid and cannot be the same.";
    }
    if (recordType === "sell" && !this._isPricingAutoCommitRateReady(candidateRule.export_rate)) {
      return "Sell export rate must be a valid number.";
    }
    const rules = Array.isArray(group?.rules) ? group.rules : [];
    const overlap = rules.find((rule) => (
      String(rule.rule_id || "") !== String(existingRuleId || "") &&
      this._pricingRulesOverlap(rule, candidateRule)
    ));
    if (overlap) {
      return `Overlaps with "${overlap.label || "Unnamed rate window"}". Change the day or time before saving.`;
    }
    return "";
  }

  _normalizePolicyTime(value, fallback = "00:00") {
    const text = String(value || "").trim();
    const match = /^(\d{1,2}):(\d{2})/.exec(text);
    if (!match) {
      return fallback;
    }
    return `${String(Math.min(23, Math.max(0, Number(match[1])))).padStart(2, "0")}:${String(Math.min(59, Math.max(0, Number(match[2])))).padStart(2, "0")}`;
  }

  _policyChargeScheduleEntity() {
    return this._entityByKey("policy_charge_schedule");
  }

  _policyChargeScopeMeta() {
    const selector = this._settingsTargetState();
    const selection = selector?.attributes?.selection && typeof selector.attributes.selection === "object"
      ? selector.attributes.selection
      : {};
    const systemId = String(selection.system_id || "").trim();
    const sysSn = String(selection.sys_sn || "").trim();
    const label = String(selection.label || selector?.state || "All systems").trim() || "All systems";
    if (label === "All systems" || sysSn === "All") {
      return { scope_key: "all", scope_label: "All systems", system_id: "", sys_sn: "All" };
    }
    return {
      scope_key: systemId || sysSn || "all",
      scope_label: label,
      system_id: systemId,
      sys_sn: sysSn || "All",
    };
  }

  _policyChargeScheduleData() {
    const entity = this._policyChargeScheduleEntity();
    const attributes = entity?.attributes || {};
    const stateSchedules = Array.isArray(attributes.schedules) ? attributes.schedules : [];
    const fileSchedules = Array.isArray(this._policyChargeFileScheduleSet?.schedules)
      ? this._policyChargeFileScheduleSet.schedules
      : [];
    const scheduleMap = new Map();
    [...stateSchedules, ...fileSchedules].forEach((schedule) => {
      const scopeKey = String(schedule?.scope_key || "").trim();
      if (scopeKey) {
        scheduleMap.set(scopeKey, schedule);
      }
    });
    const schedules = [...scheduleMap.values()];
    const scopeMeta = this._policyChargeScopeMeta();
    const scoped = schedules.find((schedule) => String(schedule?.scope_key || "") === scopeMeta.scope_key)
      || (schedules.length === 1 ? schedules[0] : null);
    const batteryPolicy = this._settingsTargetState()?.attributes?.battery_policy || {};
    return {
      available: Boolean(entity || this._policyChargeFileScheduleSet),
      updatedAt: String(attributes.updated_at || this._policyChargeFileScheduleSet?.updated_at || scoped?.updated_at || ""),
      charging_now: batteryPolicy.force_charge_active === undefined ? Boolean(scoped?.charging_now) : Boolean(batteryPolicy.force_charge_active),
      schedule: scoped,
      scopeMeta,
      schedules,
    };
  }

  _policyChargeRowDefaults() {
    return {
      row_id: this._generateRuleId(),
      label: "Battery Charge",
      cutoff_soc: "100",
      start_time: "00:00",
      end_time: "00:15",
      day_types: ["mon", "tue", "wed", "thu", "fri"],
    };
  }

  _policyChargeDefaultPlaceholderRow() {
    return {
      ...this._policyChargeRowDefaults(),
      row_id: "heros_default_charge_row",
      label: "Battery Charge",
      cutoff_soc: "100",
      start_time: "00:00",
      end_time: "00:15",
      day_types: ["mon", "tue", "wed", "thu", "fri"],
    };
  }

  _policyChargeNormalizeRows(rows, fallback = {}) {
    const defaults = this._policyChargeDefaultPlaceholderRow();
    const normalized = (Array.isArray(rows) ? rows : [])
      .filter(Boolean)
      .map((row) => ({
        ...this._policyChargeRowDefaults(),
        ...row,
        row_id: String(row?.row_id || this._generateRuleId()),
        label: String(row?.label || row?.policy_name || fallback.policy_name || defaults.label),
        cutoff_soc: String(row?.cutoff_soc ?? fallback.cutoff_soc ?? fallback.immediate_cutoff_soc ?? defaults.cutoff_soc),
        start_time: this._normalizePolicyTime(row?.start_time, defaults.start_time),
        end_time: this._normalizePolicyTime(row?.end_time, defaults.end_time),
        day_types: Array.isArray(row?.day_types) && row.day_types.length ? row.day_types : [...defaults.day_types],
      }));
    return normalized.length ? normalized : [defaults];
  }

  _policyChargeUiDefaults() {
    return {
      immediate_cutoff_soc: "100",
      policy_enabled: false,
      policy_name: "Battery Charge",
      cutoff_soc: "100",
      charging_now: false,
      rows: [this._policyChargeDefaultPlaceholderRow()],
      warning: "",
      last_command_message: "",
      last_command_ok: null,
      last_command_at: 0,
      scope_key: "all",
    };
  }

  _policyChargeFeedbackTimestamp(value) {
    if (Number.isFinite(value) && value > 0) {
      return Number(value);
    }
    if (typeof value === "string") {
      const trimmed = value.trim();
      if (!trimmed) {
        return 0;
      }
      const numeric = Number(trimmed);
      if (Number.isFinite(numeric) && numeric > 0) {
        return numeric;
      }
      const parsed = Date.parse(trimmed);
      if (Number.isFinite(parsed) && parsed > 0) {
        return parsed;
      }
    }
    return 0;
  }

  _policyChargeNormalizeFeedback(model) {
    const feedbackAt = this._policyChargeFeedbackTimestamp(
      model?.last_command_at ?? model?.updated_at ?? "",
    );
    const feedbackVisible = Boolean(model?.charging_now)
      || !feedbackAt
      || (Date.now() - feedbackAt) < HEROS_POLICY_FEEDBACK_MS;
    if (feedbackVisible) {
      return {
        ...model,
        last_command_at: feedbackAt,
      };
    }
    return {
      ...model,
      last_command_message: "",
      last_command_ok: null,
      last_command_at: feedbackAt,
    };
  }

  _loadPolicyChargeUi() {
    const backend = this._policyChargeScheduleData();
    const schedule = backend.schedule || {};
    const defaults = this._policyChargeUiDefaults();
    const model = {
      ...defaults,
      scope_key: backend.scopeMeta.scope_key,
      backend_available: Boolean(backend.available && backend.schedule),
      policy_enabled: Boolean(schedule.policy_enabled),
      policy_name: String(schedule.policy_name || defaults.policy_name),
      immediate_cutoff_soc: String(schedule.immediate_cutoff_soc ?? defaults.immediate_cutoff_soc),
      cutoff_soc: String(schedule.rows?.[0]?.cutoff_soc ?? schedule.immediate_cutoff_soc ?? defaults.cutoff_soc),
      charging_now: Boolean(backend.charging_now),
      rows: this._policyChargeNormalizeRows(schedule.rows, {
        policy_name: schedule.policy_name || defaults.policy_name,
        cutoff_soc: schedule.rows?.[0]?.cutoff_soc ?? schedule.immediate_cutoff_soc ?? defaults.cutoff_soc,
        immediate_cutoff_soc: schedule.immediate_cutoff_soc ?? defaults.immediate_cutoff_soc,
      }),
      last_command_message: String(schedule.last_command_message || ""),
      last_command_ok: schedule.last_command_ok ?? null,
      last_command_at: this._policyChargeFeedbackTimestamp(schedule.last_command_at ?? schedule.updated_at ?? backend.updatedAt),
      updated_at: String(schedule.updated_at || backend.updatedAt || ""),
    };
    if (this._policyChargeUiCache && this._policyChargeUiCache.scope_key === model.scope_key) {
      const backendAvailable = Boolean(model.backend_available);
      const backendHasFeedback = Boolean(model.last_command_message);
      const backendScheduleAt = this._policyChargeFeedbackTimestamp(model.updated_at);
      const cachedScheduleAt = this._policyChargeFeedbackTimestamp(this._policyChargeUiCache.updated_at);
      const backendFeedbackAt = this._policyChargeFeedbackTimestamp(model.last_command_at);
      const cachedFeedbackAt = this._policyChargeFeedbackTimestamp(this._policyChargeUiCache.last_command_at);
      const preferBackendSchedule = backendAvailable && backendScheduleAt >= cachedScheduleAt;
      const preferBackendFeedback = backendAvailable && backendHasFeedback && backendFeedbackAt >= cachedFeedbackAt;
      return this._policyChargeNormalizeFeedback({
        ...model,
        ...this._policyChargeUiCache,
        policy_enabled: preferBackendSchedule
          ? Boolean(model.policy_enabled)
          : Boolean(this._policyChargeUiCache.policy_enabled),
        policy_name: preferBackendSchedule
          ? String(model.policy_name || defaults.policy_name)
          : String(this._policyChargeUiCache.policy_name || model.policy_name || defaults.policy_name),
        immediate_cutoff_soc: preferBackendSchedule
          ? String(model.immediate_cutoff_soc || defaults.immediate_cutoff_soc)
          : String(this._policyChargeUiCache.immediate_cutoff_soc || model.immediate_cutoff_soc || defaults.immediate_cutoff_soc),
        charging_now: preferBackendFeedback ? model.charging_now : Boolean(this._policyChargeUiCache.charging_now),
        last_command_message: preferBackendFeedback ? model.last_command_message : String(this._policyChargeUiCache.last_command_message || ""),
        last_command_ok: preferBackendFeedback ? model.last_command_ok : (this._policyChargeUiCache.last_command_ok ?? null),
        last_command_at: preferBackendFeedback
          ? backendFeedbackAt
          : this._policyChargeFeedbackTimestamp(this._policyChargeUiCache.last_command_at ?? model.last_command_at),
        updated_at: preferBackendSchedule ? model.updated_at : String(this._policyChargeUiCache.updated_at || model.updated_at || ""),
        rows: preferBackendSchedule
          ? this._policyChargeNormalizeRows(model.rows, model)
          : this._policyChargeNormalizeRows(this._policyChargeUiCache.rows, model),
      });
    }
    this._policyChargeUiCache = this._policyChargeNormalizeFeedback(model);
    return this._policyChargeUiCache;
  }

  _savePolicyChargeUi(model) {
    this._policyChargeUiCache = this._policyChargeNormalizeFeedback({
      ...this._policyChargeUiDefaults(),
      ...(model || {}),
      rows: this._policyChargeNormalizeRows(model?.rows, model),
    });
  }

  _readPolicyChargeForm() {
    const model = this._loadPolicyChargeUi();
    if (!this.shadowRoot) {
      return model;
    }
    const form = { ...model };
    this.shadowRoot.querySelectorAll("[data-policy-charge-field]").forEach((field) => {
      const key = field.dataset.policyChargeField;
      if (key) {
        form[key] = field.type === "checkbox" ? Boolean(field.checked) : String(field.value || "").trim();
      }
    });
    return form;
  }

  _readPolicyChargeRowForm() {
    const defaults = this._policyChargeRowDefaults();
    if (!this.shadowRoot) {
      return defaults;
    }
    const row = {};
    this.shadowRoot.querySelectorAll("[data-policy-charge-row-field]").forEach((field) => {
      const key = field.dataset.policyChargeRowField;
      if (key) {
        row[key] = String(field.value || "").trim();
      }
    });
    const dayTypes = Array.from(this.shadowRoot.querySelectorAll("[data-policy-charge-row-day], [data-custom-buy-description-input]"))
      .map((field) => String(field.dataset.policyChargeRowDay || ""))
      .filter(Boolean);
    return {
      ...defaults,
      ...row,
      row_id: String(row.row_id || "").trim() || this._generateRuleId(),
      start_time: this._normalizePolicyTime(row.start_time, defaults.start_time),
      end_time: this._normalizePolicyTime(row.end_time, defaults.end_time),
      day_types: dayTypes.length ? dayTypes : defaults.day_types,
    };
  }

  _policyChargeValidationForRow(model, candidateRow, existingRowId = "") {
    const candidate = { ...candidateRow, record_type: "buy" };
    if (this._pricingRuleSegments(candidate).length === 0) {
      return "Charge row start and end time must be valid and cannot be the same.";
    }
    const overlap = (Array.isArray(model?.rows) ? model.rows : []).find((row) => (
      String(row.row_id || "") !== String(existingRowId || "")
      && this._pricingRulesOverlap(
        { ...row, record_type: "buy", rule_id: row.row_id },
        { ...candidate, rule_id: candidate.row_id }
      )
    ));
    if (overlap) {
      return `Overlaps with ${this._formatPricingTime(overlap.start_time)} - ${this._formatPricingTime(overlap.end_time)}. Change the day or time before saving.`;
    }
    return "";
  }

  async _handlePolicyChargeToggleNow() {
    const model = this._readPolicyChargeForm();
    model.warning = "";
    model.last_command_ok = null;
    model.last_command_at = Date.now();
    model.last_command_message = model.charging_now
      ? "Stopping charge. Waiting for inverter confirmation..."
      : "Starting charge. Waiting for inverter confirmation...";
    model.charging_now = !Boolean(model.charging_now);
    this._savePolicyChargeUi(model);
    this._render();
    try {
      if (!model.charging_now) {
        await this._hass.callService("heros", "stop_force_charge", {});
      } else {
        await this._hass.callService("heros", "start_force_charge", {
          charge_cap: Number(model.immediate_cutoff_soc || 100),
        });
      }
      this._policyChargeUiCache = {
        ...this._policyChargeUiDefaults(),
        ...model,
        last_command_ok: true,
        last_command_at: Date.now(),
        last_command_message: model.charging_now
          ? "Charge command sent. Refreshing ByteWatt response details..."
          : "Stop command sent. Refreshing ByteWatt response details...",
      };
      this._refreshPolicyChargeFileSoon(1000, 10);
    } catch (error) {
      model.charging_now = !Boolean(model.charging_now);
      model.last_command_ok = false;
      model.last_command_at = Date.now();
      model.last_command_message = "";
      model.warning = String(error?.message || error || "Immediate charge action failed");
      this._savePolicyChargeUi(model);
      this._refreshPolicyChargeFileSoon(1000, 10);
    }
    this._render();
  }

  async _handlePolicyChargeStopNow() {
    const model = this._readPolicyChargeForm();
    model.warning = "";
    model.policy_enabled = false;
    model.charging_now = false;
    model.last_command_ok = null;
    model.last_command_at = Date.now();
    model.last_command_message = "Stopping charge and disabling HEROS Charge Policy...";
    model.updated_at = new Date().toISOString();
    this._savePolicyChargeUi(model);
    this._render();
    try {
      await this._hass.callService("heros", "policy_charge_save", {
        policy_enabled: false,
        policy_name: String(model.policy_name || "Battery Charge"),
        immediate_cutoff_soc: Number(model.immediate_cutoff_soc || 100),
        rows: this._policyChargeNormalizeRows(model.rows, model).map((row) => ({
          row_id: String(row.row_id || this._generateRuleId()),
          label: String(row.label || model.policy_name || "Battery Charge"),
          cutoff_soc: Number(row.cutoff_soc || model.cutoff_soc || model.immediate_cutoff_soc || 100),
          start_time: this._normalizePolicyTime(row.start_time, "00:00"),
          end_time: this._normalizePolicyTime(row.end_time, "00:15"),
          day_types: Array.isArray(row.day_types) ? row.day_types : [],
        })),
      });
      await this._hass.callService("heros", "stop_force_charge", {});
      await this._hass.callService("homeassistant", "update_entity", {
        entity_id: this._settingsTargetId(),
      });
      this._savePolicyChargeUi({
        ...model,
        policy_enabled: false,
        charging_now: false,
        last_command_ok: true,
        last_command_at: Date.now(),
        last_command_message: "Stop command sent successfully. HEROS Charge Policy is now disabled.",
        updated_at: new Date().toISOString(),
      });
      this._policyChargeUiDirty = false;
      this._refreshPolicyChargeFileSoon(600, 4);
    } catch (error) {
      this._savePolicyChargeUi({
        ...model,
        charging_now: true,
        last_command_ok: false,
        last_command_at: Date.now(),
        last_command_message: "",
        warning: String(error?.message || error || "Stop charge action failed"),
        updated_at: new Date().toISOString(),
      });
    }
    this._render();
  }

  _handlePolicyChargeStartRow() {
    const model = this._readPolicyChargeForm();
    this._policyChargeDraft = {
      ...this._policyChargeRowDefaults(),
      label: String(model.policy_name || "Battery Charge"),
      cutoff_soc: String(model.cutoff_soc || model.immediate_cutoff_soc || 100),
    };
    this._policyChargeEditorOpen = true;
    this._policyChargeUiDirty = true;
    model.warning = "";
    this._savePolicyChargeUi(model);
    this._holdRenderWindow(8000);
    this._render();
  }

  _handlePolicyChargeModifyRow(rowId) {
    const model = this._loadPolicyChargeUi();
    const row = (Array.isArray(model.rows) ? model.rows : []).find((item) => String(item.row_id || "") === String(rowId || ""));
    if (!row) {
      return;
    }
    this._policyChargeDraft = {
      ...this._policyChargeRowDefaults(),
      ...row,
      day_types: Array.isArray(row.day_types) ? [...row.day_types] : this._policyChargeRowDefaults().day_types,
    };
    this._policyChargeEditorOpen = true;
    this._policyChargeUiDirty = true;
    this._holdRenderWindow(8000);
    this._render();
  }

  _handlePolicyChargeDeleteRow(rowId) {
    if (!window.confirm("Delete this saved charge row?")) {
      return;
    }
    const model = this._readPolicyChargeForm();
    model.rows = (Array.isArray(model.rows) ? model.rows : []).filter((row) => String(row.row_id || "") !== String(rowId || ""));
    model.warning = "";
    this._policyChargeUiDirty = true;
    this._savePolicyChargeUi(model);
    this._render();
  }

  _handlePolicyChargeSaveRow() {
    const model = this._readPolicyChargeForm();
    const row = this._readPolicyChargeRowForm();
    const warning = this._policyChargeValidationForRow(model, row, row.row_id);
    if (warning) {
      model.warning = warning;
      this._savePolicyChargeUi(model);
      this._render();
      return;
    }
    const rows = Array.isArray(model.rows) ? [...model.rows] : [];
    const index = rows.findIndex((item) => String(item.row_id || "") === String(row.row_id || ""));
    if (index >= 0) {
      rows[index] = row;
    } else {
      rows.push(row);
    }
    model.rows = rows;
    model.warning = "";
    this._policyChargeEditorOpen = false;
    this._policyChargeDraft = {};
    this._policyChargeUiDirty = true;
    this._savePolicyChargeUi(model);
    this._render();
  }

  _handlePolicyChargeCancelRow() {
    this._policyChargeEditorOpen = false;
    this._policyChargeDraft = {};
    const model = this._readPolicyChargeForm();
    model.warning = "";
    this._savePolicyChargeUi(model);
    this._render();
  }

  _handlePolicyChargeCancel() {
    this._policyChargeEditorOpen = false;
    this._policyChargeDraft = {};
    this._policyChargeUiDirty = false;
    this._policyChargeUiCache = null;
    this._invalidatePolicyChargeFileLoad();
    this._ensurePolicyChargeFileLoaded();
    this._render();
  }

  async _handlePolicyChargeSave() {
    const model = this._readPolicyChargeForm();
    const policyEnabled = Boolean(
      this.shadowRoot?.querySelector('input[data-policy-charge-field="policy_enabled"]')?.checked
      ?? model.policy_enabled
    );
    model.policy_enabled = policyEnabled;
    model.warning = "";
    const payloadRows = this._policyChargeNormalizeRows(model.rows, model).map((row) => ({
      row_id: String(row.row_id || this._generateRuleId()),
      label: String(row.label || model.policy_name || "Battery Charge"),
      cutoff_soc: Number(row.cutoff_soc || model.cutoff_soc || model.immediate_cutoff_soc || 100),
      start_time: this._normalizePolicyTime(row.start_time, "00:00"),
      end_time: this._normalizePolicyTime(row.end_time, "00:15"),
      day_types: Array.isArray(row.day_types) ? row.day_types : [],
    }));
    this._savePolicyChargeUi(model);
    this._policyChargeEditorOpen = false;
    this._policyChargeDraft = {};
    this._policyChargeUiDirty = false;
    this._render();
    try {
      await this._hass.callService("heros", "policy_charge_save", {
        policy_enabled: policyEnabled,
        policy_name: String(model.policy_name || "Battery Charge"),
        immediate_cutoff_soc: Number(model.immediate_cutoff_soc || 100),
        rows: payloadRows,
      });
      await this._hass.callService("homeassistant", "update_entity", {
        entity_id: this._settingsTargetId(),
      });
      this._savePolicyChargeUi({
        ...model,
        rows: payloadRows.map((row) => ({
          ...row,
          cutoff_soc: String(row.cutoff_soc ?? model.immediate_cutoff_soc ?? 100),
        })),
        last_command_ok: true,
        last_command_at: Date.now(),
        last_command_message: policyEnabled
          ? "Charge policy saved and applied. HEROS is checking the schedule now."
          : "Charge policy saved as disabled.",
        charging_now: policyEnabled ? Boolean(model.charging_now) : false,
        policy_enabled: policyEnabled,
        updated_at: new Date().toISOString(),
      });
      this._invalidatePolicyChargeFileLoad();
      this._refreshPolicyChargeFileSoon(600, 4);
    } catch (error) {
      model.warning = String(error?.message || error || "Unable to save charge policy");
      this._savePolicyChargeUi(model);
      this._policyChargeUiDirty = true;
    }
    this._render();
  }

  _policyChargeShowPublicHolidayDay() {
    const activeGroup = this._pricingUiActiveGroup(this._loadPricingUi());
    const buyRules = (Array.isArray(activeGroup?.rules) ? activeGroup.rules : [])
      .filter((rule) => String(rule?.record_type || "buy").toLowerCase() !== "sell");
    return buyRules.some((rule) => (
      Array.isArray(rule?.day_types) && rule.day_types.includes("public_holiday")
    ));
  }

  _pricingUiSortedGroups(model = this._loadPricingUi()) {
    return (Array.isArray(model.groups) ? model.groups : []).toSorted((a, b) => (
      String(b.effective_start_date || "").localeCompare(String(a.effective_start_date || ""))
    ));
  }

  async _handlePricingUiSaveGroup(updateActive = false) {
    if (this._pricingUiSaveInFlight) return;
    const model = this._loadPricingUi();
    const previousModel = structuredClone(model);
    const activeGroup = this._pricingUiActiveGroup(model);
    const group = this._readPricingUiGroupForm();
    if (this._pricingUiForcedGroupType) {
      group.pricing_type = this._pricingUiForcedGroupType;
    }
    if (!String(group.group_id || "").trim()) {
      group.group_id = String(activeGroup?.group_id || this._pricingUiGroupDraft?.group_id || this._generateRuleId()).trim();
    }
    if (updateActive && activeGroup?.group_id) {
      group.group_id = String(activeGroup.group_id || "");
      group.effective_start_date = String(activeGroup.effective_start_date || "");
      group.rules = Array.isArray(activeGroup.rules) ? activeGroup.rules : [];
    }
    if (!group.effective_start_date) {
      model.warning = "Rate group effective start date is required.";
      this._savePricingUi(model);
      this._render();
      return;
    }
    const matchingGroup = (model.groups || []).find((item) => (
      String(item.effective_start_date || "") === group.effective_start_date
      && String(item.group_id || "") !== String(group.group_id || "")
    ));
    if (matchingGroup) {
      model.warning = `A rate group already starts on ${group.effective_start_date}. Delete it or choose a different start date.`;
      this._savePricingUi(model);
      this._render();
      return;
    }
    this._pricingUiSaveInFlight = true;
    const nextGroups = Array.isArray(model.groups) ? [...model.groups] : [];
    const existingIndex = nextGroups.findIndex((item) => String(item.group_id || "") === String(group.group_id || ""));
    if (existingIndex >= 0) {
      nextGroups[existingIndex] = {
        ...nextGroups[existingIndex],
        ...group,
        rules: Array.isArray(nextGroups[existingIndex].rules) ? nextGroups[existingIndex].rules : [],
      };
    } else {
      nextGroups.push(group);
    }
    model.groups = nextGroups;
    model.activeGroupId = group.group_id;
    model.warning = "";
    this._savePricingUi(model);
    this._pricingUiGroupDraft = {};
    this._pricingUiForcedGroupType = "";
    this._pricingGroupEditorOpen = false;
    this._clearPricingEditorUrl();
    this._pricingRecordEditorMode = "";
    this._holdRenderWindow();
    this._render();
    try {
      await this._callPricingGroupService(group);
      this._refreshPricingFileSoon();
    } catch (error) {
      const failedModel = {
        ...previousModel,
        warning: String(error?.message || error || "Unable to save rate group"),
        activeGroupId: group.group_id || previousModel.activeGroupId,
      };
      this._pricingUiGroupDraft = { ...group };
      this._pricingGroupEditorOpen = true;
      this._setPricingEditorUrl("modify");
      this._savePricingUi(failedModel);
      this._render();
    }
    this._pricingUiSaveInFlight = false;
  }

  _handlePricingUiStartGroup() {
    const model = this._loadPricingUi();
    const activeGroup = this._pricingUiActiveGroup(model);
    this._pricingUiGroupDraft = activeGroup ? { ...activeGroup, group_id: this._generateRuleId(), label: "", provider: "", effective_start_date: "", rules: [] } : { ...this._pricingUiGroupDefaults(), group_id: this._generateRuleId(), rules: [] };
    this._pricingGroupEditorOpen = true;
    this._pricingRecordEditorMode = "";
    this._setPricingEditorUrl("modify");
    this._holdRenderWindow(8000);
    this._render();
  }

  _handlePricingUiNewGroup() {
    this._handlePricingUiStartGroup();
    this._pricingUiGroupDraft.group_id = this._generateRuleId();
    return this._pricingUiGroupDraft;
  }

  _handlePricingUiAddGroup() {
    return this._handlePricingUiSaveGroup(false);
  }

  _handlePricingUiUpdateGroup() {
    const field = this.shadowRoot?.querySelector('.electricity-group-editor [data-pricing-group-field="pricing_type"]');
    if (field) {
      this._pricingUiForcedGroupType = String(field.value || "fixed").toLowerCase() === "dynamic" ? "dynamic" : "fixed";
      this._pricingUiGroupDraft = {
        ...(this._pricingUiGroupDraft || {}),
        pricing_type: String(field.value || "fixed").toLowerCase() === "dynamic" ? "dynamic" : "fixed",
      };
    }
    return this._handlePricingUiSaveGroup(true);
  }

  _handlePricingUiSelectGroup(groupId) {
    const model = this._loadPricingUi();
    model.activeGroupId = String(groupId || "");
    model.warning = "";
    this._savePricingUi(model);
    const activeGroup = this._pricingUiActiveGroup(model);
    this._pricingUiGroupDraft = {};
    if (activeGroup?.pricing_type) {
      this._savePricingGroupDraftType(activeGroup.pricing_type);
    }
    this._pricingGroupSelectorOpen = false;
    this._pricingGroupEditorOpen = false;
    this._pricingRecordEditorMode = "";
    this._render();
  }

  _handlePricingUiModifyGroup(groupId = "") {
    const model = this._loadPricingUi();
    const requestedGroupId = String(groupId || "").trim();
    const selectedGroup = requestedGroupId
      ? (Array.isArray(model.groups) ? model.groups : []).find((item) => String(item?.group_id || "") === requestedGroupId)
      : null;
    if (requestedGroupId) {
      model.activeGroupId = requestedGroupId;
    }
    const activeGroup = selectedGroup || this._pricingUiActiveGroup(model);
    if (activeGroup?.group_id) {
      model.activeGroupId = String(activeGroup.group_id || "");
    }
    model.warning = "";
    this._savePricingUi(model);
    this._pricingUiGroupDraft = activeGroup
      ? { ...activeGroup, group_id: String(requestedGroupId || activeGroup.group_id || "") }
      : {};
    if (activeGroup?.pricing_type) {
      this._savePricingGroupDraftType(activeGroup.pricing_type);
    }
    this._setPricingEditorUrl("modify");
    this._pricingGroupEditorOpen = true;
    this._pricingRecordEditorMode = "";
    this._holdRenderWindow(8000);
    this._render();
  }

  _handlePricingUiCancelGroupEdit() {
    const model = this._loadPricingUi();
    const activeGroup = this._pricingUiActiveGroup(model);
    if (activeGroup?.pricing_type) {
      this._savePricingGroupDraftType(activeGroup.pricing_type);
    }
    this._savePricingUi(model);
    this._pricingUiGroupDraft = {};
    this._resetPricingUiRuleDraft("buy");
    this._resetPricingUiRuleDraft("sell");
    this._pricingRecordEditorMode = "";
    this._pricingGroupEditorOpen = false;
    this._clearPricingEditorUrl();
    this._render();
  }

  _handlePricingUiStartRecord(recordType = "buy") {
    const model = this._loadPricingUi();
    const activeGroup = this._pricingUiActiveGroup(model);
    const normalizedRecordType = String(recordType || "buy").toLowerCase() === "sell" ? "sell" : "buy";
    if (activeGroup?.group_id) {
      model.activeGroupId = String(activeGroup.group_id || model.activeGroupId || "");
      this._savePricingUi(model);
      this._pricingUiGroupDraft = { ...activeGroup };
    }
    this._pricingRecordEditorMode = normalizedRecordType;
    this._setPricingEditorUrl(normalizedRecordType);
    this._resetPricingUiRuleDraft(normalizedRecordType);
    this._pricingGroupEditorOpen = true;
    this._holdRenderWindow(8000);
    this._render();
  }

  _handlePricingUiModifyRule(ruleId) {
    const model = this._loadPricingUi();
    const group = this._pricingUiActiveGroup(model);
    if (!group) {
      return;
    }
    model.activeGroupId = String(group.group_id || model.activeGroupId || "");
    this._savePricingUi(model);
    const editRuleId = String(ruleId || "");
    const rule = (Array.isArray(group.rules) ? group.rules : []).find((item) => String(item?.rule_id || "") === editRuleId);
    if (!rule) {
      return;
    }
    const recordType = String(rule.record_type || "buy").toLowerCase() === "sell" ? "sell" : "buy";
    this._pricingUiGroupDraft = { ...group };
    this._resetPricingUiRuleDraft("buy");
    this._resetPricingUiRuleDraft("sell");
    this._pricingUiRuleDrafts = {
      ...(this._pricingUiRuleDrafts || {}),
      [recordType]: {
        ...this._pricingUiRuleDefaults(recordType),
        ...rule,
        rule_id: editRuleId,
        record_type: recordType,
        day_types: Array.isArray(rule.day_types) ? [...rule.day_types] : this._pricingUiRuleDefaults(recordType).day_types,
      },
    };
    this._pricingUiRuleDraft = this._pricingUiRuleDrafts[recordType];
    this._pricingRecordEditorMode = recordType;
    this._setPricingEditorUrl(recordType);
    this._pricingGroupEditorOpen = true;
    this._holdRenderWindow(8000);
    this._render();
  }

  _handlePricingUiCancelRecord() {
    const recordType = this._pricingRecordEditorMode || "buy";
    const model = this._loadPricingUi();
    const activeGroup = this._pricingUiActiveGroup(model);
    this._savePricingUi(model);
    this._resetPricingUiRuleDraft(recordType);
    this._pricingUiGroupDraft = activeGroup ? { ...activeGroup } : {};
    this._pricingRecordEditorMode = "";
    this._setPricingEditorUrl("modify");
    this._pricingGroupEditorOpen = true;
    this._render();
  }

  async _handlePricingUiDeleteGroup(groupId) {
    const model = this._loadPricingUi();
    const storedModel = this._loadStoredPricingUi();
    const deleteGroupId = String(groupId || "");
    const group = (model.groups || []).find(
      (item) => String(item?.group_id || "") === deleteGroupId,
    );
    const storedGroup = (storedModel.groups || []).find(
      (item) => String(item?.group_id || "") === deleteGroupId,
    );
    const groupWithLinkedRules = [group, storedGroup].find(
      (item) => Array.isArray(item?.rules) && item.rules.length > 0,
    );
    if (groupWithLinkedRules) {
      const warningModel = storedGroup ? storedModel : model;
      warningModel.warning =
        "Group cannot be deleted until all linked buy and sell rate records have been deleted.";
      this._savePricingUi(warningModel);
      this._render();
      return;
    }
    if (!window.confirm("Delete this empty rate group?")) {
      return;
    }
    const previousModel = structuredClone(model);
    model.groups = (model.groups || []).filter((group) => String(group.group_id || "") !== deleteGroupId);
    if (String(model.activeGroupId || "") === deleteGroupId) {
      model.activeGroupId = model.groups[0]?.group_id || "";
    }
    model.warning = "";
    this._savePricingUi(model);
    this._render();
    try {
      await this._callPricingRemoveGroupService(deleteGroupId);
      this._clearPricingUiEditorState();
      this._pricingUiMemoryState = null;
      this._pricingFileLoadKey = "";
      this._pricingFileLoading = false;
      this._render();
      this._refreshPricingFileSoon(500);
      setTimeout(() => this._refreshPricingFileSoon(1200), 700);
    } catch (error) {
      this._savePricingUi({
        ...previousModel,
        warning: String(error?.message || error || "Unable to delete rate group"),
      });
      this._render();
    }
    this._pricingUiSaveInFlight = false;
  }

  async _handlePricingUiAddRule(recordType = "buy") {
    if (this._pricingUiSaveInFlight) return;
    this._pricingUiSaveInFlight = true;
    const model = this._loadPricingUi();
    const previousModel = structuredClone(model);
    const group = this._pricingUiActiveGroup(model);
    if (!group) {
      model.warning = "Add or select a rate group before adding records.";
      this._savePricingUi(model);
      this._render();
      this._pricingUiSaveInFlight = false;
      return;
    }
    const rule = this._readPricingUiRuleForm(recordType);
    if (!String(rule.rule_id || "").trim()) {
      rule.rule_id = String(this._pricingUiRuleDrafts?.[rule.record_type]?.rule_id || this._pricingUiRuleDraft?.rule_id || this._generateRuleId()).trim();
    }
    const warning = this._pricingUiValidationForRule(group, rule, rule.rule_id);
    if (warning) {
      model.warning = warning;
      this._savePricingUi(model);
      this._render(true);
      this._pricingUiSaveInFlight = false;
      return;
    }
    const existingRules = Array.isArray(group.rules) ? [...group.rules] : [];
    const existingIndex = existingRules.findIndex((item) => String(item?.rule_id || "") === String(rule.rule_id || ""));
    if (existingIndex >= 0) {
      existingRules[existingIndex] = rule;
    } else {
      existingRules.push(rule);
    }
    group.rules = existingRules;
    model.activeGroupId = String(group.group_id || model.activeGroupId || "");
    model.warning = "";
    this._savePricingUi(model);
    this._resetPricingUiRuleDraft(rule.record_type);
    this._pricingRecordEditorMode = "";
    this._pricingUiGroupDraft = {};
    this._pricingGroupEditorOpen = false;
    this._clearPricingEditorUrl();
    this._holdRenderWindow();
    this._render(true);
    try {
      await this._callPricingRecordService(group.group_id, rule);
      const savedModel = this._loadPricingUi();
      savedModel.warning = "";
      this._savePricingUi(savedModel);
      this._render(true);
      this._refreshPricingFileSoon();
    } catch (error) {
      const failedModel = {
        ...previousModel,
        warning: String(error?.message || error || "Unable to save pricing record"),
        activeGroupId: group.group_id || previousModel.activeGroupId,
      };
      this._pricingUiGroupDraft = { ...group };
      this._savePricingUi(failedModel);
      this._render(true);
    }
    this._pricingUiSaveInFlight = false;
  }

  async _handlePricingUiDeleteRule(ruleId) {
    if (!window.confirm("Delete this saved pricing record?")) {
      return;
    }
    const model = this._loadPricingUi();
    const previousModel = structuredClone(model);
    const group = this._pricingUiActiveGroup(model);
    if (!group) {
      return;
    }
    const deleteRuleId = String(ruleId || "");
    this._pricingUiGroupDraft = { ...group };
    this._pricingGroupEditorOpen = true;
    this._pricingRecordEditorMode = "";
    this._setPricingEditorUrl("modify");
    group.rules = (Array.isArray(group.rules) ? group.rules : []).filter((rule) => String(rule.rule_id || "") !== deleteRuleId);
    model.warning = "";
    this._savePricingUi(model);
    this._render();
    try {
      await this._callPricingRemoveRecordService(group.group_id, deleteRuleId);
      const deletedDraftRule = Object.values(this._pricingUiRuleDrafts || {}).some(
        (draft) => String(draft?.rule_id || "") === deleteRuleId,
      ) || String(this._pricingUiRuleDraft?.rule_id || "") === deleteRuleId;
      if (deletedDraftRule || !(group.rules || []).length) {
        this._clearPricingUiEditorState();
      }
      this._pricingUiMemoryState = null;
      this._pricingFileLoadKey = "";
      this._refreshPricingFileSoon();
    } catch (error) {
      this._savePricingUi(previousModel);
      this._render();
    }
    this._pricingUiSaveInFlight = false;
  }

  _callPricingGroupService(group) {
    if (!this._hass || !group?.group_id) {
      return Promise.resolve();
    }
    return this._hass.callService("heros", "pricing_upsert_group", {
      entry_id: this._entryId(),
      group_id: group.group_id,
      label: group.label,
      provider: group.provider,
      effective_start_date: this._normalizePricingDate(group.effective_start_date),
      pricing_type: String(this.shadowRoot?.querySelector('.electricity-group-editor [data-pricing-group-field="pricing_type"]')?.value || group.pricing_type || "fixed").toLowerCase(),
      daily_connection_charge: String(group.daily_connection_charge ?? "").trim() === "" ? undefined : Number(group.daily_connection_charge),
      subscription_fee: String(group.subscription_fee ?? "").trim() === "" ? undefined : Number(group.subscription_fee),
      subscription_period: group.subscription_period || "monthly",
      dynamic_import_price_entity: group.dynamic_import_price_entity || "",
      dynamic_next_import_price_entity: group.dynamic_next_import_price_entity || "",
      dynamic_export_price_entity: group.dynamic_export_price_entity || "",
      other_charges: group.other_charges,
      notes: group.notes,
    }).catch((error) => {
      console.error("Failed to save pricing group", error);
      throw error;
    });
  }

  _callPricingRemoveGroupService(groupId) {
    if (!this._hass || !groupId) {
      return Promise.resolve();
    }
    return this._hass.callService("heros", "pricing_remove_group", {
      entry_id: this._entryId(),
      group_id: groupId,
    }).catch((error) => {
      console.error("Failed to delete pricing group", error);
      throw error;
    });
  }

  _callPricingRecordService(groupId, rule) {
    if (!this._hass || !groupId || !rule?.rule_id) {
      return Promise.resolve();
    }
    return this._hass.callService("heros", "pricing_upsert_record", {
      entry_id: this._entryId(),
      group_id: groupId,
      record_id: rule.rule_id,
      record_type: rule.record_type || "buy",
      label: rule.label,
      day_types: Array.isArray(rule.day_types) ? rule.day_types : [],
      effective_time: rule.start_time,
      effective_end_time: rule.end_time,
      import_rate: String(rule.import_rate ?? "").trim() === "" ? undefined : Number(rule.import_rate),
      export_rate: String(rule.export_rate ?? "").trim() === "" ? undefined : Number(rule.export_rate),
      other_charges: rule.other_charges,
      notes: rule.notes,
    }).catch((error) => {
      console.error("Failed to save pricing record", error);
      throw error;
    });
  }

  _callPricingRemoveRecordService(groupId, ruleId) {
    if (!this._hass || !groupId || !ruleId) {
      return Promise.resolve();
    }
    return this._hass.callService("heros", "pricing_remove_record", {
      entry_id: this._entryId(),
      group_id: groupId,
      record_id: ruleId,
    }).catch((error) => {
      console.error("Failed to delete pricing record", error);
      throw error;
    });
  }

  _pricingDraftDefaults() {
    return {
      rule_id: "",
      effective_date: new Date().toISOString().slice(0, 10),
      effective_time: "00:00",
      effective_end_date: "",
      effective_end_time: "",
      pricing_type: "fixed",
      provider: "",
      label: "",
      import_rate: "",
      export_rate: "",
      supply_charge: "",
      controlled_load_1: "",
      controlled_load_2: "",
      additional_charge: "",
      holiday_only: false,
      days_of_week: [],
      notes: "",
      region: "",
      holiday_source: "manual",
    };
  }

  _pricingDraft() {
    return { ...this._pricingDraftDefaults(), ...this._loadPricingDraft() };
  }

  _savePricingDraftValue(field, value) {
    const draft = this._pricingDraft();
    draft[field] = value;
    this._savePricingDraft(draft);
  }

  _pricingRuleById(ruleId) {
    const schedule = this._pricingScheduleData();
    return schedule.rules.find((rule) => String(rule.rule_id || "") === String(ruleId || ""));
  }

  _formatPricingRate(value, unit = "c/kWh") {
    if (value === null || value === undefined || value === "") {
      return "Not set";
    }
    const numeric = Number(value);
    if (Number.isNaN(numeric)) {
      return String(value);
    }
    return `${numeric.toFixed(3).replace(/\.?0+$/, "")} ${unit}`;
  }

  _pricingFormDraft() {
    const draft = this._pricingDraftDefaults();
    if (!this.shadowRoot) {
      return draft;
    }

    this.shadowRoot.querySelectorAll("[data-pricing-field]").forEach((field) => {
      const key = field.dataset.pricingField;
      if (!key) {
        return;
      }
      if (field.type === "checkbox") {
        draft[key] = Boolean(field.checked);
        return;
      }
      if (field.tagName === "SELECT") {
        draft[key] = String(field.value || "");
        return;
      }
      draft[key] = String(field.value || "");
    });

    this.shadowRoot.querySelectorAll("[data-pricing-holiday-field]").forEach((field) => {
      const key = field.dataset.pricingHolidayField;
      if (!key) {
        return;
      }
      draft[key] = String(field.value || "");
    });

    return draft;
  }

  _pricingPayloadFromDraft(draft) {
    const payload = { ...this._pricingDraftDefaults(), ...draft };
    const ruleId = String(payload.rule_id || "").trim();
    if (!ruleId) {
      payload.rule_id = this._generateRuleId();
    }
    payload.effective_date = String(payload.effective_date || "").trim();
    payload.effective_time = String(payload.effective_time || "00:00").trim() || "00:00";
    payload.effective_end_date = String(payload.effective_end_date || "").trim();
    payload.effective_end_time = String(payload.effective_end_time || "").trim();
    payload.pricing_type = String(payload.pricing_type || "fixed").trim().toLowerCase();
    payload.provider = String(payload.provider || "").trim();
    payload.label = String(payload.label || "").trim();
    payload.import_rate = String(payload.import_rate ?? "").trim() === "" ? null : Number(payload.import_rate);
    payload.export_rate = String(payload.export_rate ?? "").trim() === "" ? null : Number(payload.export_rate);
    payload.supply_charge = String(payload.supply_charge ?? "").trim() === "" ? null : Number(payload.supply_charge);
    payload.controlled_load_1 = String(payload.controlled_load_1 ?? "").trim() === "" ? null : Number(payload.controlled_load_1);
    payload.controlled_load_2 = String(payload.controlled_load_2 ?? "").trim() === "" ? null : Number(payload.controlled_load_2);
    payload.additional_charge = String(payload.additional_charge ?? "").trim() === "" ? null : Number(payload.additional_charge);
    payload.holiday_only = Boolean(payload.holiday_only);
    payload.days_of_week = Array.isArray(payload.days_of_week) ? payload.days_of_week : [];
    payload.notes = String(payload.notes || "").trim();
    payload.region = String(payload.region || "").trim();
    payload.holiday_source = String(payload.holiday_source || "manual").trim() || "manual";
    payload.holiday_date = String(payload.holiday_date || "").trim();
    return payload;
  }

  _generateRuleId() {
    if (window.crypto?.randomUUID) {
      return window.crypto.randomUUID();
    }
    return `rule_${Date.now()}_${Math.random().toString(16).slice(2)}`;
  }

  _syncPricingDraftFromInputs() {
    const draft = this._pricingFormDraft();
    this._savePricingDraft(draft);
    return draft;
  }

  _formatEntityState(entity, fallback = "Unavailable") {
    if (!entity || entity.state === "unknown" || entity.state === "unavailable") {
      return fallback;
    }

    const unit = entity.attributes?.unit_of_measurement;
    return unit ? `${entity.state} ${unit}` : entity.state;
  }

  _formattedState(key, domain = "sensor", fallback = "Unavailable") {
    return this._formatEntityState(this._entityByKey(key, domain), fallback);
  }

  _numericState(key, domain = "sensor") {
    const entity = this._entityByKey(key, domain);
    if (!entity || entity.state === "unknown" || entity.state === "unavailable") {
      return null;
    }
    const value = Number(entity.state);
    return Number.isFinite(value) ? value : null;
  }

  _formatPowerValue(value, fallback = "Unavailable") {
    if (!Number.isFinite(value)) {
      return fallback;
    }
    const absValue = Math.abs(value);
    if (absValue >= 1000) {
      return `${(absValue / 1000).toFixed(2)} kW`;
    }
    return `${absValue.toFixed(0)} W`;
  }

  _batteryTotalChargeRate() {
    const batteryPower = this._numericState("battery_power");
    if (batteryPower === null) {
      return "Unavailable";
    }
    return this._formatPowerValue(batteryPower < 0 ? Math.abs(batteryPower) : 0, "0 W");
  }

  _batteryChargeRateWatts(policyState = {}) {
    const totalChargeRate = Number(policyState.total_charge_rate_w);
    if (Number.isFinite(totalChargeRate)) {
      return Math.max(totalChargeRate, 0);
    }
    const batteryPower = this._numericState("battery_power");
    return batteryPower !== null && batteryPower < 0 ? Math.abs(batteryPower) : 0;
  }

  _selectedLiveBattery(policyState = {}) {
    const rows = Array.isArray(policyState.live_batteries) ? policyState.live_batteries : [];
    if (!rows.length) {
      return null;
    }
    const selector = this._settingsTargetState();
    const selection = selector?.attributes?.selection && typeof selector.attributes.selection === "object"
      ? selector.attributes.selection
      : {};
    const selectedLabel = String(this._selectedSettingsTargetLabel() || selection.label || selector?.state || "").trim();
    const selectedSysSn = String(selection.sys_sn || "").trim();
    const selectedSystemId = String(selection.system_id || "").trim();
    if (!selectedLabel || selectedLabel === "All systems" || selectedSysSn === "All") {
      return null;
    }
    return rows.find((battery) => {
      const rowLabel = String(battery?.label || "").trim();
      const rowSysSn = String(battery?.sys_sn || "").trim();
      const rowSystemId = String(battery?.system_id || "").trim();
      return (selectedSysSn && rowSysSn === selectedSysSn)
        || (selectedSystemId && rowSystemId === selectedSystemId)
        || (selectedLabel && rowLabel === selectedLabel);
    }) || null;
  }

  _selectedBatterySoc(policyState = {}) {
    const selectedBattery = this._selectedLiveBattery(policyState);
    const liveSoc = Number(selectedBattery?.soc);
    if (Number.isFinite(liveSoc)) {
      return `${liveSoc.toFixed(1)} %`;
    }
    return "Unavailable";
  }

  _selectedSettingsTargetLabel() {
    const selector = this._settingsTargetState();
    const pending = String(this._pendingBatterySelection || "").trim();
    if (pending) {
      return this._displayBatteryScopeLabel(pending);
    }
    const options = Array.isArray(selector?.attributes?.options) ? selector.attributes.options : [];
    const current = String(selector?.state || "").trim();
    if (current && current !== "unavailable") {
      return this._displayBatteryScopeLabel(current);
    }
    const reporting = selector?.attributes?.reporting || {};
    const reportingSelection = reporting?.selection || {};
    const reportingLabel = String(
      reporting?.aggregate
        ? "All Batteries"
        : reportingSelection?.label
          || reportingSelection?.remark
          || reportingSelection?.sys_sn
          || reporting?.label
          || ""
    ).trim();
    if (reportingLabel) {
      return this._displayBatteryScopeLabel(reportingLabel);
    }
    return options.includes("All systems") ? "All Batteries" : current || "Unavailable";
  }

  _sharedBatterySelectorOptions(selector) {
    const labels = new Set();
    labels.add("All systems");
    const liveBatteries = Array.isArray(selector?.attributes?.direct_api?.live_batteries)
      ? selector.attributes.direct_api.live_batteries
      : [];
    liveBatteries.forEach((battery) => {
      const label = String(battery?.label || battery?.sys_sn || battery?.system_id || "").trim();
      if (label) labels.add(label);
    });
    const directOptions = Array.isArray(selector?.attributes?.options) ? selector.attributes.options : [];
    directOptions.forEach((option) => {
      const label = String(option || "").trim();
      if (label) labels.add(label);
    });
    const historyScopes = selector?.attributes?.history && typeof selector.attributes.history === "object"
      ? selector.attributes.history.inventory_scopes
      : [];
    if (Array.isArray(historyScopes)) {
      historyScopes.forEach((scope) => {
        const label = String(scope?.label || scope?.scope_key || "").trim();
        if (label) labels.add(label);
      });
    }
    return Array.from(labels);
  }

  _displayBatteryScopeLabel(label) {
    const normalized = String(label || "").trim();
    if (!normalized) {
      return "";
    }
    return normalized === "All systems" ? "All Batteries" : normalized;
  }

  _liveBatteryChargeSource(policyState = {}) {
    const chargeRate = this._batteryChargeRateWatts(policyState);
    const pvPower = this._numericState("pv_power");
    const loadPower = this._numericState("house_consumption");
    const gridPower = this._numericState("grid_power");
    if (!Number.isFinite(chargeRate) || chargeRate <= 0) {
      return {
        gridToBatteryW: 0,
        solarToBatteryW: 0,
        source: "Not charging",
        note: "Live pbat is not charging",
      };
    }
    const solarSurplusW = pvPower !== null && loadPower !== null
      ? Math.max(pvPower - loadPower, 0)
      : null;
    const solarToBatteryW = solarSurplusW !== null
      ? Math.min(chargeRate, solarSurplusW)
      : 0;
    const gridImportW = gridPower !== null ? Math.max(gridPower, 0) : null;
    const gridToBatteryW = gridImportW !== null
      ? Math.min(Math.max(chargeRate - solarToBatteryW, 0), gridImportW)
      : Math.max(chargeRate - solarToBatteryW, 0);
    const thresholdW = 150;
    const source = gridToBatteryW > thresholdW && solarToBatteryW > thresholdW
      ? "Grid + Solar"
      : gridToBatteryW > thresholdW
        ? "Grid"
        : solarToBatteryW > thresholdW
          ? "Solar"
          : "Source unclear";
    return {
      gridToBatteryW: Math.max(gridToBatteryW, 0),
      solarToBatteryW: Math.max(solarToBatteryW, 0),
      source,
      note: "Derived from live pbat, PV, load, and grid power",
    };
  }

  _configuredOrFallbackState(configKey, fallbackKey, fallback = "Unavailable") {
    const configured = this._configuredEntityState(configKey, null);
    if (configured !== null && configured !== undefined && configured !== "Unavailable") {
      return configured;
    }
    return this._formattedState(fallbackKey, "sensor", fallback);
  }

  _gridToBatteryEnergyTotal() {
    const direct = this._configuredOrFallbackState("grid_battery_charge_entity", "grid_battery_charge", "");
    if (direct && direct !== "Unavailable") {
      return direct;
    }
    const total = this._numericState("total_battery_charge");
    const solar = this._numericState("pv_charging_battery");
    if (total === null || solar === null) {
      return "Unavailable";
    }
    return `${Math.max(total - solar, 0).toFixed(2)} kWh`;
  }

  _firstManagedState(pattern, fallback = "Unavailable") {
    return this._firstState(pattern, fallback);
  }

  _valueList(items, emptyLabel = "No matching entities yet") {
    const entries = items.length
      ? items
      : [{ label: emptyLabel, value: "idle" }];
    return entries
      .map((item) => item.section
        ? `<li class="panel-list__section"><span>${item.label}</span><strong></strong></li>`
        : `<li><span>${item.label}</span><strong>${item.value}</strong></li>`)
      .join("");
  }

  _bytewattApiValue(value, kind = "") {
    const numeric = Number(value);
    if (kind === "percent") {
      return Number.isFinite(numeric) ? `${numeric.toFixed(2)} %` : "Unavailable";
    }
    if (kind === "power") {
      return Number.isFinite(numeric) ? this._formatPowerValue(numeric) : "Unavailable";
    }
    if (kind === "energy") {
      return Number.isFinite(numeric) ? `${numeric.toFixed(2)} kWh` : "Unavailable";
    }
    if (kind === "text") {
      const text = String(value ?? "").trim();
      return text || "Unavailable";
    }
    return value === null || value === undefined || value === "" ? "Unavailable" : String(value);
  }

  _bytewattHeroFieldValue(source, fieldName, kind = "") {
    if (kind === "feed_in") {
      return this._bytewattFeedInPowerValue(source?.[fieldName]);
    }
    if (kind === "boolean_text") {
      if (source?.[fieldName] === null || source?.[fieldName] === undefined || source?.[fieldName] === "") {
        return "Unavailable";
      }
      return Boolean(source[fieldName]) ? "Enabled" : "Disabled";
    }
    return this._bytewattApiValue(source?.[fieldName], kind);
  }

  _bytewattScopeSectionLabel(label, sysSn = "") {
    const safeLabel = String(label || "").trim() || "Unknown";
    const safeSysSn = String(sysSn || "").trim();
    return safeSysSn && safeSysSn !== safeLabel ? `${safeLabel} (${safeSysSn})` : safeLabel;
  }

  _bytewattScopeEntries() {
    const targetState = this._settingsTargetState();
    const directApi = targetState?.attributes?.direct_api || {};
    const selection = targetState?.attributes?.selection || {};
    const selectedLabel = String(selection?.label || "All systems").trim() || "All systems";
    const selectedSysSn = String(selection?.sys_sn || "").trim();
    const liveBatteries = Array.isArray(directApi?.live_batteries) ? directApi.live_batteries : [];
    const entries = [
      {
        scopeType: "all_systems",
        label: "All Systems",
        source: directApi?.all_systems || {},
      },
      {
        scopeType: "selected_scope",
        label: `Selected Battery: ${this._bytewattScopeSectionLabel(selectedLabel, selectedSysSn === "All" ? "" : selectedSysSn)}`,
        source: directApi?.selected_scope || {},
      },
    ];
    liveBatteries.forEach((battery, index) => {
      entries.push({
        scopeType: "per_battery",
        label: `Battery ${index + 1}: ${this._bytewattScopeSectionLabel(battery?.label || `Battery ${index + 1}`, battery?.sys_sn)}`,
        source: battery || {},
      });
    });
    return entries;
  }

  _batteryHeroScopeModeLabel(scopeMode) {
    if (scopeMode === "all_selected_per_battery") {
      return "All Systems + Selected Battery + Per Battery";
    }
    if (scopeMode === "all_selected") {
      return "All Systems + Selected Battery";
    }
    if (scopeMode === "per_battery") {
      return "Per Battery";
    }
    return "Dynamic";
  }

  _batteryHeroMappingRows() {
    return this._heroMappingRowsForDefinitions(HEROS_BATTERY_HERO_VALUE_FIELDS);
  }

  _solarHeroMappingRows() {
    return this._heroMappingRowsForDefinitions(HEROS_SOLAR_HERO_VALUE_FIELDS);
  }

  _heroMappingRowsForDefinitions(definitions) {
    const scopeEntries = this._bytewattScopeEntries();
    return definitions.map((definition) => {
      const mapping = this._batteryHeroMappingEntry(definition);
      const visibleScopes = scopeEntries
        .filter((entry) => {
          if (mapping.activeScopeMode === "per_battery") {
            return entry.scopeType === "per_battery";
          }
          if (mapping.activeScopeMode === "all_selected") {
            return entry.scopeType === "all_systems" || entry.scopeType === "selected_scope";
          }
          return true;
        })
        .map((entry) => `${entry.label}: ${this._bytewattHeroFieldValue(entry.source, mapping.activeField, mapping.valueKind)}`);
      return {
        key: mapping.key,
        label: mapping.heroLabel,
        field: mapping.activeField,
        defaultField: mapping.bytewattField,
        scope: this._batteryHeroScopeModeLabel(mapping.activeScopeMode),
        activeScopeMode: mapping.activeScopeMode,
        defaultScope: this._batteryHeroScopeModeLabel(mapping.scopeMode),
        liveValues: visibleScopes.join(" | ") || "Unavailable",
        note: mapping.derivedFrom || "",
        usingOverride: mapping.usingOverride,
      };
    });
  }

  _renderBatteryHeroMappingRows() {
    const rows = this._batteryHeroMappingRows();
    return this._renderHeroMappingRows(rows, true);
  }

  _renderSolarHeroMappingRows() {
    const rows = this._solarHeroMappingRows();
    return this._renderHeroMappingRows(rows, true);
  }

  _renderHeroMappingRows(rows, editable = false) {
    if (!rows.length) {
      return '<div class="pricing-rule pricing-rule--empty"><strong>No hero mappings available yet.</strong></div>';
    }
    const providerLabel = this._batteryProviderLabel?.(this._batteryProviderKey(this._config?.battery_provider))
      || (this._batteryProviderKey(this._config?.battery_provider) === "foxess_v2" ? "FoxESS" : "provider");
    return rows.map((row) => `
      <article class="pricing-rule">
        <div class="pricing-rule__detail-row">
          <div>
            <strong>${this._escapeHtml(row.label)}</strong>
            <span>${this._escapeHtml(providerLabel)} field: ${this._escapeHtml(row.field)}${row.field !== row.defaultField ? ` (default ${this._escapeHtml(row.defaultField)})` : ""}</span>
            <span>Scope: ${this._escapeHtml(row.scope)}${row.scope !== row.defaultScope ? ` (default ${this._escapeHtml(row.defaultScope)})` : ""}</span>
            <span>Override: ${row.usingOverride ? "Custom" : "Default"}</span>
            ${row.note ? `<span>${this._escapeHtml(row.note)}</span>` : ""}
          </div>
        </div>
        ${editable ? `
          <div class="pricing-record-section__grid pricing-record-section__grid--buy-tariff policy-record-section__grid--charge-schedule">
            ${this._heroMappingFieldSelectField(
              row.key,
              `Mapped ${providerLabel} field`,
              HEROS_BATTERY_HERO_FIELD_OPTIONS,
              row.field,
              this._heroMappingFieldSelectorOpenKey,
              "field",
              "field",
            )}
            ${this._heroMappingFieldSelectField(
              row.key,
              "Scope",
              HEROS_BATTERY_HERO_SCOPE_OPTIONS,
              row.activeScopeMode || "",
              this._heroMappingScopeSelectorOpenKey,
              "scope",
              "scope",
            )}
            <div class="pricing-form__actions pricing-record-form__actions policy-form__actions">
              <button type="button" class="panel-nav__item pricing-rule__button pricing-rule__button--ghost" data-battery-hero-reset="${this._escapeHtml(row.key)}">Reset</button>
            </div>
          </div>
        ` : ""}
        <div class="pricing-rule__detail-row">
          <div>
            <span>${this._escapeHtml(row.liveValues)}</span>
          </div>
        </div>
      </article>
    `).join("");
  }

  _bytewattFeedInPowerValue(value) {
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) {
      return "Unavailable";
    }
    return this._formatPowerValue(Math.max(-numeric, 0), "0 W");
  }

  _bytewattSetupApiItems() {
    const targetState = this._settingsTargetState();
    const directApi = targetState?.attributes?.direct_api || {};
    const selection = targetState?.attributes?.selection || {};
    const allSystems = directApi?.all_systems || {};
    const selected = directApi?.selected_scope || {};
    const liveBatteries = Array.isArray(directApi?.live_batteries) ? directApi.live_batteries : [];
    const items = [];
    const pushMetric = (metricLabel, value) => {
      items.push({
        label: metricLabel,
        value: value ?? "Unavailable",
      });
    };
    const pushSection = (label) => {
      items.push({ section: true, label, value: "" });
    };
    const hasBytewattValue = (value) => value !== null && value !== undefined && value !== "";
    const pushApiMetrics = (source, options = {}) => {
      const includeFeedIn = options.includeFeedIn !== false;
      const includeMppt = options.includeMppt !== false;
      const includeForceChargeMode = options.includeForceChargeMode === true;
      pushMetric("SOC", this._bytewattApiValue(source?.soc, "percent"));
      if (includeFeedIn) {
        pushMetric("Feed in", this._bytewattFeedInPowerValue(source?.pgrid));
      }
      pushMetric("Battery", this._bytewattApiValue(source?.pbat, "power"));
      pushMetric("Load", this._bytewattApiValue(source?.pload, "power"));
      pushMetric("Solar", this._bytewattApiValue(source?.ppv, "power"));
      if (includeMppt) {
        ["ppv1", "ppv2", "ppv3", "ppv4"].forEach((key, index) => {
          if (hasBytewattValue(source?.[key])) {
            pushMetric(`MPPT ${index + 1}`, this._bytewattApiValue(source[key], "power"));
          }
        });
      }
      pushMetric("Grid", this._bytewattApiValue(source?.pgrid, "power"));
      pushMetric("Power source", this._bytewattApiValue(source?.powerSource, "text"));
      if (includeForceChargeMode) {
        pushMetric("Force charge mode", this._bytewattApiValue(source?.forceChargeMode, "text"));
      }
    };
    pushSection("All systems");
    pushApiMetrics(allSystems, { includeFeedIn: true, includeMppt: true });

    const selectedLabel = String(selection?.label || "All systems").trim() || "All systems";
    const selectedSysSn = String(selection?.sys_sn || "").trim();
    pushSection(`Selected scope: ${this._bytewattScopeSectionLabel(selectedLabel, selectedSysSn === "All" ? "" : selectedSysSn)}`);
    if (hasBytewattValue(selection?.system_id)) {
      pushMetric("System ID", this._bytewattApiValue(selection.system_id, "text"));
    }
    if (hasBytewattValue(selection?.sys_sn)) {
      pushMetric("System serial", this._bytewattApiValue(selection.sys_sn, "text"));
    }
    if (hasBytewattValue(selection?.remark)) {
      pushMetric("Remark", this._bytewattApiValue(selection.remark, "text"));
    }
    pushApiMetrics(selected, { includeFeedIn: true, includeMppt: true });

    liveBatteries.forEach((battery, index) => {
      pushSection(this._bytewattScopeSectionLabel(battery?.label || `Battery ${index + 1}`, battery?.sys_sn));
      pushMetric("System ID", this._bytewattApiValue(battery?.system_id, "text"));
      pushMetric("System serial", this._bytewattApiValue(battery?.sys_sn, "text"));
      pushApiMetrics(battery, {
        includeFeedIn: true,
        includeMppt: true,
        includeForceChargeMode: true,
      });
    });
    return items;
  }

  _bytewattSetupDebugPayload() {
    const targetState = this._settingsTargetState();
    const directApi = targetState?.attributes?.direct_api || {};
    const selection = targetState?.attributes?.selection || {};
    const payload = {
      selection,
      direct_api: directApi,
    };
    try {
      return JSON.stringify(payload, null, 2);
    } catch (error) {
      return "Unavailable";
    }
  }

  _bytewattSetupItems(batteryProvider) {
    return [
      { label: "Provider", value: this._batteryProviderLabel(batteryProvider) },
      ...this._bytewattSetupApiItems(),
    ];
  }

  _herosHeroSetupItems() {
    const pushSection = (items, label) => {
      items.push({ section: true, label, value: "" });
    };
    const batteryMappings = this._batteryHeroMappingRows();
    const solarMappings = this._solarHeroMappingRows();
    const policyState = this._settingsTargetState()?.attributes?.battery_policy || {};
    const chargeModel = this._loadPolicyChargeUi();
    const providerChargingState = policyState.force_charge_active === undefined
      ? null
      : Boolean(policyState.force_charge_active);
    const liveChargingState = providerChargingState === null
      ? false
      : Boolean(providerChargingState);
    const activeControlState = liveChargingState ? "Force charge active" : providerChargingState === null ? "Checking..." : "Not active";
    const liveBatteryRows = Array.isArray(policyState.live_batteries) ? policyState.live_batteries : [];
    const totalChargeRate = this._batteryChargeRateWatts(policyState);
    const batteryTotalChargeRate = this._formatPowerValue(totalChargeRate, "0 W");
    const chargeSource = this._liveBatteryChargeSource(policyState);
    const batteryChargeRateItems = liveBatteryRows.map((battery, index) => {
      const label = battery?.label || battery?.sys_sn || `Battery ${index + 1}`;
      return {
        label: `${label} Charge Rate`,
        value: this._formatPowerValue(Number(battery?.charge_rate_w || 0), "0 W"),
      };
    });
    const items = [];

    pushSection(items, "Mapped Battery Hero Summary");
    batteryMappings.forEach((row) => {
      items.push({
        label: row.label,
        value: row.liveValues,
      });
    });

    pushSection(items, "Mapped Solar Hero Summary");
    solarMappings.forEach((row) => {
      items.push({
        label: row.label,
        value: row.liveValues,
      });
    });

    pushSection(items, "Live HEROS Highlights");
    items.push(
      { label: "Overview Battery", value: this._formattedState("battery_percentage") },
      { label: "Overview Solar", value: this._formattedState("pv_power") },
      { label: "Overview Grid", value: this._formattedState("grid_power") },
      { label: "Overview Load", value: this._formattedState("house_consumption") },
      { label: "Battery power", value: this._formattedState("battery_power") },
      { label: "Grid import today", value: this._formattedState("grid_import_today") },
      { label: "Feed in today", value: this._formattedState("feed_in_today") },
      { label: "Consumed today", value: this._formattedState("consumed_today") },
    );

    pushSection(items, "Policy Highlights");
    items.push(
      { label: "Active Control State", value: activeControlState },
      { label: "Selected Target", value: this._selectedSettingsTargetLabel() },
      { label: "Battery SOC", value: this._selectedBatterySoc(policyState) },
      { label: "Battery Total Charge Rate", value: batteryTotalChargeRate },
      ...batteryChargeRateItems,
      { label: "Grid to Battery", value: this._formatPowerValue(chargeSource.gridToBatteryW, "0 W") },
      { label: "Solar to Battery", value: this._formatPowerValue(chargeSource.solarToBatteryW, "0 W") },
      { label: "Charging Source", value: chargeSource.source },
      { label: "Charge Policy", value: chargeModel.policy_enabled ? "Enabled" : "Disabled" },
    );

    pushSection(items, "Solar Highlights");
    items.push(
      { label: "Solar now", value: this._formattedState("pv_power") },
      { label: "Grid now", value: this._formattedState("grid_consumption") },
      { label: "Feed in today", value: this._formattedState("feed_in_today") },
      { label: "Battery charged", value: this._formattedState("battery_charged_today") },
      { label: "PV generated today", value: this._formattedState("pv_generated_today") },
      { label: "Self consumption", value: this._formattedState("self_consumption") },
      { label: "Self sufficiency", value: this._formattedState("self_sufficiency") },
      { label: "Battery charged from solar", value: this._formattedState("battery_charged_today") },
    );
    return items;
  }

  _matchedEntities(pattern) {
    return this._managedEntities().filter((entity) => pattern.test(entity.entity_id));
  }

  _firstState(pattern, fallback = "Unavailable") {
    const entity = this._matchedEntities(pattern)[0];
    return this._formatEntityState(entity, fallback);
  }

  _panelCounts() {
    const entities = this._states().length;
    const managed = this._managedEntities().length;
    const sensors = this._entityCountByDomain("sensor");
    const controls =
      this._entityCountByDomain("switch") +
      this._entityCountByDomain("number") +
      this._entityCountByDomain("time") +
      this._entityCountByDomain("button") +
      this._entityCountByDomain("select");
    return { entities, managed, sensors, controls };
  }

  _listEntityPreview(pattern, limit = 5) {
    const items = this._matchedEntities(pattern)
      .slice(0, limit)
      .map((entity) => entity.entity_id);
    return items.length ? items.join(", ") : "Unavailable";
  }

  _settingsFocusCards() {
    const counts = this._panelCounts();
    return [
      {
        key: "entities",
        label: "Entities",
        value: String(counts.entities),
        note: "All Home Assistant entities currently loaded.",
        description: "Use this to confirm the panel is reading the full Home Assistant state machine.",
        items: [
          { label: "Total entities", value: String(counts.entities) },
          { label: "Active page", value: this._pageLabel() },
          { label: "Connection", value: this._connectionName() },
        ],
      },
      {
        key: "managed",
        label: "Managed",
        value: String(counts.managed),
        note: "Entities provided by HEROS (Home Energy Reporting & Optimisation System).",
        description: "These are the entities the integration is explicitly exposing for the panel.",
        items: [
          { label: "Managed entities", value: String(counts.managed) },
          { label: "Provider", value: this._config.provider || "Configured provider" },
          { label: "Entity prefix", value: this._config.entity_prefix || "heros" },
        ],
      },
      {
        key: "sensors",
        label: "Sensors",
        value: String(counts.sensors),
        note: "Monitoring and history surfaces.",
        description: "Sensor values are the live telemetry source for the panel and reporting views.",
        items: [
          { label: "Sensor count", value: String(counts.sensors) },
          { label: "Sample sensors", value: this._listEntityPreview(/^sensor\./, 5) },
        ],
      },
      {
        key: "controls",
        label: "Controls",
        value: String(counts.controls),
        note: "Switches, numbers, selects, times, buttons.",
        description: "Controls are the entities the user can press, toggle, or adjust from the panel.",
        items: [
          { label: "Control count", value: String(counts.controls) },
          { label: "Sample controls", value: this._listEntityPreview(/^(switch|number|time|button|select)\./, 5) },
        ],
      },
    ];
  }

  _settingsFocusDetail(focusKey) {
    return this._settingsFocusCards().find((card) => card.key === focusKey) || this._settingsFocusCards()[0];
  }

  _overviewLayoutDefaults() {
    return [
      { key: "intro", label: "Introduction", order: 1 },
      { key: "energy", label: "Live Energy", order: 2 },
      { key: "operations", label: "Operational Cards", order: 3 },
      { key: "report", label: "Reports", order: 4 },
    ];
  }

  _overviewLayout() {
    const defaults = this._overviewLayoutDefaults();
    try {
      const stored = JSON.parse(localStorage.getItem(HEROS_OVERVIEW_LAYOUT_KEY) || "[]");
      const saved = Array.isArray(stored) ? new Map(stored.map((item) => [String(item?.key || ""), item])) : new Map();
      return defaults.map((item) => ({ ...item, order: Math.max(1, Number(saved.get(item.key)?.order) || item.order) })).sort((left, right) => left.order - right.order || left.label.localeCompare(right.label));
    } catch (error) { return defaults; }
  }

  _saveOverviewLayout(layout) {
    try { localStorage.setItem(HEROS_OVERVIEW_LAYOUT_KEY, JSON.stringify(layout)); } catch (error) { console.warn("Could not save Overview layout", error); }
  }

  _overviewReportEnabled() {
    try { return localStorage.getItem("heros.panel.overview_report") === "true"; } catch (error) { return false; }
  }

  _setOverviewReportEnabled(enabled) {
    try { localStorage.setItem("heros.panel.overview_report", String(Boolean(enabled))); } catch (error) { console.warn("Could not save Overview report preference", error); }
    this._render();
  }

  _overviewPage() {
    const sampleList = this._entitySample(6) || "<li><span>No matching entities yet</span><strong>idle</strong></li>";
    const overviewTiles = [
      { label: "Battery", value: this._formattedState("battery_percentage"), note: "Current charge" },
      { label: "Solar", value: this._formattedState("pv_power"), note: "Live PV power" },
      { label: "Grid", value: this._formattedState("grid_power"), note: "Live grid flow" },
      { label: "Load", value: this._formattedState("house_consumption"), note: "Home demand" },
    ];
    const gridConsumptionStats = [{ label: "Grid consumption now", value: this._formattedState("grid_consumption") }, { label: "Grid import today", value: this._formattedState("grid_import_today") }, { label: "Feed in today", value: this._formattedState("feed_in_today") }, { label: "Consumed today", value: this._formattedState("consumed_today") }];
    const heroDataReady = Boolean(this._hass) && overviewTiles.some((tile) => tile.value !== "Unavailable");
    const elements = {
      intro: `<article class="panel-card overview__hero"><h2>Energy Command Center</h2><p>Live battery, solar, grid and household readings.</p></article>`,
      energy: heroDataReady ? `<section class="overview__tiles">${overviewTiles.map((tile) => `<article class="overview-tile overview-tile--live"><span>${tile.label}</span><strong>${tile.value}</strong><small>${tile.note}</small></article>`).join("")}</section>` : `<div class="pricing-loading" role="status">Loading live HEROS values...</div>`,
      operations: `<section class="grid overview__grid"><article class="panel-card panel-card--wide"><div class="panel-card__header"><h2>Live Entities</h2><span>Preview</span></div><p>These are the entities the panel can already see.</p><ul class="entity-list">${sampleList}</ul></article><article class="panel-card"><div class="panel-card__header"><h2>Quick Stats</h2><span>Today</span></div><ul class="key-list">${this._valueList([{ label: "Managed entities", value: String(this._managedEntities().length) }, { label: "Sensors", value: String(this._entityCountByDomain("sensor")) }, { label: "Controls", value: String(this._entityCountByDomain("switch") + this._entityCountByDomain("number") + this._entityCountByDomain("time") + this._entityCountByDomain("button") + this._entityCountByDomain("select")) }, { label: "Active page", value: this._pageLabel() }])}</ul></article><article class="panel-card"><div class="panel-card__header"><h2>Grid Consumption</h2><span>Live stats</span></div><p>Current grid usage and related daily totals.</p><ul class="key-list key-list--compact">${this._valueList(gridConsumptionStats)}</ul></article></section>`,
      report: `<section class="overview__report"><div class="panel-card__embedded" data-embedded="report"></div></section>`,
    };
    return `<section class="overview">${this._overviewLayout().filter((item) => item.key !== "report" || this._overviewReportEnabled()).map((item) => elements[item.key] || "").join("")}</section>`;
  }

  _batteryPage() {
    const batteryItems = [
      { label: "Battery percentage", value: this._formattedState("battery_percentage") },
      { label: "Battery power", value: this._formattedState("battery_power") },
      { label: "Charged today", value: this._formattedState("battery_charged_today") },
      { label: "Discharged today", value: this._formattedState("battery_discharged_today") },
      { label: "Charge cap", value: this._formattedState("battery_charge_cap", "number") },
      { label: "Minimum SOC", value: this._formattedState("minimum_soc", "number") },
      { label: "Discharge cutoff", value: this._formattedState("grid_feed_in_discharging_cutoff_soc", "number") },
      { label: "UPS reserve", value: this._formattedState("ups_reserve_enable", "switch") },
      { label: "Charge start", value: this._formattedState("charge_start_time", "time") },
      { label: "Charge end", value: this._formattedState("charge_end_time", "time") },
      { label: "Discharge start", value: this._formattedState("discharge_start_time", "time") },
      { label: "Discharge end", value: this._formattedState("discharge_end_time", "time") },
    ];
    const batterySummary = [
      { label: "Battery", value: this._formattedState("battery_percentage") },
      { label: "Discharge window", value: this._formattedState("battery_discharge_time_control", "switch") },
      { label: "Grid charging", value: this._formattedState("grid_charging_battery", "switch") },
      { label: "Settings target", value: this._formattedState("settings_target", "select") },
    ];
    return `
      <section class="battery">
        <article class="panel-card panel-card--wide battery__hero">
          <div class="panel-card__header">
            <h2>Battery Control</h2>
            <span>Operations</span>
          </div>
            <p>
            The battery page is the day-to-day control surface for charge and discharge
            policy, safety limits, and provider-specific battery modes.
          </p>
        </article>

        <section class="battery__tiles">
          ${batterySummary.map((item) => `
            <article class="battery-tile">
              <span>${item.label}</span>
              <strong>${item.value}</strong>
            </article>
          `).join("")}
        </section>

        <section class="grid battery__grid">
          <article class="panel-card panel-card--wide">
            <div class="panel-card__header">
              <h2>Battery Snapshot</h2>
              <span>Control layer</span>
            </div>
            <p>
              These are the battery controls and indicators the UI knows about right now.
              Missing values show as unavailable until the provider exposes them.
            </p>
            <ul class="key-list key-list--compact">
              ${this._valueList(batteryItems)}
            </ul>
          </article>
          <article class="panel-card">
            <div class="panel-card__header">
              <h2>Battery Notes</h2>
              <span>Schedule</span>
            </div>
            <p>
              Active provider schedules and reserve settings are shown here. Changes remain
              staged until they are submitted through the policy controls.
            </p>
            <ul class="key-list key-list--compact">
              ${this._valueList([
                { label: "Charge window", value: `${this._firstState(/charge_start_time/i)} → ${this._firstState(/charge_end_time/i)}` },
                { label: "Discharge window", value: `${this._firstState(/discharge_start_time/i)} → ${this._firstState(/discharge_end_time/i)}` },
                { label: "Policy page", value: this._pageLabel() },
              ])}
            </ul>
          </article>
        </section>
      </section>
    `;
  }

  _policyPage() {
    this._ensurePolicyChargeFileLoaded();
    const providerLabel = this._batteryProviderKey(this._config?.battery_provider) === "foxess_v2"
      ? "FoxESS V2"
      : (this._batteryProviderKey(this._config?.battery_provider) === "bytewatt_web" ? "ByteWatt" : "selected energy provider");
    const policyState = this._settingsTargetState()?.attributes?.battery_policy || {};
    const policyItems = [
      { label: "Settings target", value: this._formattedState("settings_target", "select") },
      { label: "Execution cycle", value: this._formattedState("execution_cycle", "select") },
      { label: "Selected page", value: this._pageLabel() },
    ];
    const chargeModel = this._loadPolicyChargeUi();
    const chargePolicyDirty = Boolean(this._policyChargeUiDirty || this._policyChargeEditorOpen);
    const providerChargingState = policyState.force_charge_active === undefined
      ? null
      : Boolean(policyState.force_charge_active);
    const livePowerChargingState = policyState.any_charging === undefined
      ? null
      : Boolean(policyState.any_charging);
    const liveChargingState = providerChargingState === null
      ? Boolean(chargeModel.charging_now)
      : Boolean(providerChargingState);
    const activeControlState = liveChargingState ? "Force charge active" : providerChargingState === null ? "Checking..." : "Not active";
    const liveBatteryRows = Array.isArray(policyState.live_batteries) ? policyState.live_batteries : [];
    const totalChargeRate = this._batteryChargeRateWatts(policyState);
    const batteryTotalChargeRate = this._formatPowerValue(totalChargeRate, "0 W");
    const chargeSource = this._liveBatteryChargeSource(policyState);
    const batteryChargeRateTiles = liveBatteryRows.map((battery, index) => {
      const label = battery?.label || battery?.sys_sn || `Battery ${index + 1}`;
      const soc = Number(battery?.soc);
      const socNote = Number.isFinite(soc) ? `${soc.toFixed(1)}% SOC` : "SOC unavailable";
      return {
        label: `${label} Charge Rate`,
        value: this._formatPowerValue(Number(battery?.charge_rate_w || 0), "0 W"),
        note: `${socNote} from live pbat`,
      };
    });
    const batteryPolicyTiles = [
      { label: "Active Control State", value: activeControlState, note: providerChargingState === null ? "Waiting for provider status" : "Live provider force-charge state" },
      { label: "Selected Target", value: this._selectedSettingsTargetLabel(), note: "Current HEROS control scope" },
      { label: "Battery SOC", value: this._selectedBatterySoc(policyState), note: "Selected target live SOC" },
      { label: "Battery Total Charge Rate", value: batteryTotalChargeRate, note: liveBatteryRows.length ? "Sum of live battery pbat" : "Derived from live battery power" },
      ...batteryChargeRateTiles,
      { label: "Grid to Battery", value: this._formatPowerValue(chargeSource.gridToBatteryW, "0 W"), note: chargeSource.gridToBatteryW > 25 ? "Live grid import feeding charge" : "No live grid charge detected" },
      { label: "Solar to Battery", value: this._formatPowerValue(chargeSource.solarToBatteryW, "0 W"), note: chargeSource.solarToBatteryW > 25 ? "Live solar surplus feeding charge" : "No live solar charge detected" },
      { label: "Charging Source", value: chargeSource.source, note: chargeSource.note },
      { label: "Charge Policy", value: chargeModel.policy_enabled ? "Enabled" : "Disabled", note: "HEROS scheduled charge control" },
    ];
    const chargePolicyEnabled = Boolean(chargeModel.policy_enabled);
    const chargeWarningMessage = this._batteryProviderKey(this._config?.battery_provider) === "bytewatt_web"
      ? "Existing Charge Schedules set in Web will be DISABLED."
      : "";
    const chargeStatusMessage = liveChargingState
      ? "Charging is active from live force charge or HEROS schedule state."
      : "Charging is not active from live force charge or HEROS schedule state.";
    const chargeImmediateAction = liveChargingState
      ? `<button type="button" class="panel-nav__item pricing-rule__button pricing-rule__button--delete" data-policy-charge-stop-now>Stop Charging</button>`
      : `<button type="button" class="panel-nav__item pricing-rule__button pricing-rule__button--delete" data-policy-charge-toggle-now>Charge Now</button>`;
    const chargeDraft = {
      ...this._policyChargeRowDefaults(),
      ...(this._policyChargeDraft || {}),
    };
    const chargeRows = Array.isArray(chargeModel.rows) ? chargeModel.rows : [];
    const chargeRowExists = chargeRows.some((row) => String(row.row_id || "") === String(chargeDraft.row_id || ""));
    const chargeDayOptions = this._policyChargeShowPublicHolidayDay()
      ? ["mon", "tue", "wed", "thu", "fri", "sat", "sun", "public_holiday"]
      : ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
    const renderChargeDays = (selectedDays = []) => `
      <div class="pricing-day-grid policy-day-grid">
        ${chargeDayOptions.map((day) => `
          <label class="pricing-day-pill">
            <input type="checkbox" data-policy-charge-row-day="${day}" ${selectedDays.includes(day) ? "checked" : ""} />
            <span>${this._pricingDisplayDayLabel(day)}</span>
          </label>
        `).join("")}
      </div>
    `;
    const chargeRowEditor = this._policyChargeEditorOpen
      ? `
        <div class="policy-charge-row-editor">
          <input type="hidden" data-policy-charge-row-field="row_id" value="${this._escapeHtml(String(chargeDraft.row_id || ""))}" />
          <div class="pricing-record-section__grid pricing-record-section__grid--buy-tariff policy-record-section__grid--charge-schedule">
            <label class="pricing-record-form__name">
              <span>Policy name</span>
              <input type="text" data-policy-charge-row-field="label" value="${this._escapeHtml(String(chargeDraft.label || "Battery Charge"))}" aria-label="Charge row policy name" />
            </label>
            <label class="pricing-record-form__rate">
              <span>SOC</span>
              <input type="number" min="1" max="100" step="1" data-policy-charge-row-field="cutoff_soc" value="${this._escapeHtml(String(chargeDraft.cutoff_soc || "100"))}" aria-label="Charge row cutoff SOC" />
            </label>
            <label class="pricing-record-form__time">
              <span>Start (hh:mm AM/PM)</span>
              <input type="time" data-policy-charge-row-field="start_time" value="${this._escapeHtml(String(chargeDraft.start_time || "00:00"))}" aria-label="Charge row start time" />
            </label>
            <label class="pricing-record-form__time">
              <span>End (hh:mm AM/PM)</span>
              <input type="time" data-policy-charge-row-field="end_time" value="${this._escapeHtml(String(chargeDraft.end_time || "00:15"))}" aria-label="Charge row end time" />
            </label>
            ${renderChargeDays(Array.isArray(chargeDraft.day_types) ? chargeDraft.day_types : [])}
          </div>
          <div class="pricing-form__actions pricing-record-form__actions policy-form__actions">
            <button type="button" class="panel-nav__item pricing-rule__button pricing-rule__button--delete" data-policy-charge-save-row>${chargeRowExists ? "Update Charge Row" : "Save Charge Row"}</button>
            <button type="button" class="panel-nav__item pricing-rule__button pricing-rule__button--ghost" data-policy-charge-cancel-row>Cancel</button>
          </div>
        </div>
      `
      : "";
    const chargeRowCards = chargeRows.length
      ? chargeRows.map((row) => `
        <article class="pricing-rule policy-charge-row-card">
          <div class="pricing-rule__detail-row">
            <div>
              <strong>${this._escapeHtml(String(row.label || "Battery Charge"))}</strong>
              <span>${this._formatPricingTime(row.start_time)} - ${this._formatPricingTime(row.end_time)} · SOC ${this._escapeHtml(String(row.cutoff_soc || "100"))}%</span>
              <span>${this._escapeHtml((Array.isArray(row.day_types) ? row.day_types : []).map((day) => this._pricingSummaryDayLabel(day)).join(", ") || "No days selected")}</span>
            </div>
            <div class="pricing-rule__actions pricing-rule__actions--inline">
              <button type="button" class="panel-nav__item pricing-rule__button pricing-rule__button--delete" data-policy-charge-modify-row="${this._escapeHtml(String(row.row_id || ""))}">Modify Charge Row</button>
              <button type="button" class="panel-nav__item pricing-rule__button pricing-rule__button--delete" data-policy-charge-delete-row="${this._escapeHtml(String(row.row_id || ""))}">Delete Charge Row</button>
            </div>
          </div>
        </article>
      `).join("")
      : `<div class="pricing-rule pricing-rule--empty">No charge rows saved for this target yet.</div>`;
    const chargePolicyDetails = chargePolicyEnabled
      ? `
        <div class="pricing-record-section__grid pricing-record-section__grid--buy policy-record-section__grid--charge">
          <label class="pricing-record-form__name">
            <span>Charge Policy</span>
            <input type="text" data-policy-charge-field="policy_name" value="${this._escapeHtml(String(chargeModel.policy_name || ""))}" aria-label="Charge policy description or name" />
          </label>
          <label class="pricing-record-form__rate">
            <span>Charging Cutoff SOC</span>
            <input type="number" min="0" max="100" step="1" data-policy-charge-field="cutoff_soc" value="${this._escapeHtml(String(chargeModel.cutoff_soc || ""))}" aria-label="Policy charging cutoff SOC" />
          </label>
        </div>

        <div class="policy-section-bar" aria-hidden="true"></div>
        <div class="pricing-section-heading">
          <div>
            <strong>Charge Profile</strong>
            <span>Start, end, and applicable days</span>
          </div>
            <div class="pricing-form__actions policy-form__actions policy-form__actions--inline policy-form__actions--right">
              <button type="button" class="panel-nav__item pricing-rule__button pricing-rule__button--delete" data-policy-charge-start-row>Add Charge Row</button>
            </div>
        </div>
        ${chargeModel.warning ? `<div class="pricing-alert policy-charge-warning">${this._escapeHtml(chargeModel.warning)}</div>` : ""}
        ${chargeRowEditor}
        <div class="pricing-rule-list pricing-rule-list--attached policy-charge-row-list">
          <div class="pricing-record-list-section">
            <div class="pricing-record-section__heading">
              <strong>Charge rows saved in HEROS</strong>
              <span>${chargeRows.length} item(s)</span>
            </div>
            ${chargeRowCards}
          </div>
        </div>
        ${chargePolicyDirty ? `
          <div class="pricing-form__actions pricing-record-form__actions policy-form__actions">
            <div class="policy-charge-status-inline">${this._escapeHtml(chargeStatusMessage)}</div>
            <button type="button" class="panel-nav__item pricing-rule__button pricing-rule__button--delete" data-policy-charge-save>Save Charge</button>
            <button type="button" class="panel-nav__item pricing-rule__button pricing-rule__button--ghost" data-policy-charge-cancel>Cancel</button>
          </div>
        ` : ""}
      `
      : `<div class="policy-disabled-panel">Charge Policy is off. Enable it to edit the charge cutoff, profile rows, and applicable days.</div>`;
    const dischargeItems = [
      { label: "Enabled", value: this._formattedState("battery_discharge_time_control", "switch") },
      { label: "Cutoff SOC", value: this._formattedState("minimum_soc") },
      { label: "Discharge power", value: this._formattedState("discharge_power") },
      { label: "Discharge start", value: this._formattedState("discharge_start_time", "time") },
      { label: "Discharge end", value: this._formattedState("discharge_end_time", "time") },
      { label: "Discharge days", value: this._formattedState("discharge_days", "text") },
    ];
    const feedinItems = [
      { label: "Enabled", value: this._formattedState("grid_feed_in_function", "switch") },
      { label: "Feed-in cutoff SOC", value: this._formattedState("grid_feed_in_discharging_cutoff_soc") },
      { label: "Feed-in time 1 start", value: this._formattedState("grid_feed_in_time1_start", "time") },
      { label: "Feed-in time 1 end", value: this._formattedState("grid_feed_in_time1_end", "time") },
      { label: "Feed-in power", value: this._formattedState("grid_feed_in_time1_power") },
      { label: "Feed-in days", value: this._formattedState("feedin_days", "text") },
    ];
    const offgridItems = [
      { label: "Enabled", value: this._formattedState("offgrid_soc_control", "switch") },
      { label: "Wake-up SOC", value: this._formattedState("offgrid_wakeup_soc") },
      { label: "Cut-off SOC", value: this._formattedState("offgrid_cutoff_soc") },
      { label: "Reserve mode", value: this._formattedState("ups_reserve_enable", "switch") },
    ];
    const policyArtifacts = [
      {
        label: "Policy card source",
        value: `<a href="/local/community/heros/heros-policy-card.js?v=010" target="_blank" rel="noreferrer">heros-policy-card.js</a>`,
      },
      {
        label: "Older built policy card",
        value: `<a href="/local/community/heros/heros-policy-card.048.js" target="_blank" rel="noreferrer">heros-policy-card.048.js</a>`,
      },
      {
        label: "Policy Lovelace example",
        value: `<a href="/local/community/heros/bytewatt_policy_cards.yaml" target="_blank" rel="noreferrer">bytewatt_policy_cards.yaml</a>`,
      },
      {
        label: "Build markers",
        value: `<a href="/local/community/heros/LATEST_BUILD.txt" target="_blank" rel="noreferrer">LATEST_BUILD.txt</a> · <a href="/local/community/heros/LATEST_REPORT_BUILD.txt" target="_blank" rel="noreferrer">LATEST_REPORT_BUILD.txt</a>`,
      },
    ];
    return `
      <section class="policy">
        <article class="panel-card panel-card--wide policy__hero">
          <div class="panel-card__header">
            <h2>Policy</h2>
            <span>${providerLabel} charge, discharge, feed-in, and reserve settings</span>
          </div>
          <p>
            This page shows the live ${providerLabel} policy settings inside the HEROS panel so charge,
            discharge, feed-in, and off-grid rules stay in one place.
          </p>
        </article>

        <section class="policy__stack">
          <article class="panel-card panel-card--wide">
            <div class="panel-card__header">
              <h2>Policy Overview</h2>
              <span>Updated every 10 secs</span>
            </div>
            <section class="overview__tiles policy-live-tiles">
              ${batteryPolicyTiles.map((tile) => `
                <article class="overview-tile overview-tile--live policy-live-tile">
                  <span>${tile.label}</span>
                  <strong>${this._escapeHtml(tile.value)}</strong>
                  <small>${this._escapeHtml(tile.note)}</small>
                </article>
              `).join("")}
            </section>
          </article>

          <article class="panel-card panel-card--wide">
            <div class="panel-card__header">
              <h2>Charge</h2>
              <span>Charge policy and timing</span>
            </div>
            <p>
              Battery Charge follows the same pattern as Buy Price on the Pricing page: one
              themed settings set, with no record group.
            </p>
            <form class="pricing-form pricing-record-form policy-charge-form" method="get" action="/heros#heros_page=policy">
              <section class="pricing-record-section pricing-record-section--buy policy-record-section policy-record-section--charge">
                <div class="pricing-record-section__heading">
              <div>
                    <strong>Battery Charge</strong>
                    <span>Existing Charge Schedules set in Web will be DISABLED</span>
                  </div>
                  ${this._renderHelpButton("policy_charge", "Battery Charge")}
                </div>
                ${this._renderHelpPanel("policy_charge")}

                <div class="pricing-section-heading">
                  <div>
                    <strong>Active Immediate State</strong>
                    <span>Manual API action</span>
                  </div>
                </div>
                <div class="pricing-record-section__grid pricing-record-section__grid--buy policy-record-section__grid--charge-immediate">
                  <label class="pricing-record-form__rate">
                    <span>Charging Cutoff SOC</span>
                    <input type="number" min="0" max="100" step="1" data-policy-charge-field="immediate_cutoff_soc" value="${this._escapeHtml(String(chargeModel.immediate_cutoff_soc || ""))}" aria-label="Charging cutoff SOC" />
                  </label>
                  <div class="pricing-form__actions policy-form__actions policy-form__actions--inline">
                    ${chargeImmediateAction}
                    <span class="policy-immediate-feedback ${chargeModel.last_command_ok === false ? "is-error" : "is-success"}">${this._escapeHtml(chargeStatusMessage)}</span>
                    ${chargeModel.last_command_message ? `<span class="policy-immediate-feedback ${chargeModel.last_command_ok === false ? "is-error" : "is-success"}">${this._escapeHtml(chargeModel.last_command_message)}</span>` : ""}
                  </div>
                </div>

                <div class="policy-section-separator" aria-hidden="true"></div>
                <div class="pricing-section-heading">
                  <div>
                    <strong>Policy</strong>
                    <span>Scheduled charge profile</span>
                  </div>
                </div>
                <div class="policy-toggle-row">
                  <label class="pricing-day-pill policy-toggle-pill">
                    <input type="checkbox" data-policy-charge-field="policy_enabled" ${chargePolicyEnabled ? "checked" : ""} />
                    <span>Charge policy</span>
                  </label>
                </div>
                ${chargeWarningMessage ? `<div class="pricing-alert policy-charge-warning">${this._escapeHtml(chargeWarningMessage)}</div>` : ""}
                ${chargePolicyDetails}
                ${chargePolicyEnabled || !chargePolicyDirty ? "" : `
                  <div class="pricing-form__actions pricing-record-form__actions policy-form__actions">
                    <div class="policy-charge-status-inline">${this._escapeHtml(chargeStatusMessage)}</div>
                    <button type="button" class="panel-nav__item pricing-rule__button pricing-rule__button--delete" data-policy-charge-save>Save Charge</button>
                    <button type="button" class="panel-nav__item pricing-rule__button pricing-rule__button--ghost" data-policy-charge-cancel>Cancel</button>
                  </div>
                `}
              </section>
            </form>
          </article>

          <article class="panel-card panel-card--wide">
            <div class="panel-card__header">
              <h2>Battery Policy Editor</h2>
              <span>Modify and add settings</span>
            </div>
            <div class="panel-card__embedded" data-embedded="battery-policy"></div>
          </article>

          <article class="panel-card panel-card--wide">
            <div class="panel-card__header">
              <h2>Feed-in Policy Editor</h2>
              <span>Modify and add feed-in rows</span>
            </div>
            <div class="panel-card__embedded" data-embedded="feedin-policy"></div>
          </article>

          <article class="panel-card panel-card--wide">
            <div class="panel-card__header">
              <h2>Policy Artifacts</h2>
              <span>Open the generated files</span>
            </div>
            <p>
              These links open the policy build files directly from the Home Assistant local
              directory so you can inspect the generated contents without leaving HEROS.
            </p>
            <ul class="key-list key-list--compact">
              ${this._valueList(policyArtifacts)}
            </ul>
          </article>
        </section>
      </section>
    `;
  }

  _reportCatalog() {
    return HEROS_REPORT_CATALOG.map((group) => {
      const items = group.items
        .map((item) => {
          const label = `${item.label}${item.built ? "" : " TBB"}`;
          return item.built
            ? `<button type="button" class="report-catalog__item is-built" data-report-view="${this._escapeHtml(item.view || "")}">${this._escapeHtml(label)}</button>`
            : `<span class="report-catalog__item is-tbb">${this._escapeHtml(label)}</span>`;
        })
        .join("");
      return `
        <details class="report-catalog__group" open>
          <summary>
            <h3>${this._escapeHtml(group.category)}</h3>
          </summary>
          <div class="report-catalog__items">
            ${items}
          </div>
        </details>
      `;
    }).join("");
  }

  _reportPage() {
    return `
      <section class="report">
        <section class="report__stack">
          <div class="report__embedded">
            <div class="panel-card__embedded" data-embedded="report"></div>
          </div>
          <!-- Report Catalog is rendered inside the embedded report card. -->
        </section>
      </section>
    `;
  }

  _solarPage() {
    const solarItems = [
      { label: "PV power", value: this._formattedState("pv_power") },
      { label: "PV generated today", value: this._formattedState("pv_generated_today") },
      { label: "Consumed today", value: this._formattedState("consumed_today") },
      { label: "Grid import today", value: this._formattedState("grid_import_today") },
      { label: "Feed in today", value: this._formattedState("feed_in_today") },
      { label: "Self consumption", value: this._formattedState("self_consumption") },
      { label: "Self sufficiency", value: this._formattedState("self_sufficiency") },
      { label: "Battery charged from solar", value: this._formattedState("battery_charged_today") },
    ];
    const solarSummary = [
      { label: "Solar now", value: this._formattedState("pv_power") },
      { label: "Grid now", value: this._formattedState("grid_consumption") },
      { label: "Feed in today", value: this._formattedState("feed_in_today") },
      { label: "Battery charged", value: this._formattedState("battery_charged_today") },
    ];
    return `
      <section class="solar">
        <article class="panel-card panel-card--wide solar__hero">
          <div class="panel-card__header">
            <h2>Solar Control</h2>
            <span>Generation layer</span>
          </div>
            <p>
            Solar is where we’ll surface live generation, feed-in, and future forecasting so the
            panel can guide battery and pricing decisions from the same place.
          </p>
        </article>

        <section class="solar__tiles">
          ${solarSummary.map((item) => `
            <article class="solar-tile">
              <span>${item.label}</span>
              <strong>${item.value}</strong>
            </article>
          `).join("")}
        </section>

        <section class="grid solar__grid">
          <article class="panel-card panel-card--wide">
            <div class="panel-card__header">
              <h2>Solar Snapshot</h2>
              <span>Generation layer</span>
            </div>
            <p>
            This is the current solar view from Home Assistant. As we continue, it can become a
            daily operations page for power flows and solar forecasts.
          </p>
            <ul class="key-list key-list--compact">
              ${this._valueList(solarItems)}
            </ul>
          </article>
          <article class="panel-card">
            <div class="panel-card__header">
              <h2>Solar Notes</h2>
              <span>Provider coverage</span>
            </div>
            <p>
              Forecast and export values appear automatically when the configured provider
              or a future forecast source supplies them.
            </p>
            <ul class="key-list key-list--compact">
              ${this._valueList([
                { label: "Forecast today", value: this._stateForConfiguredEntity("forecast_generation_today_entity", "forecast_generation_today") },
                { label: "Forecast tomorrow", value: this._stateForConfiguredEntity("forecast_generation_tomorrow_entity", "forecast_generation_tomorrow") },
                { label: "Solar forecast", value: this._stateForConfiguredEntity("solar_forecast_entity", "solar_forecast") },
                { label: "Solar page", value: this._pageLabel() },
              ])}
            </ul>
          </article>
        </section>
      </section>
    `;
  }

  _forecastPage() {
    const forecastState = this._forecastMappingState();
    const selected = forecastState.stored || {};
    const forecastItems = [
      { label: "Forecast provider", value: forecastState.provider },
      { label: "Forecast today", value: this._forecastEntityValue(this._forecastSelectedItem(forecastState, "today")) },
      { label: "Forecast tomorrow", value: this._forecastEntityValue(this._forecastSelectedItem(forecastState, "tomorrow")) },
      { label: "Solar forecast", value: this._forecastEntityValue(this._forecastSelectedItem(forecastState, "now")) },
    ];
    return `
      <section class="forecast">
        <article class="panel-card panel-card--wide forecast__hero">
          <div class="panel-card__header">
            <h2>Forecast</h2>
            <span>Solar outlook</span>
          </div>
          <p>
            This page is wired to the forecast integration you selected during setup. If the
            forecast entities are missing, they will show as unavailable until the provider
            integration starts publishing data.
          </p>
        </article>

        <section class="forecast__tiles">
          ${forecastItems.map((item) => `
            <article class="forecast-tile">
              <span>${item.label}</span>
              <strong>${item.value}</strong>
            </article>
          `).join("")}
        </section>

        <section class="grid forecast__grid">
          <article class="panel-card panel-card--wide pricing-editor-card pricing-group-card">
            <div class="panel-card__header">
              <h2>Forecast Setup</h2>
              <span>Configured entities</span>
            </div>
            <p>
              The panel reads forecast entity IDs from the current Home Assistant state so the
              Solar and Forecast pages can work with Forecast.Solar, Solcast, or template
              sensors without assuming a single vendor.
            </p>
            <ul class="key-list key-list--compact">
              ${this._valueList([
                { label: "Today entity", value: this._forecastEntityValue(this._forecastSelectedItem(forecastState, "today")) },
                { label: "Tomorrow entity", value: this._forecastEntityValue(this._forecastSelectedItem(forecastState, "tomorrow")) },
                { label: "Solar forecast entity", value: this._forecastEntityValue(this._forecastSelectedItem(forecastState, "now")) },
                { label: "Forecast page", value: this._pageLabel() },
              ])}
            </ul>
          </article>
        <article class="panel-card">
          <div class="panel-card__header"><h2>Forecast Wiring</h2><span>HEROS</span></div>
          <ul class="key-list key-list--compact">${this._valueList([{ label: "Forecast provider", value: this._config?.forecast_provider || "none" }, ...HEROS_FORECAST_ENTITY_FIELDS.map((item) => ({ label: `${item.label} entity`, value: this._configuredEntityId(item.configKey) || "Not set" }))])}</ul>
        </article>
        <article class="panel-card panel-card--wide">
          <div class="panel-card__header"><h2>Forecast Historic Average</h2><span>Optional source</span></div>
          <p>Forecast.Solar history is a long-term average benchmark, not an archived past forecast. Configure and test it through Home Assistant actions; HEROS stores successful forecast snapshots going forward and can cache historic averages after the source is enabled.</p>
          <ul class="key-list key-list--compact">${this._valueList([{ label: "Provider", value: this._config?.forecast_history_provider || "forecast_solar" }, { label: "API key", value: this._config?.forecast_history_api_key ? "Configured" : "Not set" }, { label: "Latitude", value: this._config?.forecast_history_latitude || "Not set" }, { label: "Longitude", value: this._config?.forecast_history_longitude || "Not set" }, { label: "Panel power", value: this._config?.forecast_history_kwp ? `${this._config.forecast_history_kwp} kWp` : "Not set" }])}</ul>
        </article>
        ${this._forecastConfigurationSummaryCards()}
          <article class="panel-card">
            <div class="panel-card__header">
              <h2>Forecast Notes</h2>
              <span>Live data</span>
            </div>
            <p>
              If you use Forecast.Solar or another integration, the panel will discover matching
              sensor entities automatically and use them unless you explicitly map different ones.
            </p>
            <ul class="key-list key-list--compact">
              ${this._valueList([
                { label: "Discovered today", value: this._forecastEntityValue(this._forecastSelectedItem(forecastState, "today")) },
                { label: "Discovered tomorrow", value: this._forecastEntityValue(this._forecastSelectedItem(forecastState, "tomorrow")) },
                { label: "Discovered solar", value: this._forecastEntityValue(this._forecastSelectedItem(forecastState, "now")) },
                { label: "Source count", value: String(Object.values(forecastState.candidates).filter(Boolean).length || 0) },
              ])}
            </ul>
          </article>
        </section>
      </section>
    `;
  }

  _forecastConfigurationSummaryCards() {
    const history = [
      { label: "Provider", value: this._config?.forecast_history_provider || "forecast_solar" },
      { label: "API key", value: this._config?.forecast_history_api_key ? "Configured" : "Not set" },
      { label: "Latitude", value: this._config?.forecast_history_latitude || "Not set" },
      { label: "Longitude", value: this._config?.forecast_history_longitude || "Not set" },
      { label: "Panel power", value: this._config?.forecast_history_kwp ? `${this._config.forecast_history_kwp} kWp` : "Not set" },
    ];
    return ``;
  }
  _forecastSetupPage() {
    if (this._batteryProviderKey(this._config?.battery_provider) === "foxess_v2") {
      const foxessValue = (entityId) => this._formatEntityState(this._foxessSetupState(entityId), "Unavailable");
      const display = this._foxessSetupDisplay || { sensor: true, provider: true };
      const rows = [
        ["FoxESS currentPower.value", "sensor.heros_pv_power"], ["FoxESS totalYield.value", "sensor.heros_total_solar_generation"],
        ["FoxESS todayProduction.value", "sensor.heros_pv_generated_today"], ["FoxESS todayConsumption.value", "sensor.heros_consumed_today"],
        ["FoxESS online", "sensor.heros_communication_status"], ["FoxESS workMode", "sensor.heros_operating_mode"], ["FoxESS alarmCount", "sensor.heros_alarm_state"],
      ];
      const additionalRows = [
        ["FoxESS battery realtime SOC", "sensor.heros_battery_percentage"], ["FoxESS battery realtime voltage", "sensor.heros_battery_voltage"], ["FoxESS battery realtime current", "sensor.heros_battery_current"],
        ["FoxESS inverter battery temperature", "sensor.heros_battery_temperature"], ["FoxESS battery health SOH", "sensor.heros_battery_state_of_health"], ["FoxESS battery expected-life cycles", "sensor.heros_battery_cycles"],
        ["FoxESS battery remaining capacity", "sensor.heros_battery_remaining_capacity"], ["FoxESS battery charged today", "sensor.heros_battery_charged_today"], ["FoxESS battery discharged today", "sensor.heros_battery_discharged_today"],
        ["FoxESS inverter load power", "sensor.heros_house_consumption"], ["FoxESS inverter EPS power", "sensor.heros_eps_output_power"],
        ["FoxESS MPPT 1 voltage", "sensor.heros_pv_string_1_voltage"], ["FoxESS MPPT 1 current", "sensor.heros_pv_string_1_current"], ["FoxESS MPPT 2 voltage", "sensor.heros_pv_string_2_voltage"], ["FoxESS MPPT 2 current", "sensor.heros_pv_string_2_current"],
        ["FoxESS MPPT 3 voltage", "sensor.heros_pv_string_3_voltage"], ["FoxESS MPPT 3 current", "sensor.heros_pv_string_3_current"], ["FoxESS MPPT 4 voltage", "sensor.heros_pv_string_4_voltage"], ["FoxESS MPPT 4 current", "sensor.heros_pv_string_4_current"],
        ["FoxESS MPPT 1 power", "sensor.heros_pv_string_1_power"], ["FoxESS MPPT 2 power", "sensor.heros_pv_string_2_power"], ["FoxESS MPPT 3 power", "sensor.heros_pv_string_3_power"], ["FoxESS MPPT 4 power", "sensor.heros_pv_string_4_power"],
        ["FoxESS battery capacity", "sensor.heros_battery_capacity"], ["FoxESS battery charging power", "sensor.heros_battery_charging_power"], ["FoxESS battery discharging power", "sensor.heros_battery_discharging_power"], ["FoxESS battery max charge current", "sensor.heros_battery_max_charge_current"], ["FoxESS battery max discharge current", "sensor.heros_battery_max_discharge_current"],
        ["FoxESS usable battery energy", "sensor.heros_battery_usable_capacity"], ["FoxESS net battery power", "sensor.heros_battery_power"], ["FoxESS total battery charged", "sensor.heros_total_battery_charge"], ["FoxESS total battery discharged", "sensor.heros_total_battery_discharge"],
      ];
      const gridRows = [
        ["FoxESS AC power", "sensor.heros_ac_power"], ["FoxESS grid status", "sensor.heros_grid_status"], ["FoxESS feed-in power", "sensor.heros_feedin_power"], ["FoxESS grid consumption power", "sensor.heros_grid_consumption_power"],
        ["FoxESS grid import power", "sensor.heros_grid_consumption"], ["FoxESS grid import today", "sensor.heros_grid_import_today"], ["FoxESS grid consumption total", "sensor.heros_grid_power_consumption"],
        ["FoxESS feed-in today", "sensor.heros_feed_in_today"], ["FoxESS feed-in total", "sensor.heros_total_feed_in"], ["FoxESS grid voltage", "sensor.heros_grid_voltage"], ["FoxESS grid current", "sensor.heros_grid_current"], ["FoxESS grid frequency", "sensor.heros_grid_frequency"],
        ["FoxESS CO2 reduction", "sensor.heros_co2_reduction"], ["FoxESS trees planted", "sensor.heros_trees_planted"],
      ];
      const retrieved = foxessValue("sensor.heros_last_update");
      const forecastState = this._forecastMappingState();
      const forecastProvider = String(forecastState.stored?.provider || forecastState.provider || "none");
      const forecastOpen = this._forecastSetupExpanded !== false;
      const forecastSaveStatus = this._forecastSaveStatus
        ? `<div class="${this._forecastSaveStatus.type === "error" ? "pricing-alert" : "pricing-loading forecast-loading"}" role="status">${this._escapeHtml(this._forecastSaveStatus.message)}</div>`
        : "";
      const sectionMeta = `<span>Live values · Last retrieved: ${this._escapeHtml(retrieved)}</span>`;
      const renderRows = (items) => items.map(([mapping, sensor]) => {
        const parts = [];
        if (display.sensor) parts.push(`<span>${this._escapeHtml(sensor)}</span>`);
        if (display.provider) parts.push(`<span>${this._escapeHtml(mapping)}</span>`);
        parts.push(`<strong>Value: ${this._escapeHtml(foxessValue(sensor))}</strong>`);
        return `<li>${parts.join(" <span aria-hidden=\"true\">→</span> ")}</li>`;
      }).join("");
      return `
        <section class="forecast">
          <article class="panel-card panel-card--wide forecast__hero"><div class="panel-card__header"><h2>FoxESS V2 Setup</h2><span>Read-only cloud telemetry</span></div><p>HEROS maps the verified FoxESS values below automatically. Values remain read-only and refresh on the fixed FoxESS schedule.</p></article>
          ${this._forecastConfigurationSummaryCards()}
          <article class="panel-card panel-card--wide forecast__mapping-card">
            <div class="panel-card__header"><h2>Solar Forecast Mapping</h2><span>Editable</span></div>
            <p>Link Forecast.Solar or another Home Assistant forecast provider. FoxESS telemetry remains read-only, but forecast entity links are shared and editable here.</p>
            <div class="forecast-form" ${forecastOpen ? "" : "hidden"}>
              ${this._forecastSelectField("forecast_provider", "Provider", [
                { value: "none", label: "No provider" },
                { value: "forecast_solar", label: "Forecast.Solar" },
                { value: "solcast", label: "Solcast" },
                { value: "other", label: "Other / template" },
              ], forecastProvider)}
              ${HEROS_FORECAST_ENTITY_FIELDS.map((item) => this._forecastSelectField(
                item.configKey,
                item.label,
                this._forecastEntityOptions(forecastState),
                this._forecastSelectedItem(forecastState, item.slot)?.entity_id || "",
              )).join("")}
            </div>
            ${this._forecastSetupDirty || forecastSaveStatus ? `<div class="setup-actions">${this._forecastSetupDirty ? `<button class="forecast-save" type="button" data-forecast-save>Save Solar Forecast Mapping</button>` : ""}${forecastSaveStatus}</div>` : ""}
          </article>
          <article class="panel-card panel-card--wide">
            <div class="panel-card__header"><h2>Forecast Provider Status</h2><span>HEROS</span></div>
            <ul class="key-list key-list--compact">${this._valueList([{ label: "Forecast provider", value: this._config?.forecast_provider || "none" }, ...HEROS_FORECAST_ENTITY_FIELDS.map((item) => ({ label: `${item.label} entity`, value: this._configuredEntityId(item.configKey) || "Not set" }))])}</ul>
          </article>
          <article class="panel-card panel-card--wide">
            <div class="panel-card__header"><h2>Forecast Historic Average</h2><span>Optional source</span></div>
            <p>Forecast.Solar history is a long-term average benchmark, not an archived past forecast. Configure and test it through Home Assistant actions; HEROS stores successful forecast snapshots going forward and can cache historic averages after the source is enabled.</p>
            <ul class="key-list key-list--compact">${this._valueList([{ label: "Provider", value: this._config?.forecast_history_provider || "forecast_solar" }, { label: "API key", value: this._config?.forecast_history_api_key ? "Configured" : "Not set" }, { label: "Latitude", value: this._config?.forecast_history_latitude || "Not set" }, { label: "Longitude", value: this._config?.forecast_history_longitude || "Not set" }, { label: "Panel power", value: this._config?.forecast_history_kwp ? `${this._config.forecast_history_kwp} kWp` : "Not set" }])}</ul>
          </article><article class="panel-card panel-card--wide forecast__mapping-card"><div class="panel-card__header"><h2>Verified mappings</h2>${sectionMeta}</div><ul class="panel-list">${renderRows(rows)}</ul></article>
          <article class="panel-card panel-card--wide forecast__mapping-card"><div class="panel-card__header"><h2>Battery and inverter telemetry</h2>${sectionMeta}</div><p>These values are discovered automatically from the selected FoxESS plant, inverter, and battery.</p><ul class="panel-list">${renderRows(additionalRows)}</ul></article>
          <article class="panel-card panel-card--wide forecast__mapping-card"><div class="panel-card__header"><h2>Grid and environmental telemetry</h2>${sectionMeta}</div><p>These values come from the selected FoxESS inverter and plant green-energy endpoints.</p><ul class="panel-list">${renderRows(gridRows)}</ul></article>
          <article class="panel-card panel-card--wide forecast__mapping-card"><div class="panel-card__header"><h2>Solar forecast</h2><span>Optional</span></div><p>Install Forecast.Solar in Home Assistant first, then reconfigure HEROS to map its entities. FoxESS setup works without a forecast provider.</p></article>
        </section>
      `;
    }    const forecastState = this._forecastMappingState();
    const forecastProvider = String(forecastState.stored?.provider || forecastState.provider || "none");
    const discoveredCount = Object.values(forecastState.candidates).filter(Boolean).length || 0;
    const mappedCount = HEROS_FORECAST_ENTITY_FIELDS
      .filter((item) => String(forecastState.stored?.[item.slot] || "").trim())
      .length;
    const setupStatus = mappedCount
      ? `Loaded ${mappedCount} saved forecast mapping${mappedCount === 1 ? "" : "s"}. Discovering ${discoveredCount} matching HA sensor${discoveredCount === 1 ? "" : "s"}.`
      : `No saved forecast mappings yet. Discovered ${discoveredCount} matching HA sensor${discoveredCount === 1 ? "" : "s"}.`;
    const forecastOpen = this._forecastSetupExpanded !== false;
    const forecastSaveStatus = this._forecastSaveStatus
      ? `<div class="${this._forecastSaveStatus.type === "error" ? "pricing-alert" : "pricing-loading forecast-loading"}" role="status">${this._escapeHtml(this._forecastSaveStatus.message)}</div>`
      : "";
    const batteryState = this._batteryMappingState();
    const batteryProvider = this._batteryProviderKey(batteryState.stored?.provider || batteryState.provider);
    const batteryMappedCount = HEROS_BATTERY_ENTITY_FIELDS
      .filter((item) => String(batteryState.stored?.[item.slot] || "").trim())
      .length;
    const batteryDiscoveredCount = Object.values(batteryState.candidates).filter(Boolean).length || 0;
    const batterySetupStatus = batteryMappedCount
      ? `Loaded ${batteryMappedCount} saved battery mapping${batteryMappedCount === 1 ? "" : "s"}. Discovering ${batteryDiscoveredCount} matching HA sensor${batteryDiscoveredCount === 1 ? "" : "s"}.`
      : `No saved battery mappings yet. Discovered ${batteryDiscoveredCount} matching HA sensor${batteryDiscoveredCount === 1 ? "" : "s"}.`;
    const batteryOpen = this._batterySetupExpanded === true;
    const showBatterySensorsCard = batteryProvider !== "foxess_v2" && (batteryOpen
      || batteryMappedCount > 0
      || batteryDiscoveredCount > 0
      || this._batterySetupDirty
      || Boolean(this._batterySaveStatus));
    const batteryDefaultsLocked = this._batteryFieldLocked(batteryProvider);
    const batteryActionStatus = this._batterySaveStatus
      ? `<div class="${this._batterySaveStatus.type === "error" ? "pricing-alert" : "pricing-loading forecast-loading"}" role="status">${this._escapeHtml(this._batterySaveStatus.message)}</div>`
      : "";
    const bytewattItems = this._bytewattSetupItems(batteryProvider);
    const foxessMappingRows = batteryProvider === "foxess_v2" ? [
      ["FoxESS currentPower.value", "sensor.heros_pv_power", this._formattedState("pv_power", "sensor")],
      ["FoxESS totalYield.value", "sensor.heros_total_solar_generation", this._formattedState("total_solar_generation", "sensor")],
      ["FoxESS todayProduction.value", "sensor.heros_pv_generated_today", this._formattedState("pv_generated_today", "sensor")],
      ["FoxESS todayConsumption.value", "sensor.heros_consumed_today", this._formattedState("consumed_today", "sensor")],
      ["FoxESS online", "sensor.heros_communication_status", this._formattedState("communication_status", "sensor")],
      ["FoxESS workMode", "sensor.heros_operating_mode", this._formattedState("operating_mode", "sensor")],
      ["FoxESS alarmCount", "sensor.heros_alarm_state", this._formattedState("alarm_state", "sensor")],
    ] : [];
    const batteryHeroMappingRows = this._renderBatteryHeroMappingRows();
    const solarHeroMappingRows = this._renderSolarHeroMappingRows();
    const herosHeroItems = this._herosHeroSetupItems();
    const bytewattDebugPayload = this._bytewattSetupDebugPayload();
    return `
      <section class="forecast">
        <article class="panel-card panel-card--wide forecast__hero">
          <div class="panel-card__header">
            <h2>Forecast Setup</h2>
            <span>Provider mappings</span>
          </div>
          <p>
            Choose the forecast provider you already have installed, then map the sensor
            entities that represent the broader forecast.solar outputs such as today,
            tomorrow, hourly production, remaining production, power estimates, and peak
            times. HEROS treats the provider as a source of entities, not a hard dependency.
          </p>
        </article>

        <div class="pricing-loading forecast-loading" role="status">${setupStatus}</div>

        <article class="panel-card panel-card--wide forecast__mapping-card">
          <div class="panel-card__header">
            <h2>Solar Forecast sensors.</h2>
            <button type="button" class="panel-nav__item pricing-rule__button pricing-rule__button--ghost" data-setup-toggle="forecast">
              ${forecastOpen ? "Close Solar Forecast Sensors" : "Edit Solar Forecast Sensors"}
            </button>
          </div>
          <div class="forecast-form" ${forecastOpen ? "" : "hidden"}>
            <p>
              Pick the provider profile, then choose the matching Home Assistant sensor entities.
              Saved or configured mappings are shown immediately, even while HA is still
              refreshing the entity list in the background.
            </p>
            ${this._forecastSelectField("forecast_provider", "Provider", [
              { value: "none", label: "No provider" },
              { value: "forecast_solar", label: "Forecast.Solar" },
              { value: "solcast", label: "Solcast" },
              { value: "other", label: "Other / template" },
            ], forecastProvider)}
            ${HEROS_FORECAST_ENTITY_FIELDS.map((item) => this._forecastSelectField(
              item.configKey,
              item.label,
              this._forecastEntityOptions(forecastState),
              this._forecastSelectedItem(forecastState, item.slot)?.entity_id || "",
            )).join("")}
          </div>
          ${this._forecastSetupDirty || forecastSaveStatus ? `
            <div class="setup-actions">
              ${this._forecastSetupDirty ? `<button class="forecast-save" type="button" data-forecast-save>Save Forecast Mapping</button>` : ""}
              ${forecastSaveStatus}
            </div>
          ` : ""}
        </article>

        <div class="pricing-loading forecast-loading" role="status">${batterySetupStatus}</div>

        ${foxessMappingRows.length ? `
          <article class="panel-card panel-card--wide forecast__mapping-card">
            <div class="panel-card__header">
              <h2>FoxESS V2 verified mappings.</h2>
              <span>Read-only cloud telemetry</span>
            </div>
            <p>These mappings are supplied automatically by HEROS and do not need manual entity selection.</p>
            <ul class="panel-list">
              ${foxessMappingRows.map(([source, target, value]) => `<li><span>${this._escapeHtml(source)} → ${this._escapeHtml(target)}</span><strong>${this._escapeHtml(value)}</strong></li>`).join("")}
            </ul>
          </article>
        ` : ""}

        ${showBatterySensorsCard ? `
        <article class="panel-card panel-card--wide forecast__mapping-card">
          <div class="panel-card__header">
            <h2>Battery sensors.</h2>
            <button type="button" class="panel-nav__item pricing-rule__button pricing-rule__button--ghost" data-setup-toggle="battery">
              ${batteryOpen ? "Close Battery Sensor Mapping" : "Edit Battery Sensor Mapping"}
            </button>
          </div>
          <div class="forecast-form" ${batteryOpen ? "" : "hidden"}>
            <p>
              Map the battery provider-specific sensors used across the Battery page. The defaults
              auto-fill from live Home Assistant entities. Provider defaults are locked to keep the
              common mapping stable; switch to Other / template when you want to customize fields manually.
            </p>
            ${batteryProvider === "foxess_v2" ? `
              <p class="forecast-field__helper">
                FoxESS V2 verified mappings are already provided by HEROS sensors: PV power, total solar
                generation, solar generated today, consumption today, communication status, operating mode,
                alarm state, plant status, and system size. Battery SOC, battery power, and detailed battery
                telemetry remain unset until their FoxESS meanings are verified.
              </p>
            ` : ""}
            ${this._batterySelectField("battery_provider", "Provider", [
              { value: "bytewatt_web", label: "ByteWatt Web" },
              { value: "bytewatt_local", label: "ByteWatt Local" },
              { value: "foxess_v1", label: "FoxESS V1" },
              { value: "foxess_v2", label: "FoxESS V2" },
              { value: "foxess_modbus", label: "FoxESS Modbus" },
              { value: "other", label: "Other / template" },
            ], batteryProvider)}
            ${HEROS_BATTERY_ENTITY_FIELDS.map((item) => this._batterySelectField(
              item.configKey,
              item.label,
              this._batteryEntityOptions(batteryState),
              this._batterySelectedItem(batteryState, item.slot)?.entity_id || "",
              batteryDefaultsLocked,
              "",
              batteryDefaultsLocked ? this._batteryProviderSourceLabel(batteryProvider, item) : "",
            )).join("")}
          </div>
          ${this._batterySetupDirty || batteryActionStatus ? `
            <div class="setup-actions">
              ${this._batterySetupDirty ? `<button class="forecast-save" type="button" data-battery-save>Save Battery Mapping</button>` : ""}
              ${batteryActionStatus}
            </div>
          ` : ""}
        </article>
        ` : ""}

        <article class="panel-card panel-card--wide forecast__mapping-card">
          <div class="panel-card__header">
            <h2>Battery Hero Mapping Summary.</h2>
            <span>Dynamic Bytewatt scopes</span>
          </div>
          ${this._renderHelpButton("battery_hero_summary", "Battery Hero Mapping help")}
          ${this._renderHelpPanel("battery_hero_summary")}
          <p>
            This is the battery hero naming and mapping layer. Each hero value is named once,
            mapped to a Bytewatt field, and expanded across the live scopes returned by the
            provider API such as All Systems, the selected battery, and each returned battery row.
          </p>
          <div class="pricing-form__actions pricing-record-form__actions policy-form__actions">
            <button type="button" class="panel-nav__item pricing-rule__button pricing-rule__button--ghost" data-battery-hero-reset-all>Reset All Battery Hero Overrides</button>
          </div>
          <div class="pricing-rule-list pricing-rule-list--attached">
            ${batteryHeroMappingRows}
          </div>
        </article>

        <article class="panel-card panel-card--wide forecast__mapping-card">
          <div class="panel-card__header">
            <h2>Solar Hero Mapping Summary.</h2>
            <span>Solar and MPPT values</span>
          </div>
          ${this._renderHelpButton("solar_hero_summary", "Solar Hero Mapping help")}
          ${this._renderHelpPanel("solar_hero_summary")}
          <p>
            This keeps solar power and MPPT mappings separate from the battery summary so the
            setup layer mirrors the actual domain boundaries more clearly.
          </p>
          <div class="pricing-form__actions pricing-record-form__actions policy-form__actions">
            <button type="button" class="panel-nav__item pricing-rule__button pricing-rule__button--ghost" data-solar-hero-reset-all>Reset All Solar Hero Overrides</button>
          </div>
          <div class="pricing-rule-list pricing-rule-list--attached">
            ${solarHeroMappingRows}
          </div>
        </article>

        <article class="panel-card panel-card--wide forecast__mapping-card">
          <div class="panel-card__header">
            <h2>Bytewatt Sensors.</h2>
            <span>Live provider values</span>
          </div>
          <p>
            This lists the ByteWatt values HEROS is currently reading from the provider API for the
            setup flow, including the live power fields and the merged daily and lifetime statistics.
          </p>
          <ul class="panel-list">
            ${this._valueList(bytewattItems, "No ByteWatt sensor values available yet")}
          </ul>
          <div class="debug-payload">
            <div class="panel-card__header">
              <span>Raw setup payload</span>
            </div>
            <pre class="debug-payload__log">${this._escapeHtml(bytewattDebugPayload)}</pre>
          </div>
        </article>

        <article class="panel-card panel-card--wide forecast__mapping-card">
          <div class="panel-card__header">
            <h2>HEROS Hero Sensors.</h2>
            <span>Live HEROS values</span>
          </div>
          <p>
            This now starts with the active mapped battery and solar hero summaries, followed by
            the key live HEROS highlights used across the panel for comparison against ByteWatt.
          </p>
          <ul class="panel-list">
            ${this._valueList(herosHeroItems, "No HEROS hero sensor values available yet")}
          </ul>
        </article>

      </section>
    `;
  }

  _heroMappingFieldSelectField(key, label, options, selectedValue, openKey, toggleDatasetName, optionDatasetName) {
    const selected = String(selectedValue || "").trim();
    const selectedOption = options.find((option) => String(option.value) === selected);
    const selectedLabel = String(selectedOption?.label || selected || "Not set");
    const isOpen = openKey === key;
    return `
      <div class="forecast-field shared-selector">
        <div class="shared-selector__label">${this._escapeHtml(label)}</div>
        <div class="shared-selector__picker">
          <button
            type="button"
            class="shared-selector__control forecast-field__control"
            aria-haspopup="listbox"
            aria-expanded="${isOpen ? "true" : "false"}"
            data-hero-mapping-toggle="${this._escapeHtml(toggleDatasetName)}"
            data-hero-mapping-key="${this._escapeHtml(key)}"
          >
            <span>${this._escapeHtml(selectedLabel)}</span>
          </button>
          ${isOpen ? `
            <div class="shared-selector__menu forecast-field__menu" role="listbox" aria-label="${this._escapeHtml(label)}">
              ${options.map((option) => {
                const optionValue = String(option.value);
                const selectedClass = optionValue === selected ? "is-selected" : "";
                return `
                  <button
                    type="button"
                    class="shared-selector__option ${selectedClass}"
                    role="option"
                    aria-selected="${optionValue === selected ? "true" : "false"}"
                    data-hero-mapping-option="${this._escapeHtml(optionDatasetName)}"
                    data-hero-mapping-key="${this._escapeHtml(key)}"
                    data-hero-mapping-value="${this._escapeHtml(optionValue)}"
                  >
                    ${this._escapeHtml(option.label)}
                  </button>
                `;
              }).join("")}
            </div>
          ` : ""}
        </div>
      </div>
    `;
  }

  _historyPage() {
    const lastUpdate = this._formattedState("last_update");
    const readableLastUpdate = (() => {
      const parsed = new Date(lastUpdate);
      return Number.isNaN(parsed.getTime()) ? lastUpdate : parsed.toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
    })();
    const historyItems = [
      { label: "Solar generated today", value: this._formattedState("pv_generated_today") },
      { label: "Consumed today", value: this._formattedState("consumed_today") },
      { label: "Grid import today", value: this._formattedState("grid_import_today") },
      { label: "Feed in today", value: this._formattedState("feed_in_today") },
      { label: "Battery charged today", value: this._formattedState("battery_charged_today") },
      { label: "Battery discharged today", value: this._formattedState("battery_discharged_today") },
    ];
    const historySummary = [
      { label: "Total solar", value: this._formattedState("total_solar_generation") },
      { label: "Total consumption", value: this._formattedState("total_house_consumption") },
      { label: "Total feed in", value: this._formattedState("total_feed_in") },
      { label: "Last update", value: readableLastUpdate },
    ];
    return `
      <section class="history">
        <article class="panel-card panel-card--wide history__hero">
          <div class="panel-card__header">
            <h2>History</h2>
            <span>Timeline</span>
          </div>
          <p>
            This is where usage trends, state changes, and future reporting views will live.
            It gives us a dedicated place for history without making Lovelace the primary UI.
          </p>
        </article>

        <section class="history__tiles">
          ${historySummary.map((item) => `
            <article class="history-tile">
              <span>${item.label}</span>
              <strong>${item.value}</strong>
            </article>
          `).join("")}
        </section>

        <section class="grid history__grid">
          <article class="panel-card panel-card--wide">
            <div class="panel-card__header">
              <h2>History Snapshot</h2>
              <span>Timeline</span>
            </div>
            <p>
              Daily energy totals come from the provider-neutral history model. Longer trend
              charts will build on the same normalized values.
            </p>
            <ul class="key-list key-list--compact">
              ${this._valueList(historyItems)}
            </ul>
          </article>
          <article class="panel-card">
            <div class="panel-card__header">
              <h2>History Notes</h2>
              <span>Coverage</span>
            </div>
            <p>
              Recorder history remains available in Home Assistant while the dedicated report
              store supplies longer provider-neutral archives.
            </p>
            <ul class="key-list key-list--compact">
              ${this._valueList([
                { label: "Trend depth", value: "Daily / weekly / monthly" },
                { label: "Source", value: "Home Assistant states" },
                { label: "History page", value: this._pageLabel() },
              ])}
            </ul>
          </article>
        </section>
      </section>
    `;
  }

  _pricingPage() {
    this._ensurePricingFileLoaded();
    this._ensureRoiSettingsLoaded();
    const storedModel = this._loadStoredPricingUi();
    const liveModel = this._loadPricingUi();
    const storedGroups = Array.isArray(storedModel.groups) ? storedModel.groups : [];
    const liveGroups = Array.isArray(liveModel.groups) ? liveModel.groups : [];
    const storedHasActiveGroup = storedGroups.some((group) => String(group?.group_id || "") === String(storedModel.activeGroupId || ""));
    const liveHasActiveGroup = liveGroups.some((group) => String(group?.group_id || "") === String(liveModel.activeGroupId || ""));
    const preferStoredModel = storedGroups.length > liveGroups.length
      || (storedGroups.length > 0 && !liveHasActiveGroup && storedHasActiveGroup);
    const pageModel = preferStoredModel
      ? {
          ...liveModel,
          ...storedModel,
          groups: storedGroups,
          activeGroupId: String(storedModel.activeGroupId || liveModel.activeGroupId || storedGroups[0]?.group_id || ""),
        }
      : liveModel;
    return this._pricingPageWithModel(pageModel);
  }

  _pricingPageWithModel(model) {
    const groups = this._pricingUiSortedGroups(model);
    const activeGroup = this._pricingUiActiveGroup({ ...model, groups }) || this._pricingUiGroupDefaults();
    const activeRules = Array.isArray(activeGroup.rules) ? activeGroup.rules : [];
    const buyRules = activeRules.filter((rule) => String(rule.record_type || "buy") !== "sell");
    const sellRules = activeRules.filter((rule) => String(rule.record_type || "buy") === "sell");
    const pricingEditorMode = this._pricingEditorModeFromUrl();
    const showGroupEditor = pricingEditorMode === "modify" || pricingEditorMode === "buy" || pricingEditorMode === "sell";
    const recordEditorMode = showGroupEditor
      ? (String(this._pricingRecordEditorMode || pricingEditorMode || "").toLowerCase() === "sell" ? "sell" : String(this._pricingRecordEditorMode || pricingEditorMode || "").toLowerCase() === "buy" ? "buy" : "")
      : "";
    const showBuyRecordEditor = recordEditorMode === "buy";
    const showSellRecordEditor = recordEditorMode === "sell";
    const buyRuleDraft = {
      ...this._pricingUiRuleDefaults("buy"),
      ...(this._pricingUiRuleDrafts?.buy || {}),
    };
    const sellRuleDraft = {
      ...this._pricingUiRuleDefaults("sell"),
      ...(this._pricingUiRuleDrafts?.sell || {}),
    };
    const groupDraft = {
      ...this._pricingUiGroupDefaults(),
      ...activeGroup,
      provider: activeGroup.provider || "",
      ...(this._pricingUiGroupDraft || {}),
    };
    const editableGroupId = String(activeGroup.group_id || groupDraft.group_id || "").trim();
    const loadingMarkup = this._pricingFileLoading
      ? `<div class="pricing-loading" role="status">Loading saved pricing data from file...</div>`
      : "";
    const renderDaySelector = (recordType) => `
      <div class="pricing-field-group pricing-record-section__days">
        <span>${recordType === "sell" ? "Sell days" : "Buy days"}</span>
        <div class="pricing-day-grid">
          ${["mon", "tue", "wed", "thu", "fri", "sat", "sun", "public_holiday"].map((day) => `
            <label class="pricing-day-pill">
              <input type="checkbox" data-pricing-record-type="${recordType}" data-pricing-rule-day="${day}" ${(recordType === "sell" ? sellRuleDraft : buyRuleDraft).day_types.includes(day) ? "checked" : ""} />
              <span>${this._pricingDisplayDayLabel(day)}</span>
            </label>
          `).join("")}
        </div>
      </div>
    `;
    const overlapWarnings = activeRules
      .flatMap((rule, index) => activeRules.slice(index + 1).map((other) => [rule, other]))
      .filter(([rule, other]) => this._pricingRulesOverlap(rule, other))
      .map(([rule, other]) => `${rule.label || "Unnamed"} overlaps ${other.label || "Unnamed"}`);
    const ruleTiles = [
      { label: "Rate groups", value: String(groups.length) },
      { label: "Active group rules", value: String(activeRules.length) },
      { label: "Active type", value: this._pricingDisplayType(activeGroup.pricing_type) },
      { label: "Effective from", value: String(activeGroup.effective_start_date || "Not set") },
    ];
    const visibleGroups = groups;
    const groupCards = visibleGroups.length
      ? `<div class="roi-repayment-history electricity-group-history" role="list" aria-label="Rate group history">
          <div class="roi-repayment-history__head roi-repayment-history__head--actions"><span>EFFECTIVE DATE</span><span>DESCRIPTION</span><span>PROVIDER</span><span>SUPPLY (CENTS/DAY)</span><span>ACTIONS</span></div>
          ${visibleGroups.map((group) => { const isActive = String(group.group_id || "") === String(activeGroup.group_id || ""); return `<div class="roi-repayment-history__row electricity-group-history__row" role="listitem"><span>${this._escapeHtml(String(group.effective_start_date || "Not set"))}</span><span><strong>${this._escapeHtml(String(group.label || "No description"))}</strong><small>${this._escapeHtml(this._pricingDisplayType(group.pricing_type))} · ${Array.isArray(group.rules) ? group.rules.length : 0} rule(s)${group.daily_connection_charge !== null && group.daily_connection_charge !== undefined && String(group.daily_connection_charge) !== "" ? ` · ${this._escapeHtml(String(group.daily_connection_charge))} cents/day` : ""}${group.subscription_fee !== null && group.subscription_fee !== undefined && String(group.subscription_fee) !== "" ? ` · ${this._escapeHtml(String(group.subscription_fee))} ${this._escapeHtml(String(group.subscription_period || "monthly"))}` : ""}</small></span><span>${this._escapeHtml(String(group.provider || "Provider not set"))}</span><span>${group.daily_connection_charge !== null && group.daily_connection_charge !== undefined && String(group.daily_connection_charge) !== "" ? this._escapeHtml(String(group.daily_connection_charge)) : "Not set"}</span><span class="roi-history-actions"><button type="button" data-pricing-ui-select-group="${this._escapeHtml(String(group.group_id || ""))}">${isActive ? "Selected" : "Select"}</button><a class="panel-nav__item pricing-rule__button" data-pricing-ui-modify-group="${this._escapeHtml(String(group.group_id || ""))}" href="${this._pricingEditorHref("modify")}">Modify</a><button type="button" data-pricing-ui-delete-group="${this._escapeHtml(String(group.group_id || ""))}">Delete</button></span></div>`; }).join("")}
        </div>`
      : '<p class="roi-repayment-history__empty">No rate groups have been saved yet.</p>';
    const renderRuleCards = (rules, emptyLabel, emptyDescription) => rules.length
      ? `<div class="roi-repayment-history electricity-rate-history" role="list" aria-label="Electricity rate history" style="width:100%;max-width:none;overflow:visible;">
          <div class="roi-repayment-history__head roi-repayment-history__head--actions"><span>RATE</span><span>DAYS</span><span>TIME</span><span>ACTIONS</span></div>
          ${rules.map((rule) => {
            const isSellRule = String(rule.record_type || "buy") === "sell";
            const rate = isSellRule ? rule.export_rate : rule.import_rate;
            const rateText = rate !== null && rate !== undefined && String(rate) !== "" ? `${this._formatPricingRate(rate, "cents/kWh")}` : "Not set";
            const days = (Array.isArray(rule.day_types) ? rule.day_types : []).map((day) => this._pricingSummaryDayLabel(day)).join(", ") || "No days selected";
            const time = `${this._formatPricingTime(rule.start_time, "00:00")} – ${this._formatPricingTime(rule.end_time, "23:59")}`;
            return `<div class="roi-repayment-history__row electricity-rate-history__row" role="listitem"><span><strong>${this._escapeHtml(String(rule.label || (isSellRule ? "Sell rate" : "Buy rate")))}</strong><small>${this._escapeHtml(rateText)}</small></span><span>${this._escapeHtml(days)}</span><span>${this._escapeHtml(time)}</span><span class="roi-history-actions"><button type="button" data-pricing-ui-modify-rule="${this._escapeHtml(String(rule.rule_id || ""))}">Modify</button><button type="button" data-pricing-ui-delete-rule="${this._escapeHtml(String(rule.rule_id || ""))}">Delete</button></span></div>`;
          }).join("")}
        </div>`
      : `<p class="roi-repayment-history__empty">${emptyLabel} ${emptyDescription}</p>`;
    const buyRuleCards = renderRuleCards(buyRules, "No buy records in selected group.", "Add buy/import time windows below.");
    const sellRuleCards = renderRuleCards(sellRules, "No sell records in selected group.", "Add a sell/feed-in record below.");
    const renderRateEditor = (recordType) => {
      const isSell = recordType === "sell";
      const draft = isSell ? sellRuleDraft : buyRuleDraft;
      const title = isSell ? "Sell rate record" : "Buy rate record";
      return (this._pricingRecordEditorMode === recordType && editableGroupId) ? `
        <div class="electricity-rate-editor pricing-record-form" data-pricing-record-editor="${recordType}">
          <input type="hidden" data-pricing-record-type="${recordType}" data-pricing-rule-field="rule_id" value="${this._escapeHtml(String(draft.rule_id || ""))}" />
          <div class="roi-settings-grid electricity-rate-editor__grid">
            <label class="roi-settings-field"><span>${isSell ? "Description" : "Buy rate description"}</span>${isSell ? `<input type="text" data-pricing-record-type="${recordType}" data-pricing-rule-field="label" value="${this._escapeHtml(String(draft.label || ""))}" placeholder="Feed-in rate" />` : this._renderPurchaseTariffSelector(String(draft.label || ""))}</label>
            <label class="roi-settings-field"><span>${isSell ? "Sell rate" : "Import rate"} (cents/kWh)</span><input type="number" step="0.001" data-pricing-record-type="${recordType}" data-pricing-rule-field="${isSell ? "export_rate" : "import_rate"}" value="${this._escapeHtml(String(draft[isSell ? "export_rate" : "import_rate"] || ""))}" placeholder="0.000" /></label>
            <label class="roi-settings-field"><span>Start</span><input type="time" data-pricing-record-type="${recordType}" data-pricing-rule-field="start_time" value="${this._escapeHtml(String(draft.start_time || "00:00"))}" /></label>
            <label class="roi-settings-field"><span>End</span><input type="time" data-pricing-record-type="${recordType}" data-pricing-rule-field="end_time" value="${this._escapeHtml(String(draft.end_time || "23:59"))}" /></label>
          </div>
          <div class="pricing-field-group pricing-record-section__days"><span>${isSell ? "Sell days" : "Buy days"}</span><div class="pricing-day-grid">${["mon","tue","wed","thu","fri","sat","sun","public_holiday"].map((day) => `<label class="pricing-day-pill"><input type="checkbox" data-pricing-record-type="${recordType}" data-pricing-rule-day="${day}" ${Array.isArray(draft.day_types) && draft.day_types.includes(day) ? "checked" : ""} /><span>${this._pricingDisplayDayLabel(day)}</span></label>`).join("")}</div></div>
          <div class="roi-settings-actions"><button type="button" class="panel-nav__item pricing-rule__button" data-pricing-ui-add-rule="${recordType}">Save ${title}</button><button type="button" class="panel-nav__item pricing-rule__button pricing-rule__button--ghost" data-pricing-ui-cancel-record>Cancel</button></div>
        </div>` : "";
    };
    const renderGroupEditor = showGroupEditor ? `
      <div class="electricity-group-editor pricing-record-form">
        <div class="roi-settings-grid electricity-group-editor__grid">
          <label class="roi-settings-field"><span>Pricing type</span><select data-pricing-group-field="pricing_type"><option value="fixed" ${String(groupDraft.pricing_type)==="fixed"?"selected":""}>Fixed</option><option value="dynamic" ${String(groupDraft.pricing_type)==="dynamic"?"selected":""}>Dynamic</option></select></label><label class="roi-settings-field"><span>Effective Date</span><input type="date" data-pricing-date-picker data-pricing-group-field="effective_start_date" value="${this._escapeHtml(this._normalizePricingDate(groupDraft.effective_start_date))}" /></label>
          <label class="roi-settings-field"><span>Plan / Description</span><input type="text" data-pricing-group-field="label" value="${this._escapeHtml(String(groupDraft.label || ""))}" placeholder="Rates from date" /></label>
          <label class="roi-settings-field"><span>Provider</span><input type="text" data-pricing-group-field="provider" value="${this._escapeHtml(String(groupDraft.provider || ""))}" /></label><label class="roi-settings-field"><span>Daily supply charge (cents/day)</span><input type="number" step="0.001" min="0" data-pricing-group-field="daily_connection_charge" value="${this._escapeHtml(String(groupDraft.daily_connection_charge ?? ""))}" placeholder="0.000" /></label>${String(groupDraft.pricing_type || "dynamic") === "dynamic" ? `<label class="roi-settings-field"><span>Subscription fee</span><input type="number" step="0.01" min="0" data-pricing-group-field="subscription_fee" value="${this._escapeHtml(String(groupDraft.subscription_fee ?? ""))}" placeholder="0.00" /></label><label class="roi-settings-field"><span>Subscription period</span><select data-pricing-group-field="subscription_period"><option value="monthly" ${String(groupDraft.subscription_period)==="monthly"?"selected":""}>Monthly</option><option value="yearly" ${String(groupDraft.subscription_period)==="yearly"?"selected":""}>Yearly</option></select></label><label class="roi-settings-field"><span>Current import price entity</span><input type="text" data-pricing-group-field="dynamic_import_price_entity" value="${this._escapeHtml(String(groupDraft.dynamic_import_price_entity || ""))}" /></label><label class="roi-settings-field"><span>Next import price entity</span><input type="text" data-pricing-group-field="dynamic_next_import_price_entity" value="${this._escapeHtml(String(groupDraft.dynamic_next_import_price_entity || ""))}" /></label><label class="roi-settings-field"><span>Export price entity</span><input type="text" data-pricing-group-field="dynamic_export_price_entity" value="${this._escapeHtml(String(groupDraft.dynamic_export_price_entity || ""))}" /></label>` : ""}
        </div>
        <input type="hidden" data-pricing-group-field="group_id" value="${this._escapeHtml(String(groupDraft.group_id || editableGroupId || this._generateRuleId()))}" />
        <div class="roi-settings-actions"><button type="button" class="panel-nav__item pricing-rule__button" data-pricing-ui-${editableGroupId ? "update" : "add"}-group>${editableGroupId ? "Save group" : "Add group"}</button><button type="button" class="panel-nav__item pricing-rule__button pricing-rule__button--ghost" data-pricing-ui-cancel-group>Cancel</button></div>
      </div>` : "";
    const repaymentEntries = Array.isArray(this._roiSettingsData?.repayments) ? [...this._roiSettingsData.repayments] : [];
    repaymentEntries.sort((left, right) => String(right?.effective_start_date || "").localeCompare(String(left?.effective_start_date || "")));
    const repaymentHistoryMarkup = repaymentEntries.length
      ? `<div class="roi-repayment-history" role="list" aria-label="Repayment history">
          <div class="roi-repayment-history__head roi-repayment-history__head--actions"><span>Effective date</span><span>Description</span><span>Amount ($)</span><span>Period</span><span>Recurring</span><span>Actions</span></div>
          ${repaymentEntries.map((entry) => {
            const amount = Number(entry?.amount);
            const displayAmount = Number.isFinite(amount) ? amount.toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "0.00";
            return `<div class="roi-repayment-history__row" role="listitem"><span>${this._escapeHtml(String(entry?.effective_start_date || ""))}</span><span>${this._escapeHtml(String(entry?.description || ""))}</span><strong>${this._escapeHtml(displayAmount)}</strong><span>${this._escapeHtml(String(entry?.repayment_period || entry?.frequency || "weekly"))}</span><span>${entry?.is_recurring === false ? "No" : "Yes"}</span><span class="roi-history-actions"><button type="button" data-roi-edit-repayment="${this._escapeHtml(String(entry?.entry_id || ""))}">Modify</button><button type="button" data-roi-delete-repayment="${this._escapeHtml(String(entry?.entry_id || ""))}">Delete</button></span></div>`;
          }).join("")}
        </div>`
      : `<p class="roi-repayment-history__empty">No repayment changes have been saved yet.</p>`;
    const vppRateEntries = Array.isArray(this._roiSettingsData?.vpp_rates) ? [...this._roiSettingsData.vpp_rates] : [];
    vppRateEntries.sort((left, right) => String(right?.effective_start_date || "").localeCompare(String(left?.effective_start_date || "")) || String(left?.provider || "").localeCompare(String(right?.provider || "")));
    const vppRateHistoryMarkup = vppRateEntries.length
      ? `<div class="roi-repayment-history" role="list" aria-label="VPP rate history">
          <div class="roi-repayment-history__head roi-repayment-history__head--actions"><span>Effective date</span><span>Provider</span><span>Cents/kWh</span><span>Actions</span></div>
          ${vppRateEntries.map((entry) => {
            const rate = Number(entry?.cents_per_kwh);
            const displayRate = Number.isFinite(rate) ? rate.toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 4 }) : "0.00";
            return `<div class="roi-repayment-history__row" role="listitem"><span>${this._escapeHtml(String(entry?.effective_start_date || ""))}</span><span>${this._escapeHtml(String(entry?.provider || ""))}</span><strong>${this._escapeHtml(displayRate)}</strong><span class="roi-history-actions roi-history-actions--vpp"><button type="button" data-vpp-edit-rate="${this._escapeHtml(String(entry?.entry_id || ""))}">Modify</button><button type="button" data-vpp-delete-rate="${this._escapeHtml(String(entry?.entry_id || ""))}">Delete</button></span></div>`;
          }).join("")}
        </div>`
      : `<p class="roi-repayment-history__empty">No VPP rates have been saved yet.</p>`;
    const installationEntries = Array.isArray(this._roiSettingsData?.installation_costs) ? [...this._roiSettingsData.installation_costs] : [];
    if (!installationEntries.length) {
      const legacy = this._roiSettingsData || {};
      if (Number(legacy.solar_installation_cost) > 0) installationEntries.push({ effective_start_date: "", description: "Solar installation (legacy)", amount: legacy.solar_installation_cost, entry_id: "legacy-solar" });
      if (Number(legacy.battery_installation_cost) > 0) installationEntries.push({ effective_start_date: "", description: "Battery installation (legacy)", amount: legacy.battery_installation_cost, entry_id: "legacy-battery" });
    }
    installationEntries.sort((left, right) => String(right?.effective_start_date || "").localeCompare(String(left?.effective_start_date || "")) || String(left?.description || "").localeCompare(String(right?.description || "")));
    const installationHistoryMarkup = installationEntries.length
      ? `<div class="roi-repayment-history roi-installation-history" role="list" aria-label="Installation cost history"><div class="roi-repayment-history__head roi-repayment-history__head--actions"><span>Effective date</span><span>Description</span><span>Amount ($)</span><span>Actions</span></div>${installationEntries.map((entry) => { const amount = Number(entry?.amount); const display = Number.isFinite(amount) ? amount.toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "0.00"; return `<div class="roi-repayment-history__row" role="listitem"><span>${this._escapeHtml(String(entry?.effective_start_date || ""))}</span><span>${this._escapeHtml(String(entry?.description || ""))}</span><strong>${this._escapeHtml(display)}</strong>${entry?.entry_id ? `<span class="roi-history-actions roi-history-actions--vpp"><button type="button" data-roi-edit-installation="${this._escapeHtml(String(entry.entry_id))}">Modify</button><button type="button" data-roi-delete-installation="${this._escapeHtml(String(entry.entry_id))}">Delete</button></span>` : `<span>Existing value</span>`}</div>`; }).join("")}</div>`
      : `<p class="roi-repayment-history__empty">No installation costs have been saved yet.</p>`;
    const warningMessage = model.warning || overlapWarnings.join("; ");
    const warningSection = this._pricingWarningSection(warningMessage);
    const groupWarningMarkup = warningMessage && warningSection === "group"
      ? `<div class="pricing-alert">${this._escapeHtml(warningMessage)}</div>`
      : "";
    const recordWarningMarkup = warningMessage && warningSection === "records"
      ? `<div class="pricing-alert pricing-alert--records">${this._escapeHtml(warningMessage)}</div>`
      : "";
    const buyWarningMarkup = warningMessage && warningSection === "buy"
      ? `<div class="pricing-alert pricing-alert--records pricing-alert--buy">${this._escapeHtml(warningMessage)}</div>`
      : "";
    const sellWarningMarkup = warningMessage && warningSection === "sell"
      ? `<div class="pricing-alert pricing-alert--records pricing-alert--sell">${this._escapeHtml(warningMessage)}</div>`
      : "";
    return `
      <section class="pricing">
        <article class="panel-card panel-card--wide pricing__hero">
          <div class="panel-card__header">
            <h2>Pricing</h2>
          </div>
          <p>
            Build date-effective rate groups here first. Each group starts on its effective date
            and supersedes older rates. Buy and sell records are saved separately inside the group.
          </p>
        </article>
        ${recordWarningMarkup}${buyWarningMarkup}${sellWarningMarkup}

        <article class="panel-card roi-settings-card">
          <div class="panel-card__header"><h2>Finance & ROI</h2><span>HEROS</span></div>
          <p>Record installation costs and each repayment change. A repayment applies from its effective date, so later changes remain available for ROI reporting.</p>${!this._roiSettingsData ? `<div class="pricing-loading" role="status">Refreshing saved ROI records...</div>` : ""}
          <section class="roi-settings-section" aria-label="Installation costs">
            <div class="roi-section-heading"><h3>Installation costs</h3><button type="button" class="panel-nav__item roi-add-toggle" data-roi-start-installation>Add installation cost</button></div>
            <div class="roi-installation-editor is-hidden" data-roi-installation-editor>
              <div class="roi-settings-grid roi-settings-grid--installation">
                <label class="roi-settings-field"><span>Effective Date</span><input type="date" data-pricing-date-picker data-roi-installation-date value="${this._escapeHtml(this._normalizePricingDate(activeGroup.effective_start_date))}" /></label>
                <label class="roi-settings-field"><span>Installation Description</span><input type="text" autocomplete="off" placeholder="Solar, Battery, Extra battery" data-roi-installation-description /></label>
                <label class="roi-settings-field"><span>Amount ($)</span><input type="text" inputmode="decimal" autocomplete="off" placeholder="0.00" data-roi-installation-amount /></label>
              </div>
              <div class="roi-settings-actions"><button type="button" class="panel-nav__item" data-roi-save-installation>Save installation cost</button><button type="button" class="panel-nav__item pricing-rule__button--ghost" data-roi-cancel-installation>Cancel</button><span class="roi-save-status" data-roi-cost-status aria-live="polite"></span></div>
            </div>
            <h4 class="roi-repayment-history__title">Installation cost history</h4>${installationHistoryMarkup}
          </section>
          <section class="roi-settings-section" aria-label="Repayment schedule">
            <div class="roi-section-heading"><h3>Repayment Costs</h3><button type="button" class="panel-nav__item roi-add-toggle" data-roi-start-repayment>Add repayment change</button></div>
            <div class="roi-entry-editor is-hidden" data-roi-repayment-editor><div class="roi-settings-grid roi-settings-grid--three">
              <label class="roi-settings-field pricing-effective-date-field"><span>Effective Date</span><input type="date" data-pricing-date-picker name="effective_start_date" data-pricing-date-input data-roi-repayment-start value="${this._escapeHtml(this._normalizePricingDate(activeGroup.effective_start_date))}" /></label>
              <label class="roi-settings-field"><span>Description</span><input type="text" data-roi-repayment-description placeholder="Repayment change" /></label>
              <label class="roi-settings-field"><span>End Date</span><input type="date" data-pricing-date-picker data-pricing-date-input data-roi-repayment-end /></label>
              <label class="roi-settings-field"><span>Amount ($)</span><input type="text" inputmode="decimal" autocomplete="off" placeholder="0.00" data-roi-repayment-amount /></label>
              <label class="roi-settings-field"><span>Recurring</span><input type="checkbox" data-roi-repayment-recurring checked /></label>
              <label class="roi-settings-field"><span>Frequency</span><select data-roi-repayment-frequency><option value="weekly">Weekly</option><option value="fortnightly">Fortnightly</option><option value="monthly">Monthly</option><option value="yearly">Yearly</option></select></label>
              <label class="roi-settings-field"><span>Notes</span><input type="text" data-roi-repayment-notes placeholder="Optional notes" /></label>
            </div>
            <div class="roi-settings-actions"><button type="button" class="panel-nav__item" data-roi-save-repayment>Save repayment change</button><button type="button" class="panel-nav__item pricing-rule__button--ghost" data-roi-cancel-repayment>Cancel</button><span class="roi-save-status" data-roi-repayment-status aria-live="polite"></span></div></div>
            <h4 class="roi-repayment-history__title">Repayment history</h4>
            ${repaymentHistoryMarkup}

          </section>

        </article>

        <article class="panel-card roi-settings-card vpp-standalone-card">
          <div class="panel-card__header"><h2>VPP Rates</h2><span>HEROS</span></div>
          <p>Manage independent VPP provider rates and their effective-date history.</p>
          <section class="roi-settings-section vpp-settings-section" aria-label="VPP rates">
            <div class="roi-section-heading"><h3>VPP rates</h3><button type="button" class="panel-nav__item roi-add-toggle" data-roi-start-vpp>Add VPP rate change</button></div>
            <div class="roi-entry-editor is-hidden" data-vpp-editor><div class="roi-settings-grid roi-settings-grid--three">
              <label class="roi-settings-field pricing-effective-date-field"><span>Effective Date</span><input type="date" data-pricing-date-picker name="vpp_effective_start_date" data-pricing-date-input data-vpp-effective-date value="${this._escapeHtml(this._normalizePricingDate(activeGroup.effective_start_date))}" /></label>
              <label class="roi-settings-field"><span>Provider</span><input type="text" autocomplete="organization" placeholder="Provider name" data-vpp-provider /></label>
              <label class="roi-settings-field"><span>Cents p/kWh</span><input type="text" inputmode="decimal" autocomplete="off" placeholder="0.00" data-vpp-cents-per-kwh /></label>
            </div>
            <div class="roi-settings-actions"><button type="button" class="panel-nav__item" data-vpp-save-rate>Save VPP rate change</button><button type="button" class="panel-nav__item pricing-rule__button--ghost" data-vpp-cancel-rate>Cancel</button><span class="roi-save-status" data-vpp-rate-status aria-live="polite"></span></div></div>
            <h4 class="roi-repayment-history__title">VPP rate history</h4>
            ${vppRateHistoryMarkup}
          </section>
        </article>

        <article class="panel-card panel-card--wide electricity-rates-card">
          <div class="panel-card__header"><h2>Electricity Rates</h2><span>HEROS</span></div>
          <p>Manage date-effective electricity groups and their Buy and Sell rates.</p>
          <section class="roi-settings-section electricity-rates-section" aria-label="Group">
            <div class="roi-section-heading"><h3>Group</h3><button type="button" class="panel-nav__item roi-add-toggle" data-pricing-ui-start-group>Add group</button></div>
            ${groupWarningMarkup}
            ${renderGroupEditor}
            <div class="pricing-rule-list">${groupCards}</div>
          </section>
          <section class="roi-settings-section electricity-rates-section" aria-label="Buy Rates">
            <div class="roi-section-heading"><h3>Buy Rates</h3><button type="button" class="panel-nav__item roi-add-toggle" data-pricing-ui-start-record="buy">Add buy rate</button></div>
            ${renderRateEditor("buy")}
            <div class="pricing-rule-list pricing-rule-list--attached">${buyRuleCards}</div>
          </section>
          <section class="roi-settings-section electricity-rates-section" aria-label="Sell Rates">
            <div class="roi-section-heading"><h3>Sell Rates</h3><button type="button" class="panel-nav__item roi-add-toggle" data-pricing-ui-start-record="sell">Add sell rate</button></div>
            ${renderRateEditor("sell")}
            <div class="pricing-rule-list pricing-rule-list--attached">${sellRuleCards}</div>
          </section>
        </article>
      </section>
    `;
  }

  _captureArchiveDateDraft(field) {
    if (!field) return;
    const draft = this._archiveDateDraft && typeof this._archiveDateDraft === "object"
      ? this._archiveDateDraft
      : { scope: "", start: "", end: "" };
    if (field.dataset.archiveStart !== undefined) draft.start = String(field.value || "");
    if (field.dataset.archiveEnd !== undefined) draft.end = String(field.value || "");
    if (field.dataset.archiveScope !== undefined) draft.scope = String(field.value || "all");
    this._archiveDateDraft = draft;
  }

  _archiveSettingsContent() {
    const selector = this._settingsTargetState();
    const reporting = selector?.attributes?.reporting || {};
    const reportingMeta = reporting?.meta && typeof reporting.meta === "object" ? reporting.meta : {};
    const history = selector?.attributes?.history && typeof selector.attributes.history === "object" ? selector.attributes.history : (reportingMeta.history && typeof reportingMeta.history === "object" ? reportingMeta.history : {});
    const archiveState = history.archive_state && typeof history.archive_state === "object" ? history.archive_state : {};
    const archiveDateDraft = this._archiveDateDraft && typeof this._archiveDateDraft === "object" ? this._archiveDateDraft : {};
    const selectedScope = String(archiveDateDraft.scope || archiveState.last_scope || history.current_scope || "all");
    const scopeSummaries = Array.isArray(history.scope_summaries) ? history.scope_summaries : [];
    const fallbackScope = history.scope_summary && typeof history.scope_summary === "object" ? history.scope_summary : {};
    const scope = scopeSummaries.find((item) => String(item?.scope_key || "") === selectedScope) || fallbackScope;
    const stored = Number(scope.record_count);
    const explicitMissing = Number(scope.explicit_missing_count ?? scope.missing_count);
    const calendarDays = Number(scope.calendar_day_count);
    const unrecordedGaps = Number(scope.unrecorded_gap_count);
    const storedCount = Number.isFinite(stored) ? stored : 0;
    const explicitMissingCount = Number.isFinite(explicitMissing) ? explicitMissing : 0;
    const calendarDayCount = Number.isFinite(calendarDays) ? calendarDays : 0;
    const unrecordedGapCount = Number.isFinite(unrecordedGaps) ? unrecordedGaps : 0;
    const storedCoverage = Number(scope.stored_coverage_percent);
    const coverage = calendarDayCount
      ? `${storedCount}/${calendarDayCount} days (${Number.isFinite(storedCoverage) ? storedCoverage.toFixed(1) : (storedCount / calendarDayCount * 100).toFixed(1)} % stored)`
      : "Unavailable";
    const health = storedCount ? (unrecordedGapCount ? "Partial archive" : (explicitMissingCount ? "Ready with unavailable days" : "Ready")) : (explicitMissingCount ? "Unavailable only" : "Empty");
    const rangeStart = String(archiveDateDraft.start || scope.first_record_date || archiveState.requested_start_date || "").trim();
    const rangeEnd = String(archiveDateDraft.end || scope.last_record_date || archiveState.requested_end_date || "").trim();
    const storedStart = String(scope.first_record_date || "").trim();
    const storedEnd = String(scope.last_record_date || "").trim();
    const storedRange = storedStart && storedEnd ? (storedStart === storedEnd ? storedStart : storedStart + " -> " + storedEnd) : "Unavailable";
    const requestedStart = String(archiveState.requested_start_date || "").trim();
    const requestedEnd = String(archiveState.requested_end_date || "").trim();
    const requestedRange = requestedStart && requestedEnd ? (requestedStart === requestedEnd ? requestedStart : requestedStart + " -> " + requestedEnd) : "Unavailable";
    const summary = storedCount
      ? `${health}. ${storedCount} stored across ${calendarDayCount || storedCount} calendar days; ${unrecordedGapCount} unrecorded gap${unrecordedGapCount === 1 ? "" : "s"}; ${explicitMissingCount} provider-unavailable day${explicitMissingCount === 1 ? "" : "s"}. Stored coverage ${coverage}.`
      : explicitMissingCount
        ? `No stored report rows yet. ${explicitMissingCount} provider-unavailable day${explicitMissingCount === 1 ? "" : "s"}.`
        : "No archive rows are stored for this scope yet."
    const actions = "";
    const scopes = scopeSummaries.length ? scopeSummaries : [{ scope_key: String(history.current_scope || "all"), label: String(reporting.label || this._selectedSettingsTargetLabel() || "All systems"), ...fallbackScope }];
    const scopeCards = scopes.map((item) => {
      const itemStored = Number(item?.record_count);
      const itemExplicitMissing = Number(item?.explicit_missing_count ?? item?.missing_count);
      const itemCalendarDays = Number(item?.calendar_day_count);
      const itemGaps = Number(item?.unrecorded_gap_count);
      const storedValue = Number.isFinite(itemStored) ? itemStored : 0;
      const explicitMissingValue = Number.isFinite(itemExplicitMissing) ? itemExplicitMissing : 0;
      const calendarDayValue = Number.isFinite(itemCalendarDays) ? itemCalendarDays : 0;
      const gapValue = Number.isFinite(itemGaps) ? itemGaps : 0;
      const first = String(item?.first_record_date || "").trim();
      const last = String(item?.last_record_date || "").trim();
      const itemRange = first && last ? (first === last ? first : `${first} -> ${last}`) : "No stored rows yet";
      const coverageLabel = calendarDayValue ? `${storedValue}/${calendarDayValue}` : "0/0";
      return `<article class="report-scope-card"><div class="report-scope-card__head"><h3>${this._escapeHtml(String(item?.label || item?.scope_key || "All systems"))}</h3><span>${coverageLabel}</span></div><p>${this._escapeHtml(itemRange)}</p><ul class="key-list key-list--compact">${this._valueList([{ label:"Stored", value:String(storedValue) }, { label:"Unrecorded gaps", value:String(gapValue) }, { label:"Provider unavailable", value:String(explicitMissingValue) }])}</ul></article>`;
    }).join("");
    const scopeOptions = scopes.map((item) => `<option value="${this._escapeHtml(String(item?.scope_key || "all"))}" ${String(item?.scope_key || "all") === selectedScope ? "selected" : ""}>${this._escapeHtml(String(item?.label || item?.scope_key || "All systems"))}</option>`).join("");
    const requestedDays = Number(archiveState.requested_days);
    const processedDays = Number(archiveState.processed_days);
    const lastAttemptDate = String(archiveState.last_attempt_date || "").trim();
    const archiveWasPartial = archiveState.completed !== true
      && Number.isFinite(requestedDays)
      && Number.isFinite(processedDays)
      && processedDays < requestedDays;
    const historyStatusText = String(history.status || "").trim();
    const historyLooksActive = archiveState.completed !== true
      && /^(Downloading|Downloaded \d+\/|Refreshing archive)/i.test(historyStatusText);
    const archiveIsRunning = Boolean(this._archiveDownloadInFlight)
      || ["running", "cancelling"].includes(String(archiveState.status || ""))
      || historyLooksActive;
    const archiveHasGaps = unrecordedGapCount > 0 || explicitMissingCount > 0;
    const archiveStatusValue = archiveIsRunning
      ? String(archiveState.status || "running")
      : ["cancelled", "interrupted", "failed"].includes(String(archiveState.status || ""))
        ? String(archiveState.status)
        : archiveWasPartial
          ? "partial"
          : archiveHasGaps
            ? "gaps"
            : String(archiveState.status || history.status || "Unavailable");
    const archiveProgressText = Number.isFinite(requestedDays) && Number.isFinite(processedDays)
      ? String(processedDays) + "/" + String(requestedDays) + " days"
      : historyStatusText || "the requested range";
    const archiveStatusMessage = archiveStatusValue === "running"
      ? "Archive download in progress: " + archiveProgressText + (lastAttemptDate ? " (through " + lastAttemptDate + ")." : ".")
      : archiveStatusValue === "cancelling"
        ? "Cancelling after the current request finishes. Completed reports are retained."
        : archiveStatusValue === "cancelled"
          ? "Download cancelled. Completed reports are retained; missing dates can be resumed."
          : archiveStatusValue === "interrupted"
            ? "Download interrupted by a restart. HEROS will resume automatically."
            : archiveStatusValue === "failed"
              ? "Download finished with missing or failed dates; use Download missing data to retry them."
      : archiveStatusValue === "paused_unavailable"
        ? "Archive paused after repeated unavailable dates; review the last date and retry the range."
        : archiveStatusValue === "partial"
          ? "Archive stopped before the requested range was complete; review progress and retry the range."
          : archiveStatusValue === "gaps"
            ? "Archive has " + unrecordedGapCount + " unrecorded gaps and " + explicitMissingCount + " provider-unavailable days in its stored range. Download missing data to fill the gaps."
          : archiveStatusValue === "completed" || archiveStatusValue === "complete" || archiveStatusValue === "ready"
            ? "Archive is up to date for the last requested range."
            : "Archive is ready for a download.";
    const activeArchiveAction = String(archiveState.action || this._archiveDownloadInFlight?.action || "");
    const archiveButton = (action, label, marker, extra = "") => archiveIsRunning && activeArchiveAction === action
      ? `<button type="button" class="panel-nav__item ${extra}" data-archive-cancel="${action}">Cancel ${label.toLowerCase()}</button>`
      : `<button type="button" class="panel-nav__item ${extra}" ${marker} ${archiveIsRunning ? "disabled" : ""}>${label}</button>`;
    const archiveControls = history.archive_supported === false
      ? `<p>Historical downloads are unavailable for this connection type.</p>`
      : `<p>Download only the dates without a valid local record in the selected range. Use Refresh range to re-download every date.</p><div class="settings-archive-statusbar" data-archive-statusbar data-state="${this._escapeHtml(archiveStatusValue)}" role="status" aria-live="polite"><span>Archive status</span><strong data-archive-status>${this._escapeHtml(archiveStatusMessage)}</strong></div><div class="settings-archive-controls"><label>Scope<select data-archive-scope>${scopeOptions}</select></label><label>Start date<span class="settings-archive-date"><input class="settings-archive-date__display" type="text" aria-label="Start date (YYYY-MM-DD)" data-archive-start-display value="${this._escapeHtml(rangeStart)}" readonly /><span class="settings-archive-date__picker" aria-hidden="true">&#128197;</span><input class="settings-archive-date__native" type="date" aria-label="Choose start date" data-archive-start value="${this._escapeHtml(rangeStart)}" /></span></label><label>End date<span class="settings-archive-date"><input class="settings-archive-date__display" type="text" aria-label="End date (YYYY-MM-DD)" data-archive-end-display value="${this._escapeHtml(rangeEnd)}" readonly /><span class="settings-archive-date__picker" aria-hidden="true">&#128197;</span><input class="settings-archive-date__native" type="date" aria-label="Choose end date" data-archive-end value="${this._escapeHtml(rangeEnd)}" /></span></label><div class="settings-archive-controls__actions">${archiveButton("download_missing", "Download missing data", "data-archive-download")}${archiveButton("refresh_range", "Refresh range", "data-archive-refresh-missing")}${archiveButton("refresh_previous_2_months", "Refresh previous 2 months", "data-archive-monthly-refresh", "pricing-rule__button--ghost")}</div></div>`;
    return `
      <section class="grid grid--two settings-archive">
        <article class="panel-card panel-card--wide"><div class="panel-card__header"><h2>Archive Snapshot</h2><span>Settings</span></div><p>${summary}</p>${actions ? `<div class="pricing-rule__actions--inline report-actions">${actions}</div>` : ""}<ul class="key-list key-list--compact">${this._valueList([{ label:"Health", value:health }, { label:"Stored report rows", value:String(storedCount) }, { label:"Unrecorded gaps", value:String(unrecordedGapCount) }, { label:"Provider unavailable", value:String(explicitMissingCount) }, { label:"Stored calendar coverage", value:coverage }, { label:"Range", value:storedRange }])}</ul></article>
        <article class="panel-card panel-card--wide"><div class="panel-card__header"><h2>Archive Scope Coverage</h2><span>All scopes</span></div><div class="report-scope-grid">${scopeCards}</div></article>
        <article class="panel-card panel-card--wide"><div class="panel-card__header"><h2>Archive Download</h2><span>Web API history</span></div>${archiveControls}</article>
        <article class="panel-card"><div class="panel-card__header"><h2>Archive Status</h2><span>Background storage</span></div><ul class="key-list key-list--compact archive-status-list">${this._valueList([{ label:"Status", value:archiveStatusMessage }, { label:"Selected scope", value:selectedScope }, { label:"Requested range", value:requestedRange }, { label:"Progress", value:Number.isFinite(requestedDays) && Number.isFinite(processedDays) ? String(processedDays) + "/" + String(requestedDays) + " days" : "Unavailable" }, { label:"Stored in request", value:Number.isFinite(Number(archiveState.stored_days)) ? String(archiveState.stored_days) : "Unavailable" }, { label:"Unavailable in request", value:Number.isFinite(Number(archiveState.missing_days)) ? String(archiveState.missing_days) : "Unavailable" }, { label:"Archive database", value:String(scope.database_filename || "Unavailable") }, { label:"Last attempt", value:String(archiveState.last_attempt_date || "Unavailable") }, { label:"Last error", value:String(archiveState.last_attempt_error || "None") }, { label:"Monthly refresh", value:String(archiveState.monthly_refresh_range || "Scheduled") }])}</ul></article>
        <article class="panel-card"><div class="panel-card__header"><h2>Storage Strategy</h2><span>SQLite archive</span></div><p>HEROS stores provider-aware daily reports in a persistent SQLite database. The older JSON files are retained for migration and rollback.</p><ul class="key-list key-list--compact">${this._valueList([{ label:"Archive path", value:"Home Assistant /config/heros-history/{entry ID}/archive.sqlite3" }, { label:"Current purpose", value:"Daily reports, coverage, and job status" }])}</ul></article>
      </section>
    `;
  }
  _customBuyDescriptions() {
    try { return JSON.parse(localStorage.getItem("heros.custom_buy_descriptions") || "[]").filter((item) => typeof item === "string" && item.trim()); } catch (_) { return []; }
  }

  _saveCustomBuyDescriptions(items) { localStorage.setItem("heros.custom_buy_descriptions", JSON.stringify([...new Set(items.map((item) => String(item).trim()).filter(Boolean))])); }
  _setPendingBuyDescription(value) {
    const normalized = String(value || "").trim();
    if (normalized) localStorage.setItem("heros.pending_buy_description", normalized);
    else localStorage.removeItem("heros.pending_buy_description");
  }

  _takePendingBuyDescription() {
    const value = String(localStorage.getItem("heros.pending_buy_description") || "").trim();
    if (value) localStorage.removeItem("heros.pending_buy_description");
    return value;
  }

  _settingsPage() {
    const isFoxessV2 = this._batteryProviderKey(this._config?.battery_provider) === "foxess_v2";
    // Contract marker retained: FoxESS V2 is selected during installation.
    const settingsProviderLabel = isFoxessV2 ? "FoxESS V2" : "selected energy provider";
    const customBuyDescriptions = this._customBuyDescriptions();
    const settingsItems = [
      { label: "Theme", value: this._themeLabel() },
      { label: "Route", value: this._route?.path || this._panel?.url_path || "heros" },
      { label: "Screen", value: this._narrow ? "narrow" : "wide" },
      { label: "Connection Type", value: this._connectionTypeLabel(this._config?.battery_provider) },
      { label: "Debug", value: this._debugEnabled ? "Enabled" : "Disabled" },
    ];

    const focusKey = this._loadSettingsFocus();
    const focusCards = this._settingsFocusCards();
    const activeFocus = this._settingsFocusDetail(focusKey);
    return `
      <section class="grid grid--two settings-page">
        <article class="panel-card panel-card--wide">
          <div class="panel-card__header">
            <h2>Settings</h2>
            <span>Panel shell</span>
          </div>
          <ul class="key-list key-list--compact">
            ${this._valueList(settingsItems)}
          </ul>
        </article>
        <article class="panel-card">
          <div class="panel-card__header">
            <h2>HEROS Settings</h2>
            <span>Local</span>
          </div>
          <div class="settings-toggle">
            <div class="toggle-row">
              <span class="toggle-row__label">Enable Debug</span>
              <button type="button" class="toggle-row__switch ${this._debugEnabled ? "is-active" : ""}" data-debug-toggle-button role="switch" aria-label="Enable Debug" aria-checked="${this._debugEnabled}"></button>
            </div>
            <p>
              Enables the Debug page. It does not change inverter settings,
              polling, or FoxESS cloud data.
            </p>            ${this._debugEnabled ? `<button type="button" class="panel-nav__item" data-page="debug">Open Debug page</button>` : ""}
            <div class="toggle-row">
              <span class="toggle-row__label">Show version numbers</span>
              <button type="button" class="toggle-row__switch ${this._showVersionNumbers ? "is-active" : ""}" data-show-versions-toggle-button role="switch" aria-label="Show version numbers" aria-checked="${this._showVersionNumbers}"></button>
            </div>
            <p>Shows or hides HEROS build and cache-buster badges. It does not change deployed files or cache keys.</p>            
          </div>
          ${isFoxessV2 ? `
          <div class="settings-toggle">
            <div class="toggle-row">
              <span class="toggle-row__label">Energy provider</span>
              <strong>FoxESS V2</strong>
            </div>
            <p>
              ${settingsProviderLabel} is selected during installation and supplies read-only provider telemetry.
              Provider changes are not made from this panel.
            </p>
          </div>
          ` : `
          <div class="settings-toggle settings-toggle--connection">
            <div class="settings-choice">
              <label for="heros-connection-type">Connection Type</label>
              <select id="heros-connection-type" data-connection-type-field="battery_provider" aria-label="Connection type">
                ${[
                  { value: "bytewatt_web", label: "ByteWatt Web" },
                  { value: "bytewatt_local", label: "ByteWatt Local" },
                  { value: "other", label: "Other / template" },
                ].map((option) => `
                  <option value="${option.value}" ${this._batteryProviderKey(this._config?.battery_provider) === option.value ? "selected" : ""}>
                    ${option.label}
                  </option>
                `).join("")}
              </select>
            </div>
            <p>This controls the provider mode HEROS uses for battery mapping, live labels, and policy warnings. It does not change the inverter or its network connection.</p>
            <button type="button" class="panel-nav__item" data-connection-type-save>Save Connection Type</button>
          </div>          `}
        </article>
        <article class="panel-card panel-card--wide settings-forecast-link">
          <div class="panel-card__header">
            <h2>Solar forecast provider</h2>
            <span>Shared configuration</span>
          </div>
          <p>
            HEROS uses the linked Home Assistant forecast entities for solar outlooks
            and forecast comparisons. Change the provider or entity links from Forecast Mapping.
          </p>
          <ul class="key-list key-list--compact">
            ${this._valueList([
              { label: "Live provider", value: this._config?.forecast_provider === "forecast_solar" ? "Forecast.Solar" : (this._config?.forecast_provider || "Not linked") },
              { label: "History source", value: this._config?.forecast_history_provider === "forecast_solar" ? "Forecast.Solar historic average" : (this._config?.forecast_history_provider || "Not set") },
              { label: "Today entity", value: this._configuredEntityId("forecast_generation_today_entity") ? `Forecast today · ${this._configuredEntityId("forecast_generation_today_entity")}` : "Not set" },
              { label: "Next-hour entity", value: this._configuredEntityId("forecast_generation_next_hour_entity") ? `Next-hour forecast · ${this._configuredEntityId("forecast_generation_next_hour_entity")}` : "Not set" },
            ])}
          </ul>
          <button type="button" class="panel-nav__item pricing-rule__button" data-page="forecast_setup">Open Solar Forecast Mapping</button>
        </article>
                <article class="panel-card panel-card--wide">
          <div class="panel-card__header"><h2>Overview Layout</h2><span>This browser</span></div>
          <p>Set an order number for each Overview element. Lower numbers appear first. The Report is enabled only from its Report page toggle.</p>
          <div class="overview-layout-settings">
            ${this._overviewLayout().map((item) => `<label class="overview-layout-row"><span>${item.label}${item.key === "report" ? ` <small>${this._overviewReportEnabled() ? "Enabled" : "Hidden"}</small>` : ""}</span><input type="number" min="1" step="1" value="${item.order}" data-overview-order="${item.key}" aria-label="${item.label} order"></label>`).join("")}
          </div>
          <button type="button" class="panel-nav__item" data-overview-layout-save>Save Overview Order</button>
        </article>        <article class="panel-card">
          <div class="panel-card__header">
            <h2>Theme Presets</h2>
            <span>Local</span>
          </div>
          <div class="theme-picker theme-picker--stacked" role="group" aria-label="Theme presets">
            ${HEROS_PANEL_THEMES.map((theme) => `
              <button
                type="button"
                class="theme-pill ${theme.value === this._theme ? "is-active" : ""}"
                data-theme="${theme.value}"
              >
                ${theme.label}
              </button>
            `).join("")}
          </div>
          <div class="theme-preview" aria-label="Theme colour preview">
            <h3>Theme preview</h3>
            <div class="theme-preview__samples">
              <div class="theme-preview__sample"><span class="theme-preview__swatch theme-preview__swatch--surface"></span><span>Surface</span></div>
              <div class="theme-preview__sample"><span class="theme-preview__swatch theme-preview__swatch--selected"></span><span>Selected page</span></div>
              <div class="theme-preview__sample"><span class="theme-preview__swatch theme-preview__swatch--border"></span><span>Border</span></div>
              <div class="theme-preview__sample"><span class="theme-preview__swatch theme-preview__swatch--accent"></span><span>Chart accent</span></div>
            </div>
            <div class="theme-preview__controls">
              <button type="button" class="theme-preview__button">Button</button>
              <button type="button" class="theme-preview__button is-selected">Selected button</button>
              <strong class="theme-preview__value">123.4 kWh</strong>
            </div>
            <div class="theme-preview__mini-card">
              <div class="theme-preview__mini-head"><strong>Reports</strong><span>Live values</span></div>
              <p class="theme-preview__eyebrow">ENERGY SUMMARY</p>
              <p class="theme-preview__body">Compact shared controls and readable status text.</p>
              <div class="theme-preview__divider"></div>
              <div class="theme-preview__form-grid">
                <label>Text input<input value="Rates from" readonly /></label>
                <label>Date<input value="2026-09-07" readonly /></label>
                <label>Time<input value="06:30" readonly /></label>
                <label>Mode<select><option>Dynamic</option></select></label>
              </div>
              <div class="theme-preview__mini-actions"><button type="button">Save</button><button type="button" class="is-ghost">Cancel</button><button type="button" class="is-danger">Delete</button></div>
              <div class="theme-preview__metrics"><span><small>SoC</small><strong>82%</strong></span><span><small>Solar</small><strong>1.2 kW</strong></span><span><small>Grid</small><strong>0 W</strong></span></div>
              <div class="theme-preview__mini-table"><div><b>Date</b><b>Description</b><b>Actions</b></div><div><span>2026-09-07</span><span>Solar</span><span>Modify · Delete</span></div><div><span>2026-09-01</span><span>Battery</span><span>Modify · Delete</span></div></div>
              <div class="theme-preview__status">Info · Policy ready</div><div class="theme-preview__status is-warning">Pending · Commit changes</div>
            </div>
          </div>
        </article>
      </section>

      <article class="panel-card panel-card--wide settings-custom-descriptions"><div class="panel-card__header"><h2>Custom Buy Descriptions</h2><span>Pricing</span></div><p>Manage custom Buy rate descriptions shown in the Pricing dropdown.</p><div class="settings-custom-descriptions__list">${customBuyDescriptions.length ? customBuyDescriptions.map((item) => `<div class="settings-custom-description"><span>${this._escapeHtml(item)}</span><button type="button" class="panel-nav__item" data-custom-buy-description-edit="${this._escapeHtml(item)}">Modify</button><button type="button" class="panel-nav__item" data-custom-buy-description-delete="${this._escapeHtml(item)}">Delete</button></div>`).join("") : "<p>No custom descriptions saved.</p>"}</div><div class="settings-custom-descriptions__add"><input type="text" data-custom-buy-description-input placeholder="New description" /><button type="button" class="panel-nav__item" data-custom-buy-description-add>Add description</button></div><button type="button" class="panel-nav__item" data-return-to-buy-rates>Return to Buy Rates</button></article>

      ${this._archiveSettingsContent()}

    `;
  }

  _debugPage() {
    const runtimeTrace = this._runtimeTrace();
    const debugItems = [
      { label: "Debug mode", value: this._debugEnabled ? "Enabled" : "Disabled" },
      { label: "Settings target", value: this._config?.settings_target || "Unavailable" },
      { label: "Entity prefix", value: this._config?.entity_prefix || "Unavailable" },
      { label: "Provider", value: this._config?.provider || "Configured provider" },
      { label: "Managed entities", value: String(this._managedEntities().length) },
      { label: "Sensors", value: String(this._entityCountByDomain("sensor")) },
      { label: "Controls", value: String(
        this._entityCountByDomain("switch") +
        this._entityCountByDomain("number") +
        this._entityCountByDomain("time") +
        this._entityCountByDomain("button") +
        this._entityCountByDomain("select")
      ) },
      { label: "Page", value: this._pageLabel() },
    ];
    return `
      <section class="debug">
        <article class="panel-card panel-card--wide debug__hero">
          <div class="panel-card__header">
              <h2>Diagnostics</h2>
            <span>Generic</span>
          </div>
          <p>
            This page is reserved for deeper inspection of the HEROS (Home Energy Reporting & Optimisation System) data model
            and the embedded diagnostics card. The controls stay device-agnostic.
          </p>
        </article>

        <section class="grid debug__grid">
          <article class="panel-card panel-card--wide">
            <div class="panel-card__header">
              <h2>Debug Snapshot</h2>
              <span>Internal</span>
            </div>
            <p>
              The values below should help confirm the panel is using the HEROS
              entities and that the provider data is flowing through correctly.
            </p>
            <ul class="key-list key-list--compact">
              ${this._valueList(debugItems)}
            </ul>
          </article>
          <article class="panel-card">
            <div class="panel-card__header">
              <h2>Embedded Debug Card</h2>
              <span>Live</span>
            </div>
            <p>
              This is the provider-aware diagnostics card used to inspect history, report data,
              and entity selection in one place.
            </p>
            <div class="panel-card__embedded" data-embedded="debug"></div>
          </article>
          <article class="panel-card panel-card--wide">
            <div class="panel-card__header"><h2>Panel Runtime Trace</h2><span>Temporary diagnostics</span></div>
            <p>Recent browser events are kept locally to help diagnose panel navigation or rendering problems.</p>
            <ul class="panel-list">${runtimeTrace.length
              ? runtimeTrace.map((item) => `<li><span>${this._escapeHtml(item.at)} · ${this._escapeHtml(item.kind)}</span><strong>${this._escapeHtml(item.detail)}</strong></li>`).join("")
              : "<li><span>No runtime events have been recorded in this browser.</span><strong>Clear</strong></li>"}</ul>
          </article>
        </section>
      </section>
    `;
  }

  _pageContent() {
    switch (this._page) {
      case "policy":
        return this._policyPage();
      case "report":
        return this._reportPage();
      case "battery":
        return this._batteryPage();
      case "solar":
        return this._solarPage();
      case "history":
        return this._historyPage();
      case "pricing":
        return this._pricingPage();
      case "forecast_setup":
        return this._forecastSetupPage();
      case "debug":
        return this._debugPage();
      case "settings":
        return this._settingsPage();
      case "overview":
      default:
        return this._overviewPage();
    }
  }

  _updateEmbeddedPageInPlace() {
    if (!this.shadowRoot) {
      return false;
    }
    if (!["policy", "report", "debug"].includes(this._page)) {
      return false;
    }
    const selectors = this._page === "policy"
      ? ['[data-embedded="battery-policy"]', '[data-embedded="feedin-policy"]']
      : [this._page === "report" ? '[data-embedded="report"]' : '[data-embedded="debug"]'];
    let updated = false;
    selectors.forEach((selector) => {
      const host = this.shadowRoot.querySelector(selector);
      const element = host?.firstElementChild;
      if (!host || !element) return;
      if (this._hass) element.hass = this._hass;
      updated = true;
    });
    if (this._page === "report") {
      this._syncEmbeddedSelectionStateInPlace();
    }
    return updated;
  }

  _syncEmbeddedSelectionStateInPlace() {
    if (!this.shadowRoot || this._page !== "report") {
      return false;
    }
    const host = this.shadowRoot.querySelector('[data-embedded="report"]');
    const element = host?.firstElementChild;
    if (!host || !element) {
      return false;
    }
    const hasPendingSelection = Boolean(String(this._pendingBatterySelection || "").trim());
    element.pendingSelection = this._pendingBatterySelection || "";
    element.selectorOpen = hasPendingSelection;
    return true;
  }

  _mountEmbeddedCards() {
    const prefix = this._config?.entity_prefix || "heros";
    const settingsTarget = this._config?.settings_target || "select.heros_settings_target";
    const reportModuleLoadKey = `heros-report|${HEROS_REPORT_CARD_MODULE_URL}`;
    if (!this._embeddedModuleLoads[reportModuleLoadKey]) {
      this._embeddedModuleLoads[reportModuleLoadKey] = import(HEROS_REPORT_CARD_MODULE_URL)
        .then(() => this._render())
        .catch((error) => {
          this._embeddedModuleErrors[reportModuleLoadKey] = String(error?.message || error || "Module failed to load");
          this._render();
        });
      return;
    }
    const reportTag = window.herosReportCardTag || "heros-report-card";
    const mounts = [
      {
        selector: '[data-embedded="battery-policy"]',
        tag: "heros-policy-card",
        config: {
          ...this._config,
          entity_prefix: prefix,
          settings_target: settingsTarget,
          theme: this._theme,
          variant: "battery_policy",
        },
      },
      {
        selector: '[data-embedded="feedin-policy"]',
        tag: "heros-policy-card",
        config: {
          ...this._config,
          entity_prefix: prefix,
          settings_target: settingsTarget,
          theme: this._theme,
          variant: "feedin_policy",
        },
      },
      {
        selector: '[data-embedded="report"]',
        tag: reportTag,
        isReport: true,
        config: {
          ...this._config,
          entity_prefix: prefix,
          settings_target: settingsTarget,
          overview_toggle_available: this._page === "report",
          overview_report_enabled: this._overviewReportEnabled(),
          show_version_numbers: this._showVersionNumbers,
          theme: this._theme,
        },
      },
      {
        selector: '[data-embedded="debug"]',
        tag: "heros-debug-card",
        config: {
          ...this._config,
          entity_prefix: prefix,
          settings_target: settingsTarget,
        },
      },
    ];

    mounts.forEach(({ selector, tag, moduleUrl, config, isReport = false }) => {
      const host = this.shadowRoot.querySelector(selector);
      if (!host) {
        return;
      }
      const currentElement = host.firstElementChild;
      if (currentElement?.localName === tag) {
        try {
          if (typeof currentElement.setConfig === "function") {
            currentElement.setConfig(config);
          }
          if (isReport) {
            const hasPendingSelection = Boolean(String(this._pendingBatterySelection || "").trim());
            currentElement.pendingSelection = this._pendingBatterySelection || "";
            currentElement.selectorOpen = hasPendingSelection;
            currentElement.onOverviewReportToggle = () => this._setOverviewReportEnabled(!this._overviewReportEnabled());
            if (this._theme === "cyberpunk" && currentElement.shadowRoot && !currentElement.shadowRoot.querySelector("[data-heros-cyberpunk-report-overrides]")) {
              const style = document.createElement("style");
              style.dataset.herosCyberpunkReportOverrides = "";
              style.textContent = `.panel-tabs button,.period-tabs button,[data-analysis-period],[data-operational-period],.chart-overview-toggle,.download-btn,.date-nav,.date-picker__button,.report-chart-nav button,.stats-chart-nav button{min-height:32px!important;border:1px solid rgba(0,229,255,.42)!important;border-radius:7px!important;clip-path:polygon(8% 0%,92% 0%,100% 20%,100% 80%,92% 100%,8% 100%,0% 80%,0% 20%)!important;background:#0d1b2d!important;color:#effcff!important;box-shadow:none!important}.panel-tabs button.active,.period-tabs button.active,[data-analysis-period].active,[data-operational-period].active,.chart-overview-toggle.is-active,.download-btn{background:linear-gradient(135deg,#00e5ff,#ff4de8)!important;color:#06111f!important;border-color:transparent!important}`;
              currentElement.shadowRoot.appendChild(style);
            }
          }
          if (this._hass) {
            currentElement.hass = this._hass;
          }
        } catch (error) {
          host.innerHTML = `
            <div class="embedded-fallback">
              <strong>Embedded card unavailable</strong>
              <span>${String(error?.message || error || "Unknown error")}</span>
            </div>
          `;
        }
        return;
      }
      if (moduleUrl && !customElements.get(tag)) {
        const loadKey = `${tag}|${moduleUrl}`;
        if (this._embeddedModuleErrors[loadKey]) {
          host.innerHTML = `
            <div class="embedded-fallback">
              <strong>Embedded card unavailable</strong>
              <span>${this._escapeHtml(this._embeddedModuleErrors[loadKey])}</span>
            </div>
          `;
          return;
        }
        if (!this._embeddedModuleLoads[loadKey]) {
          this._embeddedModuleLoads[loadKey] = import(moduleUrl)
            .then(() => {
              this._render();
            })
            .catch((error) => {
              this._embeddedModuleErrors[loadKey] = String(error?.message || error || "Module failed to load");
              this._render();
            });
        }
        host.innerHTML = `
          <div class="embedded-fallback">
            <strong>Loading embedded card</strong>
            <span>${this._escapeHtml(tag)}</span>
          </div>
        `;
        return;
      }
      host.textContent = "";
      try {
        const element = document.createElement(tag);
        if (typeof element.setConfig === "function") {
          element.setConfig(config);
        }
        if (isReport) {
          const hasPendingSelection = Boolean(String(this._pendingBatterySelection || "").trim());
          element.pendingSelection = this._pendingBatterySelection || "";
          element.selectorOpen = hasPendingSelection;
          element.onOverviewReportToggle = () => this._setOverviewReportEnabled(!this._overviewReportEnabled());
          if (this._theme === "cyberpunk" && element.shadowRoot && !element.shadowRoot.querySelector("[data-heros-cyberpunk-report-overrides]")) {
            const style = document.createElement("style");
            style.dataset.herosCyberpunkReportOverrides = "";
            style.textContent = `.panel-tabs button,.period-tabs button,[data-analysis-period],[data-operational-period],.chart-overview-toggle,.download-btn,.date-nav,.date-picker__button,.report-chart-nav button,.stats-chart-nav button{min-height:32px!important;border:1px solid rgba(0,229,255,.42)!important;border-radius:7px!important;clip-path:polygon(8% 0%,92% 0%,100% 20%,100% 80%,92% 100%,8% 100%,0% 80%,0% 20%)!important;background:#0d1b2d!important;color:#effcff!important;box-shadow:none!important}.panel-tabs button.active,.period-tabs button.active,[data-analysis-period].active,[data-operational-period].active,.chart-overview-toggle.is-active,.download-btn{background:linear-gradient(135deg,#00e5ff,#ff4de8)!important;color:#06111f!important;border-color:transparent!important}`;
            element.shadowRoot.appendChild(style);
          }
        }
        if (this._hass) {
          element.hass = this._hass;
        }
        host.appendChild(element);
      } catch (error) {
        host.innerHTML = `
          <div class="embedded-fallback">
            <strong>Embedded card unavailable</strong>
            <span>${String(error?.message || error || "Unknown error")}</span>
          </div>
        `;
      }
    });
  }

  _settingsTargetId() {
    const prefix = this._config?.entity_prefix || "heros";
    return this._config?.settings_target || "select.heros_settings_target";
  }

  _settingsTargetState() {
    const selector = this._hass?.states?.[this._settingsTargetId()] || null;
    const state = String(selector?.state || "").toLowerCase();
    if (selector && state !== "unknown" && state !== "unavailable") {
      if (this._pendingBatterySelection && this._pendingBatterySelectionResolved(selector)) {
        this._pendingBatterySelection = "";
        this._syncEmbeddedSelectionStateInPlace();
      }
      this._lastAvailableSettingsTargetState = selector;
      return selector;
    }
    return this._lastAvailableSettingsTargetState || selector;
  }

  _pendingBatterySelectionResolved(selector = this._hass?.states?.[this._settingsTargetId()] || this._lastAvailableSettingsTargetState || null) {
    const pending = String(this._pendingBatterySelection || "").trim();
    if (!pending || !selector) {
      return true;
    }
    const selectedOption = String(selector?.state || "").trim();
    if (!selectedOption || selectedOption !== pending) {
      return false;
    }
    const reporting = selector?.attributes?.reporting || {};
    const reportingSelection = reporting?.selection || {};
    const reportingKey = reporting?.aggregate
      ? "All systems"
      : String(
          reportingSelection.sys_sn
          || reportingSelection.system_id
          || reportingSelection.remark
          || reportingSelection.label
          || reporting.label
          || ""
        ).trim();
    return pending === "All systems"
      ? Boolean(
          reporting?.aggregate
          || reportingSelection.label === "All systems"
          || reportingSelection.label === "All Batteries"
          || reporting.label === "All systems"
          || reporting.label === "All Batteries"
        )
      : Boolean(reportingKey && reportingKey === pending);
  }

  _isSharedBatterySelectorHeld() {
    if (this._batterySelectorOpen || Date.now() < this._batterySelectorHoldUntil) {
      return true;
    }

    if (!this.shadowRoot) {
      return false;
    }

    const selector = this.shadowRoot.querySelector("[data-shared-settings-target-toggle], [data-shared-settings-target-option]");
    if (!selector) {
      return false;
    }

    const activeElement = this.shadowRoot.activeElement || selector.ownerDocument?.activeElement;
    return activeElement === selector || selector.matches(":focus") || selector.matches(":focus-within");
  }

  _closeSharedBatterySelector() {
    this._batterySelectorKeyboard?.abort();
    this._batterySelectorOpen = false;
    this._holdBatterySelectorWindow(600);
    this._updateSharedBatterySelectorInPlace();
    this._syncEmbeddedSelectionStateInPlace();
  }

  _openSharedBatterySelector() {
    this._batterySelectorKeyboard?.abort();
    this._batterySelectorKeyboard = new AbortController();
    // HA can move focus outside this shadow root while the list is open.
    window.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      this._closeSharedBatterySelector();
      this.shadowRoot.querySelector("[data-shared-settings-target-toggle]")?.focus({ preventScroll: true });
    }, { capture: true, signal: this._batterySelectorKeyboard.signal });
    this._batterySelectorOpen = true;
    this._holdBatterySelectorWindow();
    this._updateSharedBatterySelectorInPlace();
    this._syncEmbeddedSelectionStateInPlace();
  }

  _renderSharedBatterySelector() {
    const selectorState = this._sharedBatterySelectorState();
    const dropdown = selectorState.showMenu
      ? `
          <div class="shared-selector__menu" role="listbox" aria-label="Battery Selection">
            ${selectorState.options
              .map((option) => {
                const selected = option === selectorState.selectedOption;
                return `
                  <button
                    type="button"
                    class="shared-selector__option ${selected ? "is-selected" : ""}"
                    role="option"
                    aria-selected="${selected ? "true" : "false"}"
                    data-shared-settings-target-option="${this._escapeHtml(option)}"
                  >
                    ${this._escapeHtml(this._displayBatteryScopeLabel(option))}
                  </button>
                `;
              })
              .join("")}
          </div>
        `
      : "";
    return `
      <div class="shared-selector shared-selector--battery">
        <div class="shared-selector__label" id="heros-shared-battery-label">Battery Selection</div>
        <div class="shared-selector__picker">
          <button
            type="button"
            class="shared-selector__control"
            aria-haspopup="listbox"
            aria-expanded="${selectorState.showMenu ? "true" : "false"}"
            aria-labelledby="heros-shared-battery-label"
            data-shared-settings-target-toggle="${this._settingsTargetId()}"
            ${selectorState.hasOptions ? "" : "disabled"}
          >
            <span>${this._escapeHtml(selectorState.selectedLabel)}</span>
          </button>
          ${dropdown}
        </div>
      </div>
    `;
  }

  _sharedBatterySelectorState() {
    const selector = this._settingsTargetState();
    const options = this._sharedBatterySelectorOptions(selector);
    const current = String(selector?.state || "").trim();
    const pendingSelection = String(this._pendingBatterySelection || "").trim();
    const selectedOption = options.includes(pendingSelection)
      ? pendingSelection
      : options.includes(current) && current !== "unavailable"
        ? current
        : "All systems";
    const hasOptions = options.length > 0;
    return {
      selector,
      options,
      selectedOption,
      hasOptions,
      selectedLabel: hasOptions ? this._displayBatteryScopeLabel(selectedOption) : "No batteries available",
      showMenu: this._batterySelectorOpen && hasOptions,
    };
  }

  _updateSharedBatterySelectorLabelInPlace(option) {
    const label = this._displayBatteryScopeLabel(option);
    if (!label || !this.shadowRoot) {
      return;
    }
    const control = this.shadowRoot.querySelector("[data-shared-settings-target-toggle]");
    const textNode = control?.querySelector("span");
    if (textNode) {
      textNode.textContent = label;
    }
  }

  _commitSharedBatterySelectionUi(option) {
    if (!this.shadowRoot) {
      return false;
    }
    this._updateSharedBatterySelectorLabelInPlace(option);
    const control = this.shadowRoot.querySelector("[data-shared-settings-target-toggle]");
    if (control) {
      control.setAttribute("aria-expanded", "false");
    }
    this.shadowRoot.querySelector(".shared-selector__menu")?.remove();
    return true;
  }

  _updateSharedBatterySelectorInPlace() {
    const currentSelector = this.shadowRoot?.querySelector(".shared-selector");
    if (!currentSelector) {
      return false;
    }
    const state = this._sharedBatterySelectorState();
    const control = currentSelector.querySelector("[data-shared-settings-target-toggle]");
    const labelNode = control?.querySelector("span");
    if (control) {
      control.setAttribute("aria-expanded", state.showMenu ? "true" : "false");
      if (state.hasOptions) {
        control.removeAttribute("disabled");
      } else {
        control.setAttribute("disabled", "");
      }
    }
    if (labelNode) {
      labelNode.textContent = state.selectedLabel;
    }

    const existingMenu = currentSelector.querySelector(".shared-selector__menu");
    if (!state.showMenu) {
      existingMenu?.remove();
      return true;
    }

    const menuMarkup = `
      <div class="shared-selector__menu" role="listbox" aria-label="Battery Selection">
        ${state.options
          .map((option) => {
            const selected = option === state.selectedOption;
            return `
              <button
                type="button"
                class="shared-selector__option ${selected ? "is-selected" : ""}"
                role="option"
                aria-selected="${selected ? "true" : "false"}"
                data-shared-settings-target-option="${this._escapeHtml(option)}"
              >
                ${this._escapeHtml(this._displayBatteryScopeLabel(option))}
              </button>
            `;
          })
          .join("")}
      </div>
    `.trim();

    if (existingMenu) {
      existingMenu.outerHTML = menuMarkup;
    } else {
      const picker = currentSelector.querySelector(".shared-selector__picker");
      if (!picker) {
        return false;
      }
      picker.insertAdjacentHTML("beforeend", menuMarkup);
    }
    return true;
  }

  _render(force = false) {
    if (!force && this._page === "policy" && (this._policyTouchActive || Date.now() < (this._policyScrollUntil || 0))) {
      clearTimeout(this._policyDeferredRender);
      this._policyDeferredRender = setTimeout(() => this._render(), 750);
      return;
    }
    if (!force && this._page === "pricing" && this.shadowRoot?.activeElement?.closest?.(".roi-settings-card")) {
      this._holdRenderWindow(10000);
      return;
    }
    if (!this.shadowRoot) {
      return;
    }
    // Archive date controls are local UI state. Capture them before replacing
    // the shadow DOM so routine HA/provider updates cannot restore the default
    // archive range while the user is choosing a date.
    this.shadowRoot.querySelectorAll("[data-archive-scope], [data-archive-start], [data-archive-end]").forEach((field) => this._captureArchiveDateDraft(field));
    this._processPricingUrlAction();
    const preservedEmbeddedCards = this._preserveEmbeddedCardsForRender();

    const connectionStatus = this._connectionStatus();
    const connectionLabel = connectionStatus.label;
    const title = this._config.title || "HEROS (Home Energy Reporting & Optimisation System)";
    const subtitle = this._config.subtitle || "Daily control surface for HEROS (Home Energy Reporting & Optimisation System).";
    const statusMeta = this._page === "settings"
      ? `
          <div class="status__meta">
            <span>Theme: <strong>${this._themeLabel()}</strong></span>
          </div>
        `
      : "";
    const availablePages = this._availablePages();
    // Policy is a long live editor. Restoring the outer document position on
    // every Home Assistant update fights an active scroll gesture.
    const preservedScrollPositions = this._page === "policy"
      ? []
      : this._captureScrollPositions();
    const minimalistHeader = this._theme === "minimalist";
    const heroMarkup = minimalistHeader
      ? `
        <header class="hero">
          <div class="hero__copy">
            <div class="hero__title-row">
              <span class="hero__brand-mark" aria-hidden="true">H</span>
              <h1>HEROS</h1>
              ${this._showVersionNumbers ? `<div class="hero__badge">v${HEROS_PANEL_BUILD}</div>` : ""}
              <span class="hero__separator" aria-hidden="true">|</span>
              <p>Home Energy Reporting &amp; Optimisation System</p>
              <div class="hero__connection-status is-${connectionStatus.key}" role="status" aria-live="polite" title="${this._escapeHtml(connectionStatus.detail)}"><span class="hero__connection-dot" aria-hidden="true"></span><span>${this._escapeHtml(connectionStatus.label)}</span></div>
            </div>
          </div>
        </header>
      `
      : `
        <header class="hero">
          <div class="hero__copy">
            <div class="hero__title-row">
              <h1>${title}</h1>
              ${this._showVersionNumbers ? `<div class="hero__badge">v${HEROS_PANEL_BUILD}</div>` : ""}
              <div class="hero__connection-status is-${connectionStatus.key}" role="status" aria-live="polite" title="${this._escapeHtml(connectionStatus.detail)}"><span class="hero__connection-dot" aria-hidden="true"></span><span>${this._escapeHtml(connectionStatus.label)}</span></div>
            </div>
            <p>${subtitle}</p>
          </div>
        </header>
      `;
    const statusMarkup = minimalistHeader
      ? `
        <section class="status status--minimalist-selection" aria-label="Battery selection">
          ${this._page === "pricing" ? "" : this._renderSharedBatterySelector()}
        </section>
      `
      : `
        <section class="status">
          <div class="status__row">
            ${this._page === "pricing" ? "" : this._renderSharedBatterySelector()}
            <div class="status__banner is-${connectionStatus.key}" title="${this._escapeHtml(connectionStatus.detail)}">${this._escapeHtml(connectionLabel)}</div>
          </div>
          ${statusMeta}
          ${this._page === "forecast_setup" && this._batteryProviderKey(this._config?.battery_provider) === "foxess_v2" ? this._renderFoxessSetupDisplayControls() : ""}
        </section>
      `;

    let shell = this.shadowRoot.querySelector(".panel.shell");
    if (!shell) {
      // Keep stylesheets attached across hass updates and narrow-mode changes.
      this.shadowRoot.innerHTML = `
        <style>.panel.shell[data-styles-pending] { display: none !important; }</style>
        <section class="panel shell" data-styles-pending></section>
      `;
      shell = this.shadowRoot.querySelector(".panel.shell");
      const stylesheets = [
        `/local/community/heros/heros-panel.css?v=${HEROS_PANEL_BUILD}&layout=10`,
        `/local/community/heros/heros-minimalist.css?v=${HEROS_PANEL_BUILD}&layout=1`,
        `/local/community/heros/heros-cyberpunk.css?v=${HEROS_PANEL_BUILD}&layout=1`,
      ];
      Promise.all(stylesheets.map((href) => new Promise((resolve, reject) => {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        link.addEventListener("load", resolve, { once: true });
        link.addEventListener("error", reject, { once: true });
        this.shadowRoot.insertBefore(link, shell);
      }))).then(() => shell.removeAttribute("data-styles-pending")).catch(() => {
        const status = document.createElement("p");
        status.setAttribute("role", "alert");
        status.textContent = "HEROS styles could not load. Reload this page to try again.";
        this.shadowRoot.append(status);
      });
    }
    shell.className = `panel shell theme-${this._theme}`;
    shell.dataset.theme = this._theme;
    shell.style.cssText = this._themeStyleVars();
    shell.innerHTML = `
        ${heroMarkup}

        <nav class="panel-nav" aria-label="HEROS (Home Energy Reporting & Optimisation System) sections">
          ${availablePages.map((page) => `
              <a
                class="panel-nav__item ${page.value === this._page ? "is-active" : ""}"
                data-page="${page.value}"
                href="${this._pageHref(page.value)}"
              >
                <span class="panel-nav__icon">${page.icon}</span>
                <span>${page.label}</span>
              </a>
          `).join("")}
        </nav>

        ${statusMarkup}

        ${this._pageContent()}
    `;

    try {
      this._restorePreservedEmbeddedCards(preservedEmbeddedCards);
      this._mountEmbeddedCards();
    } finally {
      this._bindInteractiveControls();
      this._restoreScrollPositions(preservedScrollPositions);
      requestAnimationFrame(() => this._restoreScrollPositions(preservedScrollPositions));
    }
  }

  _captureScrollPositions() {
    const positions = [];
    const seen = new Set();
    let node = this;
    while (node) {
      if (!seen.has(node) && node.scrollHeight > node.clientHeight + 1) {
        positions.push({ node, top: node.scrollTop, left: node.scrollLeft });
        seen.add(node);
      }
      node = node.parentElement || node.getRootNode?.().host || null;
    }
    const root = document.scrollingElement;
    if (root && !seen.has(root)) positions.push({ node: root, top: root.scrollTop, left: root.scrollLeft });
    return positions;
  }

  _restoreScrollPositions(positions) {
    for (const entry of positions || []) {
      if (!entry.node || !entry.node.isConnected) continue;
      entry.node.scrollTop = entry.top;
      entry.node.scrollLeft = entry.left;
    }
  }

  _preserveEmbeddedCardsForRender() {
    if (!this.shadowRoot || !["policy", "report", "debug"].includes(this._page)) {
      return null;
    }
    const selectors = this._page === "policy"
      ? ['[data-embedded="battery-policy"]', '[data-embedded="feedin-policy"]']
      : this._page === "report"
        ? ['[data-embedded="report"]']
        : ['[data-embedded="debug"]'];
    const preserved = [];
    selectors.forEach((selector) => {
      const host = this.shadowRoot.querySelector(selector);
      const element = host?.firstElementChild || null;
      if (host && element) {
        preserved.push({ selector, element });
      }
    });
    return preserved.length ? preserved : null;
  }

  _restorePreservedEmbeddedCards(preserved) {
    if (!this.shadowRoot || !Array.isArray(preserved) || !preserved.length) {
      return false;
    }
    preserved.forEach(({ selector, element }) => {
      const host = this.shadowRoot.querySelector(selector);
      if (!host || !element) {
        return;
      }
      host.textContent = "";
      host.appendChild(element);
    });
    return true;
  }

  _renderFoxessSetupDisplayControls() {
    const display = this._foxessSetupDisplay || { sensor: true, provider: true };
    return `<div class="status__meta foxess-setup-display-controls" role="group" aria-label="Setup display options">
      <label><input type="checkbox" data-foxess-display-toggle="sensor" ${display.sensor ? "checked" : ""}> Show Sensor names</label>
      <label><input type="checkbox" data-foxess-display-toggle="provider" ${display.provider ? "checked" : ""}> Provider Mapping</label>
    </div>`;
  }

  _bindInteractiveControls() {
    if (!this.shadowRoot) {
      return;
    }
    this.shadowRoot.querySelectorAll("[data-foxess-display-toggle]").forEach((field) => {
      const apply = (event) => {
        event.preventDefault();
        event.stopPropagation();
        const key = field.dataset.foxessDisplayToggle;
        const next = { ...this._foxessSetupDisplay, [key]: Boolean(field.checked) };
        if (!next.sensor && !next.provider) {
          field.checked = true;
          return;
        }
        this._saveFoxessSetupDisplay(next);
        this._render();
      };
      field.addEventListener("change", apply);
      field.addEventListener("click", (event) => event.stopPropagation());
    });

    this.shadowRoot.querySelectorAll("select, [data-pricing-group-field], [data-pricing-rule-field], [data-pricing-rule-day], [data-pricing-field], [data-pricing-holiday-field], [data-policy-charge-field], [data-policy-charge-row-field], [data-policy-charge-row-day], [data-custom-buy-description-input], [data-archive-scope], [data-archive-start], [data-archive-end], [data-roi-repayment-recurring]").forEach((field) => {
      if (field.__herosNativeInputStopBound) {
        return;
      }
      field.__herosNativeInputStopBound = true;
      ["pointerdown", "mousedown", "mouseup", "click"].forEach((eventName) => {
        field.addEventListener(eventName, (event) => {
          event.stopPropagation();
        });
      });
    });

    this.shadowRoot.querySelectorAll("[data-archive-scope], [data-archive-start], [data-archive-end]").forEach((field) => {
      if (field.__herosArchiveDraftBound) return;
      field.__herosArchiveDraftBound = true;
      const isDatePicker = field.dataset.archiveStart !== undefined || field.dataset.archiveEnd !== undefined;
      const syncArchiveDraft = () => {
        this._captureArchiveDateDraft(field);
        if (!isDatePicker) return;
        const display = this.shadowRoot.querySelector(field.dataset.archiveStart !== undefined ? "[data-archive-start-display]" : "[data-archive-end-display]");
        if (display) display.value = field.value;
        this._holdArchiveDatePickerWindow(30000);
      };
      if (isDatePicker) {
        field.addEventListener("pointerdown", () => this._holdArchiveDatePickerWindow(30000));
        field.addEventListener("focus", () => this._holdArchiveDatePickerWindow(30000));
        field.addEventListener("blur", syncArchiveDraft);
      }
      field.addEventListener("input", syncArchiveDraft);
      field.addEventListener("change", syncArchiveDraft);
    });

    if (!this._criticalPressHandlersBound) {
      this._criticalPressHandlersBound = true;
      const handleCriticalActivation = async (event) => {
        const path = event.composedPath?.() || [];
      if (this._roiSaveInFlight) return;
        const returnToBuyRates = path.find((node) => node?.dataset?.returnToBuyRates !== undefined);
        if (returnToBuyRates) {
          event.preventDefault(); event.stopPropagation();
          const pending = this._takePendingBuyDescription();
          if (pending) this._pricingUiRuleDrafts = { ...(this._pricingUiRuleDrafts || {}), buy: { ...this._pricingUiRuleDefaults("buy"), ...(this._pricingUiRuleDrafts?.buy || {}), label: pending } };
          this._pricingRecordEditorMode = "buy";
          this._pricingGroupEditorOpen = true;
          this._setPricingEditorUrl("buy");
          this._setPage("pricing");
          return true;
        }
        const customAdd = path.find((node) => node?.dataset?.customBuyDescriptionAdd !== undefined);
      if (customAdd) { const input = this.shadowRoot.querySelector("[data-custom-buy-description-input]"); const value = String(input?.value || "").trim(); if (value) { this._saveCustomBuyDescriptions([...this._customBuyDescriptions(), value]); this._setPendingBuyDescription(value); input.value = ""; this._render(); } return true; }
      const customEdit = path.find((node) => node?.dataset?.customBuyDescriptionEdit !== undefined);
      if (customEdit) { const oldValue = customEdit.dataset.customBuyDescriptionEdit; const nextValue = window.prompt("Modify custom description", oldValue); if (nextValue && nextValue.trim()) { this._saveCustomBuyDescriptions(this._customBuyDescriptions().map((item) => item === oldValue ? nextValue.trim() : item)); this._render(); } return true; }
      const customDelete = path.find((node) => node?.dataset?.customBuyDescriptionDelete !== undefined);
      if (customDelete) { const value = String(customDelete.dataset.customBuyDescriptionDelete || "").trim(); if (value && window.confirm(`Delete custom Buy description "${value}"?`)) { this._saveCustomBuyDescriptions(this._customBuyDescriptions().filter((item) => item !== value)); this._render(); } return true; }
      const archiveCancel = path.find((node) => node?.dataset?.archiveCancel !== undefined);
      if (archiveCancel) {
        event.preventDefault(); event.stopPropagation();
        const status = this.shadowRoot.querySelector("[data-archive-status]");
        if (status) status.textContent = "Cancelling after the current request...";
        try {
          const state = this._settingsTargetState()?.attributes?.history?.archive_state || {};
          await this._hass.callService("heros", "cancel_report_history", {
            entry_id: this._entryId(), job_id: String(state.job_id || ""),
          });
        } catch (error) {
          if (status) status.textContent = String(error?.message || error || "Cancellation failed");
        }
        return true;
      }
      const archiveDownload = path.find((node) => node?.dataset?.archiveDownload !== undefined);
      const archiveRefreshMissing = path.find((node) => node?.dataset?.archiveRefreshMissing !== undefined);
      const archiveMonthlyRefresh = path.find((node) => node?.dataset?.archiveMonthlyRefresh !== undefined);
      if (archiveDownload || archiveRefreshMissing || archiveMonthlyRefresh) {
        event.preventDefault(); event.stopPropagation();
        const status = this.shadowRoot.querySelector("[data-archive-status]");
        const scopeKey = String(this.shadowRoot.querySelector("[data-archive-scope]")?.value || "all");
        const formatDate = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
        let start = String(this.shadowRoot.querySelector("[data-archive-start]")?.value || "");
        let end = String(this.shadowRoot.querySelector("[data-archive-end]")?.value || "");
        let force = Boolean(archiveRefreshMissing);
        if (archiveMonthlyRefresh) {
          const currentMonth = new Date(); currentMonth.setDate(1);
          const previousEnd = new Date(currentMonth); previousEnd.setDate(0);
          const previousStart = new Date(previousEnd); previousStart.setDate(1); previousStart.setMonth(previousStart.getMonth() - 1);
          start = formatDate(previousStart); end = formatDate(previousEnd); force = true;
        }
        const statusBar = this.shadowRoot.querySelector("[data-archive-statusbar]");
        const setArchiveStatus = (message, state) => { if (status) status.textContent = message; if (statusBar) { statusBar.dataset.state = state; statusBar.querySelector("[data-archive-status]")?.replaceChildren(document.createTextNode(message)); } };
        if (this._archiveDownloadInFlight) { setArchiveStatus("Archive download already in progress; please wait for it to finish.", "running"); return true; }
        if (!start || !end) { setArchiveStatus("Choose a start and end date first.", "error"); return true; }
        const action = archiveMonthlyRefresh ? "refresh_previous_2_months" : force ? "refresh_range" : "download_missing";
        this._archiveDownloadInFlight = { scopeKey, start, end, force, action };
        setArchiveStatus(`Starting archive download: ${start} to ${end}...`, "running");
        try {
          await this._hass.callService("heros", "ensure_report_history", { entry_id: this._entryId(), scope_key: scopeKey, start_date: start, end_date: end, force, action });
          this._archiveDownloadInFlight = null;
          this._render();
        } catch (error) {
          this._archiveDownloadInFlight = null;
          setArchiveStatus(String(error?.message || error || "Archive download failed"), "error");
        }
        return true;
      }
      const pricingUiAddGroup = path.find((node) => node?.dataset?.pricingUiAddGroup !== undefined);
        if (pricingUiAddGroup) {
          event.preventDefault();
          event.stopPropagation();
          this._handlePricingUiAddGroup();
          return true;
        }
        const pricingUiUpdateGroup = path.find((node) => node?.dataset?.pricingUiUpdateGroup !== undefined);
        if (pricingUiUpdateGroup) {
          event.preventDefault();
          event.stopPropagation();
          this._handlePricingUiUpdateGroup();
          return true;
        }
        const pricingUiModifyGroup = path.find((node) => node?.dataset?.pricingUiModifyGroup !== undefined);
        if (pricingUiModifyGroup) {
          event.preventDefault();
          event.stopPropagation();
          this._handlePricingUiModifyGroup(pricingUiModifyGroup.dataset.pricingUiModifyGroup || "");
          return true;
        }
        const pricingUiCancelGroup = path.find((node) => node?.dataset?.pricingUiCancelGroup !== undefined);
        if (pricingUiCancelGroup) {
          event.preventDefault();
          event.stopPropagation();
          this._handlePricingUiCancelGroupEdit();
          return true;
        }
        const pricingUiStartRecord = path.find((node) => node?.dataset?.pricingUiStartRecord);
        if (pricingUiStartRecord) {
          event.preventDefault();
          event.stopPropagation();
          this._handlePricingUiStartRecord(pricingUiStartRecord.dataset.pricingUiStartRecord || "buy");
          return true;
        }
        const pricingUiCancelRecord = path.find((node) => node?.dataset?.pricingUiCancelRecord !== undefined);
        if (pricingUiCancelRecord) {
          event.preventDefault();
          event.stopPropagation();
          this._handlePricingUiCancelRecord();
          return true;
        }
        const pricingUiAddRule = path.find((node) => node?.dataset?.pricingUiAddRule !== undefined);
        if (pricingUiAddRule) {
          event.preventDefault();
          event.stopPropagation();
          this._handlePricingUiAddRule(pricingUiAddRule.dataset.pricingUiAddRule || "buy");
          return true;
        }
        const policyChargeToggleNow = path.find((node) => node?.dataset?.policyChargeToggleNow !== undefined);
        if (policyChargeToggleNow) {
          event.preventDefault();
          event.stopPropagation();
          this._handlePolicyChargeToggleNow();
          return true;
        }
        const policyChargeStopNow = path.find((node) => node?.dataset?.policyChargeStopNow !== undefined);
        if (policyChargeStopNow) {
          event.preventDefault();
          event.stopPropagation();
          this._handlePolicyChargeStopNow();
          return true;
        }
        const policyChargeStartRow = path.find((node) => node?.dataset?.policyChargeStartRow !== undefined);
        if (policyChargeStartRow) {
          event.preventDefault();
          event.stopPropagation();
          this._handlePolicyChargeStartRow();
          return true;
        }
        const policyChargeSaveRow = path.find((node) => node?.dataset?.policyChargeSaveRow !== undefined);
        if (policyChargeSaveRow) {
          event.preventDefault();
          event.stopPropagation();
          this._handlePolicyChargeSaveRow();
          return true;
        }
        const policyChargeCancelRow = path.find((node) => node?.dataset?.policyChargeCancelRow !== undefined);
        if (policyChargeCancelRow) {
          event.preventDefault();
          event.stopPropagation();
          this._handlePolicyChargeCancelRow();
          return true;
        }
        const policyChargeSave = path.find((node) => node?.dataset?.policyChargeSave !== undefined);
        if (policyChargeSave) {
          event.preventDefault();
          event.stopPropagation();
          this._handlePolicyChargeSave();
          return true;
        }
        const policyChargeCancel = path.find((node) => node?.dataset?.policyChargeCancel !== undefined);
        if (policyChargeCancel) {
          event.preventDefault();
          event.stopPropagation();
          this._handlePolicyChargeCancel();
          return true;
        }
        const pageButton = path.find((node) => node?.dataset?.page);
        if (pageButton && !pageButton.disabled) {
          event.preventDefault();
          event.stopPropagation();
          this._setPage(pageButton.dataset.page);
          return true;
        }
        const setupToggle = path.find((node) => node?.dataset?.setupToggle !== undefined);
        if (setupToggle) {
          event.preventDefault();
          event.stopPropagation();
          const target = setupToggle.dataset.setupToggle || "";
          if (target === "forecast") {
            this._forecastSetupExpanded = !this._forecastSetupExpanded;
          } else if (target === "battery") {
            this._batterySetupExpanded = !this._batterySetupExpanded;
          }
          this._render();
          return true;
        }
        const forecastSave = path.find((node) => node?.dataset?.forecastSave !== undefined);
        if (forecastSave) {
          event.preventDefault();
          event.stopPropagation();
          this._saveForecastSetup();
          return true;
        }
        const batterySave = path.find((node) => node?.dataset?.batterySave !== undefined);
        if (batterySave) {
          event.preventDefault();
          event.stopPropagation();
          this._saveBatterySetup();
          return true;
        }
        const forecastOption = path.find((node) => node?.dataset?.forecastFieldOption !== undefined);
        if (forecastOption) {
          event.preventDefault();
          event.stopPropagation();
          if (event.type !== "click") {
            this._holdForecastWindow();
            return true;
          }
          this._saveForecastField(
            forecastOption.dataset.forecastFieldOption,
            forecastOption.dataset.forecastFieldValue || "",
          );
          return true;
        }
        const batteryOption = path.find((node) => node?.dataset?.batteryFieldOption !== undefined);
        if (batteryOption) {
          event.preventDefault();
          event.stopPropagation();
          this._saveBatteryField(
            batteryOption.dataset.batteryFieldOption,
            batteryOption.dataset.batteryFieldValue || "",
          );
          return true;
        }
        const forecastToggle = path.find((node) => node?.dataset?.forecastFieldToggle !== undefined);
        if (forecastToggle) {
          event.preventDefault();
          event.stopPropagation();
          if (event.type !== "click") {
            this._holdForecastWindow();
            return true;
          }
          const key = forecastToggle.dataset.forecastFieldToggle || "";
          if (this._forecastSelectorOpenKey === key) {
            this._closeForecastSelector();
          } else {
            this._openForecastSelector(key);
          }
          return true;
        }
        const batteryToggle = path.find((node) => node?.dataset?.batteryFieldToggle !== undefined);
        if (batteryToggle) {
          event.preventDefault();
          event.stopPropagation();
          const key = batteryToggle.dataset.batteryFieldToggle || "";
          if (this._batterySelectorOpenKey === key) {
            this._batterySelectorOpenKey = "";
          } else {
            this._batterySelectorOpenKey = key;
          }
          this._render();
          return true;
        }
        return false;
      };
      ["pointerdown", "mousedown", "click"].forEach((eventName) => {
        this.shadowRoot.addEventListener(eventName, handleCriticalActivation, true);
      });
    }

    this.shadowRoot.querySelectorAll('[data-theme]').forEach((button) => {
      button.onclick = (event) => {
        event.preventDefault();
        this._setTheme(button.dataset.theme);
      };
    });

    this.shadowRoot.querySelectorAll('[data-page]').forEach((button) => {
      button.onclick = (event) => {
        if (button.disabled) {
          return;
        }
        event.preventDefault();
        this._setPage(button.dataset.page);
      };
    });

    this.shadowRoot.querySelectorAll('[data-report-view]').forEach((button) => {
      button.onclick = (event) => {
        event.preventDefault();
        event.stopPropagation();
        const view = String(button.dataset.reportView || "").trim();
        if (!view) return;
        const reportHost = this.shadowRoot.querySelector('[data-embedded="report"]');
        const reportCard = reportHost?.firstElementChild;
        const reportButton = reportCard?.shadowRoot?.querySelector(`[data-view="${CSS.escape(view)}"]`);
        if (reportButton) {
          reportButton.click();
          reportCard.scrollIntoView?.({ block: "start", behavior: "smooth" });
        }
      };
    });

    this.shadowRoot.querySelectorAll('[data-settings-focus]').forEach((button) => {
      button.onclick = (event) => {
        event.preventDefault();
        this._saveSettingsFocus(button.dataset.settingsFocus || "entities");
        this._render();
      };
    });

    this.shadowRoot.querySelectorAll('[data-forecast-field]').forEach((field) => {
      field.onchange = (event) => {
        event.preventDefault();
        this._holdForecastWindow(5000);
        this._saveForecastDraftFromInputs();
      };
    });

    this.shadowRoot.querySelectorAll('[data-forecast-save]').forEach((button) => {
      button.onclick = (event) => {
        event.preventDefault();
        this._saveForecastSetup();
      };
    });

    this.shadowRoot.querySelectorAll('[data-overview-report-toggle]').forEach((button) => {
      button.onclick = (event) => { event.preventDefault(); event.stopPropagation(); this._setOverviewReportEnabled(!this._overviewReportEnabled()); };
    });
    this.shadowRoot.querySelectorAll('[data-overview-layout-save]').forEach((button) => {
      button.onclick = (event) => {
        event.preventDefault();
        const layout = this._overviewLayoutDefaults().map((item) => {
          const field = this.shadowRoot.querySelector(`[data-overview-order="${item.key}"]`);
          return { ...item, order: Math.max(1, Number(field?.value) || item.order) };
        });
        this._saveOverviewLayout(layout);
        this._render();
      };
    });
    this.shadowRoot.querySelectorAll('[data-debug-toggle-button]').forEach((button) => {
      button.onclick = (event) => {
        event.preventDefault();
        event.stopPropagation();
        this._setDebugEnabled(!this._debugEnabled);
      };
    });

    this.shadowRoot.querySelectorAll('[data-show-versions-toggle-button]').forEach((button) => {
      button.onclick = (event) => {
        event.preventDefault();
        event.stopPropagation();
        this._setShowVersionNumbers(!this._showVersionNumbers);
      };
    });
    this.shadowRoot.querySelectorAll('[data-pricing-type-toggle]').forEach((button) => {
      button.onclick = (event) => {
        event.preventDefault();
        event.stopPropagation();
        this._pricingTypeSelectorOpen = !this._pricingTypeSelectorOpen;
        this._holdRenderWindow(10000);
        this._render();
      };
    });

    this.shadowRoot.querySelectorAll('[data-pricing-type-option]').forEach((button) => {
      button.onclick = (event) => {
        event.preventDefault();
        event.stopPropagation();
        this._pricingTypeSelectorOpen = false;
        this._savePricingGroupDraftType(button.dataset.pricingTypeOption);
        this._holdRenderWindow(10000);
        this._render();
      };
    });

    this.shadowRoot.querySelectorAll('[data-pricing-action-link]').forEach((link) => {
      if (link.__herosPricingActionRefreshBound) {
        return;
      }
      link.__herosPricingActionRefreshBound = true;
      ["pointerdown", "mousedown", "click"].forEach((eventName) => {
        link.addEventListener(eventName, () => {
          this._refreshPricingActionLink(link);
        });
      });
    });

    this.shadowRoot.querySelectorAll('[data-pricing-ui-start-group]').forEach((button) => {
      button.onclick = (event) => {
        event.preventDefault();
        event.stopPropagation();
        this._handlePricingUiStartGroup();
      };
    });

    this.shadowRoot.querySelectorAll('[data-pricing-ui-update-group]').forEach((button) => {
      button.onclick = (event) => {
        event.preventDefault();
        event.stopPropagation();
        this._handlePricingUiUpdateGroup();
      };
    });

    this.shadowRoot.querySelectorAll('[data-pricing-ui-start-record]').forEach((button) => {
      button.onclick = (event) => {
        event.preventDefault();
        event.stopPropagation();
        this._handlePricingUiStartRecord(button.dataset.pricingUiStartRecord || "buy");
      };
    });

    this.shadowRoot.querySelectorAll('[data-pricing-ui-select-group]').forEach((button) => {
      button.onclick = (event) => {
        event.preventDefault();
        event.stopPropagation();
        this._handlePricingUiSelectGroup(button.dataset.pricingUiSelectGroup);
      };
    });

    this.shadowRoot.querySelectorAll('[data-pricing-ui-delete-group]').forEach((button) => {
      button.onclick = (event) => {
        event.preventDefault();
        event.stopPropagation();
        this._handlePricingUiDeleteGroup(button.dataset.pricingUiDeleteGroup);
      };
    });

    this.shadowRoot.querySelectorAll('[data-pricing-ui-add-rule]').forEach((button) => {
      button.onclick = (event) => {
        event.preventDefault();
        event.stopPropagation();
        this._handlePricingUiAddRule(button.dataset.pricingUiAddRule || "buy");
      };
    });

    this.shadowRoot.querySelectorAll('[data-pricing-ui-delete-rule]').forEach((button) => {
      button.onclick = (event) => {
        event.preventDefault();
        event.stopPropagation();
        this._handlePricingUiDeleteRule(button.dataset.pricingUiDeleteRule);
      };
    });

    this.shadowRoot.querySelectorAll('[data-pricing-ui-modify-rule]').forEach((button) => {
      button.onclick = (event) => {
        event.preventDefault();
        event.stopPropagation();
        this._handlePricingUiModifyRule(button.dataset.pricingUiModifyRule);
      };
    });

    this.shadowRoot.querySelectorAll('[data-policy-charge-modify-row]').forEach((button) => {
      button.onclick = (event) => {
        event.preventDefault();
        event.stopPropagation();
        this._handlePolicyChargeModifyRow(button.dataset.policyChargeModifyRow);
      };
    });

    this.shadowRoot.querySelectorAll('[data-policy-charge-delete-row]').forEach((button) => {
      button.onclick = (event) => {
        event.preventDefault();
        event.stopPropagation();
        this._handlePolicyChargeDeleteRow(button.dataset.policyChargeDeleteRow);
      };
    });

    if (this._delegatedHandlersBound) {
      return;
    }

    this._delegatedHandlersBound = true;

    this.shadowRoot.addEventListener("change", async (event) => {
      const target = event.target;
      if (target?.dataset?.pricingField !== undefined || target?.dataset?.pricingHolidayField !== undefined) {
        this._savePricingDraft(this._syncPricingDraftFromInputs());
        this._holdRenderWindow(1200);
        return;
      }
      if (target?.dataset?.pricingGroupField !== undefined) {
        this._syncPricingUiGroupDraft();
        if (target.dataset.pricingGroupField === "pricing_type") {
          this._pricingUiGroupDraft = {
            ...(this._pricingUiGroupDraft || {}),
            pricing_type: String(target.value || "fixed").toLowerCase() === "dynamic" ? "dynamic" : "fixed",
          };
        }
        this._updatePricingActionLinks();
        if (target.dataset.pricingGroupField === "pricing_type") {
          this._holdRenderWindow(1200);
          this._render();
        } else {
          this._schedulePricingAutoCommit();
        }
        return;
      }
      if (this._handlePurchaseTariffOther(target)) {
        return;
      }
      if (target?.dataset?.pricingRuleField !== undefined || target?.dataset?.pricingRuleDay !== undefined) {
        const recordType = target?.dataset?.pricingRecordType || "";
        this._syncPricingUiRuleDraft(recordType);
        this._updatePricingActionLinks();
        this._schedulePricingAutoCommit(recordType);
        return;
      }
      if (target?.dataset?.policyChargeField !== undefined) {
        const model = this._readPolicyChargeForm();
        model.warning = "";
        model.updated_at = new Date().toISOString();
        this._policyChargeUiDirty = true;
        this._savePolicyChargeUi(model);
        if (target.type === "checkbox") {
          this._holdRenderWindow(1200);
          this._render();
          return;
        }
        return;
      }
      if (target?.dataset?.policyChargeRowField !== undefined || target?.dataset?.policyChargeRowDay !== undefined) {
        this._policyChargeDraft = this._readPolicyChargeRowForm();
        return;
      }
      if (this._isPricingInteractionTarget(target)) {
        this._holdRenderWindow(2500);
        return;
      }

    });

    const handlePressActivation = (event) => {
      const path = event.composedPath?.() || [];
      if (this._roiSaveInFlight) return;
      const pricingUiStartGroup = path.find((node) => node?.dataset?.pricingUiStartGroup !== undefined);
      if (pricingUiStartGroup) {
        event.preventDefault();
        event.stopPropagation();
        this._handlePricingUiStartGroup();
        return true;
      }
      const pricingUiAddGroup = path.find((node) => node?.dataset?.pricingUiAddGroup !== undefined);
      if (pricingUiAddGroup) {
        event.preventDefault();
        event.stopPropagation();
        this._handlePricingUiAddGroup();
        return true;
      }
      const pricingUiUpdateGroup = path.find((node) => node?.dataset?.pricingUiUpdateGroup !== undefined);
      if (pricingUiUpdateGroup) {
        event.preventDefault();
        event.stopPropagation();
        this._handlePricingUiUpdateGroup();
        return true;
      }
      const pricingUiAddRule = path.find((node) => node?.dataset?.pricingUiAddRule !== undefined);
      if (pricingUiAddRule) {
        event.preventDefault();
        event.stopPropagation();
        this._handlePricingUiAddRule(pricingUiAddRule.dataset.pricingUiAddRule || "buy");
        return true;
      }
      const pricingUiStartRecord = path.find((node) => node?.dataset?.pricingUiStartRecord !== undefined);
      if (pricingUiStartRecord) {
        event.preventDefault();
        event.stopPropagation();
        this._handlePricingUiStartRecord(pricingUiStartRecord.dataset.pricingUiStartRecord || "buy");
        return true;
      }
      const pricingUiCancelRecord = path.find((node) => node?.dataset?.pricingUiCancelRecord !== undefined);
      if (pricingUiCancelRecord) {
        event.preventDefault();
        event.stopPropagation();
        this._handlePricingUiCancelRecord();
        return true;
      }
      const pricingUiCancelGroup = path.find((node) => node?.dataset?.pricingUiCancelGroup !== undefined);
      if (pricingUiCancelGroup) {
        event.preventDefault();
        event.stopPropagation();
        this._handlePricingUiCancelGroupEdit();
        return true;
      }
      const pricingUiModifyGroup = path.find((node) => node?.dataset?.pricingUiModifyGroup !== undefined);
      if (pricingUiModifyGroup) {
        event.preventDefault();
        event.stopPropagation();
        this._handlePricingUiModifyGroup(pricingUiModifyGroup.dataset.pricingUiModifyGroup || "");
        return true;
      }
      const pricingUiSelectGroup = path.find((node) => node?.dataset?.pricingUiSelectGroup);
      if (pricingUiSelectGroup) {
        event.preventDefault();
        event.stopPropagation();
        this._handlePricingUiSelectGroup(pricingUiSelectGroup.dataset.pricingUiSelectGroup);
        return true;
      }
      const pageButton = path.find((node) => node?.dataset?.page);
      if (pageButton && !pageButton.disabled) {
        event.preventDefault();
        event.stopPropagation();
        this._setPage(pageButton.dataset.page);
        return true;
      }
      return false;
    };

    this.shadowRoot.addEventListener("mousedown", (event) => {
      if (handlePressActivation(event)) {
        return;
      }
      const path = event.composedPath?.() || [];
      if (this._roiSaveInFlight) return;
      if (path.some((node) => this._isForecastInteractionTarget(node))) {
        this._holdForecastWindow();
        return;
      }
      if (path.some((node) => node?.classList?.contains?.("pricing-group-card"))) {
        return;
      }
      if (path.some((node) => node?.dataset?.sharedSettingsTargetToggle || node?.dataset?.sharedSettingsTargetOption)) {
        this._holdBatterySelectorWindow();
      }
      if (path.some((node) => node?.dataset?.pricingTypeToggle || node?.dataset?.pricingTypeOption || node?.dataset?.pricingGroupToggle || node?.dataset?.pricingUiSelectGroup)) {
        this._holdRenderWindow(8000);
      }
      if (path.some((node) => this._isPricingInteractionTarget(node))) {
        return;
      }
    }, true);

    this.shadowRoot.addEventListener("pointerdown", (event) => {
      const path = event.composedPath?.() || [];
      if (this._roiSaveInFlight) return;
      handlePressActivation(event);
    }, true);

    this.shadowRoot.addEventListener("focusin", (event) => {
      if (event.target?.closest?.(".roi-settings-card")) {
        this._holdRenderWindow(10000);
        return;
      }
      if (event.target?.closest?.(".pricing-group-card") || this._isPricingInteractionTarget(event.target)) {
        return;
      }
      if (event.target?.dataset?.forecastField !== undefined) {
        this._holdForecastWindow();
        return;
      }
      if (event.target?.dataset?.sharedSettingsTargetToggle || event.target?.dataset?.sharedSettingsTargetOption || this._isPricingInteractionTarget(event.target)) {
        if (event.target?.dataset?.sharedSettingsTargetToggle || event.target?.dataset?.sharedSettingsTargetOption) {
          this._holdBatterySelectorWindow();
          return;
        }
        this._holdRenderWindow(1800);
      }
    });

    this.shadowRoot.addEventListener("focusout", (event) => {
      if (event.target?.closest?.(".roi-settings-card")) {
        this._renderHoldUntil = Math.max(this._renderHoldUntil, Date.now() + 400);
        this._queueDeferredRender();
        return;
      }
      if (this._isPricingInteractionTarget(event.target)) {
        this._renderHoldUntil = Math.max(this._renderHoldUntil, Date.now() + 400);
        this._queueDeferredRender();
        return;
      }
      if (event.target?.dataset?.forecastField !== undefined) {
        this._renderHoldUntil = Math.max(this._renderHoldUntil, Date.now() + 400);
        this._queueDeferredRender();
      }
    });

    this.shadowRoot.addEventListener("input", (event) => {
      const target = event.target;
      if (!target?.closest?.(".roi-settings-card")) return;
      const status = target.closest(".roi-settings-section")?.querySelector(".roi-save-status");
      if (status) status.textContent = "Unsaved changes — select Save when ready.";
    });
    this.shadowRoot.addEventListener("change", (event) => {
      const target = event.target;
      if (!target?.closest?.(".roi-settings-card")) return;
      const status = target.closest(".roi-settings-section")?.querySelector(".roi-save-status");
      if (status) status.textContent = "Unsaved changes — select Save when ready.";
    });
    this.shadowRoot.addEventListener("click", async (event) => {
      const path = event.composedPath?.() || [];
      if (this._roiSaveInFlight) return;
      const startRepayment = path.find((node) => node?.dataset?.roiStartRepayment !== undefined); if (startRepayment) { event.preventDefault(); this.shadowRoot.querySelector("[data-roi-repayment-editor]")?.classList.toggle("is-hidden"); return; }
      const startVpp = path.find((node) => node?.dataset?.roiStartVpp !== undefined); if (startVpp) { event.preventDefault(); this.shadowRoot.querySelector("[data-vpp-editor]")?.classList.toggle("is-hidden"); return; }
      const editRepayment = path.find((node) => node?.dataset?.roiEditRepayment);
      if (editRepayment) {
        event.preventDefault();
        const entry = (this._roiSettingsData?.repayments || []).find((item) => String(item?.entry_id || "") === String(editRepayment.dataset.roiEditRepayment));
        if (!entry) return;
        this._editingRepaymentId = String(entry.entry_id);
        this.shadowRoot.querySelector("[data-roi-repayment-editor]")?.classList.remove("is-hidden");
        this.shadowRoot.querySelector("[data-roi-repayment-start]").value = this._normalizePricingDate(entry.effective_start_date);
        this.shadowRoot.querySelector("[data-roi-repayment-amount]").value = String(entry.amount ?? "");
        this.shadowRoot.querySelector("[data-roi-repayment-frequency]").value = String(entry.frequency || "weekly");
        this.shadowRoot.querySelector("[data-roi-repayment-description]").value = String(entry.description || "");
        this.shadowRoot.querySelector("[data-roi-repayment-end]").value = this._normalizePricingDate(entry.effective_end_date);
        this.shadowRoot.querySelector("[data-roi-repayment-recurring]").checked = entry.is_recurring !== false;
        this.shadowRoot.querySelector("[data-roi-repayment-notes]").value = String(entry.notes || "");
        this.shadowRoot.querySelector("[data-roi-save-repayment]").textContent = "Save repayment change";
        return;
      }
      const deleteRepayment = path.find((node) => node?.dataset?.roiDeleteRepayment);
      if (deleteRepayment) {
        event.preventDefault();
        if (!window.confirm("Delete this repayment change?")) return;
        await this._hass.callService("heros", "roi_remove_repayment", { entry_id: this._entryId(), repayment_id: deleteRepayment.dataset.roiDeleteRepayment });
        this._roiSettingsData = null;
        this._roiFileLoadKey = "";
        this._roiDraftDirty = false;
        this._roiSaveInFlight = false;
        this._roiForceRenderAfterLoad = true;
        this._render();
        // HA writes the JSON snapshot asynchronously; reload after the write settles,
        // then retry once so the deleted row cannot remain from a stale snapshot.
        setTimeout(() => { this._roiFileLoadKey = ""; this._roiForceRenderAfterLoad = true; this._ensureRoiSettingsLoaded(); }, 500);
        setTimeout(() => { this._roiFileLoadKey = ""; this._roiForceRenderAfterLoad = true; this._ensureRoiSettingsLoaded(); }, 1400);
        return;
      }
      const editVppRate = path.find((node) => node?.dataset?.vppEditRate);
      if (editVppRate) {
        event.preventDefault();
        const entry = (this._roiSettingsData?.vpp_rates || []).find((item) => String(item?.entry_id || "") === String(editVppRate.dataset.vppEditRate));
        if (!entry) return;
        this._editingVppRateId = String(entry.entry_id);
        this.shadowRoot.querySelector("[data-vpp-editor]")?.classList.remove("is-hidden");
        this.shadowRoot.querySelector("[data-vpp-provider]").value = String(entry.provider || "");
        this.shadowRoot.querySelector("[data-vpp-effective-date]").value = this._normalizePricingDate(entry.effective_start_date);
        this.shadowRoot.querySelector("[data-vpp-cents-per-kwh]").value = String(entry.cents_per_kwh ?? "");
        this.shadowRoot.querySelector("[data-vpp-save-rate]").textContent = "Save VPP rate change";
        return;
      }
      const deleteVppRate = path.find((node) => node?.dataset?.vppDeleteRate);
      if (deleteVppRate) {
        event.preventDefault();
        if (!window.confirm("Delete this VPP rate?")) return;
        await this._hass.callService("heros", "roi_remove_vpp_rate", { entry_id: this._entryId(), vpp_rate_id: deleteVppRate.dataset.vppDeleteRate });
        this._roiSettingsData = null;
        this._roiFileLoadKey = "";
        this._roiDraftDirty = false;
        this._roiSaveInFlight = false;
        this._roiForceRenderAfterLoad = true;
        this._render();
        // HA writes the JSON snapshot asynchronously; reload after the write settles,
        // then retry once so the deleted row cannot remain from a stale snapshot.
        setTimeout(() => { this._roiFileLoadKey = ""; this._roiForceRenderAfterLoad = true; this._ensureRoiSettingsLoaded(); }, 500);
        setTimeout(() => { this._roiFileLoadKey = ""; this._roiForceRenderAfterLoad = true; this._ensureRoiSettingsLoaded(); }, 1400);
        return;
      }      const startInstallation = path.find((node) => node?.dataset?.roiStartInstallation !== undefined);
      if (startInstallation) { event.preventDefault(); const editor = this.shadowRoot.querySelector("[data-roi-installation-editor]"); if (editor) editor.classList.toggle("is-hidden"); return; }
      const editInstallation = path.find((node) => node?.dataset?.roiEditInstallation);
      if (editInstallation) { event.preventDefault(); const entry = (this._roiSettingsData?.installation_costs || []).find((item) => String(item?.entry_id || "") === String(editInstallation.dataset.roiEditInstallation)); if (!entry) return; this._editingInstallationId = String(entry.entry_id); this.shadowRoot.querySelector("[data-roi-installation-editor]")?.classList.remove("is-hidden"); this.shadowRoot.querySelector("[data-roi-installation-date]").value = this._normalizePricingDate(entry.effective_start_date); this.shadowRoot.querySelector("[data-roi-installation-description]").value = String(entry.description || ""); this.shadowRoot.querySelector("[data-roi-installation-amount]").value = String(entry.amount ?? ""); this.shadowRoot.querySelector("[data-roi-save-installation]").textContent = "Save installation cost"; return; }
      const deleteInstallation = path.find((node) => node?.dataset?.roiDeleteInstallation);
      if (deleteInstallation) {
        event.preventDefault();
        if (!window.confirm("Delete this installation cost?")) return;
        await this._hass.callService("heros", "roi_remove_installation_cost", { entry_id: this._entryId(), installation_cost_id: deleteInstallation.dataset.roiDeleteInstallation });
        this._roiSettingsData = null;
        this._roiFileLoadKey = "";
        this._roiDraftDirty = false;
        this._roiSaveInFlight = false;
        this._roiForceRenderAfterLoad = true;
        this._render();
        // HA writes the JSON snapshot asynchronously; reload after the write settles,
        // then retry once so the deleted row cannot remain from a stale snapshot.
        setTimeout(() => { this._roiFileLoadKey = ""; this._roiForceRenderAfterLoad = true; this._ensureRoiSettingsLoaded(); }, 500);
        setTimeout(() => { this._roiFileLoadKey = ""; this._roiForceRenderAfterLoad = true; this._ensureRoiSettingsLoaded(); }, 1400);
        return;
      }
      const roiCancelInstallation = path.find((node) => node?.dataset?.roiCancelInstallation !== undefined);
      if (roiCancelInstallation) {
        event.preventDefault();
        event.stopPropagation();
        this._editingInstallationId = "";
        this.shadowRoot.querySelector("[data-roi-installation-editor]")?.classList.add("is-hidden");
        const status = this.shadowRoot.querySelector("[data-roi-cost-status]");
        if (status) status.textContent = "";
        return;
      }
      const roiSaveInstallation = path.find((node) => node?.dataset?.roiSaveInstallation !== undefined);
      if (roiSaveInstallation) { this._roiSaveInFlight = true; event.preventDefault(); event.stopPropagation(); const effectiveStartDate = String(this.shadowRoot.querySelector("[data-roi-installation-date]")?.value || ""); const description = String(this.shadowRoot.querySelector("[data-roi-installation-description]")?.value || "").trim(); const amountText = String(this.shadowRoot.querySelector("[data-roi-installation-amount]")?.value || "").trim(); const amount = Number(amountText); if (!effectiveStartDate || !description || !amountText || !Number.isFinite(amount) || amount < 0) { this._roiSaveInFlight = false; const status = this.shadowRoot.querySelector("[data-roi-cost-status]"); if (status) status.textContent = "Enter a date, description, and amount before saving."; return; } await this._hass.callService("heros", "roi_upsert_installation_cost", { entry_id: this._entryId(), effective_start_date: effectiveStartDate, installation_description: description, installation_amount: amount, installation_cost_id: this._editingInstallationId || undefined }); const status = this.shadowRoot.querySelector("[data-roi-cost-status]"); if (status) status.textContent = "Installation cost saved."; this._editingInstallationId = ""; roiSaveInstallation.textContent = "Save installation cost"; this.shadowRoot.querySelector("[data-roi-installation-editor]")?.classList.add("is-hidden"); this._roiFileLoadKey = ""; this._roiSaveInFlight = false; this._roiForceRenderAfterLoad = true; this._ensureRoiSettingsLoaded(); setTimeout(() => { this._roiFileLoadKey = ""; this._roiForceRenderAfterLoad = true; this._ensureRoiSettingsLoaded(); }, 250); return; }
      const roiCancelRepayment = path.find((node) => node?.dataset?.roiCancelRepayment !== undefined);
      if (roiCancelRepayment) { event.preventDefault(); event.stopPropagation(); this._editingRepaymentId = ""; this.shadowRoot.querySelector("[data-roi-repayment-editor]")?.classList.add("is-hidden"); return; }
      const roiSaveRepayment = path.find((node) => node?.dataset?.roiSaveRepayment !== undefined);
      if (roiSaveRepayment) {
        this._roiSaveInFlight = true;
        event.preventDefault();
        event.stopPropagation();
        const effectiveStartDate = String(this.shadowRoot.querySelector("[data-roi-repayment-start]")?.value || "");
        const amountText = String(this.shadowRoot.querySelector("[data-roi-repayment-amount]")?.value || "").trim();
        const amount = Number(amountText);
        const frequency = String(this.shadowRoot.querySelector("[data-roi-repayment-frequency]")?.value || "weekly");
        if (!effectiveStartDate || !amountText || !Number.isFinite(amount) || amount < 0) {
          this._roiSaveInFlight = false;
    this._roiForceRenderAfterLoad = false;
          const status = this.shadowRoot.querySelector("[data-roi-repayment-status]");
          if (status) status.textContent = "Enter a repayment amount before saving.";
          return;
        }
        const description = String(this.shadowRoot.querySelector("[data-roi-repayment-description]")?.value || "").trim();
        const effectiveEndDate = String(this.shadowRoot.querySelector("[data-roi-repayment-end]")?.value || "");
        const isRecurring = Boolean(this.shadowRoot.querySelector("[data-roi-repayment-recurring]")?.checked ?? true);
        const notes = String(this.shadowRoot.querySelector("[data-roi-repayment-notes]")?.value || "").trim();
        if (effectiveEndDate && effectiveEndDate < effectiveStartDate) { this._roiSaveInFlight = false; const status = this.shadowRoot.querySelector("[data-roi-repayment-status]"); if (status) status.textContent = "End Date must be on or after Start Date."; return; }
        try {
          await this._hass.callService("heros", "roi_upsert_repayment", { entry_id: this._entryId(), effective_start_date: effectiveStartDate, effective_end_date: effectiveEndDate || undefined, description, repayment_amount: amount, repayment_frequency: frequency, repayment_period: frequency, is_recurring: isRecurring, notes, repayment_id: this._editingRepaymentId || undefined });
        } catch (error) {
          this._roiSaveInFlight = false;
          const status = this.shadowRoot.querySelector("[data-roi-repayment-status]");
          if (status) status.textContent = String(error?.message || error || "Unable to save repayment change");
          return;
        }
        const status = this.shadowRoot.querySelector("[data-roi-repayment-status]");
        if (status) status.textContent = "Repayment change saved.";
        this._editingRepaymentId = "";
        roiSaveRepayment.textContent = "Add repayment change";
        this._roiFileLoadKey = "";
    this._roiDraftDirty = false;
    this._roiSaveInFlight = false;
    this._roiForceRenderAfterLoad = false;
        this._roiForceRenderAfterLoad = true;
        this.shadowRoot.querySelector("[data-roi-repayment-editor]")?.classList.add("is-hidden");
        this._ensureRoiSettingsLoaded();
        setTimeout(() => { this._roiFileLoadKey = ""; this._roiForceRenderAfterLoad = true; this._ensureRoiSettingsLoaded(); }, 350);
        return;
      }
      const vppCancelRate = path.find((node) => node?.dataset?.vppCancelRate !== undefined);
      if (vppCancelRate) { event.preventDefault(); event.stopPropagation(); this._editingVppId = ""; this.shadowRoot.querySelector("[data-vpp-editor]")?.classList.add("is-hidden"); return; }
      const vppSaveRate = path.find((node) => node?.dataset?.vppSaveRate !== undefined);
      if (vppSaveRate) {
        this._roiSaveInFlight = true;
        event.preventDefault();
        event.stopPropagation();
        const provider = String(this.shadowRoot.querySelector("[data-vpp-provider]")?.value || "").trim();
        const effectiveStartDate = String(this.shadowRoot.querySelector("[data-vpp-effective-date]")?.value || "");
        const centsText = String(this.shadowRoot.querySelector("[data-vpp-cents-per-kwh]")?.value || "").trim();
        const centsPerKwh = Number(centsText);
        if (!provider || !effectiveStartDate || !centsText || !Number.isFinite(centsPerKwh) || centsPerKwh < 0) {
          this._roiSaveInFlight = false;
    this._roiForceRenderAfterLoad = false;
          const status = this.shadowRoot.querySelector("[data-vpp-rate-status]");
          if (status) status.textContent = "Enter a provider, effective date, and cents/kWh before saving.";
          return;
        }
        await this._hass.callService("heros", "roi_upsert_vpp_rate", { entry_id: this._entryId(), provider, effective_start_date: effectiveStartDate, vpp_cents_per_kwh: centsPerKwh, vpp_rate_id: this._editingVppRateId || undefined });
        const status = this.shadowRoot.querySelector("[data-vpp-rate-status]");
        if (status) status.textContent = "VPP rate change saved.";
        this._editingVppRateId = "";
        vppSaveRate.textContent = "Add VPP rate change";
        this._roiFileLoadKey = "";
        this._roiDraftDirty = false;
        this._roiSaveInFlight = false;
        this._roiForceRenderAfterLoad = true;
        this.shadowRoot.querySelector("[data-vpp-editor]")?.classList.add("is-hidden");
        this._ensureRoiSettingsLoaded();
        setTimeout(() => { this._roiFileLoadKey = ""; this._roiForceRenderAfterLoad = true; this._ensureRoiSettingsLoaded(); }, 350);
        return;
      }
      const connectionTypeSave = path.find((node) => node?.dataset?.connectionTypeSave !== undefined);
      if (connectionTypeSave) {
        event.preventDefault();
        event.stopPropagation();
        await this._saveConnectionType();
        return;
      }
      const batteryHeroReset = path.find((node) => node?.dataset?.batteryHeroReset);
      if (batteryHeroReset) {
        event.preventDefault();
        event.stopPropagation();
        this._clearBatteryHeroOverride(String(batteryHeroReset.dataset.batteryHeroReset || ""));
        return;
      }
      const batteryHeroResetAll = path.find((node) => node?.dataset?.batteryHeroResetAll !== undefined);
      if (batteryHeroResetAll) {
        event.preventDefault();
        event.stopPropagation();
        this._clearAllBatteryHeroOverrides();
        return;
      }
      const solarHeroResetAll = path.find((node) => node?.dataset?.solarHeroResetAll !== undefined);
      if (solarHeroResetAll) {
        event.preventDefault();
        event.stopPropagation();
        this._clearAllSolarHeroOverrides();
        return;
      }
      const heroMappingToggle = path.find((node) => node?.dataset?.heroMappingToggle !== undefined);
      if (heroMappingToggle) {
        event.preventDefault();
        event.stopPropagation();
        const toggleType = String(heroMappingToggle.dataset.heroMappingToggle || "");
        const mappingKey = String(heroMappingToggle.dataset.heroMappingKey || "");
        if (toggleType === "field") {
          this._heroMappingFieldSelectorOpenKey = this._heroMappingFieldSelectorOpenKey === mappingKey ? "" : mappingKey;
          this._heroMappingScopeSelectorOpenKey = "";
        } else if (toggleType === "scope") {
          this._heroMappingScopeSelectorOpenKey = this._heroMappingScopeSelectorOpenKey === mappingKey ? "" : mappingKey;
          this._heroMappingFieldSelectorOpenKey = "";
        }
        this._holdRenderWindow(10000);
        this._render();
        return;
      }
      const heroMappingOption = path.find((node) => node?.dataset?.heroMappingOption !== undefined);
      if (heroMappingOption) {
        event.preventDefault();
        event.stopPropagation();
        const optionType = String(heroMappingOption.dataset.heroMappingOption || "");
        const mappingKey = String(heroMappingOption.dataset.heroMappingKey || "");
        const mappingValue = String(heroMappingOption.dataset.heroMappingValue || "");
        if (optionType === "field") {
          this._setBatteryHeroOverrideField(mappingKey, mappingValue);
        } else if (optionType === "scope") {
          this._setBatteryHeroOverrideScope(mappingKey, mappingValue);
        }
        return;
      }
      const sharedBatteryToggle = path.find((node) => node?.dataset?.sharedSettingsTargetToggle);
      if (sharedBatteryToggle) {
        event.preventDefault();
        event.stopPropagation();
        if (sharedBatteryToggle.disabled) {
          return;
        }
        if (this._batterySelectorOpen) {
          this._closeSharedBatterySelector();
        } else {
          this._openSharedBatterySelector();
        }
        return;
      }

      const sharedBatteryOption = path.find((node) => node?.dataset?.sharedSettingsTargetOption !== undefined);
      if (sharedBatteryOption) {
        event.preventDefault();
        event.stopPropagation();
        const option = String(sharedBatteryOption.dataset.sharedSettingsTargetOption || "");
        this._batterySelectorKeyboard?.abort();
        this._batterySelectorOpen = false;
        this._holdBatterySelectorWindow(10000);
        this._pendingBatterySelection = option;
        this._batterySelectionPreference = option;
        this._saveBatterySelection(option);
        this._syncEmbeddedSelectionStateInPlace();
        this._commitSharedBatterySelectionUi(option);
        await this._selectSharedBatteryOption(option);
        if (this._page !== "report" && this._page !== "debug" && !this._updateEmbeddedPageInPlace()) {
          this._render();
        }
        return;
      }

      const forecastField = path.find((node) => node?.dataset?.forecastField !== undefined);
      if (forecastField) {
        this._holdForecastWindow();
      }

      if (this._forecastSelectorOpenKey && !path.some((node) => node?.classList?.contains?.("forecast-field"))) {
        this._closeForecastSelector();
        return;
      }

      if (this._batterySelectorOpen && !path.some((node) => node?.classList?.contains?.("shared-selector"))) {
        this._closeSharedBatterySelector();
        return;
      }

      if ((this._heroMappingFieldSelectorOpenKey || this._heroMappingScopeSelectorOpenKey) && !path.some((node) => node?.classList?.contains?.("shared-selector"))) {
        this._heroMappingFieldSelectorOpenKey = "";
        this._heroMappingScopeSelectorOpenKey = "";
        this._render();
        return;
      }

      const pricingTypeToggle = path.find((node) => node?.dataset?.pricingTypeToggle !== undefined);
      if (pricingTypeToggle) {
        event.preventDefault();
        event.stopPropagation();
        this._pricingTypeSelectorOpen = !this._pricingTypeSelectorOpen;
        this._holdRenderWindow(10000);
        this._render();
        return;
      }

      const pricingTypeOption = path.find((node) => node?.dataset?.pricingTypeOption);
      if (pricingTypeOption) {
        event.preventDefault();
        event.stopPropagation();
        this._pricingTypeSelectorOpen = false;
        this._savePricingGroupDraftType(pricingTypeOption.dataset.pricingTypeOption);
        this._holdRenderWindow(10000);
        this._render();
        return;
      }

      const pricingHelpToggle = path.find((node) => node?.dataset?.pricingHelp !== undefined);
      if (pricingHelpToggle) {
        event.preventDefault();
        event.stopPropagation();
        const section = String(pricingHelpToggle.dataset.pricingHelp || "");
        this._pricingHelpOpen = this._pricingHelpOpen === section ? "" : section;
        this._holdRenderWindow(10000);
        this._render();
        return;
      }

      const pricingGroupToggle = path.find((node) => node?.dataset?.pricingGroupToggle !== undefined);
      if (pricingGroupToggle) {
        event.preventDefault();
        event.stopPropagation();
        if (pricingGroupToggle.disabled) {
          return;
        }
        if (this._pricingGroupSelectorOpen) {
          this._closePricingGroupSelector();
        } else {
          this._openPricingGroupSelector();
        }
        return;
      }

      const pricingDatePicker = path.find((node) => node?.dataset?.pricingDatePicker !== undefined);
      if (pricingDatePicker) {
        event.preventDefault();
        event.stopPropagation();
        const dateInput = pricingDatePicker;
        if (dateInput) {
          try {
            dateInput.focus({ preventScroll: true });
            if (typeof dateInput.showPicker === "function") {
              dateInput.showPicker();
            }
          } catch (error) {
            // If showPicker is unavailable/blocked, focusing still leaves the native date field editable.
          }
        }
        return;
      }

      if (this._pricingTypeSelectorOpen && !path.some((node) => node?.classList?.contains?.("pricing-type-selector"))) {
        this._pricingTypeSelectorOpen = false;
        this._render();
        return;
      }

      if (this._pricingGroupSelectorOpen && !path.some((node) => node?.classList?.contains?.("pricing-group-selector"))) {
        this._pricingGroupSelectorOpen = false;
        this._render();
        return;
      }

      const themeButton = path.find((node) => node?.dataset?.theme);
      if (themeButton) {
        event.preventDefault();
        this._setTheme(themeButton.dataset.theme);
        return;
      }

      const pageButton = path.find((node) => node?.dataset?.page);
      if (pageButton && !pageButton.disabled) {
        event.preventDefault();
        this._setPage(pageButton.dataset.page);
        return;
      }

      const pricingUiAddGroup = path.find((node) => node?.dataset?.pricingUiAddGroup !== undefined);
      if (pricingUiAddGroup) {
        event.preventDefault();
        this._handlePricingUiAddGroup();
        return;
      }

      const pricingUiUpdateGroup = path.find((node) => node?.dataset?.pricingUiUpdateGroup !== undefined);
      if (pricingUiUpdateGroup) {
        event.preventDefault();
        this._handlePricingUiUpdateGroup();
        return;
      }

      const pricingUiModifyGroup = path.find((node) => node?.dataset?.pricingUiModifyGroup !== undefined);
      if (pricingUiModifyGroup) {
        event.preventDefault();
        this._handlePricingUiModifyGroup(pricingUiModifyGroup.dataset.pricingUiModifyGroup || "");
        return;
      }

      const pricingUiCancelGroup = path.find((node) => node?.dataset?.pricingUiCancelGroup !== undefined);
      if (pricingUiCancelGroup) {
        event.preventDefault();
        this._handlePricingUiCancelGroupEdit();
        return;
      }

      const pricingUiStartRecord = path.find((node) => node?.dataset?.pricingUiStartRecord);
      if (pricingUiStartRecord) {
        event.preventDefault();
        this._handlePricingUiStartRecord(pricingUiStartRecord.dataset.pricingUiStartRecord || "buy");
        return;
      }

      const pricingUiCancelRecord = path.find((node) => node?.dataset?.pricingUiCancelRecord !== undefined);
      if (pricingUiCancelRecord) {
        event.preventDefault();
        this._handlePricingUiCancelRecord();
        return;
      }

      const pricingUiSelectGroup = path.find((node) => node?.dataset?.pricingUiSelectGroup);
      if (pricingUiSelectGroup) {
        event.preventDefault();
        const model = this._loadPricingUi();
        model.activeGroupId = pricingUiSelectGroup.dataset.pricingUiSelectGroup;
        model.warning = "";
        this._savePricingUi(model);
        this._render();
        return;
      }

      const pricingUiDeleteGroup = path.find((node) => node?.dataset?.pricingUiDeleteGroup);
      if (pricingUiDeleteGroup) {
        event.preventDefault();
        const groupId = String(pricingUiDeleteGroup.dataset.pricingUiDeleteGroup || "");
        this._handlePricingUiDeleteGroup(groupId);
        return;
      }

      const pricingUiAddRule = path.find((node) => node?.dataset?.pricingUiAddRule !== undefined);
      if (pricingUiAddRule) {
        event.preventDefault();
        this._handlePricingUiAddRule(pricingUiAddRule.dataset.pricingUiAddRule || "buy");
        return;
      }

      const pricingUiDeleteRule = path.find((node) => node?.dataset?.pricingUiDeleteRule);
      if (pricingUiDeleteRule) {
        event.preventDefault();
        const model = this._loadPricingUi();
        const group = this._pricingUiActiveGroup(model);
        if (group) {
          const ruleId = String(pricingUiDeleteRule.dataset.pricingUiDeleteRule || "");
          this._handlePricingUiDeleteRule(ruleId);
        }
        return;
      }

      const pricingUiModifyRule = path.find((node) => node?.dataset?.pricingUiModifyRule);
      if (pricingUiModifyRule) {
        event.preventDefault();
        const ruleId = String(pricingUiModifyRule.dataset.pricingUiModifyRule || "");
        this._handlePricingUiModifyRule(ruleId);
        return;
      }

      const pricingSave = path.find((node) => node?.dataset?.pricingSaveRule !== undefined);
      if (pricingSave) {
        event.preventDefault();
        const draft = this._pricingPayloadFromDraft(this._syncPricingDraftFromInputs());
        this._savePricingDraft(draft);
        if (!this._hass) {
          return;
        }
        this._hass.callService("heros", "pricing_upsert_rule", {
          entry_id: this._entryId(),
          rule_id: draft.rule_id,
          effective_date: draft.effective_date,
          effective_time: draft.effective_time,
          effective_end_date: draft.effective_end_date || undefined,
          effective_end_time: draft.effective_end_time || undefined,
          pricing_type: draft.pricing_type,
          provider: draft.provider,
          label: draft.label,
          import_rate: draft.import_rate ?? undefined,
          export_rate: draft.export_rate ?? undefined,
          supply_charge: draft.supply_charge ?? undefined,
          controlled_load_1: draft.controlled_load_1 ?? undefined,
          controlled_load_2: draft.controlled_load_2 ?? undefined,
          additional_charge: draft.additional_charge ?? undefined,
          holiday_only: Boolean(draft.holiday_only),
          days_of_week: Array.isArray(draft.days_of_week) ? draft.days_of_week : [],
          notes: draft.notes,
          region: draft.region,
          holiday_source: draft.holiday_source,
        }).catch((error) => {
          console.error("Failed to save pricing rule", error);
        });
        this._holdRenderWindow();
        return;
      }

      const pricingClear = path.find((node) => node?.dataset?.pricingClearRule !== undefined);
      if (pricingClear) {
        event.preventDefault();
        this._clearPricingDraft();
        this._render();
        return;
      }

      const pricingLoad = path.find((node) => node?.dataset?.pricingLoadRule);
      if (pricingLoad) {
        event.preventDefault();
        const rule = this._pricingRuleById(pricingLoad.dataset.pricingLoadRule);
        if (rule) {
          this._savePricingDraft({
            ...this._pricingDraftDefaults(),
            rule_id: String(rule.rule_id || ""),
            effective_date: String(rule.effective_date || ""),
            effective_time: String(rule.start_time || "00:00"),
            effective_end_date: String(rule.effective_end_date || ""),
            effective_end_time: String(rule.effective_end_time || rule.end_time || ""),
            pricing_type: String(rule.type || rule.pricing_type || "fixed"),
            provider: String(rule.provider || ""),
            label: String(rule.label || ""),
            import_rate: rule.import_rate ?? "",
            export_rate: rule.export_rate ?? "",
            supply_charge: rule.supply_charge ?? "",
            controlled_load_1: rule.controlled_load_1 ?? "",
            controlled_load_2: rule.controlled_load_2 ?? "",
            additional_charge: rule.additional_charge ?? "",
            holiday_only: Boolean(rule.holiday_only),
            days_of_week: Array.isArray(rule.days_of_week) ? rule.days_of_week : [],
            notes: String(rule.notes || ""),
            region: String(rule.metadata?.region || ""),
            holiday_source: String(rule.metadata?.holiday_source || "manual"),
          });
          this._render();
        }
        return;
      }

      const pricingDelete = path.find((node) => node?.dataset?.pricingDeleteRule);
      if (pricingDelete) {
        event.preventDefault();
        if (!this._hass) {
          return;
        }
        this._hass.callService("heros", "pricing_remove_rule", {
          entry_id: this._entryId(),
          rule_id: pricingDelete.dataset.pricingDeleteRule,
        }).catch((error) => {
          console.error("Failed to delete pricing rule", error);
        });
        this._holdRenderWindow();
        return;
      }

      const pricingHolidayAdd = path.find((node) => node?.dataset?.pricingAddHoliday !== undefined);
      if (pricingHolidayAdd) {
        event.preventDefault();
        const draft = this._syncPricingDraftFromInputs();
        if (!this._hass) {
          return;
        }
        const holidayDates = new Set(Array.isArray(this._pricingScheduleData().holidayDates) ? this._pricingScheduleData().holidayDates : []);
        if (draft.holiday_date) {
          holidayDates.add(String(draft.holiday_date));
        }
        this._hass.callService("heros", "pricing_set_holidays", {
          entry_id: this._entryId(),
          holiday_dates: Array.from(holidayDates),
          holiday_source: draft.holiday_source || "manual",
          region: draft.region || "",
        }).catch((error) => {
          console.error("Failed to save holiday dates", error);
        });
        this._holdRenderWindow();
        return;
      }

      const pricingHolidayRemove = path.find((node) => node?.dataset?.pricingRemoveHoliday);
      if (pricingHolidayRemove) {
        event.preventDefault();
        if (!this._hass) {
          return;
        }
        const current = new Set(Array.isArray(this._pricingScheduleData().holidayDates) ? this._pricingScheduleData().holidayDates : []);
        current.delete(String(pricingHolidayRemove.dataset.pricingRemoveHoliday || ""));
        const draft = this._syncPricingDraftFromInputs();
        this._hass.callService("heros", "pricing_set_holidays", {
          entry_id: this._entryId(),
          holiday_dates: Array.from(current),
          holiday_source: draft.holiday_source || "manual",
          region: draft.region || "",
        }).catch((error) => {
          console.error("Failed to remove holiday date", error);
        });
        this._holdRenderWindow();
      }

    });

    this.shadowRoot.addEventListener("input", (event) => {
      const target = event.target;
      if (target?.dataset?.pricingField !== undefined || target?.dataset?.pricingHolidayField !== undefined) {
        this._savePricingDraft(this._syncPricingDraftFromInputs());
        this._holdRenderWindow(1200);
        return;
      }
      if (target?.dataset?.pricingGroupField !== undefined) {
        this._syncPricingUiGroupDraft();
        this._updatePricingActionLinks();
        this._schedulePricingAutoCommit();
        return;
      }
      this._handlePurchaseTariffOther(target);
      if (target?.dataset?.pricingRuleField !== undefined || target?.dataset?.pricingRuleDay !== undefined) {
        const recordType = target?.dataset?.pricingRecordType || "";
        this._syncPricingUiRuleDraft(recordType);
        this._updatePricingActionLinks();
        this._schedulePricingAutoCommit(recordType);
        return;
      }
      if (this._isPricingInteractionTarget(target)) {
        this._holdRenderWindow(1800);
      }
    });

  }

  async _selectSharedBatteryOption(option) {
    const target = this._settingsTargetId();
    if (!target) {
      return;
    }

    if (!this._hass) {
      return;
    }

    try {
      await this._hass.callService("select", "select_option", {
        entity_id: target,
        option,
      });
    } catch (error) {
      this._pendingBatterySelection = "";
      this._syncEmbeddedSelectionStateInPlace();
      this._updateSharedBatterySelectorInPlace();
      console.error("Failed to update battery selection", error);
    } finally {
      this._holdBatterySelectorWindow(10000);
    }
  }

  _escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  _formatErrorMessage(error, fallback = "Action failed.") {
    const message = error?.message || error?.body?.message || error?.error || "";
    return String(message || fallback);
  }
}

function bootstrapHerosPanelFallback(root = document) {
  const hosts = [];
  const visit = (node) => {
    if (!node) {
      return;
    }
    if (node.matches?.("heros-panel")) {
      hosts.push(node);
    }
    node.querySelectorAll?.("heros-panel").forEach((host) => hosts.push(host));
    node.querySelectorAll?.("*").forEach((element) => {
      if (element.shadowRoot) {
        visit(element.shadowRoot);
      }
    });
  };
  visit(root);
  hosts.forEach((host) => {
    if (HEROS_FALLBACK_HOSTS.has(host)) {
      return;
    }
    HEROS_FALLBACK_HOSTS.add(host);
    if (host instanceof HerosPanel) {
      HEROS_FALLBACK_CONTROLLERS.set(host, host);
      return;
    }
    const renderRoot = host instanceof HerosPanel
      ? host.shadowRoot
      : host;

    const panel = Object.create(HerosPanel.prototype);
    Object.defineProperty(panel, "shadowRoot", {
      configurable: true,
      value: renderRoot,
      writable: true,
    });
    panel._config = {};
    panel._theme = panel._loadTheme();
    panel._debugEnabled = panel._loadDebugEnabled();
    panel._page = panel._loadPage();
    panel._renderHoldUntil = 0;
    panel._batterySelectorHoldUntil = 0;
    panel._batterySelectorOpen = false;
    panel._forecastSelectorHoldUntil = 0;
    panel._forecastSelectorOpenKey = "";
    panel._pricingGroupSelectorOpen = false;
    panel._pricingGroupEditorOpen = false;
    panel._pricingRecordEditorMode = "";
    panel._pricingTypeSelectorOpen = false;
    panel._policyChargeEditorOpen = false;
    panel._policyChargeDraft = {};
    panel._policyChargeUiDirty = false;
    panel._pricingUiGroupDraft = {};
    panel._pricingUiRuleDrafts = {
      buy: panel._pricingUiRuleDefaults("buy"),
      sell: panel._pricingUiRuleDefaults("sell"),
    };
    panel._pricingUiRuleDraft = panel._pricingUiRuleDrafts.buy;
    panel._deferredRenderTimer = null;
    panel._hass = null;
    panel._panel = null;
    panel._route = null;
    panel._narrow = false;
    panel._hasDelegatedHandlers = false;
    panel._pricingFocusedField = null;
    panel._pricingFocusHoldUntil = 0;
    panel._pricingFileLoadKey = "";
    panel._pricingFileLoading = false;
    panel._policyChargeFileLoadKey = "";
    panel._policyChargeFileLoading = false;
    panel._policyChargeFileScheduleSet = null;
    panel._policyChargeFileLoadedAt = 0;
    panel._embeddedModuleLoads = {};
    panel._embeddedModuleErrors = {};
    panel._pricingAutoCommitTimer = null;
    panel._lastPricingAutoCommitSignature = "";
    HEROS_FALLBACK_CONTROLLERS.set(host, panel);

    Object.defineProperty(host, "hass", {
      configurable: true,
      get: () => panel._hass,
      set: (value) => {
        panel._hass = value;
        panel._ensurePricingFileLoaded();
        panel._ensurePolicyChargeFileLoaded();
        if (panel._isSharedBatterySelectorHeld()) {
          if (panel._updateEmbeddedPageInPlace()) {
            return;
          }
          panel._holdRenderWindow(5000);
          return;
        }
        if (panel._updateEmbeddedPageInPlace()) {
          return;
        }
        if (panel._isForecastSelectorHeld()) {
          panel._holdRenderWindow(5000);
          return;
        }
        if (panel._shouldHoldRender()) {
          panel._queueDeferredRender();
          return;
        }
        panel._render();
      },
    });
    Object.defineProperty(host, "panel", {
      configurable: true,
      get: () => panel._panel,
      set: (value) => {
        if (panel._panel === value) {
          panel._updateEmbeddedPageInPlace();
          return;
        }
        panel._panel = value;
        panel._config = value?.config || panel._config;
        panel._syncStoredState();
        panel._render();
      },
    });
    Object.defineProperty(host, "narrow", {
      configurable: true,
      get: () => panel._narrow,
      set: (value) => {
        const nextNarrow = Boolean(value);
        if (panel._narrow === nextNarrow) {
          return;
        }
        panel._narrow = nextNarrow;
        panel._render();
      },
    });
    Object.defineProperty(host, "route", {
      configurable: true,
      get: () => panel._route,
      set: (value) => {
        if (panel._route === value) {
          return;
        }
        panel._route = value;
        panel._render();
      },
    });
    host.setConfig = (config) => {
      panel.setConfig(config);
    };
    host.connectedCallback = () => {
      panel._render();
    };

    panel._render();
  });
}

function herosPanelControllerForRoot(root) {
  const host = root?.host?.matches?.("heros-panel") ? root.host : null;
  if (!host) {
    return null;
  }
  if (!HEROS_FALLBACK_CONTROLLERS.has(host)) {
    bootstrapHerosPanelFallback(host);
  }
  return HEROS_FALLBACK_CONTROLLERS.get(host) || null;
}

function herosPanelControllerForEvent(event) {
  const path = event?.composedPath?.() || [];
  const host = path.find((node) => node?.matches?.("heros-panel"));
  if (!host) {
    return null;
  }
  if (!HEROS_FALLBACK_CONTROLLERS.has(host)) {
    bootstrapHerosPanelFallback(host);
  }
  return HEROS_FALLBACK_CONTROLLERS.get(host) || null;
}

function handleHerosGlobalActivation(event) {
  const path = event?.composedPath?.() || [];
  const actionLink = path.find((node) => node?.dataset?.pricingActionLink);
  const addRule = path.find((node) => node?.dataset?.pricingUiAddRule !== undefined)
    || (actionLink?.dataset?.pricingActionLink === "add_rule" ? actionLink : null);
  const pageButton = path.find((node) => node?.dataset?.page);
  if (!addRule && !pageButton) {
    return;
  }
  const panel = herosPanelControllerForEvent(event)
    || herosPanelControllerForRoot(actionLink?.getRootNode?.());
  if (!panel) {
    return;
  }
  event.preventDefault?.();
  event.stopPropagation?.();
  if (addRule) {
    panel._handlePricingUiAddRule(addRule.dataset?.pricingRecordType || addRule.dataset?.pricingUiAddRule || "buy");
    return;
  }
  if (pageButton && !pageButton.disabled) {
    panel._setPage(pageButton.dataset.page);
  }
}

const herosPanelInlineAction = (event, action, recordType = "") => {
    event?.preventDefault?.();
    event?.stopPropagation?.();
    const panel = herosPanelControllerForRoot(event?.currentTarget?.getRootNode?.());
    if (!panel) {
      return;
    }
    if (action === "add-group") {
      panel._handlePricingUiAddGroup();
      return;
    }
    if (action === "update-group") {
      panel._handlePricingUiUpdateGroup();
      return;
    }
    if (action === "add-rule") {
      panel._handlePricingUiAddRule(recordType || event?.currentTarget?.dataset?.pricingUiAddRule || "buy");
    }
};

[
  typeof self !== "undefined" ? self : null,
  typeof window !== "undefined" ? window : null,
  typeof globalThis !== "undefined" ? globalThis : null,
].filter(Boolean).forEach((scope) => {
  try {
    scope.herosPanelInlineAction = herosPanelInlineAction;
  } catch (error) {
    // Ignore non-writable host scopes.
  }
});

function startHerosPanelFallback() {
  bootstrapHerosPanelFallback(document);
  if (!window.__herosGlobalActivationBound) {
    window.__herosGlobalActivationBound = true;
    ["pointerdown", "mousedown", "click"].forEach((eventName) => {
      window.addEventListener(eventName, handleHerosGlobalActivation, true);
      document.addEventListener(eventName, handleHerosGlobalActivation, true);
    });
  }
  if (typeof MutationObserver === "undefined") {
    return;
  }
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes?.forEach((node) => {
        bootstrapHerosPanelFallback(node);
      });
    });
  });
  observer.observe(document.documentElement || document, { childList: true, subtree: true });
}

if (typeof customElements !== "undefined") {
  if (!customElements.get("heros-panel")) {
    customElements.define("heros-panel", HerosPanel);
  }
  if (!customElements.get(HEROS_PANEL_TAG)) {
    customElements.define(HEROS_PANEL_TAG, class extends HerosPanel {});
  }
} else {
  startHerosPanelFallback();
}






