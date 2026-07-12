const APP_BUILD = "2026-04-05b";
const GOOGLE_SHEET_SURVEY_GVIZ_URL =
  "https://docs.google.com/spreadsheets/d/1bMmpeNfu_1iSNeObtAeDo1onXC-SYJeKR1V98cywR2s/gviz/tq?tqx=out:json&sheet=Survey%20(incl.ownership)";
const GOOGLE_SHEET_SIMPLIFIED_JSON_URL =
  "https://docs.google.com/spreadsheets/d/1bMmpeNfu_1iSNeObtAeDo1onXC-SYJeKR1V98cywR2s/gviz/tq?tqx=out:json&sheet=Survey%20-%20Simplified";
const GOOGLE_SHEET_CURRENT_SHOPS_JSON_URL =
  "https://docs.google.com/spreadsheets/d/1bMmpeNfu_1iSNeObtAeDo1onXC-SYJeKR1V98cywR2s/gviz/tq?tqx=out:json&sheet=Survey%20-%20Simplified%20current%20shops";
const GOOGLE_SHEET_DASHBOARD_JSON_URL =
  "https://docs.google.com/spreadsheets/d/1bMmpeNfu_1iSNeObtAeDo1onXC-SYJeKR1V98cywR2s/gviz/tq?tqx=out:json&sheet=dashboard";
const GOOGLE_SHEET_BUSINESS_AGE_ANALYSIS_JSON_URL =
  "https://docs.google.com/spreadsheets/d/1bMmpeNfu_1iSNeObtAeDo1onXC-SYJeKR1V98cywR2s/gviz/tq?tqx=out:json&sheet=Business%20age%20analysis";
const GOOGLE_SHEET_OBSERVED_CHURN_JSON_URL =
  "https://docs.google.com/spreadsheets/d/1bMmpeNfu_1iSNeObtAeDo1onXC-SYJeKR1V98cywR2s/gviz/tq?tqx=out:json&sheet=Observed%20churn";
const GOOGLE_SHEET_OCCUPANCY_RATE_JSON_URL =
  "https://docs.google.com/spreadsheets/d/1bMmpeNfu_1iSNeObtAeDo1onXC-SYJeKR1V98cywR2s/gviz/tq?tqx=out:json&sheet=Occupancy%20rate";
const DATA_BASE_PATH = "./data";
const DATA_SURVEY_MANIFEST_URL = `${DATA_BASE_PATH}/survey-manifest.min.json`;
const DATA_TIMELINE_REFINEMENTS_URL = `${DATA_BASE_PATH}/timeline-refinements.json`;
const DATA_SHOP_DETAILS_BASE_URL = `${DATA_BASE_PATH}/shop-details`;
const PAGE_HEADER_STRIP_URL = "./book-strip.jpg";
const DEV_DIAGNOSTICS_ENABLED =
  (typeof window !== "undefined" && window.location.search.includes("debugFetch=1")) ||
  false;

const MERGED_COPY_RULES = [
  { sources: ["139", "137"], target: "141" }
];
const SEARCH_HIGHLIGHT_COLORS = [
  "#1f77b4",
  "#ff7f0e",
  "#2ca02c",
  "#d62728",
  "#9467bd",
  "#8c564b",
  "#e377c2",
  "#17becf",
  "#bcbd22",
  "#7f7f7f"
];
const DIRECT_STREET_VIEW_LINKS = [
  {
    number: "49",
    businessIncludes: "hilda",
    url:
      "https://www.google.com/maps/place/Hilda+Store/@51.562201,-0.0761183,3a,75y,187.61h,90t/data=!3m7!1e1!3m5!1snksifcA5qBW3Ax25VUekWg!2e0!6shttps:%2F%2Fstreetviewpixels-pa.googleapis.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D0%26panoid%3DnksifcA5qBW3Ax25VUekWg%26yaw%3D187.6109!7i16384!8i8192!4m14!1m7!3m6!1s0x48761d5beac3104b:0xe9d7df2e47cee55f!2sHilda+Store!8m2!3d51.5620242!4d-0.076154!16s%2Fg%2F11vz9mwp9c!3m5!1s0x48761d5beac3104b:0xe9d7df2e47cee55f!8m2!3d51.5620242!4d-0.076154!16s%2Fg%2F11vz9mwp9c?entry=ttu&g_ep=EgoyMDI2MDIyNS4wIKXMDSoASAFQAw%3D%3D"
  }
];
const STREET_JUNCTIONS = [
  {
    name: "Wilmer Place",
    side: "north",
    between: ["30", "32"]
  },
  {
    name: "Summerhouse Road",
    side: "north",
    between: ["46", "48"]
  },
  {
    name: "Fleetwood Street",
    side: "north",
    between: ["62", "84"]
  },
  {
    name: "Bouverie Road",
    side: "north",
    between: ["100", "102"]
  },
  {
    name: "Yoakley Road",
    side: "north",
    between: ["106", "110"]
  },
  {
    name: "Lordship Road",
    side: "north",
    between: ["132", "134"]
  },
  {
    name: "Barn Street",
    side: "north",
    between: ["156", "166"]
  },
  {
    name: "Lancell Street",
    side: "south",
    between: ["47", "49"]
  },
  {
    name: "Kersley Road",
    side: "south",
    between: ["69", "71"]
  },
  {
    name: "Defoe Road",
    side: "south",
    between: ["95", "97"]
  },
  {
    name: "Marton Road",
    side: "south",
    between: ["119a", "119"]
  },
  {
    name: "Woodlea Road",
    side: "south",
    between: ["161", "163"]
  },
  {
    name: "Albion Road",
    side: "south",
    between: ["197", "199"]
  }
];
const SEARCH_SUGGESTION_MAX_CANDIDATES = 40;
const SEARCH_COUNT_CACHE_LIMIT = 4000;
const VISIBLE_SHOPS_CACHE_LIMIT = 300;
const RENDERABLE_SEGMENTS_CACHE_LIMIT = 12000;
const MIN_ZOOM_PERCENT = 10;
const MAX_ZOOM_PERCENT = 100;
const SURVEY_YEARS = Array.from({ length: 12 }, (_, idx) => 2015 + idx);
const SURVEY_IMAGE_BASE_PATH = "./visual-survey";
const SURVEY_ASSET_VERSION = APP_BUILD;
const SURVEY_EXCLUDED_ADDRESSES = new Set(["8", "137", "152", "143", "141", "133", "28", "34", "36", "38", "40", "60", "73", "109", "184", "201"]);
const SURVEY_ADDRESS_ORDER_OVERRIDES = new Map([
  ["37a", 36.8],
  ["37c", 36.9],
  ["119a", 119.5]
]);
const SURVEY_STREET_VIEW_SUBSTITUTE_KEYS = new Set([
  "3|2017",
  "7|2024",
  "14|2015",
  "24|2018",
  "24|2020",
  "24|2022",
  "37c|2015",
  "37c|2016",
  "37c|2020",
  "41|2020",
  "41|2022",
  "47|2022",
  "51|2020",
  "54|2020",
  "56|2022",
  "57|2020",
  "58|2024",
  "62|2022",
  "84|2018",
  "110|2015",
  "110|2017",
  "110|2020",
  "119a|2015",
  "134|2023",
  "138|2015",
  "138|2016",
  "150|2021",
  "155|2017",
  "159|2015",
  "169|2016",
  "172|2016",
  "182|2020"
]);

const SURVEY_YEAR_VIEW_EXCLUDED_KEYS = new Set([
  "26|2015",
  "144|2018",
  "59|2019",
  "45|2021",
  "154|2022"
]);
const SURVEY_MISSING_PHOTO_KEYS = new Set([
  "26|2015",
  "45|2021",
  "59|2019",
  "144|2018",
  "154|2022"
]);
const SURVEY_IDLE_PRELOAD_DELAY = 800;
const SURVEY_IDLE_PRELOAD_BATCH_SIZE = 2;
const SURVEY_IDLE_PRELOAD_CAP = 14;
const SURVEY_LOADED_TILE_CACHE_LIMIT = 1200;
const SURVEY_ZOOM_LEVELS = [
  { id: "overview", label: "Overview", percent: 5, photoMode: "none", preferFull: false },
  { id: "inspect", label: "Inspect", percent: 20, photoMode: "thumb", preferFull: false }
];
const ROW_EXPANSION_MIN_ZOOM = 0.65;
const THEME_STORAGE_KEY = "timelineTheme";
const SIDEPANEL_STORAGE_KEY = "timelineSidePanelCollapsed";
const FILTER_PRESETS = [
  {
    id: "manufacturing-vs-estate-agents",
    scope: "all",
    searchTerms: [
      "maker",
      "makers",
      "manufacturer",
      "manufacturers",
      "works",
      "factory",
      "lacksmith",
      "smith",
      "cabinet maker",
      "cabinet makers",
      "carpenter",
      "tailor",
      "dressmaker",
      "milliner",
      "corset",
      "bootmaker",
      "shoemaker",
      "saddler",
      "harness",
      "watchmaker",
      "clockmaker",
      "cycle maker",
      "dyer",
      "dyers"
    ]
  },
  {
    id: "victorian-artisans",
    scope: "all",
    yearRange: [1847, 1900],
    searchTerms: [
      "blacksmith",
      "bootmaker",
      "shoe maker",
      "shoe boot repair",
      "tailor",
      "dressmaker",
      "hatter",
      "milliner",
      "glover",
      "harness maker",
      "saddler",
      "umbrella maker",
      "carver gilder",
      "picture frame maker",
      "cutler",
      "watchmaker",
      "clockmaker",
      "print"
    ]
  },
  {
    id: "interwar-high-street",
    scope: "all",
    yearRange: [1918, 1939],
    searchTerms: [
      "grocer",
      "butcher",
      "baker",
      "fishmonger",
      "greengrocer",
      "fruiterer",
      "confectioner",
      "chemist",
      "draper",
      "tobacconist",
      "newsagent",
      "stationer",
      "hairdresser barber",
      "ironmonger",
      "provision dealer"
    ]
  },
  {
    id: "postwar-convenience-boom",
    scope: "all",
    yearRange: [1945, 1970],
    searchTerms: [
      "supermarket off licence",
      "off licence",
      "newsagent",
      "grocer",
      "butcher",
      "baker",
      "provision dealer",
      "delicatessen",
      "fried fish",
      "take away",
      "ice cream",
      "coffee rooms"
    ]
  },
  {
    id: "dining-street-emergence",
    scope: "all",
    yearRange: [1980, 2026],
    searchTerms: [
      "cafe bistro patisserie sandwich bar brasserie delicatessen snack bar",
      "dining rooms refreshment rooms",
      "restaurant",
      "take away",
      "cocktail wine bar",
      "coffee rooms",
      "indian restaurant takeaway",
      "italian restaurant delicatessen",
      "italian pizza",
      "japanese restaurant",
      "kebab"
    ]
  },
  {
    id: "emerging-business-types-last-25-years",
    scope: "current",
    yearRange: [2001, 2026],
    searchTerms: [
      "coffee",
      "cafe bistro patisserie sandwich bar brasserie delicatessen snack bar",
      "restaurant",
      "take away",
      "cocktail wine bar",
      "charity shop",
      "lifestyle shop",
      "hair beauty salon",
      "estate agent",
      "japanese restaurant",
      "indian restaurant takeaway",
      "italian pizza"
    ]
  },
  {
    id: "beauty-and-wellness",
    scope: "all",
    searchTerms: [
      "hairdresser barber hair beauty salon",
      "dental",
      "optician",
      "perfumer",
      "chemist",
      "physician surgeon",
      "pharmacy"
    ]
  },
  {
    id: "fashion-corridor",
    scope: "all",
    searchTerms: [
      "clothes shop",
      "menswear",
      "womenswear ladies outfitter",
      "childrens wear",
      "dressmaker",
      "tailor",
      "milliner",
      "hosier",
      "shoe shop",
      "jeweller",
      "lifestyle shop"
    ]
  },
  {
    id: "current-vacancies-snapshot",
    scope: "current",
    currentStatus: "vacant",
    sortMode: "vacant-first",
    searchTerms: []
  },
  {
    id: "retail-to-services-transition",
    scope: "all",
    searchTerms: [
      "grocer",
      "butcher",
      "baker",
      "fishmonger",
      "greengrocer",
      "fruiterer",
      "confectioner",
      "clothes shop",
      "shoe shop",
      "bookseller",
      "toy dealer",
      "estate agent",
      "solicitor",
      "accountant",
      "dental",
      "optician",
      "funeral directors undertakers",
      "dry cleaners",
      "hairdresser barber",
      "motor engineer repair",
      "builder decorator"
    ]
  }
];
const refs = {
  topNav: document.querySelector(".top-nav"),
  mobileNavOpenBtn: document.getElementById("mobileNavOpenBtn"),
  navLookupBtn: document.getElementById("navLookupBtn"),
  navExplorerBtn: document.getElementById("navExplorerBtn"),
  navDashboardBtn: document.getElementById("navDashboardBtn"),
  navSurveyBtn: document.getElementById("navSurveyBtn"),
  navDocumentBtn: document.getElementById("navDocumentBtn"),
  navAboutBtn: document.getElementById("navAboutBtn"),
  navMoreBtn: document.getElementById("navMoreBtn"),
  navMorePanel: document.getElementById("topNavMorePanel"),
  lookupView: document.getElementById("lookupView"),
  explorerView: document.getElementById("explorerView"),
  dashboardView: document.getElementById("dashboardView"),
  surveyView: document.getElementById("surveyView"),
  documentView: document.getElementById("documentView"),
  aboutView: document.getElementById("aboutView"),
  dashboardCards: document.getElementById("dashboardCards"),
  surveyPhotoCount: document.getElementById("surveyPhotoCount"),
  surveyViewport: document.getElementById("surveyViewport"),
  surveyCanvas: document.getElementById("surveyCanvas"),
  surveyStage: document.querySelector("#surveyView .survey-stage"),
  surveyMinimap: document.getElementById("surveyMinimap"),
  surveyOpenNavigatorBtn: document.getElementById("surveyOpenNavigatorBtn"),
  surveyMinimapToggle: document.getElementById("surveyMinimapToggle"),
  surveyMinimapHeader: document.querySelector("#surveyMinimap .survey-minimap-header"),
  surveyMinimapBody: document.getElementById("surveyMinimapBody"),
  surveyMinimapContent: document.getElementById("surveyMinimapContent"),
  surveyMinimapCanvas: document.getElementById("surveyMinimapCanvas"),
  surveyMinimapViewportRect: document.getElementById("surveyMinimapViewportRect"),
  surveyStreetModeBtn: document.getElementById("surveyStreetModeBtn"),
  surveyTimelineModeBtn: document.getElementById("surveyTimelineModeBtn"),
  surveyAnnualModeBtn: document.getElementById("surveyAnnualModeBtn"),
  surveyMobileModeToggle: document.getElementById("surveyMobileModeToggle"),
  surveyMobileAddressModeBtn: document.getElementById("surveyMobileAddressModeBtn"),
  surveyMobileYearModeBtn: document.getElementById("surveyMobileYearModeBtn"),
  surveyAnnualYearWrap: document.getElementById("surveyAnnualYearWrap"),
  surveyAnnualYearSelect: document.getElementById("surveyAnnualYearSelect"),
  surveyAnnualCurrentWrap: document.getElementById("surveyAnnualCurrentWrap"),
  surveyAnnualCurrentToggle: document.getElementById("surveyAnnualCurrentToggle"),
  surveyTimelineSortWrap: document.getElementById("surveyTimelineSortWrap"),
  surveyTimelineSortSelect: document.getElementById("surveyTimelineSortSelect"),
  surveyChangeFilterSelect: document.getElementById("surveyChangeFilterSelect"),
  surveyZoomControls: document.getElementById("surveyZoomControls"),
  surveyZoomOverviewBtn: document.getElementById("surveyZoomOverviewBtn"),
  surveyZoomInspectBtn: document.getElementById("surveyZoomInspectBtn"),
  surveyResetViewBtn: document.getElementById("surveyResetViewBtn"),
  surveyPanpad: document.getElementById("surveyPanpad"),
  surveyPanUpBtn: document.getElementById("surveyPanUpBtn"),
  surveyPanLeftBtn: document.getElementById("surveyPanLeftBtn"),
  surveyPanRightBtn: document.getElementById("surveyPanRightBtn"),
  surveyPanDownBtn: document.getElementById("surveyPanDownBtn"),
  surveyLightbox: document.getElementById("surveyLightbox"),
  surveyLightboxBackdrop: document.getElementById("surveyLightboxBackdrop"),
  surveyLightboxPrevBtn: document.getElementById("surveyLightboxPrevBtn"),
  surveyLightboxNextBtn: document.getElementById("surveyLightboxNextBtn"),
  surveyLightboxCloseBtn: document.getElementById("surveyLightboxCloseBtn"),
  surveyLightboxTitle: document.getElementById("surveyLightboxTitle"),
  surveyLightboxNote: document.getElementById("surveyLightboxNote"),
  surveyLightboxMapsLink: document.getElementById("surveyLightboxMapsLink"),
  surveyLightboxStage: document.querySelector("#surveyLightbox .survey-lightbox-stage"),
  surveyLightboxImage: document.getElementById("surveyLightboxImage"),
  surveyLightboxEmptyState: document.getElementById("surveyLightboxEmptyState"),
  surveyLightboxEmptyTitle: document.getElementById("surveyLightboxEmptyTitle"),
  surveyLightboxEmptyBody: document.getElementById("surveyLightboxEmptyBody"),
  surveyLightboxStageMeta: document.getElementById("surveyLightboxStageMeta"),
  surveyLightboxStageMetaText: document.getElementById("surveyLightboxStageMetaText"),
  surveyLightboxTimelineBtn: document.getElementById("surveyLightboxTimelineBtn"),
  surveyLightboxTimelinePanel: document.getElementById("surveyLightboxTimelinePanel"),
  surveyLightboxTimelineList: document.getElementById("surveyLightboxTimelineList"),
  surveyLightboxAddressInput: document.getElementById("surveyLightboxAddressInput"),
  surveyLightboxAddressSuggestions: document.getElementById("surveyLightboxAddressSuggestions"),
  lookupSearchBox: document.getElementById("lookupSearchBox"),
  lookupSearchInput: document.getElementById("lookupSearchInput"),
  lookupSuggestions: document.getElementById("lookupSuggestions"),
  lookupResetBtn: document.getElementById("lookupResetBtn"),
  lookupIntro: document.getElementById("lookupIntro"),
  lookupMeta: document.getElementById("lookupMeta"),
  lookupCurrentOnlyControl: document.getElementById("lookupCurrentOnlyControl"),
  lookupCurrentOnlyToggle: document.getElementById("lookupCurrentOnlyToggle"),
  lookupResults: document.getElementById("lookupResults"),
  appShell: document.getElementById("appShell"),
  sidePanelToggle: document.getElementById("sidePanelToggle"),
  controls: document.querySelector(".controls"),
  mainPanel: document.querySelector(".main-panel"),
  timeline: document.getElementById("timeline"),
  meta: document.getElementById("meta"),
  explorerSummarySection: document.getElementById("explorerSummarySection"),
  explorerSummaryDetails: document.getElementById("explorerSummaryDetails"),
  explorerSummaryToggleState: document.getElementById("explorerSummaryToggleState"),
  explorerSummaryTitle: document.getElementById("explorerSummaryTitle"),
  explorerSummaryCards: document.getElementById("explorerSummaryCards"),
  trendSection: document.getElementById("trendSection"),
  trendDetails: document.getElementById("trendDetails"),
  trendToggleState: document.getElementById("trendToggleState"),
  trendScaleToggle: document.getElementById("trendScaleMode"),
  trendChart: document.getElementById("trendChart"),
  trendEmpty: document.getElementById("trendEmpty"),
  streetContext: document.getElementById("streetContext"),
  streetContextDetails: document.getElementById("streetContextDetails"),
  streetContextToggleState: document.getElementById("streetContextToggleState"),
  streetContextSummary: document.getElementById("streetContextSummary"),
  streetNorthLane: document.getElementById("streetNorthLane"),
  streetSouthLane: document.getElementById("streetSouthLane"),
  sortSelect: document.getElementById("sortSelect"),
  sortSelectMobile: document.getElementById("sortSelectMobile"),
  timelineRowActions: document.getElementById("timelineRowActions"),
  openAllRowsInlineBtn: document.getElementById("openAllRowsInlineBtn"),
  closeAllRowsInlineBtn: document.getElementById("closeAllRowsInlineBtn"),
  zoomSlider: document.getElementById("zoomSlider"),
  zoomOutValue: document.getElementById("zoomOutValue"),
  searchInput: document.getElementById("searchInput"),
  addressInput: document.getElementById("addressInput"),
  searchModeToggle: document.getElementById("searchModeToggle"),
  searchModeKeywordBtn: document.getElementById("searchModeKeywordBtn"),
  searchModeAddressBtn: document.getElementById("searchModeAddressBtn"),
  addressControl: document.querySelector(".address-control"),
  searchControl: document.querySelector(".search-control"),
  addressTextInput: document.getElementById("addressTextInput"),
  addressPills: document.getElementById("addressPills"),
  addressSuggestions: document.getElementById("addressSuggestions"),
  addressClearBtn: document.getElementById("addressClearBtn"),
  searchTextInput: document.getElementById("searchTextInput"),
  searchClearBtn: document.getElementById("searchClearBtn"),
  storyPresetSelect: document.getElementById("storyPresetSelect"),
  storyPresetResetBtn: document.getElementById("storyPresetResetBtn"),
  searchPills: document.getElementById("searchPills"),
  searchSuggestions: document.getElementById("searchSuggestions"),
  shopScopeFilter: document.getElementById("shopScopeFilter"),
  currentStatusFilter: document.getElementById("currentStatusFilter"),
  changeIntensityFilter: document.getElementById("changeIntensityFilter"),
  yearMinRange: document.getElementById("yearMinRange"),
  yearMaxRange: document.getElementById("yearMaxRange"),
  yearMinBubble: document.getElementById("yearMinBubble"),
  yearMaxBubble: document.getElementById("yearMaxBubble"),
  yearTickScale: document.getElementById("yearTickScale"),
  yearRangeResetBtn: document.getElementById("yearRangeResetBtn"),
  ageRangeResetBtn: document.getElementById("ageRangeResetBtn"),
  yearSliderStack: document.querySelector(".year-slider-stack"),
  ageMinRange: document.getElementById("ageMinRange"),
  ageMaxRange: document.getElementById("ageMaxRange"),
  ageMinBubble: document.getElementById("ageMinBubble"),
  ageMaxBubble: document.getElementById("ageMaxBubble"),
  ageTickScale: document.getElementById("ageTickScale"),
  ageSliderStack: document.querySelector(".age-slider-stack"),
  vacantToggle: document.getElementById("vacantToggle"),
  bookmarkedOnlyToggle: document.getElementById("bookmarkedOnlyToggle"),
  bookmarkedOnlyControl: document.querySelector(".meta-bookmarked"),
  rowTemplate: document.getElementById("rowTemplate"),
  tooltip: document.getElementById("tooltip"),
  kpiInfoModal: document.getElementById("kpiInfoModal"),
  kpiInfoModalBackdrop: document.getElementById("kpiInfoModalBackdrop"),
  kpiInfoModalTitle: document.getElementById("kpiInfoModalTitle"),
  kpiInfoModalBody: document.getElementById("kpiInfoModalBody"),
  kpiInfoModalCloseBtn: document.getElementById("kpiInfoModalCloseBtn"),
  mobileQuickActions: document.getElementById("mobileQuickActions"),
  mobileOpenAllRowsBtn: document.getElementById("mobileOpenAllRowsBtn"),
  mobileCloseAllRowsBtn: document.getElementById("mobileCloseAllRowsBtn"),
  mobileBackToTop: document.getElementById("mobileBackToTop"),
  surveyDesktopBackToTop: document.getElementById("surveyDesktopBackToTop"),
  themeToggleGroup: document.getElementById("themeToggleGroup"),
  themeLightBtn: document.getElementById("themeLightBtn"),
  themeDarkBtn: document.getElementById("themeDarkBtn")
};

function setMobileMoreMenuOpen(open) {
  if (!refs.topNav || !refs.navMoreBtn || !refs.navMorePanel) return;
  const isOpen = !!open;
  if (refs.mobileNavOpenBtn) {
    refs.mobileNavOpenBtn.hidden = isOpen;
    refs.mobileNavOpenBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    refs.mobileNavOpenBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  }
  refs.navMoreBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  refs.navMoreBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  refs.navMoreBtn.classList.toggle("is-open", isOpen);
  refs.topNav.classList.toggle("is-menu-open", isOpen);
  refs.navMorePanel.hidden = !isOpen;
  refs.navMorePanel.setAttribute("aria-hidden", isOpen ? "false" : "true");
  document.body.classList.toggle("mobile-nav-open", isOpen);
}

const SEARCH_INPUT_DEFAULT_PLACEHOLDER = refs.searchTextInput
  ? refs.searchTextInput.getAttribute("placeholder") || ""
  : "";

const state = {
  shops: [],
  years: [],
  minYear: 0,
  maxYear: 0,
  selectedMinIdx: 0,
  selectedMaxIdx: 0,
  minBusinessAge: 0,
  maxBusinessAge: 0,
  selectedMinBusinessAge: 0,
  selectedMaxBusinessAge: 0,
  zoomScale: 1,
  sortMode: "odd-first",
  searchTerms: [],
  addressTerms: [],
  searchIndexTerms: [],
  addressIndexTerms: [],
  searchCountCache: new Map(),
  visibleShopsCache: new Map(),
  renderableSegmentsCache: new Map(),
  resourceCache: new Map(),
  resourceInflight: new Map(),
  fetchDiagnostics: new Map(),
  fetchDiagnosticsPanel: null,
  mutedSearchSignatures: new Set(),
  searchSuggestionTimer: null,
  addressSuggestionTimer: null,
  searchTermColors: new Map(),
  nextSearchColorIndex: 0,
  trendVisibleLast: false,
  currentShopNumbers: new Set(),
  pinnedRows: [],
  draggingPinnedRow: null,
  expandedRows: new Set(),
  theme: "light",
  searchMode: "keyword",
  searchSuggestionActiveIndex: -1,
  addressSuggestionActiveIndex: -1,
  lookupSuggestionActiveIndex: -1,
  quickLookupBusinessIndex: [],
  quickLookupCategoryIndex: [],
  trendScaleMode: "snapshot",
  activeView: "lookup",
  quickLookupQuery: "",
  dashboardRows: [],
  dashboardKpiValues: {},
  dashboardAgeBreakdown: [],
  observedChurnRanges: [],
  occupancyRateSeries: [],
  kpiInfoModalReturnFocus: null,
  dashboardKpiTextMode: "label",
  dashboardLiveLoaded: false,
  dashboardLiveLoading: false,
  dashboardLiveFailed: false,
  dashboardSupportLoaded: false,
  dashboardSupportLoading: false,
  dashboardSupportFailed: false,
  dashboardSupportObserver: null,
  dashboardFeature: null,
  dashboardFeaturePromise: null,
  timelineRefinements: [],
  rowDidYouKnowFactByAddress: new Map(),
  pendingDeepLinkAddress: null,
  mobileHeaderImageApplied: false,
  pageHeaderStripLoaded: false,
  surveyZoomPercent: SURVEY_ZOOM_LEVELS[1].percent,
  surveyZoomLevelIndex: 1,
  surveyMode: "timeline",
  surveyMobileMode: "address",
  surveyAnnualYear: 0,
  surveyAnnualDimNonCurrent: false,
  surveyTimelineSort: "odd-first",
  surveyChangeFilter: "all",
  surveySelectedAddress: null,
  surveySelectedYear: null,
  surveyLoadedAddresses: new Set(),
  surveyLoadedTileSrc: new Map(),
  surveyRawPaletteByTile: new Map(),
  surveyPaletteByTile: new Map(),
  surveyAssetKeys: new Set(),
  surveyThumbSrcByTile: new Map(),
  surveyFullSrcByTile: new Map(),
  surveyManifestLoaded: false,
  shopDetailsByNumber: new Map(),
  surveyPendingPaletteKeys: new Set(),
  surveyPendingFocusTile: null,
  surveyCanvasMetrics: null,
  surveyMinimapCollapsed: false,
  surveyMinimapDrag: null,
  surveyMinimapPosition: null,
  surveyDrag: null,
  surveyHydrateRaf: null,
  surveyPanHold: null,
  surveyIdlePreloadTimeout: null,
  surveyZoomTransitionTimer: null,
  surveyShouldFocusSelection: false,
  surveyMobileExpandedKeys: new Set(),
  surveyLightboxReturnFocus: null,
  surveyLightboxContext: null,
  surveyLightboxAddressOptions: [],
  surveyLightboxTimelineOpen: false,
  surveyLightboxTimelineSegmentKey: "",
  surveyLightboxTimelineHideTimer: null
};

function setCacheValue(cache, key, value, limit) {
  if (cache.size >= limit) {
    cache.clear();
  }
  cache.set(key, value);
}

function formatDiagnosticBytes(bytes) {
  const value = Number(bytes || 0);
  if (!Number.isFinite(value) || value <= 0) return "0 B";
  if (value < 1024) return `${value} B`;
  if (value < 1024 * 1024) return `${(value / 1024).toFixed(1)} KB`;
  return `${(value / (1024 * 1024)).toFixed(2)} MB`;
}

function updateFetchDiagnostics(url, { size = 0, network = false, fromCache = false, duplicate = false } = {}) {
  if (!DEV_DIAGNOSTICS_ENABLED) return;
  const key = String(url || "");
  const existing = state.fetchDiagnostics.get(key) || {
    url: key,
    attempts: 0,
    network: 0,
    cacheHits: 0,
    duplicates: 0,
    bytes: 0
  };
  existing.attempts += 1;
  if (network) existing.network += 1;
  if (fromCache) existing.cacheHits += 1;
  if (duplicate) existing.duplicates += 1;
  if (network && size > 0) existing.bytes = size;
  state.fetchDiagnostics.set(key, existing);
  renderFetchDiagnosticsPanel();
}

function ensureFetchDiagnosticsPanel() {
  if (!DEV_DIAGNOSTICS_ENABLED || typeof document === "undefined") return null;
  if (state.fetchDiagnosticsPanel instanceof HTMLElement) return state.fetchDiagnosticsPanel;
  const panel = document.createElement("aside");
  panel.className = "dev-fetch-diagnostics";
  panel.setAttribute("aria-live", "polite");
  document.body.appendChild(panel);
  state.fetchDiagnosticsPanel = panel;
  return panel;
}

function renderFetchDiagnosticsPanel() {
  const panel = ensureFetchDiagnosticsPanel();
  if (!panel) return;
  const rows = [...state.fetchDiagnostics.values()]
    .sort((a, b) => b.network - a.network || b.bytes - a.bytes || a.url.localeCompare(b.url))
    .slice(0, 8);
  if (!rows.length) {
    panel.hidden = true;
    return;
  }
  panel.hidden = false;
  panel.innerHTML = `
    <div class="dev-fetch-diagnostics-title">Network diagnostics</div>
    ${rows
      .map(
        (row) => `
          <div class="dev-fetch-diagnostics-row">
            <div class="dev-fetch-diagnostics-url">${escapeHtml(row.url.replace(window.location.origin, ""))}</div>
            <div class="dev-fetch-diagnostics-meta">
              <span>${row.network} net</span>
              <span>${row.cacheHits} cache</span>
              <span>${row.duplicates} dup</span>
              <span>${formatDiagnosticBytes(row.bytes)}</span>
            </div>
          </div>
        `
      )
      .join("")}
  `;
}

async function fetchTextCached(url) {
  const key = String(url || "");
  if (!key) throw new Error("Missing resource URL");
  if (state.resourceCache.has(key)) {
    updateFetchDiagnostics(key, { fromCache: true });
    return state.resourceCache.get(key);
  }
  if (state.resourceInflight.has(key)) {
    updateFetchDiagnostics(key, { duplicate: true });
    return state.resourceInflight.get(key);
  }

  const pending = (async () => {
    const response = await fetch(key);
    if (!response.ok) throw new Error(`Request failed (${response.status}) for ${key}`);
    const text = await response.text();
    const bytes = new TextEncoder().encode(text).length;
    state.resourceCache.set(key, text);
    updateFetchDiagnostics(key, { network: true, size: bytes });
    return text;
  })();

  state.resourceInflight.set(key, pending);
  try {
    return await pending;
  } finally {
    state.resourceInflight.delete(key);
  }
}

async function fetchJsonCached(url) {
  return JSON.parse(await fetchTextCached(url));
}

function clearDerivedSelectorCaches() {
  state.visibleShopsCache.clear();
  state.renderableSegmentsCache.clear();
}

function applyTheme(theme) {
  const next = theme === "dark" ? "dark" : "light";
  state.theme = next;
  document.documentElement.setAttribute("data-theme", next);
  if (refs.themeLightBtn && refs.themeDarkBtn) {
    const lightActive = next === "light";
    refs.themeLightBtn.classList.toggle("is-active", lightActive);
    refs.themeDarkBtn.classList.toggle("is-active", !lightActive);
    refs.themeLightBtn.setAttribute("aria-pressed", lightActive ? "true" : "false");
    refs.themeDarkBtn.setAttribute("aria-pressed", lightActive ? "false" : "true");
  }
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch (_) {
    /* no-op if storage is unavailable */
  }
}

function loadThemePreference() {
  applyTheme("light");
}

function applySearchMode(mode, { clearInactive = true } = {}) {
  const next = mode === "address" ? "address" : "keyword";
  state.searchMode = next;
  const isKeyword = next === "keyword";
  if (refs.searchModeKeywordBtn && refs.searchModeAddressBtn) {
    refs.searchModeKeywordBtn.classList.toggle("is-active", isKeyword);
    refs.searchModeAddressBtn.classList.toggle("is-active", !isKeyword);
    refs.searchModeKeywordBtn.setAttribute("aria-pressed", isKeyword ? "true" : "false");
    refs.searchModeAddressBtn.setAttribute("aria-pressed", isKeyword ? "false" : "true");
  }
  if (refs.searchControl) refs.searchControl.style.display = isKeyword ? "" : "none";
  if (refs.addressControl) refs.addressControl.style.display = isKeyword ? "none" : "";

  if (clearInactive) {
    if (isKeyword) {
      state.addressTerms = [];
      if (refs.addressTextInput) refs.addressTextInput.value = "";
      renderAddressPills();
      clearAddressSuggestions();
    } else {
      state.mutedSearchSignatures.clear();
      state.searchTerms = [];
      if (refs.searchTextInput) refs.searchTextInput.value = "";
      renderSearchPills();
      clearSuggestions();
    }
  }
}

function applySidePanelCollapsed(collapsed) {
  const isCollapsed = !!collapsed;
  if (refs.appShell) {
    refs.appShell.classList.toggle("is-sidebar-collapsed", isCollapsed);
  }
  if (refs.sidePanelToggle) {
    const mobile = isMobileViewport();
    if (mobile) {
      refs.sidePanelToggle.textContent = "▾";
    } else {
      refs.sidePanelToggle.textContent = isCollapsed ? "↦" : "↤";
    }
    refs.sidePanelToggle.classList.toggle("is-open", !isCollapsed);
    refs.sidePanelToggle.setAttribute("aria-expanded", isCollapsed ? "false" : "true");
    refs.sidePanelToggle.setAttribute(
      "aria-label",
      isCollapsed ? "Expand Filters Panel" : "Collapse Filters Panel"
    );
  }
  try {
    window.localStorage.setItem(SIDEPANEL_STORAGE_KEY, isCollapsed ? "1" : "0");
  } catch (_) {
    /* no-op if storage is unavailable */
  }
  updateStickyOffsets();
  updateMobileBackToTopVisibility();
}

function updateAddressSetLabels() {
  if (!refs.shopScopeFilter) return;
  const currentOption = refs.shopScopeFilter.querySelector('option[value="current"]');
  const allOption = refs.shopScopeFilter.querySelector('option[value="all"]');
  if (!currentOption || !allOption) return;

  const allNumbers = new Set(state.shops.map((shop) => String(shop.number || "").trim()).filter(Boolean));
  const currentNumbers =
    state.currentShopNumbers instanceof Set ? state.currentShopNumbers : new Set();

  currentOption.textContent = `${currentNumbers.size} - Current Shops Only`;
  allOption.textContent = `${allNumbers.size} - All (Incl. residential and demolished)`;
}

function updateSurveyNavLabel() {
  if (!refs.navSurveyBtn) return;
  refs.navSurveyBtn.textContent = "Photo Survey";
  if (refs.surveyView) refs.surveyView.setAttribute("aria-label", "Photo Survey View");
}

function loadSidePanelPreference() {
  try {
    const stored = window.localStorage.getItem(SIDEPANEL_STORAGE_KEY);
    if (stored === "1") {
      applySidePanelCollapsed(true);
      return;
    }
  } catch (_) {
    /* no-op if storage is unavailable */
  }
  applySidePanelCollapsed(false);
}

function getAddressDeepLinkFromLocation() {
  if (typeof window === "undefined") return "";
  try {
    const url = new URL(window.location.href);
    return compactSpace(url.searchParams.get("address") || "");
  } catch (_) {
    return "";
  }
}

function buildAddressDeepLink(number) {
  if (typeof window === "undefined") return "";
  const clean = compactSpace(String(number || ""));
  if (!clean) return "";
  const url = new URL(window.location.href);
  url.searchParams.set("address", clean);
  url.hash = "#explorer";
  return url.toString();
}

function getQuickLookupQueryFromLocation() {
  if (typeof window === "undefined") return "";
  try {
    const url = new URL(window.location.href);
    return compactSpace(url.searchParams.get("q") || "");
  } catch (_) {
    return "";
  }
}

function buildQuickLookupDeepLink(query) {
  if (typeof window === "undefined") return "";
  const clean = compactSpace(String(query || ""));
  if (!clean) return "";
  const url = new URL(window.location.href);
  url.searchParams.delete("address");
  url.searchParams.set("q", clean);
  url.hash = "#lookup";
  return url.toString();
}

function closeAllShareMenus() {
  if (typeof document === "undefined") return;
  document.querySelectorAll(".share-menu.open").forEach((menu) => {
    menu.classList.remove("open");
    menu.hidden = true;
  });
  document.querySelectorAll(".shop-row.share-open, .lookup-result-card.share-open").forEach((row) => {
    row.classList.remove("share-open");
  });
}

function showShareToast(message) {
  if (typeof document === "undefined") return;
  let toast = document.getElementById("shareToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "shareToast";
    toast.className = "share-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(showShareToast._timer);
  showShareToast._timer = window.setTimeout(() => {
    toast.classList.remove("visible");
  }, 1600);
}

async function copyTextToClipboard(text) {
  if (!text) return false;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (_) {
    /* fallback below */
  }
  try {
    const input = document.createElement("textarea");
    input.value = text;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    const ok = document.execCommand("copy");
    input.remove();
    return !!ok;
  } catch (_) {
    return false;
  }
}

async function buildAddressTimelineClipboardText(number) {
  const normalized = normalizeSurveyAddressText(number);
  if (!normalized) return "";
  let shop = state.shops.find((entry) => normalizeSurveyAddressText(entry.number) === normalized) || null;
  if (!shop) {
    const detail = await ensureShopDetailLoaded(normalized);
    if (detail) {
      shop = buildShopFromDetail(normalized, detail);
    }
  }
  if (!shop || !Array.isArray(shop.segments) || !shop.segments.length) return "";
  const timelineLines = shop.segments
    .filter((segment) => segment.kind !== "nodata")
    .map((segment) => `${formatHistoryYearRange(segment)}: ${getDisplayLabelForSegment(segment)}`)
    .join("\n");
  return `The history of ${normalized} Stoke Newington Church Street:

${timelineLines}`;
}

function applyAddressDeepLinkIfNeeded() {
  if (!state.pendingDeepLinkAddress || !refs.timeline) return;
  const target = normalizeAddressId(state.pendingDeepLinkAddress);
  if (!target) {
    state.pendingDeepLinkAddress = null;
    return;
  }
  const row = [...refs.timeline.querySelectorAll(".shop-row[data-shop-number]")].find(
    (el) => normalizeAddressId(el.dataset.shopNumber || "") === target
  );
  if (!row) return;
  const number = String(row.dataset.shopNumber || "");
  scrollToShopRow(number, { expand: true });
  state.pendingDeepLinkAddress = null;
}

function getTopViewFromLocation() {
  if (getQuickLookupQueryFromLocation()) return "lookup";
  if (typeof window === "undefined") return null;
  const hash = String(window.location.hash || "").replace(/^#/, "").trim().toLowerCase();
  if (!hash) return null;
  if (hash === "lookup" || hash === "quick-lookup" || hash === "find-a-shop" || hash === "search") return "lookup";
  if (hash === "about" || hash === "about-project" || hash === "about-this-project") return "about";
  if (hash === "dashboard" || hash === "street-dashboard") return "dashboard";
  if (hash === "survey" || hash === "shop-survey") return "survey";
  if (hash === "book" || hash === "the-book" || hash === "document" || hash === "project-document") return "book";
  if (hash === "explorer" || hash === "timeline-explorer") return "explorer";
  return null;
}

function setTopViewHash(view) {
  if (typeof window === "undefined") return;
  const nextHash =
    view === "lookup"
      ? "#lookup"
      : view === "about"
      ? "#about"
      : view === "dashboard"
      ? "#dashboard"
      : view === "survey"
        ? "#survey"
        : view === "book"
          ? "#book"
          : "#explorer";
  if (window.location.hash === nextHash) return;
  window.history.replaceState(null, "", nextHash);
}

function setActiveTopView(view, options = {}) {
  const { syncHash = false } = options;
  const next =
    view === "lookup"
      ? "lookup"
      : view === "about"
      ? "about"
      : view === "dashboard"
      ? "dashboard"
      : view === "survey"
        ? "survey"
        : view === "book"
          ? "book"
          : "explorer";
  state.activeView = next;
  const lookupActive = next === "lookup";
  const explorerActive = next === "explorer";
  const aboutActive = next === "about";
  const dashboardActive = next === "dashboard";
  const surveyActive = next === "survey";
  const documentActive = next === "book";
  const moreActive = aboutActive || documentActive;

  if (refs.lookupView) {
    refs.lookupView.hidden = !lookupActive;
    refs.lookupView.classList.toggle("is-active", lookupActive);
  }
  if (refs.explorerView) {
    refs.explorerView.hidden = !explorerActive;
    refs.explorerView.classList.toggle("is-active", explorerActive);
  }
  if (refs.dashboardView) {
    refs.dashboardView.hidden = !dashboardActive;
    refs.dashboardView.classList.toggle("is-active", dashboardActive);
  }
  if (refs.aboutView) {
    refs.aboutView.hidden = !aboutActive;
    refs.aboutView.classList.toggle("is-active", aboutActive);
  }
  if (refs.surveyView) {
    refs.surveyView.hidden = !surveyActive;
    refs.surveyView.classList.toggle("is-active", surveyActive);
  }
  if (refs.documentView) {
    refs.documentView.hidden = !documentActive;
    refs.documentView.classList.toggle("is-active", documentActive);
  }
  if (refs.navLookupBtn) {
    refs.navLookupBtn.classList.toggle("is-active", lookupActive);
    if (lookupActive) refs.navLookupBtn.setAttribute("aria-current", "page");
    else refs.navLookupBtn.removeAttribute("aria-current");
  }
  if (refs.navExplorerBtn) {
    refs.navExplorerBtn.classList.toggle("is-active", explorerActive);
    if (explorerActive) refs.navExplorerBtn.setAttribute("aria-current", "page");
    else refs.navExplorerBtn.removeAttribute("aria-current");
  }
  if (refs.navDashboardBtn) {
    refs.navDashboardBtn.classList.toggle("is-active", dashboardActive);
    if (dashboardActive) refs.navDashboardBtn.setAttribute("aria-current", "page");
    else refs.navDashboardBtn.removeAttribute("aria-current");
  }
  if (refs.navAboutBtn) {
    refs.navAboutBtn.classList.toggle("is-active", aboutActive);
    if (aboutActive) refs.navAboutBtn.setAttribute("aria-current", "page");
    else refs.navAboutBtn.removeAttribute("aria-current");
  }
  if (refs.navSurveyBtn) {
    refs.navSurveyBtn.classList.toggle("is-active", surveyActive);
    if (surveyActive) refs.navSurveyBtn.setAttribute("aria-current", "page");
    else refs.navSurveyBtn.removeAttribute("aria-current");
  }
  if (refs.navDocumentBtn) {
    refs.navDocumentBtn.classList.toggle("is-active", documentActive);
    if (documentActive) refs.navDocumentBtn.setAttribute("aria-current", "page");
    else refs.navDocumentBtn.removeAttribute("aria-current");
  }
  if (refs.navMoreBtn) {
    refs.navMoreBtn.classList.toggle("is-active", moreActive);
    if (moreActive) refs.navMoreBtn.setAttribute("aria-current", "page");
    else refs.navMoreBtn.removeAttribute("aria-current");
  }
  setMobileMoreMenuOpen(false);
  if (syncHash) {
    setTopViewHash(next);
  }
  if (surveyActive) {
    ensureSurveyManifestLoaded();
  }
  if (dashboardActive) {
    ensureDashboardFeatureLoaded().catch((err) => {
      console.warn("Dashboard feature unavailable:", err);
    });
    ensureDashboardLiveDataLoaded();
  } else if (state.dashboardSupportObserver) {
    state.dashboardSupportObserver.disconnect();
    state.dashboardSupportObserver = null;
  }
  if (documentActive) {
    ensureBookPreviewLoaded();
  }
}

function compactSpace(value) {
  return value.replace(/\s+/g, " ").trim();
}

function normalizeSurveyAddressText(value) {
  return compactSpace(String(value || ""))
    .replace(/^(\d+)\.0$/, "$1")
    .replace(/^(\d+)\s*([A-Za-z]+)$/, "$1$2")
    .replace(/^(\d+)([A-Za-z]+)$/, (_, num, suffix) => `${num}${String(suffix).toLowerCase()}`);
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isVacant(value) {
  return /^-\s*-\s*-$/.test(value);
}

function stripTagAnnotations(value) {
  return String(value || "").replace(/\s*\[Tag:[^\]]*\]\s*/gi, " ");
}

function normalizeEntry(value) {
  const text = compactSpace(stripTagAnnotations(value));
  if (!text) return { key: "", label: "", kind: "nodata" };
  if (isVacant(text)) return { key: "VACANT", label: "Vacant / not listed", kind: "vacant" };
  return { key: text, label: text, kind: "active" };
}

function normalizeForMatch(value) {
  return compactSpace(String(value || "").toLowerCase().replace(/[^a-z0-9]+/g, " "));
}

function parseGvizJsonRows(payloadText) {
  const start = payloadText.indexOf("{");
  const end = payloadText.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) {
    throw new Error("Unexpected GViz response format");
  }

  const payload = JSON.parse(payloadText.slice(start, end + 1));
  const table = payload.table;
  if (!table || !Array.isArray(table.cols) || !Array.isArray(table.rows)) {
    throw new Error("GViz payload missing table data");
  }

  const readCell = (cell) => {
    if (!cell) return "";
    if (cell.v !== null && cell.v !== undefined) return String(cell.v);
    if (cell.f !== null && cell.f !== undefined) return String(cell.f);
    return "";
  };

  const colHeaders = table.cols.map((col) => String(col.label || col.id || ""));
  const dataRows = table.rows.map((row) => {
    const cells = Array.isArray(row.c) ? row.c : [];
    return colHeaders.map((_, idx) => readCell(cells[idx]));
  });

  let headers = colHeaders;
  if (!headers.some((cell) => /^\d{4}$/.test(compactSpace(cell))) && dataRows.length > 0) {
    const firstRow = dataRows[0].map((cell) => compactSpace(cell));
    if (firstRow.some((cell) => /^\d{4}$/.test(cell))) {
      headers = firstRow;
      dataRows.shift();
    }
  }

  return [headers, ...dataRows];
}

function parseCsvRows(csvText) {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;

  for (let index = 0; index < csvText.length; index += 1) {
    const char = csvText[index];
    const next = csvText[index + 1];

    if (inQuotes) {
      if (char === '"' && next === '"') {
        cell += '"';
        index += 1;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        cell += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
      continue;
    }
    if (char === ",") {
      row.push(cell);
      cell = "";
      continue;
    }
    if (char === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
      continue;
    }
    if (char !== "\r") {
      cell += char;
    }
  }

  row.push(cell);
  rows.push(row);
  return rows.filter((entry) => entry.length > 1 || compactSpace(String(entry[0] || "")));
}

function buildSimplifiedIndex(rows) {
  const index = new Map();

  rows.slice(1).forEach((row) => {
    const cells = row.map((cell) => compactSpace(String(cell || "")));
    const numberCell = cells
      .map((cell) => normalizeSurveyAddressText(cell))
      .find((cell) => /^\d+[A-Za-z]+?$/.test(cell) || /^\d+$/.test(cell));
    if (!numberCell) return;
    const fullText = normalizeForMatch(cells.join(" "));
    if (!fullText) return;
    const previous = index.get(numberCell) || "";
    index.set(numberCell, `${previous} ${fullText}`.trim());
  });

  return index;
}

function buildCurrentShopNumberSet(rows) {
  const set = new Set();
  rows.forEach((row) => {
    const rawAddress = normalizeSurveyAddressText(String((row && row[0]) || ""));
    if (!rawAddress || !/^\d+[A-Za-z]*$/.test(rawAddress)) return;
    const normalized = normalizeSearchTerm(rawAddress);
    if (["address", "addresses", "shop", "shop number", "number"].includes(normalized)) return;
    set.add(rawAddress);
  });
  return set;
}

function canAssignBySimplified(targetNumber, businessName, simplifiedIndex) {
  if (!simplifiedIndex || simplifiedIndex.size === 0) return false;
  const targetText = simplifiedIndex.get(targetNumber);
  if (!targetText) return false;

  const businessText = normalizeForMatch(businessName);
  if (!businessText || businessText.length < 3) return false;

  const aliases = new Set([businessText]);
  const raw = String(businessName || "");
  aliases.add(normalizeForMatch(raw.split(",")[0]));
  aliases.add(normalizeForMatch(raw.split("(")[0]));

  for (const alias of aliases) {
    if (alias && targetText.includes(alias)) return true;
  }

  const targetTokens = new Set(targetText.split(" ").filter((token) => token.length >= 4));
  for (const alias of aliases) {
    const tokens = alias.split(" ").filter((token) => token.length >= 4);
    if (tokens.length < 2) continue;
    let overlap = 0;
    tokens.forEach((token) => {
      if (targetTokens.has(token)) overlap += 1;
    });
    if (overlap >= 2) return true;
  }

  return false;
}

function rebuildShopSegmentsFromSnapshots(shop) {
  const segments = [];
  let open = null;

  shop.snapshots.forEach((snapshot) => {
    const entry = normalizeEntry(snapshot.raw);
    snapshot.kind = entry.kind;
    snapshot.label = entry.label;

    if (!open) {
      open = { ...entry, from: snapshot.year, to: snapshot.year };
      return;
    }

    if (entry.key === open.key && entry.kind === open.kind) {
      open.to = snapshot.year;
    } else {
      segments.push(open);
      open = { ...entry, from: snapshot.year, to: snapshot.year };
    }
  });

  if (open) segments.push(open);
  shop.segments = segments;
}

function cloneTimelineSegment(segment) {
  return {
    key: segment.key,
    label: segment.label,
    kind: segment.kind,
    from: Number(segment.from),
    to: Number(segment.to)
  };
}

function mergeAdjacentSegments(segments) {
  const sorted = (segments || [])
    .map((segment) => cloneTimelineSegment(segment))
    .filter((segment) => Number.isFinite(segment.from) && Number.isFinite(segment.to) && segment.from <= segment.to)
    .sort((a, b) => Number(a.from) - Number(b.from) || Number(a.to) - Number(b.to));
  const merged = [];
  sorted.forEach((segment) => {
    const previous = merged[merged.length - 1];
    if (
      previous &&
      previous.kind === segment.kind &&
      previous.key === segment.key &&
      Number(segment.from) <= Number(previous.to) + 1
    ) {
      previous.to = Math.max(Number(previous.to), Number(segment.to));
      return;
    }
    merged.push(segment);
  });
  return merged;
}

function normalizeBusinessContinuityText(value) {
  return compactSpace(
    String(value || "")
      .toLowerCase()
      .replace(/^[\s]*(the|a|an)\s+/i, "")
      .replace(/[^a-z0-9]+/g, " ")
  );
}

function splitBusinessContinuityLabel(label) {
  const text = compactSpace(String(label || ""));
  if (!text) return { primary: "", secondary: "" };
  const [primaryPart, ...rest] = text.split(",");
  return {
    primary: normalizeBusinessContinuityText(primaryPart),
    secondary: normalizeBusinessContinuityText(rest.join(" "))
  };
}

function getEditDistance(left, right) {
  const a = String(left || "");
  const b = String(right || "");
  if (a === b) return 0;
  if (!a) return b.length;
  if (!b) return a.length;
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i += 1) dp[i][0] = i;
  for (let j = 0; j <= b.length; j += 1) dp[0][j] = j;
  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[a.length][b.length];
}

function labelsRepresentSameBusiness(leftLabel, rightLabel) {
  const left = splitBusinessContinuityLabel(leftLabel);
  const right = splitBusinessContinuityLabel(rightLabel);
  if (!left.primary || !right.primary) return false;
  if (left.primary === right.primary) return true;

  const sameSecondary = !!left.secondary && left.secondary === right.secondary;
  const primaryDistance = getEditDistance(left.primary, right.primary);
  if (sameSecondary && primaryDistance <= 2) return true;
  if (sameSecondary && (left.primary.includes(right.primary) || right.primary.includes(left.primary))) return true;
  return false;
}

function coalesceEquivalentBoundarySegments(segments) {
  const sorted = mergeAdjacentSegments(segments);
  const merged = [];
  sorted.forEach((segment) => {
    const previous = merged[merged.length - 1];
    if (
      previous &&
      previous.kind === "active" &&
      segment.kind === "active" &&
      Number(segment.from) <= Number(previous.to) + 1 &&
      labelsRepresentSameBusiness(previous.label, segment.label)
    ) {
      previous.to = Math.max(Number(previous.to), Number(segment.to));
      const previousLabelLength = compactSpace(String(previous.label || "")).length;
      const currentLabelLength = compactSpace(String(segment.label || "")).length;
      if (currentLabelLength > previousLabelLength) {
        previous.label = segment.label;
        previous.key = segment.key;
      }
      return;
    }
    merged.push(segment);
  });
  return merged;
}

function buildSegmentsFromRefinementEntries(entries) {
  return mergeAdjacentSegments(
    (entries || []).map((entry) => {
      const rawValue =
        entry && entry.raw !== undefined
          ? entry.raw
          : entry && entry.label !== undefined
            ? entry.label
            : "";
      const normalized =
        entry && entry.kind === "vacant"
          ? { key: "VACANT", label: "Vacant / not listed", kind: "vacant" }
          : normalizeEntry(rawValue);
      return {
        key: normalized.key,
        label: normalized.label,
        kind: normalized.kind,
        from: Number(entry?.from),
        to: Number(entry?.to)
      };
    })
  );
}

function applyRefinementPatchToSegments(baseSegments, patch) {
  const replaceFrom = Number(patch?.replaceFrom ?? patch?.from);
  const replaceTo = Number(patch?.replaceTo ?? patch?.to);
  if (!Number.isFinite(replaceFrom) || !Number.isFinite(replaceTo) || replaceFrom > replaceTo) {
    return baseSegments.map((segment) => cloneTimelineSegment(segment));
  }

  const replacementSegments = buildSegmentsFromRefinementEntries(patch?.segments || patch?.entries || []);
  const nextSegments = [];

  (baseSegments || []).forEach((segment) => {
    const from = Number(segment.from);
    const to = Number(segment.to);
    if (to < replaceFrom || from > replaceTo) {
      nextSegments.push(cloneTimelineSegment(segment));
      return;
    }
    if (from < replaceFrom) {
      nextSegments.push({
        key: segment.key,
        label: segment.label,
        kind: segment.kind,
        from,
        to: replaceFrom - 1
      });
    }
    if (to > replaceTo) {
      nextSegments.push({
        key: segment.key,
        label: segment.label,
        kind: segment.kind,
        from: replaceTo + 1,
        to
      });
    }
  });

  nextSegments.push(...replacementSegments);
  return mergeAdjacentSegments(nextSegments);
}

function trimRefinementPatchBeforeProtectedYear(patch, protectedYear) {
  const replaceFrom = Number(patch?.replaceFrom ?? patch?.from);
  const replaceTo = Number(patch?.replaceTo ?? patch?.to);
  if (!Number.isFinite(replaceFrom) || !Number.isFinite(replaceTo)) {
    return null;
  }
  if (!Number.isFinite(protectedYear)) {
    return patch;
  }
  const latestAllowedYear = protectedYear - 1;
  if (replaceFrom > latestAllowedYear) {
    return null;
  }
  const trimmedSegments = (patch?.segments || patch?.entries || [])
    .map((entry) => {
      const from = Number(entry?.from);
      const to = Number(entry?.to);
      if (!Number.isFinite(from) || !Number.isFinite(to)) return null;
      if (from > latestAllowedYear) return null;
      return {
        ...entry,
        from,
        to: Math.min(to, latestAllowedYear)
      };
    })
    .filter(Boolean);
  if (!trimmedSegments.length) {
    return null;
  }
  return {
    ...patch,
    replaceFrom,
    replaceTo: Math.min(replaceTo, latestAllowedYear),
    segments: trimmedSegments
  };
}

function applyTimelineRefinements(parsed, refinements) {
  if (!parsed || !Array.isArray(parsed.shops) || !Array.isArray(refinements) || !refinements.length) {
    return parsed;
  }

  const byNumber = new Map(parsed.shops.map((shop) => [normalizeSurveyAddressText(shop.number), shop]));
  const protectedLatestYear = Array.isArray(parsed.years) && parsed.years.length
    ? Math.max(...parsed.years.map((year) => Number(year)).filter(Number.isFinite))
    : NaN;

  refinements.forEach((refinement) => {
    const number = normalizeSurveyAddressText(refinement?.number);
    const shop = byNumber.get(number);
    if (!shop) return;
    const patches = Array.isArray(refinement?.patches) ? refinement.patches : [];
    if (!patches.length) return;
    shop.segments = patches
      .slice()
      .sort(
        (a, b) =>
          Number(a?.replaceFrom ?? a?.from ?? 0) - Number(b?.replaceFrom ?? b?.from ?? 0)
      )
      .map((patch) => trimRefinementPatchBeforeProtectedYear(patch, protectedLatestYear))
      .filter(Boolean)
      .reduce((segments, patch) => applyRefinementPatchToSegments(segments, patch), shop.segments);
    shop.segments = coalesceEquivalentBoundarySegments(shop.segments);
  });

  return parsed;
}

function isRefinementVacancyLabel(value) {
  return /^vacant(?:\s*\/\s*not\s+listed)?$/i.test(compactSpace(String(value || "")));
}

function normalizeTimelineRefinements(payload) {
  const refinements = Array.isArray(payload?.refinements)
    ? payload.refinements
    : Array.isArray(payload)
      ? payload
      : [];
  return refinements
    .map((refinement) => ({
      number: normalizeSurveyAddressText(refinement?.number),
      patches: (Array.isArray(refinement?.patches) ? refinement.patches : [])
        .map((patch) => ({
          ...patch,
          segments: (Array.isArray(patch?.segments) ? patch.segments : Array.isArray(patch?.entries) ? patch.entries : [])
            .map((segment) => {
              const label = compactSpace(String(segment?.label ?? segment?.raw ?? ""));
              return {
                ...segment,
                label,
                kind: segment?.kind || (isRefinementVacancyLabel(label) ? "vacant" : undefined)
              };
            })
            .filter((segment) => Number.isFinite(Number(segment?.from)) && Number.isFinite(Number(segment?.to)))
        }))
        .filter((patch) => Array.isArray(patch.segments) && patch.segments.length)
    }))
    .filter((refinement) => refinement.number && refinement.patches.length);
}

function applyMergedSnapshotPropagation(shops, simplifiedIndex) {
  if (!Array.isArray(shops) || !shops.length) return;
  const snapshotCount = Array.isArray(shops[0]?.snapshots) ? shops[0].snapshots.length : 0;
  if (!snapshotCount) return;

  for (let snapshotIdx = 0; snapshotIdx < snapshotCount; snapshotIdx += 1) {
    let carriedRaw = "";

    for (let shopIdx = 0; shopIdx < shops.length; shopIdx += 1) {
      const shop = shops[shopIdx];
      const snapshot = shop?.snapshots?.[snapshotIdx];
      if (!snapshot) {
        carriedRaw = "";
        continue;
      }

      const entry = normalizeEntry(snapshot.raw);
      if (entry.kind === "active") {
        carriedRaw = snapshot.raw;
        continue;
      }

      if (entry.kind === "vacant") {
        carriedRaw = "";
        continue;
      }

      if (!carriedRaw) continue;
      if (!canAssignBySimplified(shop.number, carriedRaw, simplifiedIndex)) {
        carriedRaw = "";
        continue;
      }

      snapshot.raw = carriedRaw;
      snapshot.kind = "active";
      snapshot.label = compactSpace(stripTagAnnotations(carriedRaw));
    }
  }

  shops.forEach((shop) => rebuildShopSegmentsFromSnapshots(shop));
}

function applyMergedCopyRules(shops, simplifiedIndex) {
  const byNumber = new Map(shops.map((shop) => [shop.number, shop]));

  MERGED_COPY_RULES.forEach(({ sources, target }) => {
    const sourceShops = (sources || []).map((number) => byNumber.get(number)).filter(Boolean);
    const targetShop = byNumber.get(target);
    if (!targetShop || !sourceShops.length) return;
    if (!sourceShops.every((shop) => shop.side === targetShop.side)) return;

    const count = Math.min(targetShop.snapshots.length, ...sourceShops.map((shop) => shop.snapshots.length));
    for (let i = 0; i < count; i += 1) {
      const targetPoint = targetShop.snapshots[i];
      if (normalizeEntry(targetPoint.raw).kind !== "nodata") continue;

      for (const sourceShop of sourceShops) {
        const sourcePoint = sourceShop.snapshots[i];
        if (normalizeEntry(sourcePoint.raw).kind !== "active") continue;
        if (!canAssignBySimplified(targetShop.number, sourcePoint.raw, simplifiedIndex)) continue;
        targetPoint.raw = sourcePoint.raw;
        break;
      }
    }

    rebuildShopSegmentsFromSnapshots(targetShop);
  });
}

function parseDatasetFromRows(rows, simplifiedIndex) {
  const header = (rows[0] || []).map((cell) => compactSpace(String(cell || "")));
  const years = [];

  header.forEach((cell, idx) => {
    if (/^\d{4}$/.test(cell)) years.push({ year: Number(cell), idx });
  });

  let currentSide = "Unknown";
  const shops = [];

  rows.slice(1).forEach((row) => {
    const cells = Array.from({ length: header.length }, (_, idx) => String((row && row[idx]) || ""));
    const sideCell = compactSpace(cells[1] || "");
    if (/^(SOUTH SIDE|NORTH SIDE)$/i.test(sideCell)) {
      currentSide = sideCell.toUpperCase();
      return;
    }

    const presentNumber = normalizeSurveyAddressText(cells[0] || "");
    if (!presentNumber || !/^\d+[A-Za-z]*$/.test(presentNumber)) return;

    const snapshots = [];
    years.forEach(({ year, idx }) => {
      const raw = compactSpace(cells[idx] || "");
      const entry = normalizeEntry(cells[idx]);
      snapshots.push({ year, raw, kind: entry.kind, label: entry.label });
    });

    const shop = {
      number: presentNumber,
      side: currentSide,
      snapshots,
      segments: [],
      isCurrentShop: false,
      currentBusiness: "Vacant",
      currentVacancyYears: 0,
      currentVacancySinceYear: null,
      hasSurveyCoverage: false,
      surveyPhotoCount: 0
    };
    rebuildShopSegmentsFromSnapshots(shop);
    shops.push(shop);
  });

  applyMergedSnapshotPropagation(shops, simplifiedIndex);
  applyMergedCopyRules(shops, simplifiedIndex);
  return { shops, years: years.map((entry) => entry.year) };
}

function hslForText(text) {
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  }
  const hue = hash % 360;
  return `hsl(${hue} 62% 58%)`;
}

function getLoadedShopDetail(number) {
  return state.shopDetailsByNumber.get(normalizeSurveyAddressText(number)) || null;
}

function getLoadedShopSnapshots(shop) {
  if (!shop) return [];
  if (Array.isArray(shop.snapshots) && shop.snapshots.length) return shop.snapshots;
  const detail = getLoadedShopDetail(shop.number);
  return detail && Array.isArray(detail.snapshots) ? detail.snapshots : [];
}

function getShopSnapshotEntry(shop, year) {
  const targetYear = Number(year);
  if (!shop || !Number.isFinite(targetYear)) return null;
  const detailed = getLoadedShopSnapshots(shop).find((entry) => Number(entry.year) === targetYear);
  if (detailed) return detailed;
  const segment = (shop.segments || []).find(
    (item) => Number(item.from) <= targetYear && Number(item.to) >= targetYear
  );
  if (!segment) return null;
  return {
    year: targetYear,
    raw: segment.label,
    label: segment.label,
    kind: segment.kind
  };
}

function getCurrentBusinessFromSegments(shop, maxYear) {
  const tailSegment = (shop && shop.segments && shop.segments[shop.segments.length - 1]) || null;
  if (!tailSegment || tailSegment.kind !== "active" || Number(tailSegment.to) !== Number(maxYear)) return "Vacant";
  return tailSegment.label || "Vacant";
}

function getCurrentVacancyYearsFromSegments(shop, maxYear) {
  const tailSegment = (shop && shop.segments && shop.segments[shop.segments.length - 1]) || null;
  if (!tailSegment || tailSegment.kind !== "vacant" || Number(tailSegment.to) !== Number(maxYear)) return 0;
  return Math.max(1, Number(maxYear) - Number(tailSegment.from) + 1);
}

function getCurrentVacancySinceYearFromSegments(shop, maxYear) {
  const tailSegment = (shop && shop.segments && shop.segments[shop.segments.length - 1]) || null;
  if (!tailSegment || tailSegment.kind !== "vacant" || Number(tailSegment.to) !== Number(maxYear)) return null;
  const fromYear = Number(tailSegment.from);
  return Number.isFinite(fromYear) ? fromYear : null;
}

function formatYearRange(from, to) {
  return from === to ? String(from) : `${from}-${to}`;
}

function getVacancyLabelForYear(year) {
  const numericYear = Number(year);
  return Number.isFinite(numericYear) && numericYear > 2008 ? "Vacant" : "Vacant / not listed";
}

function getVacancyLabelForSegment(segment) {
  const fromYear = Number(segment?.from);
  const toYear = Number(segment?.to);
  if (Number.isFinite(fromYear) && Number.isFinite(toYear) && fromYear > 2008 && toYear > 2008) {
    return "Vacant";
  }
  return "Vacant / not listed";
}

function getDisplayLabelForSegment(segment) {
  if (String(segment?.kind || "").toLowerCase() === "vacant") {
    return getVacancyLabelForSegment(segment);
  }
  return String(segment?.label || "");
}

function formatHistoryYearRange(segment) {
  const fromYear = Number(segment?.from);
  const toYear = Number(segment?.to);
  const latestYear = Number(state.maxYear);
  if (
    Number.isFinite(fromYear) &&
    Number.isFinite(toYear) &&
    Number.isFinite(latestYear) &&
    String(segment?.kind || "").toLowerCase() === "active" &&
    toYear === latestYear
  ) {
    return `${fromYear}-`;
  }
  return formatYearRange(fromYear, toYear);
}

function getSelectedYearBounds() {
  if (!state.years.length) return null;
  const minIdx = Math.max(0, Math.min(state.selectedMinIdx, state.years.length - 1));
  const maxIdx = Math.max(0, Math.min(state.selectedMaxIdx, state.years.length - 1));
  const fromIdx = Math.min(minIdx, maxIdx);
  const toIdx = Math.max(minIdx, maxIdx);
  return {
    minIdx: fromIdx,
    maxIdx: toIdx,
    minYear: state.years[fromIdx],
    maxYear: state.years[toIdx]
  };
}

function clampPercent(value) {
  return Math.max(0, Math.min(100, value));
}

function updateYearRangeUi() {
  if (!state.years.length) return;
  const maxIndex = state.years.length - 1;

  refs.yearMinRange.min = "0";
  refs.yearMinRange.max = String(maxIndex);
  refs.yearMaxRange.min = "0";
  refs.yearMaxRange.max = String(maxIndex);

  refs.yearMinRange.value = String(state.selectedMinIdx);
  refs.yearMaxRange.value = String(state.selectedMaxIdx);
  const bounds = getSelectedYearBounds();
  if (!bounds) return;

  const denominator = maxIndex || 1;
  const startPct = clampPercent((bounds.minIdx / denominator) * 100);
  const endPct = clampPercent((bounds.maxIdx / denominator) * 100);
  refs.yearSliderStack.style.setProperty("--range-start", `${startPct}%`);
  refs.yearSliderStack.style.setProperty("--range-end", `${endPct}%`);
  refs.yearMinBubble.textContent = String(bounds.minYear);
  refs.yearMaxBubble.textContent = String(bounds.maxYear);
  refs.yearMinBubble.style.left = `${startPct}%`;
  refs.yearMaxBubble.style.left = `${endPct}%`;
  buildControlTickScale({ minYear: state.minYear, maxYear: state.maxYear }, refs.yearTickScale);
}

function resetYearRangeToDefault() {
  if (!state.years.length) return;
  state.selectedMinIdx = 0;
  state.selectedMaxIdx = state.years.length - 1;
  updateYearRangeUi();
  render();
}

function resetBusinessAgeToDefault() {
  if (state.maxBusinessAge <= 0) return;
  state.selectedMinBusinessAge = state.minBusinessAge;
  state.selectedMaxBusinessAge = state.maxBusinessAge;
  updateBusinessAgeUi();
  render();
}

function findYearIndexAtOrAfter(year) {
  if (!state.years.length) return 0;
  for (let idx = 0; idx < state.years.length; idx += 1) {
    if (state.years[idx] >= year) return idx;
  }
  return state.years.length - 1;
}

function findYearIndexAtOrBefore(year) {
  if (!state.years.length) return 0;
  for (let idx = state.years.length - 1; idx >= 0; idx -= 1) {
    if (state.years[idx] <= year) return idx;
  }
  return 0;
}

function setSelectedYearRange(minYear, maxYear) {
  if (!state.years.length) return;
  let fromIdx = findYearIndexAtOrAfter(Number(minYear));
  let toIdx = findYearIndexAtOrBefore(Number(maxYear));
  if (fromIdx > toIdx) {
    const collapsed = Math.max(0, Math.min(fromIdx, state.years.length - 1));
    fromIdx = collapsed;
    toIdx = collapsed;
  }
  state.selectedMinIdx = fromIdx;
  state.selectedMaxIdx = toIdx;
  updateYearRangeUi();
}

function applyDefaultFilterState({ keepStoryPreset = false } = {}) {
  state.searchTerms = [];
  state.mutedSearchSignatures.clear();
  state.addressTerms = [];
  state.searchCountCache.clear();
  clearDerivedSelectorCaches();
  refs.searchTextInput.value = "";
  if (refs.addressTextInput) refs.addressTextInput.value = "";
  renderAddressPills();
  clearSuggestions();
  clearAddressSuggestions();

  if (refs.shopScopeFilter) refs.shopScopeFilter.value = "current";
  if (refs.currentStatusFilter) refs.currentStatusFilter.value = "all";
  if (refs.changeIntensityFilter) refs.changeIntensityFilter.value = "all";
  if (refs.vacantToggle) refs.vacantToggle.checked = true;
  if (refs.bookmarkedOnlyToggle) refs.bookmarkedOnlyToggle.checked = false;
  if (refs.sortSelect) refs.sortSelect.value = "odd-first";
  if (refs.sortSelectMobile) refs.sortSelectMobile.value = "odd-first";
  state.sortMode = "odd-first";

  if (state.years.length) {
    state.selectedMinIdx = 0;
    state.selectedMaxIdx = state.years.length - 1;
    updateYearRangeUi();
  }
  if (state.maxBusinessAge > 0) {
    state.selectedMinBusinessAge = state.minBusinessAge;
    state.selectedMaxBusinessAge = state.maxBusinessAge;
    updateBusinessAgeUi();
  }
  if (refs.storyPresetSelect && !keepStoryPreset) {
    refs.storyPresetSelect.value = "";
  }
}

function expandPresetSearchTerms(terms) {
  const expanded = [];
  (terms || []).forEach((term) => {
    String(term || "")
      .split(/[\/,;]+/)
      .forEach((part) => {
        const cleaned = compactSpace(part);
        if (cleaned) expanded.push(cleaned);
      });
  });
  return expanded;
}

function termHasMatchesInCurrentFilterContext(term, bounds, ageBounds, scope) {
  return state.shops.some((shop) => {
    if (!matchesBaseFilters(shop, bounds, ageBounds, scope)) return false;
    return getShopSearchTermOccurrenceCount(shop, term, bounds, ageBounds) > 0;
  });
}

function applyStoryPreset(presetId) {
  const preset = FILTER_PRESETS.find((item) => item.id === presetId);
  if (!preset) {
    applyDefaultFilterState();
    renderSearchPills();
    render();
    return;
  }

  applyDefaultFilterState({ keepStoryPreset: true });
  applySearchMode("keyword", { clearInactive: false });

  if (refs.shopScopeFilter && preset.scope) refs.shopScopeFilter.value = preset.scope;
  if (refs.currentStatusFilter && preset.currentStatus) refs.currentStatusFilter.value = preset.currentStatus;
  if (refs.changeIntensityFilter && preset.changeIntensity) {
    refs.changeIntensityFilter.value = preset.changeIntensity;
  }
  if (refs.vacantToggle && typeof preset.showVacant === "boolean") {
    refs.vacantToggle.checked = preset.showVacant;
  }
  if (refs.bookmarkedOnlyToggle && typeof preset.bookmarkedOnly === "boolean") {
    refs.bookmarkedOnlyToggle.checked = preset.bookmarkedOnly;
  }
  if (refs.sortSelect && preset.sortMode) {
    refs.sortSelect.value = preset.sortMode;
    if (refs.sortSelectMobile) refs.sortSelectMobile.value = preset.sortMode;
    state.sortMode = preset.sortMode;
  }
  if (preset.yearRange && preset.yearRange.length === 2) {
    setSelectedYearRange(preset.yearRange[0], preset.yearRange[1]);
  }
  if (preset.ageRange && preset.ageRange.length === 2 && state.maxBusinessAge > 0) {
    state.selectedMinBusinessAge = Math.max(state.minBusinessAge, Number(preset.ageRange[0]));
    state.selectedMaxBusinessAge = Math.min(state.maxBusinessAge, Number(preset.ageRange[1]));
    if (state.selectedMinBusinessAge > state.selectedMaxBusinessAge) {
      state.selectedMinBusinessAge = state.selectedMaxBusinessAge;
    }
    updateBusinessAgeUi();
  }

  state.searchTerms = [];
  state.addressTerms = [];
  const bounds = getSelectedYearBounds();
  const ageBounds = getSelectedBusinessAgeBounds();
  const scope = refs.shopScopeFilter ? refs.shopScopeFilter.value : "all";
  const expandedTerms = expandPresetSearchTerms(preset.searchTerms || []);
  expandedTerms.forEach((term) => addSearchTerm(term));
  state.searchTerms = state.searchTerms.filter((term) =>
    termHasMatchesInCurrentFilterContext(term, bounds, ageBounds, scope)
  );
  renderSearchPills();
  render();
}

function getSelectedBusinessAgeBounds() {
  const minAge = Math.min(state.selectedMinBusinessAge, state.selectedMaxBusinessAge);
  const maxAge = Math.max(state.selectedMinBusinessAge, state.selectedMaxBusinessAge);
  return { minAge, maxAge };
}

function getSegmentAgeYears(segment) {
  return Math.max(1, Number(segment.to) - Number(segment.from) + 1);
}

function shouldShowSegmentLabel(segment, widthPct) {
  if (segment.kind !== "active") return false;
  if (state.zoomScale < 1.1) return false;
  const effectiveWidth = widthPct * state.zoomScale;
  return effectiveWidth >= 5.5;
}

function segmentMatchesBusinessAge(segment, ageBounds) {
  if (segment.kind !== "active") return false;
  const age = getSegmentAgeYears(segment);
  return age >= ageBounds.minAge && age <= ageBounds.maxAge;
}

function updateBusinessAgeUi() {
  if (state.maxBusinessAge <= 0) return;

  refs.ageMinRange.min = String(state.minBusinessAge);
  refs.ageMinRange.max = String(state.maxBusinessAge);
  refs.ageMaxRange.min = String(state.minBusinessAge);
  refs.ageMaxRange.max = String(state.maxBusinessAge);

  refs.ageMinRange.value = String(state.selectedMinBusinessAge);
  refs.ageMaxRange.value = String(state.selectedMaxBusinessAge);

  const bounds = getSelectedBusinessAgeBounds();
  const denominator = Math.max(1, state.maxBusinessAge - state.minBusinessAge);
  const startPct = clampPercent(((bounds.minAge - state.minBusinessAge) / denominator) * 100);
  const endPct = clampPercent(((bounds.maxAge - state.minBusinessAge) / denominator) * 100);
  refs.ageSliderStack.style.setProperty("--range-start", `${startPct}%`);
  refs.ageSliderStack.style.setProperty("--range-end", `${endPct}%`);
  refs.ageMinBubble.textContent = String(bounds.minAge);
  refs.ageMaxBubble.textContent = String(bounds.maxAge);
  refs.ageMinBubble.style.left = `${startPct}%`;
  refs.ageMaxBubble.style.left = `${endPct}%`;
  buildAgeTickScale();
}

function chooseAgeTickStep(minAge, maxAge) {
  const range = Math.max(0, maxAge - minAge);
  const candidates = [1, 2, 5, 10, 20, 25, 50];
  for (const step of candidates) {
    if (range / step <= 6) return step;
  }
  return 100;
}

function buildAgeTickScale() {
  refs.ageTickScale.innerHTML = "";
  const min = state.minBusinessAge;
  const max = state.maxBusinessAge;
  const denominator = Math.max(1, max - min);
  const step = chooseAgeTickStep(min, max);
  const ticks = new Set([min, max]);
  let tick = Math.ceil(min / step) * step;
  while (tick <= max) {
    ticks.add(tick);
    tick += step;
  }

  const isSmallMobile =
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(max-width: 560px)").matches
      : false;
  const sortedTicks = [...ticks].sort((a, b) => a - b);
  const scaleWidth = Math.max(1, refs.ageTickScale.clientWidth || 210);
  const minLabelGapPct = Math.max(12, ((isSmallMobile ? 68 : 38) / scaleWidth) * 100);
  const keptTicks = [];
  let lastLeft = -Infinity;

  sortedTicks.forEach((value) => {
    const left = ((value - min) / denominator) * 100;
    if (value === min || value === max) {
      keptTicks.push(value);
      lastLeft = left;
      return;
    }
    if (left - lastLeft >= minLabelGapPct) {
      keptTicks.push(value);
      lastLeft = left;
    }
  });

  keptTicks.forEach((value) => {
    const left = ((value - min) / denominator) * 100;
    const line = document.createElement("span");
    const label = document.createElement("span");
    line.className = "slider-tick";
    label.className = "slider-tick-label";
    label.textContent = String(value);
    if (value === min) label.classList.add("edge-start");
    if (value === max) label.classList.add("edge-end");
    line.style.left = `${left}%`;
    label.style.left = `${left}%`;
    refs.ageTickScale.appendChild(line);
    refs.ageTickScale.appendChild(label);
  });
}

function matchesBaseFilters(shop, bounds, ageBounds, scope) {
  const currentStatusMode = refs.currentStatusFilter ? refs.currentStatusFilter.value : "all";
  const changeIntensityMode = refs.changeIntensityFilter ? refs.changeIntensityFilter.value : "all";

  if (scope === "current" && !shop.isCurrentShop) return false;
  if (refs.bookmarkedOnlyToggle && refs.bookmarkedOnlyToggle.checked && !state.pinnedRows.includes(shop.number)) {
    return false;
  }
  if (!matchesCurrentStatusFilter(shop, currentStatusMode, scope)) return false;
  if (!matchesChangeIntensityFilter(shop, changeIntensityMode, bounds, ageBounds)) return false;

  const hasMatchingBusinessAge = shop.segments.some((segment) => {
    if (!segmentMatchesBusinessAge(segment, ageBounds)) return false;
    if (segment.to < bounds.minYear || segment.from > bounds.maxYear) return false;
    return true;
  });
  return hasMatchingBusinessAge;
}

function matchesCurrentStatusFilter(shop, mode, scope) {
  if (mode === "all") return true;
  const normalizedCurrent = normalizeSearchTerm(shop.currentBusiness);
  const isCurrentVacant = shop.isCurrentShop && normalizedCurrent === "vacant";
  const isOccupied = shop.isCurrentShop && normalizedCurrent !== "vacant";
  const isResidentialDemolished = scope === "all" && !shop.isCurrentShop;

  if (mode === "occupied") return isOccupied;
  if (mode === "vacant") return isCurrentVacant;
  if (mode === "residential-demolished") return isResidentialDemolished;
  return true;
}

function getRenderableSegmentCount(shop, bounds, ageBounds) {
  return shop.segments.filter((segment) => {
    if (segment.kind === "nodata") return false;
    if (segment.to < bounds.minYear || segment.from > bounds.maxYear) return false;
    if (segment.kind === "active" && !segmentMatchesBusinessAge(segment, ageBounds)) return false;
    return true;
  }).length;
}

function matchesChangeIntensityFilter(shop, mode, bounds, ageBounds) {
  if (mode === "all") return true;
  const segmentCount = getRenderableSegmentCount(shop, bounds, ageBounds);
  const changeCount = Math.max(0, segmentCount - 1);
  if (mode === "changes-0-4" || mode === "low") return changeCount >= 0 && changeCount <= 4;
  if (mode === "changes-5-9" || mode === "medium") return changeCount >= 5 && changeCount <= 9;
  if (mode === "changes-10-14") return changeCount >= 10 && changeCount <= 14;
  if (mode === "changes-15-19") return changeCount >= 15 && changeCount <= 19;
  if (mode === "changes-20-plus") return changeCount >= 20;
  if (mode === "changes-15-plus") return changeCount >= 15;
  if (mode === "high") return changeCount >= 10;
  return true;
}

function matchesFilters(shop, bounds, ageBounds) {
  const terms = state.searchTerms;
  const scope = refs.shopScopeFilter.value;

  if (!matchesBaseFilters(shop, bounds, ageBounds, scope)) return false;

  if (!terms.length) return true;
  return shopMatchesSearchInCurrentWindow(shop, terms, bounds, ageBounds);
}

function getAddressSortParts(numberText) {
  const raw = normalizeSurveyAddressText(numberText);
  const match = raw.match(/^(\d+)([A-Za-z]*)$/);
  if (!match) return { num: Number.POSITIVE_INFINITY, suffix: raw.toLowerCase() };
  return { num: Number(match[1]), suffix: (match[2] || "").toLowerCase() };
}

function compareAddressOrder(a, b) {
  const pa = getAddressSortParts(a.number);
  const pb = getAddressSortParts(b.number);
  if (pa.num !== pb.num) return pa.num - pb.num;
  if (pa.suffix < pb.suffix) return -1;
  if (pa.suffix > pb.suffix) return 1;
  return 0;
}

function getSurveyAddressOrderValue(numberText) {
  const raw = normalizeSurveyAddressText(numberText).toLowerCase();
  if (SURVEY_ADDRESS_ORDER_OVERRIDES.has(raw)) return SURVEY_ADDRESS_ORDER_OVERRIDES.get(raw);
  const parts = getAddressSortParts(raw);
  if (!Number.isFinite(parts.num)) return Number.POSITIVE_INFINITY;
  if (!parts.suffix) return parts.num;
  let suffixValue = 0;
  [...parts.suffix].forEach((char, idx) => {
    const code = char.charCodeAt(0);
    if (code >= 97 && code <= 122) {
      suffixValue += ((code - 96) / 100) * (1 / (idx + 1));
    }
  });
  return parts.num + suffixValue;
}

function compareSurveyAddressOrder(a, b) {
  const aValue = getSurveyAddressOrderValue(a.number);
  const bValue = getSurveyAddressOrderValue(b.number);
  if (aValue !== bValue) return aValue - bValue;
  return compareAddressOrder(a, b);
}

function getShopChangeCount(shop) {
  const meaningful = shop.segments.filter((segment) => segment.kind !== "nodata");
  return Math.max(0, meaningful.length - 1);
}

function getShopDiversityScore(shop) {
  const durationsByBusiness = new Map();
  let totalYears = 0;

  shop.segments.forEach((segment) => {
    if (segment.kind !== "active") return;
    const key = normalizeSearchTerm(segment.key || segment.label);
    if (!key) return;
    const years = getSegmentAgeYears(segment);
    totalYears += years;
    durationsByBusiness.set(key, (durationsByBusiness.get(key) || 0) + years);
  });

  if (totalYears <= 0 || durationsByBusiness.size <= 1) return 0;

  let shannon = 0;
  durationsByBusiness.forEach((years) => {
    const p = years / totalYears;
    if (p > 0) shannon -= p * Math.log(p);
  });

  return shannon;
}

function isCurrentlyVacant(shop) {
  return String(shop.currentBusiness || "").toLowerCase() === "vacant";
}

function segmentMatchesSearchTerms(segment, terms) {
  if (!terms.length) return true;
  const segmentText = normalizeSearchTerm(`${segment.label} ${segment.key}`);
  return terms.some((term) => searchTextMatchesTerm(segmentText, term));
}

function getFirstMatchingSearchTerm(segment, terms) {
  if (!terms.length) return "";
  const segmentText = normalizeSearchTerm(`${segment.label} ${segment.key}`);
  for (let i = 0; i < terms.length; i += 1) {
    if (searchTextMatchesTerm(segmentText, terms[i])) return terms[i];
  }
  return "";
}

function getMatchingSearchTermsForShop(shop, bounds, ageBounds, terms) {
  if (!terms.length) return [];
  const matched = [];
  const matchedSet = new Set();

  shop.segments.forEach((segment) => {
    if (segment.kind !== "active") return;
    if (bounds && (segment.to < bounds.minYear || segment.from > bounds.maxYear)) return;
    if (ageBounds && !segmentMatchesBusinessAge(segment, ageBounds)) return;
    const segmentText = normalizeSearchTerm(`${segment.label} ${segment.key}`);
    terms.forEach((term) => {
      if (matchedSet.has(term)) return;
      if (searchTextMatchesTerm(segmentText, term)) {
        matchedSet.add(term);
        matched.push(term);
      }
    });
  });

  return matched;
}

function getMatchingAddressTermsForShop(shop, addressTerms) {
  if (!addressTerms.length) return [];
  const numberText = String(shop.number || "");
  return addressTerms.filter((term) => searchTextMatchesTerm(numberText, term));
}

function getSearchColor(index) {
  return SEARCH_HIGHLIGHT_COLORS[index % SEARCH_HIGHLIGHT_COLORS.length];
}

function getSearchColorForTerm(term) {
  const normalized = normalizeSearchTerm(term);
  if (!normalized) return getSearchColor(0);
  if (state.searchTermColors.has(normalized)) {
    return state.searchTermColors.get(normalized);
  }
  const color = getSearchColor(state.nextSearchColorIndex);
  state.searchTermColors.set(normalized, color);
  state.nextSearchColorIndex += 1;
  return color;
}

function getSearchSignature(term) {
  return normalizeSearchTermSignature(term);
}

function isSearchTermMuted(term) {
  const signature = getSearchSignature(term);
  if (!signature) return false;
  return state.mutedSearchSignatures.has(signature);
}

function getReadableTextColor(hexColor) {
  const match = /^#?([0-9a-f]{6})$/i.exec(String(hexColor || ""));
  if (!match) return "#ffffff";
  const value = match[1];
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.58 ? "#102038" : "#ffffff";
}

function getCurrentBusinessAgeYears(shop) {
  if (!shop || !Array.isArray(shop.segments) || !shop.segments.length) return 0;
  const tail = shop.segments[shop.segments.length - 1];
  if (!tail || tail.kind !== "active") return 0;
  if (Number(tail.to) !== Number(state.maxYear)) return 0;
  const from = Number(tail.from);
  const to = Number(tail.to);
  if (!Number.isFinite(from) || !Number.isFinite(to) || to < from) return 0;
  return Math.max(0, to - from + 1);
}

function pseudoRandomFromString(input) {
  const text = String(input || "");
  let h = 2166136261 >>> 0;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

function sortVisibleShops(shops, mode) {
  const sorted = [...shops];
  const randomOrder = new Map();
  if (mode === "random") {
    sorted.forEach((shop) => {
      const key = `${shop.number}|${shop.currentBusiness}|${state.selectedMinIdx}|${state.selectedMaxIdx}|${state.selectedMinBusinessAge}|${state.selectedMaxBusinessAge}`;
      randomOrder.set(shop.number, pseudoRandomFromString(key));
    });
  }
  sorted.sort((a, b) => {
    if (mode === "address-asc") {
      return compareAddressOrder(a, b);
    }

    if (mode === "address-desc") {
      return compareAddressOrder(b, a);
    }

    const pa = getAddressSortParts(a.number);
    const pb = getAddressSortParts(b.number);

    if (mode === "odd-first" || mode === "even-first") {
      const aOdd = pa.num % 2 !== 0 ? 1 : 0;
      const bOdd = pb.num % 2 !== 0 ? 1 : 0;
      const parityCmp = mode === "odd-first" ? bOdd - aOdd : aOdd - bOdd;
      if (parityCmp !== 0) return parityCmp;
      return compareAddressOrder(a, b);
    }

    if (mode === "changes-desc" || mode === "changes-asc") {
      const aChanges = getShopChangeCount(a);
      const bChanges = getShopChangeCount(b);
      const cmp = mode === "changes-desc" ? bChanges - aChanges : aChanges - bChanges;
      if (cmp !== 0) return cmp;
      return compareAddressOrder(a, b);
    }

    if (mode === "diversity-desc" || mode === "diversity-asc") {
      const aScore = getShopDiversityScore(a);
      const bScore = getShopDiversityScore(b);
      const cmp = mode === "diversity-desc" ? bScore - aScore : aScore - bScore;
      if (Math.abs(cmp) > 1e-9) return cmp;
      return compareAddressOrder(a, b);
    }

    if (mode === "current-age-desc" || mode === "current-age-asc") {
      const aAge = getCurrentBusinessAgeYears(a);
      const bAge = getCurrentBusinessAgeYears(b);
      const cmp = mode === "current-age-desc" ? bAge - aAge : aAge - bAge;
      if (cmp !== 0) return cmp;
      return compareAddressOrder(a, b);
    }

    if (mode === "current-name-asc" || mode === "current-name-desc") {
      const aName = normalizeSearchTerm(a.currentBusiness || "");
      const bName = normalizeSearchTerm(b.currentBusiness || "");
      const cmp = mode === "current-name-desc" ? bName.localeCompare(aName) : aName.localeCompare(bName);
      if (cmp !== 0) return cmp;
      return compareAddressOrder(a, b);
    }

    if (mode === "random") {
      const ra = randomOrder.get(a.number) ?? 0;
      const rb = randomOrder.get(b.number) ?? 0;
      const cmp = ra - rb;
      if (Math.abs(cmp) > 1e-9) return cmp;
      return compareAddressOrder(a, b);
    }

    if (mode === "vacant-first" || mode === "occupied-first") {
      const aVacant = isCurrentlyVacant(a) ? 1 : 0;
      const bVacant = isCurrentlyVacant(b) ? 1 : 0;
      const cmp = mode === "vacant-first" ? bVacant - aVacant : aVacant - bVacant;
      if (cmp !== 0) return cmp;
      return compareAddressOrder(a, b);
    }

    return compareAddressOrder(a, b);
  });
  return sorted;
}

function sortPinnedVisibleShops(visibleShops) {
  if (!state.pinnedRows.length) return [];
  const byNumber = new Map(visibleShops.map((shop) => [shop.number, shop]));
  return state.pinnedRows.map((number) => byNumber.get(number)).filter(Boolean);
}

function normalizeStreetSide(side) {
  const value = normalizeSearchTerm(side || "");
  if (value.includes("north")) return "north";
  if (value.includes("south")) return "south";
  return "unknown";
}

function normalizeAddressId(value) {
  return normalizeSearchTerm(normalizeSurveyAddressText(value));
}

function getJunctionForBoundary(currentNumber, nextNumber, side) {
  const current = normalizeAddressId(currentNumber);
  const next = normalizeAddressId(nextNumber);
  const laneSide = normalizeSearchTerm(side);
  return (
    STREET_JUNCTIONS.find((junction) => {
      if (junction.side && normalizeSearchTerm(junction.side) !== laneSide) return false;
      const a = normalizeAddressId(junction.between && junction.between[0]);
      const b = normalizeAddressId(junction.between && junction.between[1]);
      if (!a || !b) return false;
      return (current === a && next === b) || (current === b && next === a);
    }) || null
  );
}

function buildMultiColorGradient(colors) {
  if (!colors.length) return "";
  if (colors.length === 1) return colors[0];
  const stops = [];
  const slice = 100 / colors.length;
  colors.forEach((color, idx) => {
    const start = (idx * slice).toFixed(3);
    const end = ((idx + 1) * slice).toFixed(3);
    stops.push(`${color} ${start}%`, `${color} ${end}%`);
  });
  return `linear-gradient(90deg, ${stops.join(", ")})`;
}

function scrollToShopRow(number, options = {}) {
  const expand = options.expand !== false;
  if (expand && canExpandRowsAtCurrentZoom() && !state.expandedRows.has(String(number))) {
    state.expandedRows.add(String(number));
    state.pendingDeepLinkAddress = String(number);
    render();
    return;
  }
  const row = refs.timeline.querySelector(`.shop-row[data-shop-number="${number}"]`);
  if (!row) return;
  row.scrollIntoView({ behavior: "smooth", block: "center" });
  row.classList.add("street-target");
  window.setTimeout(() => {
    row.classList.remove("street-target");
  }, 1100);
}

function isMobileViewport() {
  return typeof window !== "undefined" && window.matchMedia("(max-width: 560px)").matches;
}

function applyMobileHeaderImageVariant(force = false) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const isMobile = isMobileViewport();
  if (!isMobile) {
    state.mobileHeaderImageApplied = false;
    root.style.removeProperty("--mobile-header-strip-x");
    return;
  }
  if (state.mobileHeaderImageApplied && !force) return;
  const cropPositions = [8, 18, 28, 38, 50, 62, 74, 86, 94];
  const x = cropPositions[Math.floor(Math.random() * cropPositions.length)];
  root.style.setProperty("--mobile-header-strip-x", `${x}%`);
  state.mobileHeaderImageApplied = true;
}

function ensurePageHeaderStripLoaded() {
  if (typeof document === "undefined" || state.pageHeaderStripLoaded) return;
  const img = new Image();
  img.decoding = "async";
  img.onload = () => {
    document.documentElement.style.setProperty("--page-header-strip-image", `url("${PAGE_HEADER_STRIP_URL}")`);
    state.pageHeaderStripLoaded = true;
  };
  img.src = PAGE_HEADER_STRIP_URL;
}

function schedulePageHeaderStripLoad() {
  if (typeof window === "undefined" || state.pageHeaderStripLoaded) return;
  if (window.requestIdleCallback) {
    window.requestIdleCallback(() => ensurePageHeaderStripLoaded(), { timeout: 1800 });
    return;
  }
  window.setTimeout(() => ensurePageHeaderStripLoaded(), 1200);
}

async function ensureDashboardFeatureLoaded() {
  if (state.dashboardFeature) return state.dashboardFeature;
  if (state.dashboardFeaturePromise) return state.dashboardFeaturePromise;
  state.dashboardFeaturePromise = import(`./dashboard-feature.js?v=${APP_BUILD}`)
    .then((mod) => {
      state.dashboardFeature = mod.createDashboardFeature({
        state,
        refs,
        compactSpace,
        normalizeSearchTerm,
        parseNumericCell,
        parsePercentCell,
        renderMappedCards,
        buildDashboardSectionNarrative,
        escapeHtml,
        showTooltip,
        hideTooltip,
        getSelectedYearBounds
      });
      return state.dashboardFeature;
    })
    .finally(() => {
      state.dashboardFeaturePromise = null;
    });
  return state.dashboardFeaturePromise;
}

function scheduleDashboardFeatureLoad() {
  if (typeof window === "undefined" || state.dashboardFeature || state.dashboardFeaturePromise) return;
  if (window.requestIdleCallback) {
    window.requestIdleCallback(() => {
      ensureDashboardFeatureLoaded().then(() => {
        if (state.activeView === "dashboard") renderDashboardView();
        else render();
      }).catch((err) => console.warn("Dashboard feature unavailable:", err));
    }, { timeout: 1600 });
    return;
  }
  window.setTimeout(() => {
    ensureDashboardFeatureLoaded().then(() => {
      if (state.activeView === "dashboard") renderDashboardView();
      else render();
    }).catch((err) => console.warn("Dashboard feature unavailable:", err));
  }, 1200);
}

function compareAddressNumberStrings(a, b) {
  return compareAddressOrder({ number: a }, { number: b });
}

function renderStreetContext(allShops, visibleShops, bounds, ageBounds, businessTerms, addressTerms) {
  if (!refs.streetContext || !refs.streetNorthLane || !refs.streetSouthLane || !refs.streetContextSummary) return;

  const visibleNumberSet = new Set(
    (visibleShops || []).map((shop) => String(shop.number || "").trim()).filter(Boolean)
  );
  const lanes = { north: [], south: [] };
  allShops.forEach((shop) => {
    const side = normalizeStreetSide(shop.side);
    if (side === "north" || side === "south") {
      lanes[side].push(shop);
      return;
    }
    const parts = getAddressSortParts(shop.number);
    lanes[parts.num % 2 === 0 ? "north" : "south"].push(shop);
  });
  lanes.north.sort(compareAddressOrder);
  lanes.south.sort(compareAddressOrder);

  const renderLane = (container, laneShops, side) => {
    container.innerHTML = "";
    const orderedShops = [...laneShops].reverse();
    for (let i = 0; i < orderedShops.length; i += 1) {
      const shop = orderedShops[i];
      const button = document.createElement("button");
      button.type = "button";
      button.className = "street-cell";
      button.textContent = shop.number;
      button.setAttribute("aria-label", `Address ${shop.number}`);
      const isVisibleInCurrentSet = visibleNumberSet.has(String(shop.number || "").trim());
      if (!isVisibleInCurrentSet) {
        button.classList.add("is-filtered-out");
        button.disabled = true;
      }

      const matchedBusinessTerms = getMatchingSearchTermsForShop(shop, bounds, ageBounds, businessTerms);
      const matchedAddressTerms = getMatchingAddressTermsForShop(shop, addressTerms);
      const matchedTerms = [...matchedAddressTerms, ...matchedBusinessTerms];
      if (isVisibleInCurrentSet && (businessTerms.length || addressTerms.length)) {
        if (matchedTerms.length) {
          button.classList.add("is-match");
          const colors = matchedTerms.map((term) => getSearchColorForTerm(term));
          const fill = buildMultiColorGradient(colors);
          if (fill.startsWith("linear-gradient")) {
            button.style.backgroundImage = fill;
          } else {
            button.style.backgroundColor = fill;
          }
        } else {
          button.classList.add("is-dim");
        }
      }

      const summary =
        matchedTerms.length > 0
          ? `matches: ${matchedTerms.join(", ")}`
          : businessTerms.length || addressTerms.length
            ? "no match"
            : "no search";
      button.title = `No. ${shop.number} - ${shop.currentBusiness} (${summary})`;
      if (isVisibleInCurrentSet) {
        button.addEventListener("click", () => scrollToShopRow(shop.number, { expand: true }));
      }
      container.appendChild(button);

      const nextShop = orderedShops[i + 1];
      if (!nextShop) continue;
      const junction = getJunctionForBoundary(shop.number, nextShop.number, side);
      if (!junction) continue;
      const gap = document.createElement("div");
      gap.className = "street-junction-gap";
      gap.setAttribute("aria-hidden", "true");
      const flag = document.createElement("span");
      flag.className = "street-junction-flag";
      if (normalizeSearchTerm(side) === "south") {
        gap.classList.add("south");
        flag.classList.add("south");
      }
      flag.textContent = junction.name;
      gap.appendChild(flag);
      container.appendChild(gap);
    }
  };

  renderLane(refs.streetNorthLane, lanes.north, "north");
  renderLane(refs.streetSouthLane, lanes.south, "south");
  refs.streetContextSummary.textContent = "";
}

function getSurveyYears() {
  return SURVEY_YEARS.filter((year) => state.years.includes(year));
}

function getSurveyTimelineYears() {
  const years = getSurveyYears();
  if (!years.length) return years;
  return years.includes(2026) ? years : [...years, 2026];
}

function hasSurveyVisualAsset(number, year) {
  const tileKey = getSurveyTileKey(number, year);
  return (
    state.surveyAssetKeys.has(tileKey) ||
    state.surveyPaletteByTile.has(tileKey) ||
    state.surveyRawPaletteByTile.has(tileKey) ||
    state.surveyLoadedTileSrc.has(tileKey)
  );
}

function getSurveyFallbackActiveLabel(shop, year) {
  const targetYear = Number(year);
  const activeSegments = (shop.segments || []).filter((segment) => segment.kind === "active");
  const containing = activeSegments.find(
    (segment) => Number(segment.from) <= targetYear && Number(segment.to) >= targetYear
  );
  if (containing && containing.label) return containing.label;

  let nearest = null;
  activeSegments.forEach((segment) => {
    const distance =
      targetYear < Number(segment.from)
        ? Number(segment.from) - targetYear
        : targetYear > Number(segment.to)
          ? targetYear - Number(segment.to)
          : 0;
    if (!nearest || distance < nearest.distance) {
      nearest = { distance, label: segment.label };
    }
  });
  return (nearest && nearest.label) || shop.currentBusiness || "Occupied";
}

function getSurveySnapshot(shop, year) {
  const point = getShopSnapshotEntry(shop, year);
  const vacancyLabel = getVacancyLabelForYear(year);
  if (!point) {
    if (hasSurveyVisualAsset(shop.number, year)) {
      return { year, status: "active", label: getSurveyFallbackActiveLabel(shop, year) };
    }
    return { year, status: "vacant", label: vacancyLabel };
  }
  if (point.kind === "active") {
    return { year, status: "active", label: point.label || shop.currentBusiness || "Occupied" };
  }
  if (hasSurveyVisualAsset(shop.number, year)) {
    return { year, status: "active", label: getSurveyFallbackActiveLabel(shop, year) };
  }
  return { year, status: "vacant", label: vacancyLabel };
}

function escapeSvgText(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function getSurveyPlaceholderDataUrl(shop, year, snapshot) {
  const address = escapeSvgText(shop.number);
  const side = escapeSvgText(normalizeStreetSide(shop.side) || "shop");
  if (snapshot.status !== "active") {
    const vacantSvg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="320" height="240" viewBox="0 0 320 240">
        <rect width="320" height="240" fill="#f8d8dc"/>
        <rect width="320" height="240" fill="url(#stripes)"/>
        <defs>
          <pattern id="stripes" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="24" height="24" fill="rgba(190,30,45,0.08)"/>
            <rect width="12" height="24" fill="rgba(190,30,45,0.18)"/>
          </pattern>
        </defs>
        <text x="24" y="44" font-size="18" font-family="Arial, sans-serif" fill="#8d2030">No ${address}</text>
        <text x="24" y="84" font-size="28" font-weight="700" font-family="Arial, sans-serif" fill="#8d2030">Vacant</text>
        <text x="24" y="118" font-size="16" font-family="Arial, sans-serif" fill="#8d2030">${year}</text>
      </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(vacantSvg)}`;
  }

  const accent = hslForText(snapshot.label || shop.currentBusiness || shop.number);
  const label = escapeSvgText(compactSpace(snapshot.label).slice(0, 24) || "Occupied");
  const occupiedSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="320" height="240" viewBox="0 0 320 240">
      <rect width="320" height="240" fill="#eef4fb"/>
      <rect x="0" y="0" width="320" height="62" fill="${accent}"/>
      <rect x="26" y="86" width="268" height="112" rx="6" fill="#ffffff" stroke="#d3deee"/>
      <rect x="46" y="112" width="228" height="60" rx="4" fill="${accent}" opacity="0.2"/>
      <text x="24" y="40" font-size="20" font-family="Arial, sans-serif" fill="#ffffff">No ${address}  ${year}</text>
      <text x="24" y="219" font-size="15" font-family="Arial, sans-serif" fill="#3b4d68">${side} side survey placeholder</text>
      <text x="160" y="147" text-anchor="middle" font-size="22" font-weight="700" font-family="Arial, sans-serif" fill="#233856">${label}</text>
    </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(occupiedSvg)}`;
}

function getSurveyPreferredResolution() {
  if (state.surveyMode === "timeline") return "thumb";
  return SURVEY_ZOOM_LEVELS[state.surveyZoomLevelIndex] && SURVEY_ZOOM_LEVELS[state.surveyZoomLevelIndex].preferFull
    ? "full"
    : "thumb";
}

function getSurveyZoomLevel(index = state.surveyZoomLevelIndex) {
  return SURVEY_ZOOM_LEVELS[Math.max(0, Math.min(SURVEY_ZOOM_LEVELS.length - 1, Number(index) || 0))];
}

function getSurveyPhotoMode() {
  if (state.surveyMode === "timeline") return "thumb";
  return getSurveyZoomLevel().photoMode;
}

function ensureSurveyPhotoZoomLevel() {
  if (getSurveyPhotoMode() !== "none") return false;
  state.surveyZoomLevelIndex = 1;
  state.surveyZoomPercent = SURVEY_ZOOM_LEVELS[1].percent;
  return true;
}

function isSurveyAddressLoaded(number) {
  return state.surveyLoadedAddresses.has(normalizeSurveyAddressText(number));
}

function getSurveyTileKey(number, year) {
  return `${normalizeSurveyAddressText(number)}|${String(year || "")}`;
}

function getSurveyPalette(number, year) {
  return state.surveyPaletteByTile.get(getSurveyTileKey(number, year)) || null;
}

function getSurveyThumbSrc(number, year) {
  return state.surveyThumbSrcByTile.get(getSurveyTileKey(number, year)) || "";
}

function getSurveyFullSrc(number, year) {
  return state.surveyFullSrcByTile.get(getSurveyTileKey(number, year)) || "";
}

function hexToRgb(hex) {
  const value = String(hex || "").replace("#", "").trim();
  if (!/^[0-9a-fA-F]{6}$/.test(value)) return null;
  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16)
  };
}

function getSurveyPaletteLuminance(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  return 0.2126 * rgb.r + 0.7152 * rgb.g + 0.0722 * rgb.b;
}

function normalizeSurveyPalette(palette = []) {
  return palette
    .filter(Boolean)
    .slice(0, 3)
    .sort((a, b) => getSurveyPaletteLuminance(a) - getSurveyPaletteLuminance(b));
}

function getSurveyPaletteDistance(a = [], b = []) {
  const length = Math.max(a.length, b.length);
  if (!length) return Infinity;
  let total = 0;
  let count = 0;
  for (let index = 0; index < length; index += 1) {
    const left = hexToRgb(a[index] || a[a.length - 1] || "");
    const right = hexToRgb(b[index] || b[b.length - 1] || "");
    if (!left || !right) continue;
    const dr = left.r - right.r;
    const dg = left.g - right.g;
    const db = left.b - right.b;
    total += Math.sqrt(dr * dr + dg * dg + db * db);
    count += 1;
  }
  return count ? total / count : Infinity;
}

function rebuildSurveyPaletteDisplayMap() {
  const next = new Map();
  const byAddress = new Map();
  state.surveyRawPaletteByTile.forEach((palette, tileKey) => {
    const [address, year] = String(tileKey).split("|");
    if (!address || !year || !Array.isArray(palette) || palette.length === 0) return;
    if (!byAddress.has(address)) byAddress.set(address, []);
    byAddress.get(address).push({ year: Number(year), tileKey, palette: normalizeSurveyPalette(palette) });
  });
  byAddress.forEach((entries) => {
    entries.sort((a, b) => a.year - b.year);
    const paletteGroups = [];
    entries.forEach((entry) => {
      const match = paletteGroups.find((group) => getSurveyPaletteDistance(group.palette, entry.palette) <= 62);
      if (match) {
        match.count += 1;
        match.entries.push(entry);
      } else {
        paletteGroups.push({
          palette: entry.palette.slice(0, 3),
          count: 1,
          entries: [entry]
        });
      }
    });
    paletteGroups.sort((a, b) => b.count - a.count);
    const dominantPalette = paletteGroups[0] ? paletteGroups[0].palette.slice(0, 3) : null;
    entries.forEach((entry) => {
      const displayPalette =
        dominantPalette && getSurveyPaletteDistance(dominantPalette, entry.palette) <= 72
          ? dominantPalette
          : entry.palette;
      next.set(entry.tileKey, displayPalette.slice(0, 3));
    });
  });
  state.surveyPaletteByTile = next;
}

function appendSurveyPalettePreview(tile, shop, year) {
  const palette = getSurveyPalette(shop.number, year);
  if (!palette || !Array.isArray(palette) || palette.length === 0) return false;
  const preview = document.createElement("span");
  preview.className = "survey-thumb-palette";
  const colors = palette.slice(0, 3);
  const fill = [colors[0], colors[1] || colors[0], colors[2] || colors[1] || colors[0]];
  preview.style.setProperty("--palette-1", fill[0]);
  preview.style.setProperty("--palette-2", fill[1]);
  preview.style.setProperty("--palette-3", fill[2]);
  tile.appendChild(preview);
  return true;
}

async function ensureSurveyManifestLoaded() {
  if (state.surveyManifestLoaded) return;
  try {
    const json = await fetchJsonCached(DATA_SURVEY_MANIFEST_URL);
    state.surveyAssetKeys = new Set(
      Array.isArray(json && json.assetKeys) ? json.assetKeys.map((entry) => String(entry || "").toLowerCase()) : []
    );
    const next = new Map();
    Object.entries((json && json.palettes) || {}).forEach(([tileKey, palette]) => {
      if (!Array.isArray(palette) || !palette.length) return;
      next.set(String(tileKey || "").toLowerCase(), palette.slice(0, 3));
    });
    state.surveyThumbSrcByTile = new Map(
      Object.entries((json && json.thumbs) || {}).map(([tileKey, src]) => [String(tileKey || "").toLowerCase(), String(src || "")])
    );
    state.surveyFullSrcByTile = new Map(
      Object.entries((json && json.full) || {}).map(([tileKey, src]) => [String(tileKey || "").toLowerCase(), String(src || "")])
    );
    state.surveyRawPaletteByTile = next;
    rebuildSurveyPaletteDisplayMap();
    state.surveyManifestLoaded = true;
  } catch (err) {
    console.warn("Survey manifest unavailable:", err);
    state.surveyAssetKeys = new Set();
    state.surveyThumbSrcByTile = new Map();
    state.surveyFullSrcByTile = new Map();
    state.surveyRawPaletteByTile = new Map();
    state.surveyPaletteByTile = new Map();
  } finally {
    if (state.activeView === "survey") renderSurveyView();
  }
}

async function ensureShopDetailLoaded(number) {
  const normalized = normalizeSurveyAddressText(number);
  if (!normalized || state.shopDetailsByNumber.has(normalized)) return state.shopDetailsByNumber.get(normalized) || null;
  const liveShop = state.shops.find((shop) => normalizeSurveyAddressText(shop.number) === normalized);
  if (liveShop && Array.isArray(liveShop.snapshots) && liveShop.snapshots.length) {
    const detail = { number: normalized, snapshots: liveShop.snapshots };
    state.shopDetailsByNumber.set(normalized, detail);
    return detail;
  }
  try {
    const detail = await fetchJsonCached(`${DATA_SHOP_DETAILS_BASE_URL}/${encodeURIComponent(normalized)}.min.json`);
    if (!detail || !Array.isArray(detail.snapshots) || !detail.snapshots.length) return null;
    const normalizedDetail = {
      number: normalized,
      snapshots: detail.snapshots
        .map((snapshot) => {
          const raw = compactSpace(String(snapshot?.raw || snapshot?.label || ""));
          const entry = normalizeEntry(raw);
          const year = Number(snapshot?.year);
          if (!Number.isFinite(year)) return null;
          return {
            year,
            raw,
            kind: entry.kind,
            label: entry.label
          };
        })
        .filter(Boolean)
    };
    if (!normalizedDetail.snapshots.length) return null;
    state.shopDetailsByNumber.set(normalized, normalizedDetail);
    return normalizedDetail;
  } catch (_err) {
    return null;
  }
}

function buildShopFromDetail(number, detail) {
  if (!detail || !Array.isArray(detail.snapshots) || !detail.snapshots.length) return null;
  const normalized = normalizeSurveyAddressText(number || detail.number);
  if (!normalized) return null;
  const shop = buildAddressOnlyFallbackShop(normalized);
  shop.snapshots = detail.snapshots.map((snapshot) => ({
    year: Number(snapshot.year),
    raw: compactSpace(String(snapshot.raw || snapshot.label || "")),
    kind: snapshot.kind,
    label: snapshot.label
  }));
  rebuildShopSegmentsFromSnapshots(shop);
  shop.currentBusiness = getCurrentBusinessFromSegments(shop, state.maxYear);
  shop.currentVacancyYears = getCurrentVacancyYearsFromSegments(shop, state.maxYear);
  shop.currentVacancySinceYear = getCurrentVacancySinceYearFromSegments(shop, state.maxYear);
  return shop;
}

function ensureBookPreviewLoaded() {
  const preview = document.getElementById("bookPreview");
  if (!preview || preview.getAttribute("data-loaded") === "true") return;
  const dataSrc = preview.getAttribute("data-book-src");
  if (!dataSrc) return;
  preview.setAttribute("data", dataSrc);
  preview.setAttribute("data-loaded", "true");
}

function getSurveyImageCandidates(shop, year, snapshot, { preferFull = false } = {}) {
  if (snapshot.status !== "active") return [getSurveyPlaceholderDataUrl(shop, year, snapshot)];
  const thumbSrc = getSurveyThumbSrc(shop.number, year);
  const fullSrc = getSurveyFullSrc(shop.number, year);
  const ordered = preferFull ? [fullSrc, thumbSrc] : [thumbSrc, fullSrc];
  return [...new Set(ordered.filter(Boolean).concat(getSurveyPlaceholderDataUrl(shop, year, snapshot)))];
}

function getSurveyLightboxImageCandidates(shop, year, snapshot) {
  if (snapshot.status !== "active") return [];
  const fullSrc = getSurveyFullSrc(shop.number, year);
  const thumbSrc = getSurveyThumbSrc(shop.number, year);
  return [...new Set([fullSrc, thumbSrc].filter(Boolean))];
}

function getSurveyPaletteImageCandidates(shop, year) {
  return [...new Set([getSurveyThumbSrc(shop.number, year), getSurveyFullSrc(shop.number, year)].filter(Boolean))];
}

function computePaletteFromImageElement(img) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return [];
  const width = 24;
  const height = 24;
  canvas.width = width;
  canvas.height = height;
  context.drawImage(img, 0, 0, width, height);
  const pixels = context.getImageData(0, 0, width, height).data;
  const buckets = new Map();
  for (let i = 0; i < pixels.length; i += 4) {
    const alpha = pixels[i + 3];
    if (alpha < 20) continue;
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];
    const avg = (r + g + b) / 3;
    if (avg > 248) continue;
    const key = `${Math.floor(r / 32)}-${Math.floor(g / 32)}-${Math.floor(b / 32)}`;
    const bucket = buckets.get(key) || { count: 0, r: 0, g: 0, b: 0 };
    bucket.count += 1;
    bucket.r += r;
    bucket.g += g;
    bucket.b += b;
    buckets.set(key, bucket);
  }
  return [...buckets.values()]
    .sort((a, b) => b.count - a.count)
    .slice(0, 3)
    .map((bucket) => {
      const r = Math.round(bucket.r / bucket.count);
      const g = Math.round(bucket.g / bucket.count);
      const b = Math.round(bucket.b / bucket.count);
      return `#${[r, g, b].map((value) => value.toString(16).padStart(2, "0")).join("").toUpperCase()}`;
    });
}

function scheduleSurveyPaletteRerender() {
  if (state.surveyHydrateRaf) return;
  state.surveyHydrateRaf = window.requestAnimationFrame(() => {
    state.surveyHydrateRaf = null;
    if (state.activeView === "survey" && getSurveyPhotoMode() === "none") {
      renderSurveyView();
    } else {
      hydrateVisibleSurveyImages();
    }
  });
}

function queueSurveyPaletteExtraction(tile) {
  const shopNumber = String(tile?.dataset.shopNumber || "");
  const year = String(tile?.dataset.year || "");
  const tileKey = getSurveyTileKey(shopNumber, year);
  if (!shopNumber || !year || tile?.dataset?.status !== "active") return;
  if (state.surveyPaletteByTile.has(tileKey) || state.surveyPendingPaletteKeys.has(tileKey)) return;
  state.surveyPendingPaletteKeys.add(tileKey);
  const shop = state.shops.find((entry) => String(entry.number) === shopNumber);
  if (!shop) {
    state.surveyPendingPaletteKeys.delete(tileKey);
    return;
  }
  const candidates = getSurveyPaletteImageCandidates(shop, year);
  let index = 0;
  const tryNext = () => {
    const nextSrc = candidates[index];
    if (!nextSrc) {
      state.surveyPendingPaletteKeys.delete(tileKey);
      return;
    }
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      const palette = computePaletteFromImageElement(img);
      if (palette.length) {
        state.surveyRawPaletteByTile.set(tileKey, palette);
        rebuildSurveyPaletteDisplayMap();
      }
      state.surveyPendingPaletteKeys.delete(tileKey);
      scheduleSurveyPaletteRerender();
    };
    img.onerror = () => {
      index += 1;
      tryNext();
    };
    img.src = nextSrc;
  };
  tryNext();
}

function hydrateVisibleSurveyPalettes() {
  if (!refs.surveyCanvas) return;
  const activeTiles = [...refs.surveyCanvas.querySelectorAll(".survey-thumb.is-abstract[data-status='active']")];
  let started = 0;
  activeTiles.forEach((tile) => {
    if (started >= 18) return;
    if (!isSurveyThumbNearViewport(tile, 220)) return;
    const tileKey = getSurveyTileKey(tile.dataset.shopNumber, tile.dataset.year);
    if (state.surveyRawPaletteByTile.has(tileKey)) return;
    queueSurveyPaletteExtraction(tile);
    started += 1;
  });
}

function primeSurveyImage(img, shop, year, snapshot, options = {}) {
  const { eager = false, preferFull = false } = options;
  const placeholder = getSurveyPlaceholderDataUrl(shop, year, snapshot);
  const tileKey = getSurveyTileKey(shop.number, year);
  const cachedSrc = state.surveyLoadedTileSrc.get(tileKey) || "";
  img.alt =
    snapshot.status === "active"
      ? `${shop.number} survey image for ${year}`
      : `${shop.number} vacant or not listed in ${year}`;
  img.loading = eager ? "eager" : "lazy";
  img.decoding = "async";
  img.dataset.shopNumber = String(shop.number || "");
  img.dataset.year = String(year);
  img.dataset.tileKey = tileKey;
  img.dataset.status = snapshot.status;
  img.dataset.placeholder = placeholder;
  img.dataset.thumbSrc = getSurveyThumbSrc(shop.number, year);
  img.dataset.fullSrc = getSurveyFullSrc(shop.number, year);
  img.dataset.currentRank = snapshot.status === "active" ? "0" : "2";
  img.dataset.preferFull = preferFull ? "true" : "false";
  img.dataset.loaded = "false";
  img.dataset.loading = "false";
  img.dataset.exhausted = "false";
  if (snapshot.status !== "active") {
    img.removeAttribute("src");
    img.dataset.currentRank = "2";
    img.dataset.loaded = "true";
    return;
  }
  if (cachedSrc) {
    img.src = cachedSrc;
    img.dataset.currentRank = String(getSurveyResolvedImageRank(cachedSrc, img));
    img.dataset.loaded = "true";
    return;
  }
  img.removeAttribute("src");
}

function getSurveyImageRank(kind) {
  if (kind === "full") return 2;
  if (kind === "thumb" || kind === "legacy") return 1;
  return 0;
}

function getSurveyResolvedImageRank(src = "", img = null) {
  const normalizedSrc = String(src || "");
  if (!normalizedSrc) return 0;
  if (img?.dataset?.placeholder && normalizedSrc === img.dataset.placeholder) return 0;
  if (img?.dataset?.thumbSrc && normalizedSrc === img.dataset.thumbSrc) return 1;
  if (img?.dataset?.fullSrc && normalizedSrc === img.dataset.fullSrc) return 2;
  if (normalizedSrc.includes("/opaque-thumbs/")) return 1;
  if (normalizedSrc.includes("/opaque-full/")) return 2;
  return 1;
}

function findSurveyThumbFromImage(img) {
  return img && img.closest(".survey-thumb");
}

function loadSurveyImage(img, options = {}) {
  if (!img || img.dataset.status !== "active") return;
  const preferFull = options.preferFull ?? getSurveyPreferredResolution() === "full";
  const targetRank = preferFull ? 2 : 1;
  const currentRank = Number(img.dataset.currentRank || 0);
  if (img.dataset.exhausted === "true") return;
  if (currentRank >= targetRank && img.dataset.loaded === "true") return;
  if (img.dataset.loading === "true") return;

  const thumb = findSurveyThumbFromImage(img);
  if (thumb) {
    thumb.classList.add("is-loading");
    thumb.classList.remove("is-loaded");
  }

  const candidates = getSurveyImageCandidates(
    { number: img.dataset.shopNumber },
    Number(img.dataset.year),
    { status: img.dataset.status, label: "" },
    { preferFull }
  );
  let index = 0;
  img.dataset.loading = "true";
  img.dataset.preferFull = preferFull ? "true" : "false";

  const tryNext = () => {
    const nextSrc = candidates[index];
    if (!nextSrc) {
      img.dataset.loading = "false";
      img.dataset.loaded = "true";
      img.dataset.currentRank = "0";
      img.dataset.exhausted = "true";
      if (thumb) {
        thumb.classList.remove("is-loading");
        thumb.classList.add("is-loaded");
      }
      img.src = img.dataset.placeholder || "";
      return;
    }

    img.onload = () => {
      img.onload = null;
      img.onerror = null;
      img.dataset.loading = "false";
      img.dataset.loaded = "true";
      img.dataset.currentRank = String(getSurveyResolvedImageRank(nextSrc, img));
      if (nextSrc === img.dataset.placeholder) {
        img.dataset.exhausted = "true";
      }
      if (img.dataset.tileKey && nextSrc !== img.dataset.placeholder) {
        setCacheValue(state.surveyLoadedTileSrc, img.dataset.tileKey, nextSrc, SURVEY_LOADED_TILE_CACHE_LIMIT);
      }
      if (thumb) {
        thumb.classList.remove("is-loading");
        thumb.classList.add("is-loaded");
      }
    };

    img.onerror = () => {
      img.onload = null;
      img.onerror = null;
      index += 1;
      tryNext();
    };

    img.src = nextSrc;
  };

  tryNext();
}

function isSurveyThumbNearViewport(img, margin = 240) {
  if (!refs.surveyViewport || !img) return false;
  const viewportRect = refs.surveyViewport.getBoundingClientRect();
  const rect = img.getBoundingClientRect();
  return (
    rect.right >= viewportRect.left - margin &&
    rect.left <= viewportRect.right + margin &&
    rect.bottom >= viewportRect.top - margin &&
    rect.top <= viewportRect.bottom + margin
  );
}

function hydrateVisibleSurveyImages() {
  if (!refs.surveyCanvas) return;
  const photoMode = getSurveyPhotoMode();
  const activeImages = [...refs.surveyCanvas.querySelectorAll(".survey-thumb img[data-status='active']")];
  if (photoMode === "none") {
    activeImages.forEach((img) => resetSurveyImageToPlaceholder(img));
    hydrateVisibleSurveyPalettes();
    return;
  }
  const preferFull = getSurveyPreferredResolution() === "full";
  const selectedAddress = String(state.surveySelectedAddress || "");
  const priorityAddresses =
    state.surveyMode === "street"
      ? new Set([selectedAddress, ...getSurveyNeighbourAddresses(selectedAddress)].filter(Boolean))
      : null;
  activeImages.forEach((img) => {
    const isLoadedAddress = isSurveyAddressLoaded(img.dataset.shopNumber);
    if (!isLoadedAddress) {
      resetSurveyImageToPlaceholder(img);
      return;
    }
    const isSelectedAddress = String(img.dataset.shopNumber || "") === String(state.surveySelectedAddress || "");
    if (state.surveyMode === "street") {
      const isPriorityAddress = priorityAddresses?.has(String(img.dataset.shopNumber || ""));
      if (!isPriorityAddress) {
        if (state.surveyZoomLevelIndex <= 1) return;
        const isNearViewport = isSurveyThumbNearViewport(img, 140);
        if (!isNearViewport) return;
      }
    } else {
      const isNearViewport = isSurveyThumbNearViewport(img, 280);
      if (!isSelectedAddress && !isNearViewport) {
        return;
      }
    }
    if (state.surveyMode === "timeline" && img.dataset.loaded === "true" && img.getAttribute("src")) {
      return;
    }
    loadSurveyImage(img, { preferFull });
  });
}

function scheduleHydrateVisibleSurveyImages() {
  if (state.surveyHydrateRaf) return;
  state.surveyHydrateRaf = window.requestAnimationFrame(() => {
    state.surveyHydrateRaf = null;
    hydrateVisibleSurveyImages();
  });
}

function clearSurveyIdlePreload() {
  if (!state.surveyIdlePreloadTimeout) return;
  window.clearTimeout(state.surveyIdlePreloadTimeout);
  state.surveyIdlePreloadTimeout = null;
}

function getSurveyViewportNearbyUnloadedAddresses(limit = SURVEY_IDLE_PRELOAD_BATCH_SIZE) {
  if (!refs.surveyViewport || !refs.surveyCanvas || !state.surveyCanvasMetrics || limit <= 0) return [];
  const viewportLeft = refs.surveyViewport.scrollLeft;
  const viewportTop = refs.surveyViewport.scrollTop;
  const viewportRight = viewportLeft + refs.surveyViewport.clientWidth;
  const viewportBottom = viewportTop + refs.surveyViewport.clientHeight;
  const viewportCenterX = viewportLeft + refs.surveyViewport.clientWidth / 2;
  const viewportCenterY = viewportTop + refs.surveyViewport.clientHeight / 2;
  const candidates = [];

  if (state.surveyMode === "timeline") {
    refs.surveyCanvas.querySelectorAll(".survey-timeline-row[data-shop-number]").forEach((row) => {
      const number = compactSpace(String(row.getAttribute("data-shop-number") || ""));
      if (!number || state.surveyLoadedAddresses.has(number)) return;
      const top = Number.parseFloat(row.style.top || "0");
      const height = Number.parseFloat(row.style.height || "0");
      const bottom = top + height;
      const margin = row.offsetHeight || 140;
      if (bottom < viewportTop - margin || top > viewportBottom + margin) return;
      const centerY = top + height / 2;
      const overlap = !(bottom < viewportTop || top > viewportBottom);
      candidates.push({
        number,
        overlap,
        distance: Math.abs(centerY - viewportCenterY)
      });
    });
  } else {
    refs.surveyCanvas.querySelectorAll(".survey-address-col[data-shop-number]").forEach((col) => {
      const number = compactSpace(String(col.getAttribute("data-shop-number") || ""));
      if (!number || state.surveyLoadedAddresses.has(number)) return;
      const left = Number.parseFloat(col.style.left || "0");
      const width = Number.parseFloat(col.style.width || "0");
      const right = left + width;
      const margin = width || 120;
      if (right < viewportLeft - margin || left > viewportRight + margin) return;
      const centerX = left + width / 2;
      const overlap = !(right < viewportLeft || left > viewportRight);
      candidates.push({
        number,
        overlap,
        distance: Math.abs(centerX - viewportCenterX)
      });
    });
  }

  candidates.sort((a, b) => {
    if (a.overlap !== b.overlap) return a.overlap ? -1 : 1;
    if (a.distance !== b.distance) return a.distance - b.distance;
    return compareAddressOrder({ number: a.number }, { number: b.number });
  });

  return candidates.slice(0, limit).map((entry) => entry.number);
}

function maybeIdlePreloadSurveyAddresses() {
  state.surveyIdlePreloadTimeout = null;
  if (state.activeView !== "survey") return;
  if (!refs.surveyViewport || !refs.surveyCanvas) return;
  if (state.surveyLoadedAddresses.size >= SURVEY_IDLE_PRELOAD_CAP) return;
  const remaining = Math.max(0, SURVEY_IDLE_PRELOAD_CAP - state.surveyLoadedAddresses.size);
  const toLoad = getSurveyViewportNearbyUnloadedAddresses(
    Math.min(SURVEY_IDLE_PRELOAD_BATCH_SIZE, remaining)
  );
  if (!toLoad.length) return;
  toLoad.forEach((number) => {
    state.surveyLoadedAddresses.add(number);
  });
  state.surveyShouldFocusSelection = false;
  renderSurveyView();
}

function scheduleSurveyIdlePreload() {
  clearSurveyIdlePreload();
  if (state.activeView !== "survey") return;
  if (state.surveyMode === "street") return;
  if (state.surveyLoadedAddresses.size >= SURVEY_IDLE_PRELOAD_CAP) return;
  state.surveyIdlePreloadTimeout = window.setTimeout(
    maybeIdlePreloadSurveyAddresses,
    SURVEY_IDLE_PRELOAD_DELAY
  );
}

function resetSurveyImageToPlaceholder(img) {
  if (!img || img.dataset.status !== "active") return;
  const thumb = findSurveyThumbFromImage(img);
  img.onload = null;
  img.onerror = null;
  img.dataset.loading = "false";
  img.dataset.loaded = "false";
  img.dataset.currentRank = "0";
  img.removeAttribute("src");
  if (thumb) {
    thumb.classList.remove("is-loaded");
    thumb.classList.remove("is-loading");
  }
}

function loadSelectedSurveyColumn() {
  if (!refs.surveyCanvas || !state.surveySelectedAddress || getSurveyPhotoMode() === "none") return;
  const preferFull = getSurveyPreferredResolution() === "full";
  refs.surveyCanvas
    .querySelectorAll(`.survey-thumb img[data-shop-number="${CSS.escape(String(state.surveySelectedAddress))}"]`)
    .forEach((img) => {
      loadSurveyImage(img, { preferFull });
    });
}

function focusSurveyAddressInViewport(number = state.surveySelectedAddress) {
  if (!refs.surveyViewport || !refs.surveyCanvas || !number) return;
  const selector =
    state.surveyMode === "timeline"
      ? `.survey-timeline-row[data-shop-number="${CSS.escape(String(number))}"]`
      : `.survey-address-col[data-shop-number="${CSS.escape(String(number))}"]`;
  const node = refs.surveyCanvas.querySelector(selector);
  if (!node) return;
  const left = Number.parseFloat(node.style.left || "0");
  const top = Number.parseFloat(node.style.top || "0");
  const width = Number.parseFloat(node.style.width || "0");
  const height = Number.parseFloat(node.style.height || "0");
  const maxLeft = Math.max(0, refs.surveyCanvas.scrollWidth - refs.surveyViewport.clientWidth);
  const maxTop = Math.max(0, refs.surveyCanvas.scrollHeight - refs.surveyViewport.clientHeight);
  refs.surveyViewport.scrollLeft = Math.max(0, Math.min(maxLeft, left + width / 2 - refs.surveyViewport.clientWidth / 2));
  if (state.surveyMode === "timeline") {
    refs.surveyViewport.scrollTop = Math.max(0, Math.min(maxTop, top + height / 2 - refs.surveyViewport.clientHeight / 2));
  }
}

function shouldShowSurveyMinimap() {
  return state.activeView === "survey" && state.surveyMode === "street" && !isMobileViewport();
}

function updateSurveyMinimapVisibility() {
  if (!refs.surveyMinimap || !refs.surveyMinimapContent) return;
  const shouldShow = shouldShowSurveyMinimap();
  refs.surveyMinimap.hidden = !shouldShow || state.surveyMinimapCollapsed;
  refs.surveyMinimap.classList.toggle("is-collapsed", state.surveyMinimapCollapsed);
  refs.surveyMinimapContent.hidden = false;
  if (refs.surveyMinimapToggle) {
    refs.surveyMinimapToggle.setAttribute("aria-expanded", state.surveyMinimapCollapsed ? "false" : "true");
    refs.surveyMinimapToggle.textContent = "×";
    refs.surveyMinimapToggle.setAttribute("aria-label", "Close Navigator");
    refs.surveyMinimapToggle.setAttribute("title", "Close Navigator");
  }
  if (refs.surveyOpenNavigatorBtn) {
    const hideOpenNavigator = !shouldShow || !state.surveyMinimapCollapsed;
    refs.surveyOpenNavigatorBtn.hidden = hideOpenNavigator;
    refs.surveyOpenNavigatorBtn.style.display = hideOpenNavigator ? "none" : "";
  }
  if (refs.surveyMinimap && state.surveyMinimapPosition && !state.surveyMinimapCollapsed) {
    refs.surveyMinimap.style.left = `${state.surveyMinimapPosition.left}px`;
    refs.surveyMinimap.style.top = `${state.surveyMinimapPosition.top}px`;
    refs.surveyMinimap.style.right = "auto";
  } else if (refs.surveyMinimap && !state.surveyMinimapPosition) {
    refs.surveyMinimap.style.left = "";
    refs.surveyMinimap.style.top = "";
    refs.surveyMinimap.style.right = "";
  }
}

function renderSurveyMinimap() {
  if (!refs.surveyMinimapCanvas || !refs.surveyMinimapViewportRect || !state.surveyCanvasMetrics) return;
  const {
    canvasWidth,
    canvasHeight,
    streetY,
    leftPad,
    topPad
  } =
    state.surveyCanvasMetrics;
  const mapWidth = 220;
  const scale = mapWidth / Math.max(1, canvasWidth);
  const mapHeight = Math.max(120, Math.round(canvasHeight * scale));
  const streetTop = mapHeight / 2;
  const streetThickness = 8;
  const canvasNorthHeight = Math.max(1, streetY - topPad);
  const canvasSouthHeight = Math.max(1, canvasHeight - streetY - topPad);
  const northGridTop = 12;
  const northGridBottom = streetTop - streetThickness / 2 - 8;
  const southGridTop = streetTop + streetThickness / 2 + 8;
  const southGridBottom = mapHeight - 12;
  const northGridHeight = Math.max(28, northGridBottom - northGridTop);
  const southGridHeight = Math.max(28, southGridBottom - southGridTop);

  refs.surveyMinimapCanvas.innerHTML = '<div id="surveyMinimapViewportRect" class="survey-minimap-viewport"></div>';
  refs.surveyMinimapViewportRect = document.getElementById("surveyMinimapViewportRect");
  refs.surveyMinimapCanvas.style.width = `${mapWidth}px`;
  refs.surveyMinimapCanvas.style.height = `${mapHeight}px`;
  refs.surveyMinimapCanvas.dataset.streetTop = String(streetTop);
  refs.surveyMinimapCanvas.dataset.streetThickness = String(streetThickness);
  refs.surveyMinimapCanvas.dataset.mapHeight = String(mapHeight);
  refs.surveyMinimapCanvas.dataset.northGridTop = String(northGridTop);
  refs.surveyMinimapCanvas.dataset.northGridHeight = String(northGridHeight);
  refs.surveyMinimapCanvas.dataset.southGridTop = String(southGridTop);
  refs.surveyMinimapCanvas.dataset.southGridHeight = String(southGridHeight);
  refs.surveyMinimapCanvas.dataset.canvasNorthHeight = String(canvasNorthHeight);
  refs.surveyMinimapCanvas.dataset.canvasSouthHeight = String(canvasSouthHeight);

  const northGrid = document.createElement("div");
  northGrid.className = "survey-minimap-grid north";
  northGrid.style.left = `${leftPad * scale}px`;
  northGrid.style.width = `${(canvasWidth - leftPad * 2) * scale}px`;
  northGrid.style.top = `${northGridTop}px`;
  northGrid.style.height = `${northGridHeight}px`;
  refs.surveyMinimapCanvas.appendChild(northGrid);

  const southGrid = document.createElement("div");
  southGrid.className = "survey-minimap-grid south";
  southGrid.style.left = `${leftPad * scale}px`;
  southGrid.style.width = `${(canvasWidth - leftPad * 2) * scale}px`;
  southGrid.style.top = `${southGridTop}px`;
  southGrid.style.height = `${southGridHeight}px`;
  refs.surveyMinimapCanvas.appendChild(southGrid);

  const street = document.createElement("div");
  street.className = "survey-minimap-street";
  street.style.left = `${leftPad * scale}px`;
  street.style.width = `${(canvasWidth - leftPad * 2) * scale}px`;
  street.style.top = `${streetTop}px`;
  refs.surveyMinimapCanvas.appendChild(street);
  updateSurveyMinimapViewport();
}

function getSurveyMinimapGeometry(rectOverride) {
  if (!refs.surveyMinimapCanvas || !state.surveyCanvasMetrics) return null;
  const rect = rectOverride || refs.surveyMinimapCanvas.getBoundingClientRect();
  return {
    rect,
    streetTop: Number(refs.surveyMinimapCanvas.dataset.streetTop || rect.height / 2),
    streetThickness: Number(refs.surveyMinimapCanvas.dataset.streetThickness || 8),
    northGridTop: Number(refs.surveyMinimapCanvas.dataset.northGridTop || 12),
    northGridHeight: Number(refs.surveyMinimapCanvas.dataset.northGridHeight || Math.max(28, rect.height / 2 - 24)),
    southGridTop: Number(
      refs.surveyMinimapCanvas.dataset.southGridTop || rect.height / 2 + 12
    ),
    southGridHeight: Number(
      refs.surveyMinimapCanvas.dataset.southGridHeight || Math.max(28, rect.height / 2 - 24)
    )
  };
}

function mapSurveyCanvasYToMinimapY(canvasY, geometry) {
  if (!state.surveyCanvasMetrics) return 0;
  const { canvasHeight, streetY } = state.surveyCanvasMetrics;
  if (canvasY <= streetY) {
    const northRatio = canvasY / Math.max(1, streetY);
    return geometry.northGridTop + Math.max(0, Math.min(1, northRatio)) * geometry.northGridHeight;
  }
  const southRatio = (canvasY - streetY) / Math.max(1, canvasHeight - streetY);
  return geometry.southGridTop + Math.max(0, Math.min(1, southRatio)) * geometry.southGridHeight;
}

function mapSurveyMinimapYToCanvasY(mapY, geometry) {
  if (!state.surveyCanvasMetrics) return 0;
  const { canvasHeight, streetY } = state.surveyCanvasMetrics;
  const streetTop = geometry.streetTop;
  const streetThickness = geometry.streetThickness;
  if (mapY < streetTop - streetThickness / 2) {
    const northRatio = (mapY - geometry.northGridTop) / Math.max(1, geometry.northGridHeight);
    return Math.max(0, Math.min(1, northRatio)) * streetY;
  }
  if (mapY > streetTop + streetThickness / 2) {
    const southRatio = (mapY - geometry.southGridTop) / Math.max(1, geometry.southGridHeight);
    return streetY + Math.max(0, Math.min(1, southRatio)) * Math.max(1, canvasHeight - streetY);
  }
  return streetY;
}

function updateSurveyMinimapViewport() {
  if (
    !refs.surveyMinimapViewportRect ||
    !refs.surveyViewport ||
    !refs.surveyCanvas ||
    !refs.surveyMinimapCanvas ||
    !state.surveyCanvasMetrics ||
    refs.surveyMinimap.hidden
  ) {
    return;
  }
  const mapWidth = refs.surveyMinimapCanvas.clientWidth || 1;
  const scale = mapWidth / Math.max(1, state.surveyCanvasMetrics.canvasWidth);
  const geometry = getSurveyMinimapGeometry();
  if (!geometry) return;
  const topY = mapSurveyCanvasYToMinimapY(refs.surveyViewport.scrollTop, geometry);
  const bottomCanvasY = Math.min(
    state.surveyCanvasMetrics.canvasHeight,
    refs.surveyViewport.scrollTop + refs.surveyViewport.clientHeight
  );
  const bottomY = mapSurveyCanvasYToMinimapY(bottomCanvasY, geometry);
  refs.surveyMinimapViewportRect.style.left = `${refs.surveyViewport.scrollLeft * scale}px`;
  refs.surveyMinimapViewportRect.style.top = `${topY}px`;
  refs.surveyMinimapViewportRect.style.width = `${refs.surveyViewport.clientWidth * scale}px`;
  refs.surveyMinimapViewportRect.style.height = `${Math.max(12, bottomY - topY)}px`;
}

function setSurveyViewportFromMinimapBox(mapLeft, mapTop) {
  if (!refs.surveyMinimapCanvas || !refs.surveyViewport || !refs.surveyCanvas || !state.surveyCanvasMetrics) return;
  const mapWidth = refs.surveyMinimapCanvas.clientWidth || 1;
  const scale = mapWidth / Math.max(1, state.surveyCanvasMetrics.canvasWidth);
  const maxLeft = Math.max(0, refs.surveyCanvas.scrollWidth - refs.surveyViewport.clientWidth);
  const maxTop = Math.max(0, refs.surveyCanvas.scrollHeight - refs.surveyViewport.clientHeight);
  const geometry = getSurveyMinimapGeometry();
  if (!geometry) return;
  refs.surveyViewport.scrollLeft = Math.max(0, Math.min(maxLeft, mapLeft / scale));
  refs.surveyViewport.scrollTop = Math.max(0, Math.min(maxTop, mapSurveyMinimapYToCanvasY(mapTop, geometry)));
  updateSurveyMinimapViewport();
}

function navigateSurveyViewportFromMinimap(clientX, clientY) {
  if (!refs.surveyMinimapCanvas || !refs.surveyViewport || !state.surveyCanvasMetrics) return;
  const rect = refs.surveyMinimapCanvas.getBoundingClientRect();
  const mapX = Math.max(0, Math.min(rect.width, clientX - rect.left));
  const mapY = Math.max(0, Math.min(rect.height, clientY - rect.top));
  const scale = rect.width / Math.max(1, state.surveyCanvasMetrics.canvasWidth);
  const targetLeft = mapX / scale - refs.surveyViewport.clientWidth / 2;
  const geometry = getSurveyMinimapGeometry(rect);
  if (!geometry) return;
  const targetCanvasY = mapSurveyMinimapYToCanvasY(mapY, geometry);
  const targetTop = targetCanvasY - refs.surveyViewport.clientHeight / 2;
  const maxLeft = Math.max(0, refs.surveyCanvas.scrollWidth - refs.surveyViewport.clientWidth);
  const maxTop = Math.max(0, refs.surveyCanvas.scrollHeight - refs.surveyViewport.clientHeight);
  refs.surveyViewport.scrollLeft = Math.max(0, Math.min(maxLeft, targetLeft));
  refs.surveyViewport.scrollTop = Math.max(0, Math.min(maxTop, targetTop));
  updateSurveyMinimapViewport();
}

function getSurveyLayoutMetrics() {
  const level = state.surveyMode === "timeline" ? SURVEY_ZOOM_LEVELS[1] : getSurveyZoomLevel();
  if (level.id === "overview") {
    return {
      columnWidth: 68,
      leftPad: 88,
      topPad: 64,
      tileWidth: 48,
      tileHeight: 36,
      verticalGap: 4,
      streetGap: 26,
      groupGap: 56,
      stackOffsetFromStreet: 40
    };
  }
  if (level.id === "inspect") {
    return {
      columnWidth: 156,
      leftPad: 116,
      topPad: 92,
      tileWidth: 118,
      tileHeight: 90,
      verticalGap: 10,
      streetGap: 40,
      groupGap: 84,
      stackOffsetFromStreet: 84
    };
  }
  return {
    columnWidth: 286,
    leftPad: 148,
    topPad: 112,
    tileWidth: 220,
    tileHeight: 168,
    verticalGap: 14,
    streetGap: 54,
    groupGap: 118,
    stackOffsetFromStreet: 124
  };
}

function getSurveyLaneSide(shop) {
  const normalized = normalizeStreetSide(shop.side);
  if (normalized === "north" || normalized === "south") return normalized;
  const parts = getAddressSortParts(shop.number);
  return parts.num % 2 === 0 ? "north" : "south";
}

function buildSurveyLaneLayout(laneShops, side, columnWidth, groupGap) {
  const positions = new Map();
  const junctions = [];
  let x = 0;

  laneShops.forEach((shop, index) => {
    positions.set(String(shop.number), x);
    x += columnWidth;
    const nextShop = laneShops[index + 1];
    if (!nextShop) return;
    const junction = getJunctionForBoundary(shop.number, nextShop.number, side);
    if (!junction) return;
    junctions.push({
      name: junction.name,
      x: x + groupGap / 2
    });
    x += groupGap;
  });

  return {
    positions,
    junctions,
    width: Math.max(0, x)
  };
}

function getSurveySourceShops() {
  return state.shops.filter((shop) => {
    const normalized = normalizeSurveyAddressText(shop.number);
    if (!normalized) return false;
    if (state.currentShopNumbers.has(normalized)) return true;
    return !!shop.hasSurveyCoverage;
  });
}

function getSurveyViewShops() {
  const current = getSurveySourceShops().filter((shop) =>
    !SURVEY_EXCLUDED_ADDRESSES.has(String(shop.number || "")) &&
    getSurveyYears().some((year) => getSurveySnapshot(shop, year).status === "active")
  );
  const north = current
    .filter((shop) => getSurveyLaneSide(shop) === "north")
    .sort(compareSurveyAddressOrder)
    .reverse();
  const south = current
    .filter((shop) => getSurveyLaneSide(shop) === "south")
    .sort(compareSurveyAddressOrder)
    .reverse();
  return { north, south };
}

function getSurveyPhotoCount() {
  return getSurveySourceShops().reduce((total, shop) => {
    if (SURVEY_EXCLUDED_ADDRESSES.has(String(shop.number || ""))) return total;
    return total + Number(shop.surveyPhotoCount || 0);
  }, 0);
}

function getSurveyAnnualShops(year) {
  const activeForYear = getSurveySourceShops().filter((shop) => {
    if (SURVEY_EXCLUDED_ADDRESSES.has(String(shop.number || ""))) return false;
    if (SURVEY_YEAR_VIEW_EXCLUDED_KEYS.has(getSurveyTileKey(shop.number, year))) return false;
    return getSurveySnapshot(shop, year).status === "active";
  });
  const south = activeForYear
    .filter((shop) => getSurveyLaneSide(shop) === "south")
    .sort(compareSurveyAddressOrder);
  const north = activeForYear
    .filter((shop) => getSurveyLaneSide(shop) === "north")
    .sort(compareSurveyAddressOrder)
    .reverse();
  return [...south, ...north];
}

function isSurveyCurrentShopMatch(shop, snapshot) {
  if (!shop || !snapshot || snapshot.status !== "active") return false;
  const shopNumber = normalizeSurveyAddressText(shop.number);
  const isCurrentAddress =
    (state.currentShopNumbers instanceof Set && state.currentShopNumbers.size
      ? state.currentShopNumbers.has(shopNumber)
      : !!shop.isCurrentShop);
  if (!isCurrentAddress) return false;
  const snapshotName = normalizeForMatch(snapshot.label || "");
  const currentName = normalizeForMatch(shop.currentBusiness || "");
  if (!snapshotName || !currentName) return false;
  return snapshotName === currentName;
}

function getSurveyTimelineMetric(shop) {
  const years = getSurveyYears();
  const minYear = years.length ? Math.min(...years) : 0;
  const maxYear = years.length ? Math.max(...years) : 0;
  let occupiedYears = 0;
  const surveySnapshots = years
    .map((year) => ({
      year,
      snapshot: getSurveySnapshot(shop, year)
    }))
    .filter(({ snapshot }) => snapshot.status !== "nodata");

  let changes = 0;
  let previousKey = "";
  let previousLabel = "";
  let latestRelevantYear = null;
  let latestActiveName = "";
  surveySnapshots.forEach(({ year, snapshot }) => {
    if (snapshot.status === "active") {
      occupiedYears += 1;
      latestActiveName = compactSpace(snapshot.label || "") || latestActiveName;
    }
    latestRelevantYear = year;
    const nextKey = `${snapshot.status}:${compactSpace(snapshot.label || "")}`;
    const nextLabel = compactSpace(snapshot.label || "");
    if (previousKey && nextKey && previousKey !== nextKey) changes += 1;
    previousKey = nextKey || previousKey;
    previousLabel = nextLabel || previousLabel;
  });
  return {
    occupiedYears,
    changes,
    latestName: compactSpace(shop.currentBusiness || latestActiveName || previousLabel || shop.number),
    latestYear: latestRelevantYear ?? maxYear ?? minYear
  };
}

function matchesSurveyChangeFilter(shop) {
  if (state.surveyChangeFilter === "all") return true;
  const changes = getSurveyTimelineMetric(shop).changes;
  if (["1", "2", "3", "4", "5"].includes(state.surveyChangeFilter)) {
    return changes === Number(state.surveyChangeFilter);
  }
  return true;
}

function getSurveyTimelineShops() {
  const shops = [...(getSurveyViewShops().north || []), ...(getSurveyViewShops().south || [])];
  const withMetrics = shops.map((shop) => ({
    shop,
    metrics: getSurveyTimelineMetric(shop)
  }));
  const filtered = withMetrics.filter((entry) => matchesSurveyChangeFilter(entry.shop));
  const randomOrder = new Map();
  if (state.surveyTimelineSort === "random") {
    filtered.forEach((entry) => {
      const key = `${entry.shop.number}|${entry.metrics.latestName}|survey`;
      randomOrder.set(entry.shop.number, pseudoRandomFromString(key));
    });
  }
  const comparator = {
    "address-asc": (a, b) => compareSurveyAddressOrder(a.shop, b.shop),
    "address-desc": (a, b) => compareSurveyAddressOrder(b.shop, a.shop),
    "odd-first": (a, b) => {
      const aOdd = getAddressSortParts(a.shop.number).num % 2 !== 0 ? 1 : 0;
      const bOdd = getAddressSortParts(b.shop.number).num % 2 !== 0 ? 1 : 0;
      return bOdd - aOdd || compareSurveyAddressOrder(a.shop, b.shop);
    },
    "even-first": (a, b) => {
      const aOdd = getAddressSortParts(a.shop.number).num % 2 !== 0 ? 1 : 0;
      const bOdd = getAddressSortParts(b.shop.number).num % 2 !== 0 ? 1 : 0;
      return aOdd - bOdd || compareSurveyAddressOrder(a.shop, b.shop);
    },
    "changes-asc": (a, b) => a.metrics.changes - b.metrics.changes || compareSurveyAddressOrder(a.shop, b.shop),
    "changes-desc": (a, b) => b.metrics.changes - a.metrics.changes || compareSurveyAddressOrder(a.shop, b.shop),
    "diversity-desc": (a, b) => getShopDiversityScore(b.shop) - getShopDiversityScore(a.shop) || compareSurveyAddressOrder(a.shop, b.shop),
    "diversity-asc": (a, b) => getShopDiversityScore(a.shop) - getShopDiversityScore(b.shop) || compareSurveyAddressOrder(a.shop, b.shop),
    "current-age-desc": (a, b) => getCurrentBusinessAgeYears(b.shop) - getCurrentBusinessAgeYears(a.shop) || compareSurveyAddressOrder(a.shop, b.shop),
    "current-age-asc": (a, b) => getCurrentBusinessAgeYears(a.shop) - getCurrentBusinessAgeYears(b.shop) || compareSurveyAddressOrder(a.shop, b.shop),
    "current-name-asc": (a, b) => a.metrics.latestName.localeCompare(b.metrics.latestName) || compareSurveyAddressOrder(a.shop, b.shop),
    "current-name-desc": (a, b) => b.metrics.latestName.localeCompare(a.metrics.latestName) || compareSurveyAddressOrder(a.shop, b.shop),
    "vacant-first": (a, b) => Number(isCurrentlyVacant(b.shop)) - Number(isCurrentlyVacant(a.shop)) || compareSurveyAddressOrder(a.shop, b.shop),
    "occupied-first": (a, b) => Number(isCurrentlyVacant(a.shop)) - Number(isCurrentlyVacant(b.shop)) || compareSurveyAddressOrder(a.shop, b.shop),
    random: (a, b) => (randomOrder.get(a.shop.number) ?? 0) - (randomOrder.get(b.shop.number) ?? 0) || compareSurveyAddressOrder(a.shop, b.shop)
  }[state.surveyTimelineSort] || ((a, b) => {
    const aOdd = getAddressSortParts(a.shop.number).num % 2 !== 0 ? 1 : 0;
    const bOdd = getAddressSortParts(b.shop.number).num % 2 !== 0 ? 1 : 0;
    return bOdd - aOdd || compareSurveyAddressOrder(a.shop, b.shop);
  });
  filtered.sort(comparator);
  if (!state.pinnedRows.length) return filtered;
  const byNumber = new Map(filtered.map((entry) => [String(entry.shop.number), entry]));
  const pinned = state.pinnedRows.map((number) => byNumber.get(String(number))).filter(Boolean);
  const pinnedSet = new Set(pinned.map((entry) => String(entry.shop.number)));
  const unpinned = filtered.filter((entry) => !pinnedSet.has(String(entry.shop.number)));
  return [...pinned, ...unpinned];
}

function isSurveyMobileAddressMode() {
  return state.surveyMobileMode !== "year";
}

function getSurveyMobileExpandedKey(type, value) {
  return `${type}:${value}`;
}

function isSurveyMobileExpanded(type, value) {
  return state.surveyMobileExpandedKeys.has(getSurveyMobileExpandedKey(type, value));
}

function toggleSurveyMobileExpanded(type, value) {
  const key = getSurveyMobileExpandedKey(type, value);
  if (state.surveyMobileExpandedKeys.has(key)) {
    state.surveyMobileExpandedKeys.delete(key);
  } else {
    state.surveyMobileExpandedKeys.add(key);
  }
}

function createSurveyInteractiveThumb(shop, year, options = {}) {
  const {
    className = "",
    size = "mobile",
    includeYearCaption = true
  } = options;
  const snapshot = getSurveySnapshot(shop, year);
  const isMissingPhotoCase = isSurveyMissingPhotoCase(shop.number, year);
  const isMobile = size === "mobile";
  const tile = document.createElement(isMobile ? "div" : "button");
  if (!isMobile) tile.type = "button";
  tile.className = `survey-thumb${className ? ` ${className}` : ""}`;
  tile.dataset.shopNumber = String(shop.number || "");
  tile.dataset.year = String(year);
  tile.dataset.status = snapshot.status;
  if (isMobile) {
    tile.classList.add("survey-mobile-thumb");
  }
  if (isMissingPhotoCase) {
    tile.classList.add("is-missing-photo");
  } else if (snapshot.status !== "active") {
    tile.classList.add("is-vacant-outline");
  } else {
    tile.classList.add("is-loaded");
  }
  if (isMobile && (isMissingPhotoCase || snapshot.status !== "active")) {
    tile.classList.add("is-mobile-compact-state");
  }

  const ariaText =
    isMissingPhotoCase
      ? `${shop.number} - ${year} - No photo available`
      : snapshot.status !== "active"
        ? ` -  - `
        : `${shop.number} - ${year} - ${snapshot.label}`;
  tile.setAttribute("aria-label", ariaText);
  if (!isMobile) {
    attachSurveyTileTooltip(tile, shop, year, snapshot, snapshot.status === "active");
  }

  if (snapshot.status === "active" && !isMissingPhotoCase) {
    const img = document.createElement("img");
    img.alt = `${shop.number} survey image for ${year}`;
    img.loading = "lazy";
    img.decoding = "async";
    img.src = isMobile ? getSurveyFullSrc(shop.number, year) || getSurveyThumbSrc(shop.number, year) || "" : getSurveyThumbSrc(shop.number, year) || getSurveyFullSrc(shop.number, year) || "";
    tile.appendChild(img);
  }

  if (isMissingPhotoCase) {
    const status = document.createElement("span");
    status.className = "survey-thumb-status survey-thumb-missing-photo-text";
    status.innerHTML = isMobile
      ? `<span class="survey-thumb-status-name">No image available for ${year}</span>`
      : '<span class="survey-thumb-status-name">No photo</span><span class="survey-thumb-status-cta">Shop active, but not captured</span>';
    tile.appendChild(status);
  } else if (snapshot.status === "active") {
    const captionLabel = document.createElement("span");
    captionLabel.className = "survey-mobile-thumb-label";
    captionLabel.textContent = snapshot.label;
    tile.appendChild(captionLabel);
  } else {
    const status = document.createElement("span");
    status.className = "survey-thumb-status survey-thumb-vacant-text";
    status.innerHTML = isMobile
      ? `<span class="survey-thumb-status-name">Vacant in ${year}</span>`
      : "Vacant";
    tile.appendChild(status);
  }

  if (includeYearCaption && !(isMobile && (isMissingPhotoCase || snapshot.status !== "active"))) {
    const caption = document.createElement("span");
    caption.className = "survey-thumb-caption";
    caption.textContent = String(year);
    tile.appendChild(caption);
  }

  if (!isMobile) {
    tile.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      event.stopPropagation();
    });
    tile.addEventListener("click", async (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (snapshot.status !== "active" || isMissingPhotoCase) {
        openSurveyLightbox(
          "",
          getSurveyLightboxTitle(shop, year, snapshot),
          "",
          tile,
          { shopNumber: String(shop.number), year: Number(year) }
        );
        return;
      }
      const src = await resolveSurveyLightboxSource(shop, year, "");
      if (!src) return;
      openSurveyLightbox(
        src,
        getSurveyLightboxTitle(shop, year, snapshot),
        `${shop.number} survey image for ${year}`,
        tile,
        { shopNumber: String(shop.number), year: Number(year) }
      );
    });
  }
  return tile;
}

function renderSurveyMobileAddressView() {
  if (!refs.surveyCanvas) return;
  const entries = getSurveyTimelineShops();
  const years = getSurveyYears();
  refs.surveyCanvas.innerHTML = "";
  refs.surveyCanvas.style.width = "";
  refs.surveyCanvas.style.height = "";
  refs.surveyCanvas.className = "survey-canvas survey-canvas-mobile";
  state.surveyCanvasMetrics = null;

  const list = document.createElement("div");
  list.className = "survey-mobile-list survey-mobile-address-list";
  const pinnedCount = entries.filter(({ shop }) => state.pinnedRows.includes(String(shop.number))).length;

  entries.forEach(({ shop, metrics }) => {
    const key = String(shop.number);
    const expanded = isSurveyMobileExpanded("address", key);
    const isPinned = state.pinnedRows.includes(key);
    const pinLabel = isPinned
      ? `Unpin address ${shop.number} from the top`
      : `Pin address ${shop.number} to the top`;
    const row = document.createElement("article");
    row.className = `shop-row survey-mobile-row${expanded ? " expanded" : ""}${isPinned ? " pinned" : ""}`;
    row.dataset.shopNumber = key;

    const label = document.createElement("div");
    label.className = "shop-label survey-mobile-label";
    label.setAttribute("role", "button");
    label.tabIndex = 0;
    label.setAttribute("aria-expanded", expanded ? "true" : "false");
    label.setAttribute("aria-label", `${expanded ? "Collapse" : "Expand"} address ${shop.number}`);
    const labelTop = document.createElement("div");
    labelTop.className = "label-top";
    const labelId = document.createElement("div");
    labelId.className = "label-id";
    labelId.innerHTML = `<span class="row-disclosure ${expanded ? "is-open" : ""}" aria-hidden="true"><span class="row-disclosure-icon" aria-hidden="true">▸</span></span><span class="label-number">${shop.number}</span><span class="label-change-count">(${metrics.changes} Change${metrics.changes === 1 ? "" : "s"})</span>`;
    const actions = document.createElement("div");
    actions.className = "row-actions";
    const pinBtn = document.createElement("button");
    pinBtn.type = "button";
    pinBtn.className = "pin-btn";
    pinBtn.setAttribute("aria-pressed", isPinned ? "true" : "false");
    pinBtn.setAttribute("aria-label", pinLabel);
    pinBtn.title = pinLabel;
    labelTop.appendChild(labelId);
    actions.appendChild(pinBtn);
    labelTop.appendChild(actions);
    label.appendChild(labelTop);
    const nameSpan = document.createElement("small");
    const latestNameText = String(metrics.latestName || "").toLowerCase();
    const isLatestVacant = latestNameText === "vacant / not listed" || latestNameText === "vacant";
    nameSpan.className = isLatestVacant ? "current-vacant" : "";
    nameSpan.textContent = isLatestVacant ? `Vacant since ${metrics.latestYear}` : metrics.latestName;
    label.appendChild(nameSpan);
    const toggleExpanded = () => {
      toggleSurveyMobileExpanded("address", key);
      renderSurveyView();
    };
    label.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest(".pin-btn")) return;
      toggleExpanded();
    });
    label.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      if (event.target instanceof Element && event.target.closest(".pin-btn")) return;
      toggleExpanded();
    });
    pinBtn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      togglePinnedSurveyAddress(shop.number);
      renderSurveyView();
    });
    row.appendChild(label);

    const details = document.createElement("div");
    details.className = "details survey-mobile-details";
    const grid = document.createElement("div");
    grid.className = "survey-mobile-detail-grid";
    years.forEach((year) => {
      const snapshot = getSurveySnapshot(shop, year);
      if (snapshot.status === "nodata") return;
      grid.appendChild(
        createSurveyInteractiveThumb(shop, year, {
          className: "survey-mobile-grid-tile",
          size: "mobile",
          includeYearCaption: true
        })
      );
    });
    details.appendChild(grid);
    row.appendChild(details);
    list.appendChild(row);

    if (pinnedCount > 0 && pinnedCount < entries.length && list.children.length === pinnedCount) {
      const divider = document.createElement("div");
      divider.className = "pinned-divider survey-mobile-pinned-divider";
      divider.setAttribute("aria-hidden", "true");
      list.appendChild(divider);
    }
  });

  refs.surveyCanvas.appendChild(list);
  updateSurveyMinimapVisibility();
}

function renderSurveyMobileYearView() {
  if (!refs.surveyCanvas) return;
  const years = [...getSurveyYears()].sort((a, b) => a - b);
  refs.surveyCanvas.innerHTML = "";
  refs.surveyCanvas.style.width = "";
  refs.surveyCanvas.style.height = "";
  refs.surveyCanvas.className = "survey-canvas survey-canvas-mobile";
  state.surveyCanvasMetrics = null;

  const list = document.createElement("div");
  list.className = "survey-mobile-list survey-mobile-year-list";

  years.forEach((year) => {
    const shops = getSurveyAnnualShops(year);
    const key = String(year);
    const expanded = isSurveyMobileExpanded("year", key);
    const row = document.createElement("article");
    row.className = `shop-row survey-mobile-row survey-mobile-year-row${expanded ? " expanded" : ""}`;

    const label = document.createElement("button");
    label.type = "button";
    label.className = "shop-label survey-mobile-label survey-mobile-year-label";
    label.setAttribute("aria-expanded", expanded ? "true" : "false");
    label.setAttribute("aria-label", `${expanded ? "Collapse" : "Expand"} year ${year}`);
    label.innerHTML = `<div class="label-top"><div class="label-id"><span class="row-disclosure ${expanded ? "is-open" : ""}" aria-hidden="true"><span class="row-disclosure-icon" aria-hidden="true">▸</span></span><span class="label-number">${year}</span><span class="label-change-count">(${shops.length} Photo${shops.length === 1 ? "" : "s"})</span></div></div><small>Open this year to browse every photographed shop.</small>`;
    label.addEventListener("click", () => {
      toggleSurveyMobileExpanded("year", key);
      renderSurveyView();
    });
    row.appendChild(label);

    const details = document.createElement("div");
    details.className = "details survey-mobile-details";
    const grid = document.createElement("div");
    grid.className = "survey-mobile-detail-grid survey-mobile-year-grid";
    shops.forEach((shop) => {
      grid.appendChild(
        createSurveyInteractiveThumb(shop, year, {
          className: "survey-mobile-grid-tile",
          size: "mobile",
          includeYearCaption: false
        })
      );
    });
    details.appendChild(grid);
    row.appendChild(details);
    list.appendChild(row);
  });

  refs.surveyCanvas.appendChild(list);
  updateSurveyMinimapVisibility();
}

function pickSurveySampleAddresses(lanes, targetCount = 4) {
  const ordered = [...(lanes.north || []), ...(lanes.south || [])];
  if (!ordered.length) return [];
  const step = Math.max(1, Math.floor(ordered.length / Math.max(1, targetCount)));
  const picks = [];
  for (let i = 0; i < ordered.length && picks.length < targetCount; i += step) {
    const shop = ordered[i];
    if (!shop) continue;
    picks.push(String(shop.number));
  }
  if (picks.length < targetCount) {
    ordered.forEach((shop) => {
      const number = String(shop.number);
      if (picks.includes(number)) return;
      if (picks.length >= targetCount) return;
      picks.push(number);
    });
  }
  return picks;
}

function getSurveyNeighbourAddresses(number) {
  const normalized = compactSpace(String(number || ""));
  if (!normalized) return [];
  const lanes = getSurveyViewShops();
  const lane = [lanes.north || [], lanes.south || []].find((items) =>
    items.some((shop) => String(shop.number) === normalized)
  );
  if (!lane) return [];
  const index = lane.findIndex((shop) => String(shop.number) === normalized);
  if (index === -1) return [];
  const neighbours = [];
  if (lane[index - 1]) neighbours.push(String(lane[index - 1].number));
  if (lane[index + 1]) neighbours.push(String(lane[index + 1].number));
  return neighbours;
}

function selectSurveyAddress(number, options = {}) {
  const normalized = normalizeSurveyAddressText(number);
  if (!normalized) return;
  clearSurveyIdlePreload();
  const didPromoteZoom = ensureSurveyPhotoZoomLevel();
  if (didPromoteZoom && refs.surveyViewport) {
    refs.surveyViewport.classList.add("is-zoom-transitioning");
    window.clearTimeout(state.surveyZoomTransitionTimer);
    state.surveyZoomTransitionTimer = window.setTimeout(() => {
      refs.surveyViewport?.classList.remove("is-zoom-transitioning");
      state.surveyZoomTransitionTimer = null;
    }, 320);
  }
  state.surveySelectedAddress = normalized;
  state.surveySelectedYear = options.year != null ? Number(options.year) : state.surveySelectedYear;
  state.surveyShouldFocusSelection = options.focusSelection !== false;
  state.surveyPendingFocusTile =
    options.year != null && didPromoteZoom
      ? {
          number: normalized,
          year: Number(options.year)
        }
      : null;
  state.surveyLoadedAddresses.add(normalized);
  getSurveyNeighbourAddresses(normalized).forEach((neighbour) => {
    state.surveyLoadedAddresses.add(neighbour);
  });
  renderSurveyView();
}

function buildSurveyDetailPanel(shop) {
  return shop;
}

function resetSurveyViewport({ center = true } = {}) {
  if (!refs.surveyViewport || !refs.surveyCanvas) return;
  updateSurveyZoomButtons();
  if (center) {
    const maxLeft = Math.max(0, refs.surveyCanvas.scrollWidth - refs.surveyViewport.clientWidth);
    const maxTop = Math.max(0, refs.surveyCanvas.scrollHeight - refs.surveyViewport.clientHeight);
    refs.surveyViewport.scrollLeft = maxLeft / 2;
    if (state.surveyMode === "street" && state.surveyCanvasMetrics && Number.isFinite(state.surveyCanvasMetrics.streetY)) {
      refs.surveyViewport.scrollTop = Math.max(
        0,
        Math.min(maxTop, Number(state.surveyCanvasMetrics.streetY) - refs.surveyViewport.clientHeight / 2)
      );
    } else {
      refs.surveyViewport.scrollTop = maxTop / 2;
    }
  }
}

function panSurveyViewport(dx = 0, dy = 0) {
  if (!refs.surveyViewport) return;
  clearSurveyIdlePreload();
  refs.surveyViewport.scrollLeft += dx;
  refs.surveyViewport.scrollTop += dy;
  scheduleHydrateVisibleSurveyImages();
  updateSurveyMinimapViewport();
  scheduleSurveyIdlePreload();
}

function stopSurveyPanHold() {
  if (!state.surveyPanHold) return;
  if (state.surveyPanHold.timeoutId) window.clearTimeout(state.surveyPanHold.timeoutId);
  if (state.surveyPanHold.intervalId) window.clearInterval(state.surveyPanHold.intervalId);
  state.surveyPanHold = null;
}

function startSurveyPanHold(dx = 0, dy = 0, pointerId = null) {
  stopSurveyPanHold();
  panSurveyViewport(dx, dy);
  const timeoutId = window.setTimeout(() => {
    const intervalId = window.setInterval(() => {
      panSurveyViewport(dx, dy);
    }, 60);
    if (state.surveyPanHold) state.surveyPanHold.intervalId = intervalId;
  }, 220);
  state.surveyPanHold = { dx, dy, pointerId, timeoutId, intervalId: null };
}

function getSurveyShopByNumber(number) {
  const normalized = normalizeSurveyAddressText(number);
  return getSurveySourceShops().find((shop) => normalizeSurveyAddressText(shop.number) === normalized) || null;
}

function getSurveyLightboxYears(shop) {
  if (!shop) return [];
  return getSurveyYears();
}

function getSurveyDefaultActiveContext(shopNumber) {
  const shop = getSurveyShopByNumber(shopNumber);
  if (!shop) return null;
  const activeYears = getSurveyYears().filter((year) => getSurveySnapshot(shop, year).status === "active");
  if (!activeYears.length) return null;
  const preferredYear = activeYears.includes(2015) ? 2015 : activeYears[0];
  const snapshot = getSurveySnapshot(shop, preferredYear);
  const candidates = getSurveyLightboxImageCandidates(shop, preferredYear, snapshot).filter(Boolean);
  const src = candidates[0] || "";
  if (!src) return null;
  return {
    shop,
    year: Number(preferredYear),
    snapshot,
    src
  };
}

function getSurveyLightboxAnnualSequence(year) {
  return getSurveyAnnualShops(year).map((shop) => String(shop.number));
}

function updateSurveyLightboxAddressList() {
  state.surveyLightboxAddressOptions = [
    ...new Set(getSurveyViewShops().north.concat(getSurveyViewShops().south).map((shop) => String(shop.number)))
  ];
}

function renderSurveyLightboxAddressSuggestions(query = "") {
  if (!refs.surveyLightboxAddressSuggestions) return;
  const normalized = compactSpace(String(query || "")).toLowerCase();
  if (!normalized) {
    refs.surveyLightboxAddressSuggestions.innerHTML = "";
    refs.surveyLightboxAddressSuggestions.hidden = true;
    return;
  }
  const matches = state.surveyLightboxAddressOptions
    .filter((number) => number.toLowerCase().includes(normalized))
    .slice(0, 10);
  refs.surveyLightboxAddressSuggestions.innerHTML = matches
    .map((number) => `<button type="button" class="survey-lightbox-address-option" data-address="${escapeHtml(number)}">${escapeHtml(number)}</button>`)
    .join("");
  refs.surveyLightboxAddressSuggestions.hidden = matches.length === 0;
}

function updateSurveyLightboxNav() {
  const context = state.surveyLightboxContext;
  const shop = context ? getSurveyShopByNumber(context.shopNumber) : null;
  const isAnnual = context?.mode === "annual";
  if (refs.surveyLightboxPrevBtn) {
    if (isAnnual && context?.year) {
      const sequence = getSurveyLightboxAnnualSequence(Number(context.year));
      const index = sequence.indexOf(String(context.shopNumber));
      const prevShop = sequence.length ? sequence[(index - 1 + sequence.length) % sequence.length] : null;
      refs.surveyLightboxPrevBtn.hidden = !prevShop || sequence.length < 2;
      refs.surveyLightboxPrevBtn.disabled = !prevShop || sequence.length < 2;
      refs.surveyLightboxPrevBtn.innerHTML = prevShop ? `<span class="survey-lightbox-side-icon" aria-hidden="true">◀</span><span>${prevShop}</span>` : "";
      refs.surveyLightboxPrevBtn.setAttribute("aria-label", prevShop ? `Previous shop ${prevShop}` : "Previous shop");
    } else {
      const years = getSurveyLightboxYears(shop);
      const index = years.indexOf(Number(context?.year));
      const prevYear = index > 0 ? years[index - 1] : null;
      refs.surveyLightboxPrevBtn.hidden = !prevYear;
      refs.surveyLightboxPrevBtn.disabled = !prevYear;
      refs.surveyLightboxPrevBtn.innerHTML = prevYear ? `<span class="survey-lightbox-side-icon" aria-hidden="true">◀</span><span>${prevYear}</span>` : "";
      refs.surveyLightboxPrevBtn.setAttribute("aria-label", prevYear ? `Previous year ${prevYear}` : "Previous year");
    }
  }
  if (refs.surveyLightboxNextBtn) {
    if (isAnnual && context?.year) {
      const sequence = getSurveyLightboxAnnualSequence(Number(context.year));
      const index = sequence.indexOf(String(context.shopNumber));
      const nextShop = sequence.length ? sequence[(index + 1 + sequence.length) % sequence.length] : null;
      refs.surveyLightboxNextBtn.hidden = !nextShop || sequence.length < 2;
      refs.surveyLightboxNextBtn.disabled = !nextShop || sequence.length < 2;
      refs.surveyLightboxNextBtn.innerHTML = nextShop ? `<span>${nextShop}</span><span class="survey-lightbox-side-icon" aria-hidden="true">▶</span>` : "";
      refs.surveyLightboxNextBtn.setAttribute("aria-label", nextShop ? `Next shop ${nextShop}` : "Next shop");
    } else {
      const years = getSurveyLightboxYears(shop);
      const index = years.indexOf(Number(context?.year));
      const nextYear = index >= 0 && index < years.length - 1 ? years[index + 1] : null;
      refs.surveyLightboxNextBtn.hidden = !nextYear;
      refs.surveyLightboxNextBtn.disabled = !nextYear;
      refs.surveyLightboxNextBtn.innerHTML = nextYear ? `<span>${nextYear}</span><span class="survey-lightbox-side-icon" aria-hidden="true">▶</span>` : "";
      refs.surveyLightboxNextBtn.setAttribute("aria-label", nextYear ? `Next year ${nextYear}` : "Next year");
    }
  }
  if (refs.surveyLightboxAddressSuggestions) {
    refs.surveyLightboxAddressSuggestions.hidden = true;
    refs.surveyLightboxAddressSuggestions.innerHTML = "";
  }
}

function resolveSurveyLightboxSource(shop, year, currentSrc = "") {
  const snapshot = getSurveySnapshot(shop, year);
  const tileKey = getSurveyTileKey(shop.number, year);
  const cachedSrc = currentSrc || state.surveyLoadedTileSrc.get(tileKey) || "";
  if (getSurveyResolvedImageRank(cachedSrc) >= 2) return Promise.resolve(cachedSrc);
  if (snapshot.status !== "active") return Promise.resolve("");
  const fullSrc = getSurveyFullSrc(shop.number, year);
  if (fullSrc) return Promise.resolve(fullSrc);
  const thumbSrc = getSurveyThumbSrc(shop.number, year);
  return Promise.resolve(thumbSrc || "");
}

function getSurveyLightboxTitle(shop, year, snapshot) {
  return compactSpace(snapshot?.label || shop?.currentBusiness || shop?.number || "");
}

function getSurveyLightboxStageMeta(shop, year) {
  return `${shop.number} Stoke Newington Church Street, ${year}`;
}

function isSurveyStreetViewSubstitute(number, year) {
  return SURVEY_STREET_VIEW_SUBSTITUTE_KEYS.has(getSurveyTileKey(number, year));
}

function isSurveyMissingPhotoCase(number, year) {
  return SURVEY_MISSING_PHOTO_KEYS.has(getSurveyTileKey(number, year));
}

function getSurveyStreetViewSubstituteNote() {
  const substituteCount = SURVEY_STREET_VIEW_SUBSTITUTE_KEYS.size;
  const totalCount = getSurveyPhotoCount();
  return `One of ${substituteCount.toLocaleString()} images in this ${totalCount.toLocaleString()}-photo survey not taken by Amir Dotan and instead sourced from Google Street View because the original survey photo was missing.`;
}

function updateSurveyLightboxMeta(shopNumber, year) {
  if (!refs.surveyLightboxNote) return;
  const showNote = isSurveyStreetViewSubstitute(shopNumber, year);
  refs.surveyLightboxNote.hidden = !showNote;
  refs.surveyLightboxNote.textContent = showNote ? getSurveyStreetViewSubstituteNote() : "";
}

function updateSurveyLightboxStageMeta(shop, year) {
  if (!refs.surveyLightboxStageMeta || !refs.surveyLightboxStageMetaText) return;
  const showMeta = !!shop && Number.isFinite(Number(year));
  refs.surveyLightboxStageMeta.hidden = !showMeta;
  refs.surveyLightboxStageMetaText.textContent = showMeta ? getSurveyLightboxStageMeta(shop, Number(year)) : "";
}

function updateSurveyLightboxStageState(mode = "image", options = {}) {
  if (refs.surveyLightboxImage) {
    refs.surveyLightboxImage.hidden = mode !== "image";
    if (mode !== "image") {
      refs.surveyLightboxImage.removeAttribute("src");
      refs.surveyLightboxImage.alt = "";
    }
  }
  if (!refs.surveyLightboxEmptyState || !refs.surveyLightboxEmptyTitle || !refs.surveyLightboxEmptyBody) return;
  const year = Number(options.year);
  if (mode === "vacant") {
    refs.surveyLightboxEmptyState.hidden = false;
    refs.surveyLightboxEmptyTitle.textContent = "Vacant";
    refs.surveyLightboxEmptyBody.textContent = `This unit was vacant / not listed in ${year}.`;
    return;
  }
  if (mode === "missing-photo") {
    refs.surveyLightboxEmptyState.hidden = false;
    refs.surveyLightboxEmptyTitle.textContent = "No photo for this one :(";
    refs.surveyLightboxEmptyBody.textContent = `No photo available for this shop in ${year}. The survey was carried out in April, and the shop became active afterwards, so it was not captured in the survey and no suitable Google Street View image is available.`;
    return;
  }
  refs.surveyLightboxEmptyState.hidden = true;
  refs.surveyLightboxEmptyTitle.textContent = "";
  refs.surveyLightboxEmptyBody.textContent = "";
}

function updateSurveyLightboxMapsLink(shopNumber) {
  if (!refs.surveyLightboxMapsLink) return;
  const shop = shopNumber ? getSurveyShopByNumber(shopNumber) : null;
  if (!shop) {
    refs.surveyLightboxMapsLink.href = "#";
    refs.surveyLightboxMapsLink.setAttribute("aria-disabled", "true");
    refs.surveyLightboxMapsLink.tabIndex = -1;
    return;
  }
  refs.surveyLightboxMapsLink.href = getCurrentBusinessStreetViewUrl(shop);
  refs.surveyLightboxMapsLink.removeAttribute("aria-disabled");
  refs.surveyLightboxMapsLink.tabIndex = 0;
}

function getSurveyTimelineSegmentsForLightbox(shop) {
  if (!shop || !Array.isArray(shop.segments)) return [];
  return shop.segments
    .filter((segment) => segment && segment.kind !== "nodata")
    .map((segment) => ({
      key: segment.key,
      label: segment.label,
      kind: segment.kind,
      from: Number(segment.from),
      to: Number(segment.to)
    }));
}

function getSurveyLightboxSegmentKey(segment) {
  if (!segment) return "";
  return `${segment.kind}|${segment.from}|${segment.to}|${segment.key || segment.label || ""}`;
}

function ensureSurveyLightboxTimelineSelection(shop, year) {
  const segments = getSurveyTimelineSegmentsForLightbox(shop);
  if (!segments.length) {
    state.surveyLightboxTimelineSegmentKey = "";
    return segments;
  }
  const currentYear = Number(year);
  const selected = segments.find((segment) => currentYear >= Number(segment.from) && currentYear <= Number(segment.to));
  const selectedKey = state.surveyLightboxTimelineSegmentKey;
  if (selectedKey && segments.some((segment) => getSurveyLightboxSegmentKey(segment) === selectedKey)) {
    return segments;
  }
  state.surveyLightboxTimelineSegmentKey = getSurveyLightboxSegmentKey(selected || segments[segments.length - 1]);
  return segments;
}

function renderSurveyLightboxTimeline() {
  if (!refs.surveyLightboxTimelinePanel || !refs.surveyLightboxTimelineList) return;
  const context = state.surveyLightboxContext;
  const shop = context ? getSurveyShopByNumber(context.shopNumber) : null;
  const segments = ensureSurveyLightboxTimelineSelection(shop, context?.year);
  const isOpen = !!state.surveyLightboxTimelineOpen && !!shop;
  if (refs.surveyLightboxTimelineBtn) {
    refs.surveyLightboxTimelineBtn.textContent = isOpen ? "Hide shop timeline" : "Show shop timeline";
    refs.surveyLightboxTimelineBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  }
  if (isOpen) {
    if (state.surveyLightboxTimelineHideTimer) {
      window.clearTimeout(state.surveyLightboxTimelineHideTimer);
      state.surveyLightboxTimelineHideTimer = null;
    }
    refs.surveyLightboxTimelinePanel.hidden = false;
    positionSurveyLightboxTimelinePanel();
    if (typeof window !== "undefined") {
      window.requestAnimationFrame(() => {
        positionSurveyLightboxTimelinePanel();
        refs.surveyLightboxTimelinePanel?.classList.add("is-open");
      });
    } else {
      refs.surveyLightboxTimelinePanel.classList.add("is-open");
    }
  } else {
    refs.surveyLightboxTimelinePanel.classList.remove("is-open");
    if (state.surveyLightboxTimelineHideTimer) {
      window.clearTimeout(state.surveyLightboxTimelineHideTimer);
    }
    state.surveyLightboxTimelineHideTimer = window.setTimeout(() => {
      refs.surveyLightboxTimelinePanel.hidden = true;
      refs.surveyLightboxTimelinePanel.style.removeProperty("top");
      refs.surveyLightboxTimelinePanel.style.removeProperty("left");
      refs.surveyLightboxTimelinePanel.style.removeProperty("width");
      refs.surveyLightboxTimelinePanel.style.removeProperty("height");
      state.surveyLightboxTimelineHideTimer = null;
    }, 190);
  }
  if (!isOpen || !shop || !segments.length) {
    refs.surveyLightboxTimelineList.innerHTML = "";
    return;
  }
  const selectedKey = state.surveyLightboxTimelineSegmentKey;

  refs.surveyLightboxTimelineList.innerHTML = "";
  let previousDecade = null;
  segments.forEach((segment) => {
    const segmentKey = getSurveyLightboxSegmentKey(segment);
    const currentDecade = Math.floor(Number(segment.from) / 10) * 10;
    if (previousDecade !== null && currentDecade !== previousDecade) {
      const decadeDivider = document.createElement("div");
      decadeDivider.className = "detail-decade-divider";
      decadeDivider.setAttribute("aria-hidden", "true");
      refs.surveyLightboxTimelineList.appendChild(decadeDivider);
    }

    const item = document.createElement("div");
    item.className = `detail-item survey-lightbox-timeline-item${segmentKey === selectedKey ? " is-selected" : ""}`;
    item.setAttribute("role", "button");
    item.setAttribute("tabindex", "0");
    const years = document.createElement("span");
    years.className = "detail-years survey-lightbox-timeline-years";
    years.textContent = formatHistoryYearRange(segment);
    const name = document.createElement("span");
    name.className = `detail-name survey-lightbox-timeline-name ${segment.kind === "vacant" ? "vacant" : ""}`.trim();
    name.innerHTML = renderDetailLabelHtml(getDisplayLabelForSegment(segment), []);
    name.title = getDisplayLabelForSegment(segment);
    item.appendChild(years);
    item.appendChild(name);
    const selectItem = () => {
      state.surveyLightboxTimelineSegmentKey = segmentKey;
      renderSurveyLightboxTimeline();
    };
    item.addEventListener("click", selectItem);
    item.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      selectItem();
    });
    refs.surveyLightboxTimelineList.appendChild(item);
    previousDecade = currentDecade;
  });
  positionSurveyLightboxTimelinePanel();
}

function positionSurveyLightboxTimelinePanel() {
  const panel = refs.surveyLightboxTimelinePanel;
  const image = refs.surveyLightboxImage;
  const emptyState = refs.surveyLightboxEmptyState;
  const stage = refs.surveyLightboxStage;
  if (!panel || !stage || panel.hidden) return;
  const stageRect = stage.getBoundingClientRect();
  const targetRect =
    image && !image.hidden
      ? image.getBoundingClientRect()
      : emptyState && !emptyState.hidden
        ? emptyState.getBoundingClientRect()
        : null;
  if (!targetRect || targetRect.width < 40 || targetRect.height < 40) return;
  const maxWidth = Math.min(420, Math.max(280, Math.round(targetRect.width * 0.38)));
  const left = Math.max(0, Math.round(targetRect.right - stageRect.left - maxWidth));
  const top = Math.max(0, Math.round(targetRect.top - stageRect.top));
  panel.style.width = `${maxWidth}px`;
  panel.style.left = `${left}px`;
  panel.style.top = `${top}px`;
  panel.style.height = `${Math.round(targetRect.height)}px`;
}

async function jumpSurveyLightboxAddress(number) {
  const context = state.surveyLightboxContext;
  const target = getSurveyShopByNumber(number);
  if (!context || !target || !refs.surveyLightboxAddressInput) return;
  await ensureShopDetailLoaded(target.number);
  const year = Number(context.year);
  const snapshot = getSurveySnapshot(target, year);
  refs.surveyLightboxAddressInput.setCustomValidity("");
  state.surveyLightboxContext = { shopNumber: String(target.number), year };
  if (snapshot.status !== "active") {
    updateSurveyLightboxStageState("vacant", { year });
  } else if (isSurveyMissingPhotoCase(target.number, year)) {
    updateSurveyLightboxStageState("missing-photo", { year });
  } else {
    const src = await resolveSurveyLightboxSource(target, year);
    if (!src) {
      updateSurveyLightboxStageState("missing-photo", { year });
    } else if (refs.surveyLightboxImage) {
      updateSurveyLightboxStageState("image", { year });
      refs.surveyLightboxImage.src = src;
      refs.surveyLightboxImage.alt = `${target.number} survey image for ${year}`;
    }
  }
  if (refs.surveyLightboxTitle) {
    refs.surveyLightboxTitle.textContent = getSurveyLightboxTitle(target, year, snapshot);
  }
  updateSurveyLightboxMeta(target.number, year);
  updateSurveyLightboxStageMeta(target, year);
  updateSurveyLightboxMapsLink(target.number);
  renderSurveyLightboxTimeline();
  updateSurveyLightboxNav();
}

async function openSurveyLightbox(src, title = "", alt = "", trigger = null, context = null) {
  if (!refs.surveyLightbox || !refs.surveyLightboxImage) return;
  state.surveyLightboxReturnFocus = trigger instanceof HTMLElement ? trigger : document.activeElement;
  state.surveyLightboxContext = context;
  let resolvedSrc = src;
  if (context?.shopNumber && context?.year) {
    const shop = getSurveyShopByNumber(context.shopNumber);
    if (shop) {
      await ensureShopDetailLoaded(shop.number);
      const year = Number(context.year);
      const snapshot = getSurveySnapshot(shop, year);
      title = getSurveyLightboxTitle(shop, year, snapshot);
      alt = `${shop.number} survey image for ${context.year}`;
      if (snapshot.status !== "active") {
        resolvedSrc = "";
        updateSurveyLightboxStageState("vacant", { year });
      } else if (isSurveyMissingPhotoCase(shop.number, year)) {
        resolvedSrc = "";
        updateSurveyLightboxStageState("missing-photo", { year });
      } else {
        const safeFallbackSrc = getSurveyResolvedImageRank(src) >= 2 ? src : "";
        resolvedSrc = (await resolveSurveyLightboxSource(shop, year, src)) || safeFallbackSrc;
        if (!resolvedSrc) {
          updateSurveyLightboxStageState("missing-photo", { year });
        } else {
          updateSurveyLightboxStageState("image", { year });
        }
      }
    }
  }
  if (resolvedSrc) {
    refs.surveyLightboxImage.src = resolvedSrc;
    refs.surveyLightboxImage.alt = alt || title || "Survey image";
  }
  if (refs.surveyLightboxTitle) refs.surveyLightboxTitle.textContent = title;
  updateSurveyLightboxMeta(context?.shopNumber, Number(context?.year));
  if (context?.shopNumber && context?.year) {
    updateSurveyLightboxStageMeta(getSurveyShopByNumber(context.shopNumber), Number(context.year));
  } else {
    updateSurveyLightboxStageMeta(null, null);
  }
  updateSurveyLightboxMapsLink(context?.shopNumber);
  refs.surveyLightbox.hidden = false;
  refs.surveyLightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("survey-lightbox-open");
  updateSurveyLightboxAddressList();
  updateSurveyLightboxNav();
  renderSurveyLightboxTimeline();
  if (refs.surveyLightboxCloseBtn) refs.surveyLightboxCloseBtn.focus();
}

function closeSurveyLightbox() {
  if (!refs.surveyLightbox || refs.surveyLightbox.hidden) return;
  refs.surveyLightbox.hidden = true;
  refs.surveyLightbox.setAttribute("aria-hidden", "true");
  if (refs.surveyLightboxImage) {
    refs.surveyLightboxImage.removeAttribute("src");
    refs.surveyLightboxImage.alt = "";
  }
  updateSurveyLightboxStageState("image");
  if (refs.surveyLightboxTitle) refs.surveyLightboxTitle.textContent = "";
  if (refs.surveyLightboxNote) {
    refs.surveyLightboxNote.hidden = true;
    refs.surveyLightboxNote.textContent = "";
  }
  updateSurveyLightboxStageMeta(null, null);
  updateSurveyLightboxMapsLink(null);
  if (state.surveyLightboxTimelineHideTimer) {
    window.clearTimeout(state.surveyLightboxTimelineHideTimer);
    state.surveyLightboxTimelineHideTimer = null;
  }
  if (refs.surveyLightboxTimelinePanel) refs.surveyLightboxTimelinePanel.hidden = true;
  if (refs.surveyLightboxTimelinePanel) refs.surveyLightboxTimelinePanel.classList.remove("is-open");
  if (refs.surveyLightboxTimelineList) refs.surveyLightboxTimelineList.innerHTML = "";
  document.body.classList.remove("survey-lightbox-open");
  if (state.surveyLightboxReturnFocus instanceof HTMLElement) {
    state.surveyLightboxReturnFocus.focus();
  }
  state.surveyLightboxReturnFocus = null;
  state.surveyLightboxContext = null;
  state.surveyLightboxTimelineOpen = false;
  state.surveyLightboxTimelineSegmentKey = "";
  updateSurveyLightboxNav();
}

function openSurveyLightboxTimeline() {
  if (!state.surveyLightboxContext?.shopNumber) return;
  state.surveyLightboxTimelineOpen = !state.surveyLightboxTimelineOpen;
  renderSurveyLightboxTimeline();
}

async function stepSurveyLightbox(direction = 1) {
  const context = state.surveyLightboxContext;
  const shop = context ? getSurveyShopByNumber(context.shopNumber) : null;
  if (!shop) return;
  await ensureShopDetailLoaded(shop.number);
  if (context?.mode === "annual") {
    const sequence = getSurveyLightboxAnnualSequence(Number(context.year));
    const index = sequence.indexOf(String(context.shopNumber));
    if (index === -1 || sequence.length < 2) return;
    const nextNumber = sequence[(index + direction + sequence.length) % sequence.length];
    const nextShop = getSurveyShopByNumber(nextNumber);
    if (!nextShop) return;
    await ensureShopDetailLoaded(nextShop.number);
    const year = Number(context.year);
    const snapshot = getSurveySnapshot(nextShop, year);
    state.surveyLightboxContext = { shopNumber: String(nextShop.number), year, mode: "annual" };
    if (snapshot.status !== "active") {
      updateSurveyLightboxStageState("vacant", { year });
    } else if (isSurveyMissingPhotoCase(nextShop.number, year)) {
      updateSurveyLightboxStageState("missing-photo", { year });
    } else {
      const nextSrc = await resolveSurveyLightboxSource(nextShop, year);
      if (!nextSrc || !refs.surveyLightboxImage) {
        updateSurveyLightboxStageState("missing-photo", { year });
      } else {
        updateSurveyLightboxStageState("image", { year });
        refs.surveyLightboxImage.src = nextSrc;
        refs.surveyLightboxImage.alt = `${nextShop.number} survey image for ${year}`;
      }
    }
    if (refs.surveyLightboxTitle) {
      refs.surveyLightboxTitle.textContent = getSurveyLightboxTitle(nextShop, year, snapshot);
    }
    updateSurveyLightboxMeta(nextShop.number, year);
    updateSurveyLightboxStageMeta(nextShop, year);
    updateSurveyLightboxMapsLink(nextShop.number);
    renderSurveyLightboxTimeline();
    updateSurveyLightboxNav();
    return;
  }
  const years = getSurveyLightboxYears(shop);
  const index = years.indexOf(Number(context.year));
  if (index === -1) return;
  const nextYear = years[index + direction];
  if (!nextYear) return;
  const snapshot = getSurveySnapshot(shop, nextYear);
  state.surveyLightboxContext = { shopNumber: String(shop.number), year: Number(nextYear) };
  if (snapshot.status !== "active") {
    updateSurveyLightboxStageState("vacant", { year: nextYear });
  } else if (isSurveyMissingPhotoCase(shop.number, nextYear)) {
    updateSurveyLightboxStageState("missing-photo", { year: nextYear });
  } else {
    const nextSrc = await resolveSurveyLightboxSource(shop, nextYear);
    if (!nextSrc || !refs.surveyLightboxImage) {
      updateSurveyLightboxStageState("missing-photo", { year: nextYear });
    } else {
      updateSurveyLightboxStageState("image", { year: nextYear });
      refs.surveyLightboxImage.src = nextSrc;
      refs.surveyLightboxImage.alt = `${shop.number} survey image for ${nextYear}`;
    }
  }
  if (refs.surveyLightboxTitle) {
    refs.surveyLightboxTitle.textContent = getSurveyLightboxTitle(shop, nextYear, snapshot);
  }
  updateSurveyLightboxMeta(shop.number, nextYear);
  updateSurveyLightboxStageMeta(shop, nextYear);
  updateSurveyLightboxMapsLink(shop.number);
  renderSurveyLightboxTimeline();
  updateSurveyLightboxNav();
}

function setSurveyZoomPercent(percent, options = {}) {
  const clampedIndex = Math.max(0, Math.min(SURVEY_ZOOM_LEVELS.length - 1, Math.round(Number(percent) || 0)));
  const level = getSurveyZoomLevel(clampedIndex);
  clearSurveyIdlePreload();
  state.surveyZoomLevelIndex = clampedIndex;
  state.surveyZoomPercent = level.percent;
  updateSurveyZoomButtons();
  scheduleHydrateVisibleSurveyImages();
  if (options.center) resetSurveyViewport({ center: true });
  scheduleSurveyIdlePreload();
}

function updateSurveyZoomButtons() {
  const buttons = [
    refs.surveyZoomOverviewBtn,
    refs.surveyZoomInspectBtn
  ];
  buttons.forEach((button, index) => {
    if (!button) return;
    const active = index === state.surveyZoomLevelIndex;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

function getSurveyLoadedPhotoFromTile(tile) {
  if (!(tile instanceof HTMLElement)) return null;
  const img = tile.querySelector("img[data-status='active']");
  if (!img) return null;
  const src = img.getAttribute("src") || "";
  if (!src || img.dataset.loaded !== "true") return null;
  if (src === img.dataset.placeholder) return null;
  return img;
}

function hasLoadedSurveyImageForAddress(number) {
  const normalized = compactSpace(String(number || ""));
  if (!normalized) return false;
  const prefix = `${normalized}::`;
  for (const key of state.surveyLoadedTileSrc.keys()) {
    if (String(key).startsWith(prefix)) return true;
  }
  return false;
}

function getSurveyStreetTileCenter(number, year) {
  if (!state.surveyCanvasMetrics || !number || !year) return null;
  const metrics = state.surveyCanvasMetrics;
  const normalizedNumber = String(number);
  const yearIndex = metrics.years.indexOf(Number(year));
  if (yearIndex === -1) return null;
  let side = null;
  let baseX = null;
  if (metrics.northLayout?.positions?.has(normalizedNumber)) {
    side = "north";
    baseX = metrics.leftPad + metrics.northLaneOffset + metrics.northLayout.positions.get(normalizedNumber);
  } else if (metrics.southLayout?.positions?.has(normalizedNumber)) {
    side = "south";
    baseX = metrics.leftPad + metrics.southLaneOffset + metrics.southLayout.positions.get(normalizedNumber);
  }
  if (baseX == null || !side) return null;
  const centerX = baseX + (metrics.columnWidth - metrics.tileWidth) / 2 + metrics.tileWidth / 2;
  const topY =
    side === "north"
      ? metrics.streetY - metrics.stackOffsetFromStreet - metrics.tileHeight - yearIndex * (metrics.tileHeight + metrics.verticalGap)
      : metrics.streetY + metrics.stackOffsetFromStreet + yearIndex * (metrics.tileHeight + metrics.verticalGap);
  const centerY = topY + metrics.tileHeight / 2;
  return { x: centerX, y: centerY };
}

function focusSurveyTileInViewport(number = state.surveySelectedAddress, year = state.surveySelectedYear) {
  if (!refs.surveyViewport || !refs.surveyCanvas || !number || !year) return false;
  const streetCenter = state.surveyMode === "street" ? getSurveyStreetTileCenter(number, year) : null;
  let tileCenterLeft;
  let tileCenterTop;
  if (streetCenter) {
    tileCenterLeft = streetCenter.x;
    tileCenterTop = streetCenter.y;
  } else {
    const selector = `.survey-thumb[data-shop-number="${CSS.escape(String(number))}"][data-year="${CSS.escape(String(year))}"]`;
    const tile = refs.surveyCanvas.querySelector(selector);
    if (!(tile instanceof HTMLElement)) return false;
    const canvasRect = refs.surveyCanvas.getBoundingClientRect();
    const tileRect = tile.getBoundingClientRect();
    tileCenterLeft = tileRect.left - canvasRect.left + refs.surveyViewport.scrollLeft + tileRect.width / 2;
    tileCenterTop = tileRect.top - canvasRect.top + refs.surveyViewport.scrollTop + tileRect.height / 2;
  }
  const targetLeft = tileCenterLeft - refs.surveyViewport.clientWidth / 2;
  const targetTop = tileCenterTop - refs.surveyViewport.clientHeight / 2;
  const maxLeft = Math.max(0, refs.surveyCanvas.scrollWidth - refs.surveyViewport.clientWidth);
  const maxTop = Math.max(0, refs.surveyCanvas.scrollHeight - refs.surveyViewport.clientHeight);
  const nextLeft = Math.max(0, Math.min(maxLeft, targetLeft));
  const nextTop = Math.max(0, Math.min(maxTop, targetTop));
  if (refs.surveyViewport.scrollTo) {
    refs.surveyViewport.scrollTo({
      left: nextLeft,
      top: nextTop,
      behavior: refs.surveyViewport.classList.contains("is-zoom-transitioning") ? "smooth" : "auto"
    });
  } else {
    refs.surveyViewport.scrollLeft = nextLeft;
    refs.surveyViewport.scrollTop = nextTop;
  }
  return true;
}

function centerPendingSurveyTileOrSelection() {
  if (!state.surveyShouldFocusSelection) return;
  const pending = state.surveyPendingFocusTile;
  const didFocus = pending ? focusSurveyTileInViewport(pending.number, pending.year) : false;
  if (!didFocus) {
    focusSurveyAddressInViewport();
    return;
  }
  if (typeof window !== "undefined") {
    window.requestAnimationFrame(() => {
      focusSurveyTileInViewport(pending.number, pending.year);
    });
  }
}

function focusSurveyTileAtViewportPoint(number, year, viewportX, viewportY) {
  if (!refs.surveyViewport || !refs.surveyCanvas || !number || !year) return false;
  const selector = `.survey-thumb[data-shop-number="${CSS.escape(String(number))}"][data-year="${CSS.escape(String(year))}"]`;
  const tile = refs.surveyCanvas.querySelector(selector);
  if (!(tile instanceof HTMLElement)) return false;
  const canvasRect = refs.surveyCanvas.getBoundingClientRect();
  const tileRect = tile.getBoundingClientRect();
  const rect = refs.surveyViewport.getBoundingClientRect();
  const x = Number.isFinite(Number(viewportX)) ? Number(viewportX) : rect.width / 2;
  const y = Number.isFinite(Number(viewportY)) ? Number(viewportY) : rect.height / 2;
  const tileCenterLeft = tileRect.left - canvasRect.left + refs.surveyViewport.scrollLeft + tileRect.width / 2;
  const tileCenterTop = tileRect.top - canvasRect.top + refs.surveyViewport.scrollTop + tileRect.height / 2;
  const targetLeft = tileCenterLeft - x;
  const targetTop = tileCenterTop - y;
  const maxLeft = Math.max(0, refs.surveyCanvas.scrollWidth - refs.surveyViewport.clientWidth);
  const maxTop = Math.max(0, refs.surveyCanvas.scrollHeight - refs.surveyViewport.clientHeight);
  refs.surveyViewport.scrollLeft = Math.max(0, Math.min(maxLeft, targetLeft));
  refs.surveyViewport.scrollTop = Math.max(0, Math.min(maxTop, targetTop));
  return true;
}

function renderSurveyStreetView() {
  if (!refs.surveyCanvas) return;
  const years = getSurveyYears();
  if (!years.length || !state.shops.length) {
    refs.surveyCanvas.innerHTML = "";
    return;
  }

  const lanes = getSurveyViewShops();
  if (state.surveyLoadedAddresses.size === 0) {
    pickSurveySampleAddresses(lanes, 4).forEach((number) => {
      state.surveyLoadedAddresses.add(number);
    });
  }
  const {
    columnWidth,
    leftPad,
    topPad,
    tileWidth,
    tileHeight,
    verticalGap,
    streetGap,
    groupGap,
    stackOffsetFromStreet
  } = getSurveyLayoutMetrics();
  const level = getSurveyZoomLevel();
  const viewportHalfWidth = refs.surveyViewport ? refs.surveyViewport.clientWidth / 2 : 0;
  const horizontalPad =
    level.id === "overview"
      ? leftPad
      : Math.max(leftPad, Math.round(viewportHalfWidth - columnWidth / 2));
  const northLayout = buildSurveyLaneLayout(lanes.north, "north", columnWidth, groupGap);
  const southLayout = buildSurveyLaneLayout(lanes.south, "south", columnWidth, groupGap);
  const laneWidth = Math.max(northLayout.width, southLayout.width, columnWidth);
  const northLaneOffset = Math.max(0, laneWidth - northLayout.width);
  const southLaneOffset = Math.max(0, laneWidth - southLayout.width);
  const streetY = topPad + years.length * (tileHeight + verticalGap) + 26;
  const streetHeight = 20;
  const canvasWidth = horizontalPad * 2 + laneWidth;
  const canvasHeight = streetY * 2 + 40;
  const reducedStackOffset = Math.max(18, Math.round(stackOffsetFromStreet * 0.6));
  const halfGap = Math.max(8, Math.round(reducedStackOffset / 4));
  const junctionRoadGap = 12;
  const northAddressCenterY = streetY - halfGap;
  const southAddressCenterY = streetY + streetHeight + halfGap;
  const getNorthTileY = (yearIndex) =>
    streetY - reducedStackOffset - tileHeight - yearIndex * (tileHeight + verticalGap);
  const getSouthTileY = (yearIndex) =>
    streetY + streetHeight + reducedStackOffset + yearIndex * (tileHeight + verticalGap);
  const photoMode = getSurveyPhotoMode();
  state.surveyCanvasMetrics = {
    canvasWidth,
    canvasHeight,
    streetY,
    northLayout,
    southLayout,
    northLaneOffset,
    southLaneOffset,
    leftPad: horizontalPad,
    columnWidth,
    tileWidth,
    tileHeight,
    verticalGap,
    stackOffsetFromStreet: reducedStackOffset,
    years
  };

  refs.surveyCanvas.innerHTML = "";
  refs.surveyCanvas.style.width = `${canvasWidth}px`;
  refs.surveyCanvas.style.height = `${canvasHeight}px`;
  refs.surveyCanvas.className = `survey-canvas zoom-${getSurveyZoomLevel().id}`;

  const street = document.createElement("div");
  street.className = "survey-street-axis";
  street.style.top = `${streetY}px`;
  refs.surveyCanvas.appendChild(street);

  const appendLaneJunctions = (layout, side, laneOffset) => {
    layout.junctions.forEach((junction) => {
      const label = document.createElement("div");
      label.className = `survey-junction-label ${side}`;
      label.style.left = `${horizontalPad + laneOffset + junction.x}px`;
      const contentHeight = Math.max(
        72,
        Math.floor(years.length * (tileHeight + verticalGap) * 0.28),
        Math.ceil(String(junction.name || "").length * 7.5)
      );
      const labelHeight = contentHeight;
      label.style.height = `${labelHeight}px`;
      label.style.top =
        side === "north"
          ? `${streetY - labelHeight - junctionRoadGap}px`
          : `${streetY + streetHeight + junctionRoadGap}px`;
      label.textContent = junction.name;
      refs.surveyCanvas.appendChild(label);
    });
  };

  appendLaneJunctions(northLayout, "north", northLaneOffset);
  appendLaneJunctions(southLayout, "south", southLaneOffset);

  const renderLane = (laneShops, side, layout, laneOffset) => {
    laneShops.forEach((shop, index) => {
      const col = document.createElement("div");
      col.className = "survey-address-col";
      col.dataset.shopNumber = String(shop.number);
      const selected = String(shop.number) === String(state.surveySelectedAddress || "");
      const matchesFilter = matchesSurveyChangeFilter(shop);
      if (selected) col.classList.add("is-selected");
      if (!matchesFilter) col.classList.add("is-filtered-out");
      const x = horizontalPad + laneOffset + (layout.positions.get(String(shop.number)) || 0);
      col.style.left = `${x}px`;
      col.style.width = `${columnWidth}px`;
      col.style.top = "0";
      col.style.bottom = "0";

      const label = document.createElement("button");
      label.type = "button";
      label.className = "survey-address-label";
      const loadedAddress = isSurveyAddressLoaded(shop.number);
      const showLoadedAddressState =
        loadedAddress && photoMode !== "none" && hasLoadedSurveyImageForAddress(shop.number);
      if (showLoadedAddressState) {
        label.classList.add("is-loaded");
        label.disabled = true;
      }
      label.style.top = side === "north" ? `${northAddressCenterY}px` : `${southAddressCenterY}px`;
      label.style.fontSize =
        showLoadedAddressState
          ? state.surveyZoomLevelIndex >= 2
            ? "1rem"
            : state.surveyZoomLevelIndex >= 1
              ? "0.9rem"
              : "0.72rem"
          : state.surveyZoomLevelIndex >= 2
            ? "0.8rem"
            : state.surveyZoomLevelIndex >= 1
              ? "0.72rem"
              : "0.58rem";
      label.textContent = shop.number;
      label.title = showLoadedAddressState ? `${shop.number} survey stack loaded` : `Open ${shop.number} survey stack`;
      if (!showLoadedAddressState) {
        label.addEventListener("pointerdown", (event) => {
          event.preventDefault();
          event.stopPropagation();
        });
        label.addEventListener("click", (event) => {
          event.preventDefault();
          event.stopPropagation();
          selectSurveyAddress(shop.number, { scrollToDetail: false });
        });
      }
      col.appendChild(label);

      if (state.surveyZoomLevelIndex >= 1) {
        const stackAddress = document.createElement("div");
        stackAddress.className = `survey-stack-address ${side}`;
        const stackAddressGap = Math.max(8, Math.round(tileHeight * 0.08));
        stackAddress.style.top =
          side === "north"
            ? `${getNorthTileY(years.length - 1) - stackAddressGap}px`
            : `${getSouthTileY(years.length - 1) + tileHeight + stackAddressGap}px`;
        stackAddress.style.fontSize = state.surveyZoomLevelIndex >= 2 ? "1rem" : "0.82rem";
        stackAddress.textContent = shop.number;
        col.appendChild(stackAddress);
      }

      years.forEach((year, yearIndex) => {
        const snapshot = getSurveySnapshot(shop, year);
        const isLoadedAddress = isSurveyAddressLoaded(shop.number);
        const isMissingPhotoCase = isSurveyMissingPhotoCase(shop.number, year);
        const tile = document.createElement("button");
        tile.type = "button";
        const activeClass =
          isMissingPhotoCase
            ? " is-missing-photo"
          : snapshot.status !== "active"
            ? " is-vacant-outline"
            : photoMode === "none"
              ? " is-abstract"
              : " is-text-placeholder";
        tile.className = `survey-thumb${activeClass}${selected ? " is-selected" : ""}`;
        if (!matchesFilter) tile.classList.add("is-filtered-out");
        tile.style.left = `${(columnWidth - tileWidth) / 2}px`;
        tile.style.top = `${side === "north" ? getNorthTileY(yearIndex) : getSouthTileY(yearIndex)}px`;
        tile.style.width = `${tileWidth}px`;
        tile.style.height = `${tileHeight}px`;
        tile.dataset.shopNumber = String(shop.number || "");
        tile.dataset.year = String(year);
        tile.dataset.status = snapshot.status;
        const tooltipText =
          isMissingPhotoCase
            ? `${shop.number} - ${year} - ${snapshot.label}. No photo available.`
          : snapshot.status !== "active"
            ? ` -  - `
            : isLoadedAddress
              ? `${shop.number} - ${year} - ${snapshot.label}`
              : `${shop.number} - ${year} - ${snapshot.label}. Click to load photos for this address.`;
        tile.setAttribute("aria-label", tooltipText);
        attachSurveyTileTooltip(tile, shop, year, snapshot, isLoadedAddress);

        if (snapshot.status === "active" && !isMissingPhotoCase && photoMode !== "none" && isLoadedAddress) {
          const img = document.createElement("img");
          primeSurveyImage(img, shop, year, snapshot, { eager: false, preferFull: false });
          tile.appendChild(img);
          if (img.dataset.loaded === "true" && img.getAttribute("src")) {
            tile.classList.remove("is-text-placeholder");
            tile.classList.remove("is-photo-placeholder");
            tile.classList.add("is-loaded");
          }
        }

        if (snapshot.status === "active" && !isMissingPhotoCase && photoMode === "none") {
          appendSurveyPalettePreview(tile, shop, year);
        }

        if (isMissingPhotoCase) {
          const status = document.createElement("span");
          status.className = "survey-thumb-status survey-thumb-missing-photo-text";
          status.innerHTML = '<span class="survey-thumb-status-name">No photo</span><span class="survey-thumb-status-cta">Shop active, but not captured</span>';
          tile.appendChild(status);
        } else if (snapshot.status === "active") {
          if (photoMode !== "none") {
            const status = document.createElement("span");
            status.className = "survey-thumb-status";
            if (tile.classList.contains("is-loaded")) {
              status.textContent = snapshot.label;
            } else {
              const name = document.createElement("span");
              name.className = "survey-thumb-status-name";
              name.textContent = snapshot.label;
              const cta = document.createElement("span");
              cta.className = "survey-thumb-status-cta";
              cta.textContent = "Click to load photos";
              status.appendChild(name);
              status.appendChild(cta);
            }
            tile.appendChild(status);
          }

          const loader = document.createElement("span");
          loader.className = "survey-thumb-loader";
          loader.innerHTML =
            '<span class="survey-thumb-spinner" aria-hidden="true"></span><span class="survey-thumb-loader-text">Loading photo</span>';
          tile.appendChild(loader);
        } else {
          const status = document.createElement("span");
          status.className = "survey-thumb-status survey-thumb-vacant-text";
          status.textContent = "Vacant";
          tile.appendChild(status);
        }

        if (snapshot.status === "active" || isMissingPhotoCase) {
          const caption = document.createElement("span");
          caption.className = "survey-thumb-caption";
          caption.textContent = String(year);
          caption.style.fontSize =
            state.surveyZoomLevelIndex >= 2 ? "0.48rem" : state.surveyZoomLevelIndex >= 1 ? "0.45rem" : "0.42rem";
          tile.appendChild(caption);
        }

        tile.addEventListener("pointerdown", (event) => {
          event.preventDefault();
          event.stopPropagation();
        });
        tile.addEventListener("click", (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (snapshot.status !== "active" || isMissingPhotoCase) {
            openSurveyLightbox(
              "",
              getSurveyLightboxTitle(shop, year, snapshot),
              "",
              tile,
              { shopNumber: String(shop.number), year: Number(year) }
            );
            return;
          }
          const loadedPhoto = getSurveyLoadedPhotoFromTile(tile);
          if (loadedPhoto) {
            openSurveyLightbox(
              loadedPhoto.getAttribute("src") || "",
              getSurveyLightboxTitle(shop, year, snapshot),
              loadedPhoto.alt,
              tile,
              { shopNumber: String(shop.number), year: Number(year) }
            );
            return;
          }
          const viewportRect = refs.surveyViewport?.getBoundingClientRect();
          selectSurveyAddress(shop.number, {
            year,
            scrollToDetail: true,
            viewportX: viewportRect ? event.clientX - viewportRect.left : null,
            viewportY: viewportRect ? event.clientY - viewportRect.top : null
          });
        });
        col.appendChild(tile);
      });

      refs.surveyCanvas.appendChild(col);
    });
  };

  renderLane(lanes.north, "north", northLayout, northLaneOffset);
  renderLane(lanes.south, "south", southLayout, southLaneOffset);

  const selectedShop = state.shops.find((shop) => String(shop.number) === String(state.surveySelectedAddress || ""));
  if ((!state.surveySelectedAddress || !selectedShop) && (lanes.north[0] || lanes.south[0])) {
    state.surveySelectedAddress = String((lanes.north[0] || lanes.south[0]).number);
    state.surveyShouldFocusSelection = false;
    renderSurveyView();
    return;
  }
  setSurveyZoomPercent(state.surveyZoomLevelIndex);
  loadSelectedSurveyColumn();
  centerPendingSurveyTileOrSelection();
  state.surveyPendingFocusTile = null;
  state.surveyShouldFocusSelection = false;
  scheduleHydrateVisibleSurveyImages();
  updateSurveyMinimapVisibility();
  renderSurveyMinimap();
}

function renderSurveyTimelineView() {
  if (!refs.surveyCanvas) return;
  const activeYears = getSurveyYears();
  const years = getSurveyTimelineYears();
  if (!years.length || !state.shops.length) {
    refs.surveyCanvas.innerHTML = "";
    return;
  }

  const ordered = getSurveyTimelineShops();
  const pinnedCount = ordered.filter(({ shop }) => state.pinnedRows.includes(String(shop.number))).length;
  const dividerGap = pinnedCount > 0 && pinnedCount < ordered.length ? 14 : 0;
  const dividerLineOffset = pinnedCount > 0 && pinnedCount < ordered.length ? 9 : 0;
  if (!state.surveySelectedAddress && ordered[0]) {
    state.surveySelectedAddress = String(ordered[0].shop.number);
    state.surveyShouldFocusSelection = false;
  }
  if (state.surveyLoadedAddresses.size === 0) {
    pickSurveySampleAddresses(
      {
        north: ordered.filter((entry) => getSurveyLaneSide(entry.shop) === "north").map((entry) => entry.shop),
        south: ordered.filter((entry) => getSurveyLaneSide(entry.shop) === "south").map((entry) => entry.shop)
      },
      6
    ).forEach((number) => {
      state.surveyLoadedAddresses.add(number);
    });
  }

  const level = SURVEY_ZOOM_LEVELS[1];
  const photoMode = getSurveyPhotoMode();
  const tileWidth =
    level.id === "overview" ? 40 : level.id === "inspect" ? 116 : 184;
  const tileHeight =
    level.id === "overview" ? 30 : level.id === "inspect" ? 88 : 138;
  const yearColWidth = tileWidth + (level.id === "overview" ? 8 : level.id === "inspect" ? 12 : 16);
  const rowHeight = Math.max(
    tileHeight + (level.id === "overview" ? 12 : level.id === "inspect" ? 18 : 24),
    108
  );
  const rowGap = 7;
  const labelColWidth = 220;
  const rightPad = 24;
  const leftPad = labelColWidth;
  const topPad = 0;
  const headerHeight = 42;
  const canvasWidth = leftPad + years.length * yearColWidth + rightPad;
  const canvasHeight =
    topPad + headerHeight + ordered.length * rowHeight + Math.max(0, ordered.length - 1) * rowGap + dividerGap + 28;

  state.surveyCanvasMetrics = {
    canvasWidth,
    canvasHeight,
    streetY: canvasHeight / 2,
    leftPad,
    topPad,
    tileWidth,
    tileHeight,
    years
  };

  refs.surveyCanvas.innerHTML = "";
  refs.surveyCanvas.style.width = `${canvasWidth}px`;
  refs.surveyCanvas.style.height = `${canvasHeight}px`;
  refs.surveyCanvas.className = `survey-canvas survey-canvas-timeline zoom-${level.id}`;

  const stickyGuide = document.createElement("div");
  stickyGuide.className = "survey-timeline-guide timeline-guide";
  stickyGuide.style.width = `${canvasWidth - rightPad}px`;
  stickyGuide.style.setProperty("--guide-label-col-width", `${labelColWidth}px`);

  const spacer = document.createElement("div");
  spacer.className = "guide-spacer";
  const track = document.createElement("div");
  track.className = "guide-track survey-timeline-guide-track";
  const baseRail = document.createElement("div");
  baseRail.className = "guide-rail-base";
  const activeRail = document.createElement("div");
  activeRail.className = "guide-rail-active";
  activeRail.style.left = "0";
  activeRail.style.right = "0";
  track.appendChild(baseRail);
  track.appendChild(activeRail);

  years.forEach((year, index) => {
    const tick = document.createElement("span");
    tick.className = "guide-tick";
    const label = document.createElement("span");
    label.className = "guide-label";
    const left = ((index + 0.5) / years.length) * 100;
    tick.style.left = `${left}%`;
    label.style.left = `${left}%`;
    label.textContent = String(year);
    track.appendChild(tick);
    track.appendChild(label);
  });

  stickyGuide.appendChild(spacer);
  stickyGuide.appendChild(track);
  refs.surveyCanvas.appendChild(stickyGuide);

  ordered.forEach((entry, rowIndex) => {
    const { shop, metrics } = entry;
    const dividerOffset = pinnedCount > 0 && pinnedCount < ordered.length && rowIndex >= pinnedCount ? dividerGap : 0;
    const rowTop = topPad + headerHeight + rowIndex * (rowHeight + rowGap) + dividerOffset;
    const selected = String(shop.number) === String(state.surveySelectedAddress || "");
    const isPinned = state.pinnedRows.includes(String(shop.number));
    const pinLabel = isPinned
      ? `Unpin address ${shop.number} from the top`
      : `Pin address ${shop.number} to the top`;
    const row = document.createElement("div");
    row.className = `shop-row survey-timeline-row${selected ? " is-selected" : ""}${isPinned ? " pinned" : ""}`;
    row.dataset.shopNumber = String(shop.number);
    row.style.left = "0";
    row.style.top = `${rowTop}px`;
    row.style.width = `${canvasWidth - rightPad}px`;
    row.style.height = `${rowHeight}px`;
    row.style.setProperty("--label-col-width", `${labelColWidth}px`);

    const label = document.createElement("div");
    label.className = "shop-label survey-timeline-address";
    label.setAttribute("role", "button");
    label.tabIndex = 0;
    const labelTop = document.createElement("div");
    labelTop.className = "label-top";
    const labelId = document.createElement("div");
    labelId.className = "label-id";
    const numberSpan = document.createElement("span");
    numberSpan.className = "label-number survey-timeline-address-no";
    numberSpan.textContent = shop.number;
    const changeSpan = document.createElement("span");
    changeSpan.className = "label-change-count";
    changeSpan.textContent = `(${metrics.changes} Change${metrics.changes === 1 ? "" : "s"})`;
    labelId.appendChild(numberSpan);
    labelId.appendChild(changeSpan);
    const actions = document.createElement("div");
    actions.className = "row-actions";
    const pinBtn = document.createElement("button");
    pinBtn.type = "button";
    pinBtn.className = "pin-btn";
    pinBtn.setAttribute("aria-pressed", isPinned ? "true" : "false");
    pinBtn.setAttribute("aria-label", pinLabel);
    pinBtn.title = pinLabel;
    actions.appendChild(pinBtn);
    labelTop.appendChild(labelId);
    labelTop.appendChild(actions);
    const nameSpan = document.createElement("small");
    const latestNameText = String(metrics.latestName || "").toLowerCase();
    const isLatestVacant = latestNameText === "vacant / not listed" || latestNameText === "vacant";
    nameSpan.className = isLatestVacant
      ? "survey-timeline-address-name current-vacant"
      : "survey-timeline-address-name";
    nameSpan.textContent = isLatestVacant
      ? `Vacant since ${metrics.latestYear}`
      : metrics.latestName;
    label.appendChild(labelTop);
    label.appendChild(nameSpan);
    label.title = `Open ${shop.number} survey row`;
    const openRow = (event) => {
      event.preventDefault();
      event.stopPropagation();
      selectSurveyAddress(shop.number, {});
    };
    label.addEventListener("pointerdown", (event) => {
      if (event.target instanceof Element && event.target.closest(".pin-btn")) return;
      event.preventDefault();
      event.stopPropagation();
    });
    label.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest(".pin-btn")) return;
      openRow(event);
    });
    label.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      if (event.target instanceof Element && event.target.closest(".pin-btn")) return;
      openRow(event);
    });
    pinBtn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      togglePinnedSurveyAddress(shop.number);
      renderSurveyView();
    });
    row.appendChild(label);

    const trackWrap = document.createElement("div");
    trackWrap.className = "track-wrap survey-timeline-track";
    trackWrap.style.minHeight = `${rowHeight}px`;
    const yearAxis = document.createElement("div");
    yearAxis.className = "year-axis survey-timeline-year-axis";
    trackWrap.appendChild(yearAxis);
    const track = document.createElement("div");
    track.className = "track survey-timeline-track-inner";
    trackWrap.appendChild(track);
    row.appendChild(trackWrap);

    years.forEach((year, yearIndex) => {
      const isComingSoonYear = !activeYears.includes(year);
      const snapshot = isComingSoonYear
        ? { year, status: "coming-soon", label: "Coming soon" }
        : getSurveySnapshot(shop, year);
      const isLoadedAddress = isSurveyAddressLoaded(shop.number);
      const tile = document.createElement("button");
      tile.type = "button";
      const isMissingPhotoCase = isSurveyMissingPhotoCase(shop.number, year);
      const activeClass =
        snapshot.status === "coming-soon"
          ? " is-coming-soon"
          : isMissingPhotoCase
            ? " is-missing-photo"
          : snapshot.status !== "active"
          ? " is-vacant-outline"
          : photoMode === "none"
            ? " is-abstract"
            : " is-text-placeholder";
      tile.className = `survey-thumb survey-timeline-thumb${activeClass}${selected ? " is-selected" : ""}`;
      tile.style.left = `${yearIndex * yearColWidth + Math.max(0, Math.round((yearColWidth - tileWidth) / 2))}px`;
      tile.style.top = `${Math.max(0, Math.round((rowHeight - tileHeight) / 2))}px`;
      tile.style.width = `${tileWidth}px`;
      tile.style.height = `${tileHeight}px`;
      tile.dataset.shopNumber = String(shop.number || "");
      tile.dataset.year = String(year);
      tile.dataset.status = snapshot.status;
      const tooltipText =
        snapshot.status === "coming-soon"
          ? `${shop.number} - ${year} - Coming soon`
          : isMissingPhotoCase
            ? `${shop.number} - ${year} - ${snapshot.label}. No photo available.`
          : snapshot.status !== "active"
          ? ` -  - `
          : isLoadedAddress
            ? `${shop.number} - ${year} - ${snapshot.label}`
            : `${shop.number} - ${year} - ${snapshot.label}. Click to load photos for this address.`;
      tile.setAttribute("aria-label", tooltipText);
      if (!isComingSoonYear) {
        attachSurveyTileTooltip(tile, shop, year, snapshot, isLoadedAddress);
      }

      if (snapshot.status === "active" && !isMissingPhotoCase && photoMode !== "none" && isLoadedAddress) {
        const img = document.createElement("img");
        primeSurveyImage(img, shop, year, snapshot, { eager: false, preferFull: false });
        tile.appendChild(img);
        if (img.dataset.loaded === "true" && img.getAttribute("src")) {
          tile.classList.remove("is-text-placeholder");
          tile.classList.remove("is-photo-placeholder");
          tile.classList.add("is-loaded");
        }
      }

      if (snapshot.status === "active" && !isMissingPhotoCase && photoMode === "none") {
        appendSurveyPalettePreview(tile, shop, year);
      }

      if (snapshot.status === "coming-soon") {
        tile.disabled = true;
        const status = document.createElement("span");
        status.className = "survey-thumb-status survey-thumb-coming-soon-text";
        status.textContent = "Coming soon";
        tile.appendChild(status);
      } else if (isMissingPhotoCase) {
        const status = document.createElement("span");
        status.className = "survey-thumb-status survey-thumb-missing-photo-text";
        status.innerHTML = '<span class="survey-thumb-status-name">No photo</span><span class="survey-thumb-status-cta">Shop active, but not captured</span>';
        tile.appendChild(status);
      } else if (snapshot.status === "active") {
        if (photoMode !== "none") {
          const status = document.createElement("span");
          status.className = "survey-thumb-status";
          if (tile.classList.contains("is-loaded")) {
            status.textContent = snapshot.label;
          } else {
            const name = document.createElement("span");
            name.className = "survey-thumb-status-name";
            name.textContent = snapshot.label;
            const cta = document.createElement("span");
            cta.className = "survey-thumb-status-cta";
            cta.textContent = "Click to load photos";
            status.appendChild(name);
            status.appendChild(cta);
          }
          tile.appendChild(status);
        }

        const loader = document.createElement("span");
        loader.className = "survey-thumb-loader";
        loader.innerHTML =
          '<span class="survey-thumb-spinner" aria-hidden="true"></span><span class="survey-thumb-loader-text">Loading photo</span>';
        tile.appendChild(loader);
      } else {
        const status = document.createElement("span");
        status.className = "survey-thumb-status survey-thumb-vacant-text";
        status.textContent = "Vacant";
        tile.appendChild(status);
      }

      if (snapshot.status === "active" || snapshot.status === "coming-soon") {
        const caption = document.createElement("span");
        caption.className = "survey-thumb-caption";
        caption.textContent = String(year);
        tile.appendChild(caption);
      }

      tile.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        event.stopPropagation();
      });
      tile.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (isComingSoonYear) return;
        if (snapshot.status !== "active" || isMissingPhotoCase) {
          openSurveyLightbox(
            "",
            getSurveyLightboxTitle(shop, year, snapshot),
            "",
            tile,
            { shopNumber: String(shop.number), year: Number(year) }
          );
          return;
        }
        const loadedPhoto = getSurveyLoadedPhotoFromTile(tile);
        if (loadedPhoto) {
          openSurveyLightbox(
            loadedPhoto.getAttribute("src") || "",
            getSurveyLightboxTitle(shop, year, snapshot),
            loadedPhoto.alt,
            tile,
            { shopNumber: String(shop.number), year: Number(year) }
          );
          return;
        }
      const viewportRect = refs.surveyViewport?.getBoundingClientRect();
      selectSurveyAddress(shop.number, {
        year,
        viewportX: viewportRect ? event.clientX - viewportRect.left : null,
        viewportY: viewportRect ? event.clientY - viewportRect.top : null
      });
    });
      track.appendChild(tile);
    });

    refs.surveyCanvas.appendChild(row);
  });
  if (pinnedCount > 0 && pinnedCount < ordered.length) {
    const divider = document.createElement("div");
    divider.className = "pinned-divider survey-timeline-pinned-divider";
    divider.setAttribute("aria-hidden", "true");
    divider.style.left = "0";
    divider.style.width = `${canvasWidth - rightPad}px`;
    divider.style.top = `${topPad + headerHeight + pinnedCount * rowHeight + Math.max(0, pinnedCount - 1) * rowGap + dividerLineOffset}px`;
    refs.surveyCanvas.appendChild(divider);
  }
  setSurveyZoomPercent(state.surveyZoomLevelIndex);
  loadSelectedSurveyColumn();
  centerPendingSurveyTileOrSelection();
  state.surveyPendingFocusTile = null;
  state.surveyShouldFocusSelection = false;
  scheduleHydrateVisibleSurveyImages();
  updateSurveyMinimapVisibility();
}

function renderSurveyAnnualView() {
  if (!refs.surveyCanvas) return;
  const years = getSurveyYears();
  if (!years.length || !state.shops.length) {
    refs.surveyCanvas.innerHTML = "";
    return;
  }
  const selectedYear = years.includes(Number(state.surveyAnnualYear)) ? Number(state.surveyAnnualYear) : years[years.length - 1];
  state.surveyAnnualYear = selectedYear;
  const shops = getSurveyAnnualShops(selectedYear);
  const highlightCurrent = !!state.surveyAnnualDimNonCurrent;

  refs.surveyCanvas.innerHTML = "";
  refs.surveyCanvas.style.width = "";
  refs.surveyCanvas.style.height = "";
  refs.surveyCanvas.className = "survey-canvas survey-canvas-annual";
  state.surveyCanvasMetrics = null;

  const grid = document.createElement("div");
  grid.className = "survey-annual-grid";

  shops.forEach((shop, index) => {
    const snapshot = getSurveySnapshot(shop, selectedYear);
    if (snapshot.status !== "active") return;
    const isCurrentShop = isSurveyCurrentShopMatch(shop, snapshot);
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = `survey-annual-tile${highlightCurrent && !isCurrentShop ? " is-non-current" : ""}`;
    tile.dataset.shopNumber = String(shop.number || "");
    tile.dataset.year = String(selectedYear);
    tile.setAttribute("aria-label", `${shop.number} - ${selectedYear} - ${snapshot.label}`);
    attachSurveyTileTooltip(tile, shop, selectedYear, snapshot, true);

    const img = document.createElement("img");
    img.alt = `${shop.number} survey image for ${selectedYear}`;
    img.loading = "lazy";
    img.decoding = "async";
    img.src = getSurveyThumbSrc(shop.number, selectedYear) || getSurveyFullSrc(shop.number, selectedYear) || "";
    grid.appendChild(tile);
    tile.appendChild(img);

    const caption = document.createElement("div");
    caption.className = "survey-annual-caption";
    caption.textContent = `${shop.number}`;
    tile.appendChild(caption);

    tile.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      event.stopPropagation();
    });
    tile.addEventListener("click", async (event) => {
      event.preventDefault();
      event.stopPropagation();
      const src = await resolveSurveyLightboxSource(shop, selectedYear, img.getAttribute("src") || "");
      if (!src) return;
      openSurveyLightbox(
        src,
        getSurveyLightboxTitle(shop, selectedYear, snapshot),
        img.alt,
        tile,
        { shopNumber: String(shop.number), year: Number(selectedYear), mode: "annual" }
      );
    });
  });

  refs.surveyCanvas.appendChild(grid);
  updateSurveyMinimapVisibility();
}

function updateSurveyModeControls() {
  const mobile = isMobileViewport();
  const desktopModeToggle = refs.surveyStreetModeBtn
    ? refs.surveyStreetModeBtn.closest(".survey-mode-toggle")
    : null;
  if (refs.surveyStage) refs.surveyStage.classList.toggle("is-mobile-survey", mobile);
  if (refs.surveyView) refs.surveyView.classList.toggle("is-mobile-survey", mobile);
  if (refs.surveyPhotoCount) {
    const count = getSurveyPhotoCount();
    refs.surveyPhotoCount.textContent = `${count} photos`;
  }
  if (desktopModeToggle) {
    desktopModeToggle.hidden = mobile;
    desktopModeToggle.style.display = mobile ? "none" : "";
  }
  if (refs.surveyStreetModeBtn) {
    refs.surveyStreetModeBtn.classList.toggle("is-active", state.surveyMode === "street");
    refs.surveyStreetModeBtn.setAttribute("aria-pressed", state.surveyMode === "street" ? "true" : "false");
  }
  if (refs.surveyTimelineModeBtn) {
    refs.surveyTimelineModeBtn.classList.toggle("is-active", state.surveyMode === "timeline");
    refs.surveyTimelineModeBtn.setAttribute("aria-pressed", state.surveyMode === "timeline" ? "true" : "false");
  }
  if (refs.surveyAnnualModeBtn) {
    refs.surveyAnnualModeBtn.classList.toggle("is-active", state.surveyMode === "annual");
    refs.surveyAnnualModeBtn.setAttribute("aria-pressed", state.surveyMode === "annual" ? "true" : "false");
  }
  if (refs.surveyMobileModeToggle) {
    refs.surveyMobileModeToggle.hidden = !mobile;
    refs.surveyMobileModeToggle.style.display = mobile ? "" : "none";
  }
  if (refs.surveyMobileAddressModeBtn) {
    refs.surveyMobileAddressModeBtn.classList.toggle("is-active", isSurveyMobileAddressMode());
    refs.surveyMobileAddressModeBtn.setAttribute("aria-pressed", isSurveyMobileAddressMode() ? "true" : "false");
  }
  if (refs.surveyMobileYearModeBtn) {
    refs.surveyMobileYearModeBtn.classList.toggle("is-active", !isSurveyMobileAddressMode());
    refs.surveyMobileYearModeBtn.setAttribute("aria-pressed", !isSurveyMobileAddressMode() ? "true" : "false");
  }
  if (refs.surveyAnnualYearWrap) {
    refs.surveyAnnualYearWrap.hidden = mobile || state.surveyMode !== "annual";
    refs.surveyAnnualYearWrap.style.display = !mobile && state.surveyMode === "annual" ? "" : "none";
  }
  if (refs.surveyAnnualYearSelect) {
    const years = getSurveyYears();
    refs.surveyAnnualYearSelect.innerHTML = years
      .map((year) => `<option value="${year}">${year}</option>`)
      .join("");
    const annualYear = years.includes(Number(state.surveyAnnualYear)) ? Number(state.surveyAnnualYear) : years[years.length - 1];
    state.surveyAnnualYear = annualYear || 0;
    refs.surveyAnnualYearSelect.value = String(state.surveyAnnualYear || "");
  }
  if (refs.surveyAnnualCurrentWrap) {
    const showAnnualCurrent = !mobile && state.surveyMode === "annual";
    refs.surveyAnnualCurrentWrap.hidden = !showAnnualCurrent;
    refs.surveyAnnualCurrentWrap.style.display = showAnnualCurrent ? "" : "none";
  }
  if (refs.surveyAnnualCurrentToggle) {
    refs.surveyAnnualCurrentToggle.checked = !!state.surveyAnnualDimNonCurrent;
  }
  if (refs.surveyTimelineSortWrap) {
    const showTimelineSort = mobile ? isSurveyMobileAddressMode() : state.surveyMode === "timeline";
    refs.surveyTimelineSortWrap.hidden = !showTimelineSort;
    refs.surveyTimelineSortWrap.style.display = showTimelineSort ? "" : "none";
  }
  if (refs.surveyTimelineSortSelect) {
    refs.surveyTimelineSortSelect.value = state.surveyTimelineSort;
  }
  if (refs.surveyChangeFilterSelect) {
    refs.surveyChangeFilterSelect.value = state.surveyChangeFilter;
    const changeWrap = refs.surveyChangeFilterSelect.closest("label");
    if (changeWrap) {
      const hideChanges = mobile ? !isSurveyMobileAddressMode() : state.surveyMode === "annual";
      changeWrap.hidden = hideChanges;
      changeWrap.style.display = hideChanges ? "none" : "";
    }
  }
  if (refs.surveyZoomControls) {
    const hideZoomControls = mobile || state.surveyMode !== "street";
    refs.surveyZoomControls.hidden = hideZoomControls;
    refs.surveyZoomControls.style.display = hideZoomControls ? "none" : "";
  }
  if (refs.surveyOpenNavigatorBtn) {
    const hideOpenNavigator = mobile || state.surveyMode !== "street" || !state.surveyMinimapCollapsed;
    refs.surveyOpenNavigatorBtn.hidden = hideOpenNavigator;
    refs.surveyOpenNavigatorBtn.style.display = hideOpenNavigator ? "none" : "";
  }
  if (refs.surveyPanpad) {
    refs.surveyPanpad.hidden = mobile || state.surveyMode !== "street";
  }
}

function renderSurveyView() {
  clearSurveyIdlePreload();
  updateSurveyModeControls();
  const mobile = isMobileViewport();
  if (refs.surveyViewport) refs.surveyViewport.classList.toggle("is-timeline-mode", state.surveyMode === "timeline");
  if (refs.surveyViewport) refs.surveyViewport.classList.toggle("is-mobile-mode", mobile);
  if (refs.surveyStage) refs.surveyStage.classList.toggle("is-timeline-mode", state.surveyMode === "timeline");
  if (refs.surveyStage) refs.surveyStage.classList.toggle("is-mobile-mode", mobile);
  if (mobile) {
    if (isSurveyMobileAddressMode()) {
      renderSurveyMobileAddressView();
    } else {
      renderSurveyMobileYearView();
    }
    return;
  }
  if (state.surveyMode === "timeline") {
    renderSurveyTimelineView();
    scheduleSurveyIdlePreload();
    return;
  }
  if (state.surveyMode === "annual") {
    renderSurveyAnnualView();
    return;
  }
  renderSurveyStreetView();
  scheduleSurveyIdlePreload();
}

function reorderPinnedRows(draggedNumber, targetNumber) {
  const fromIndex = state.pinnedRows.indexOf(draggedNumber);
  const toIndex = state.pinnedRows.indexOf(targetNumber);
  if (fromIndex === -1 || toIndex === -1 || fromIndex === toIndex) return false;
  const next = [...state.pinnedRows];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  state.pinnedRows = next;
  return true;
}

function showTooltip(html, clientX, clientY) {
  if (!refs.tooltip) return;
  const offset = 12;
  const viewportPadding = 8;
  refs.tooltip.innerHTML = html;
  refs.tooltip.setAttribute("aria-hidden", "false");
  refs.tooltip.classList.add("show");
  refs.tooltip.style.left = "0px";
  refs.tooltip.style.top = "0px";

  const rect = refs.tooltip.getBoundingClientRect();
  const viewportWidth = window.innerWidth || document.documentElement.clientWidth || 0;
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 0;

  let left = clientX + offset;
  if (left + rect.width + viewportPadding > viewportWidth) {
    left = clientX - offset - rect.width;
  }
  left = Math.max(viewportPadding, Math.min(left, viewportWidth - rect.width - viewportPadding));

  let top = clientY + offset;
  if (top + rect.height + viewportPadding > viewportHeight) {
    top = clientY - offset - rect.height;
  }
  top = Math.max(viewportPadding, Math.min(top, viewportHeight - rect.height - viewportPadding));

  refs.tooltip.style.left = `${left}px`;
  refs.tooltip.style.top = `${top}px`;
}

function hideTooltip() {
  if (!refs.tooltip) return;
  refs.tooltip.setAttribute("aria-hidden", "true");
  refs.tooltip.classList.remove("show");
}

function attachSurveyTileTooltip(tile, shop, year, snapshot, isLoadedAddress) {
  tile.addEventListener("mousemove", (event) => {
    const actionHint =
      snapshot.status !== "active"
        ? ""
        : getSurveyPhotoMode() === "none"
          ? "Click to inspect this address"
          : isLoadedAddress
            ? "Click to open photo"
            : "Click to load photos for this address";
    const detailLine = snapshot.status !== "active" ? "Vacant" : snapshot.label;
    const hintHtml = actionHint ? `<span class="tooltip-action-hint">${escapeHtml(actionHint)}</span>` : "";
    showTooltip(
      `<div class="tooltip-paragraph"><strong>No. ${escapeHtml(shop.number)}</strong>${escapeHtml(String(year))}<br>${escapeHtml(detailLine)}${hintHtml}</div>`,
      event.clientX,
      event.clientY
    );
  });

  tile.addEventListener("mouseleave", hideTooltip);
  tile.addEventListener("blur", hideTooltip);
}

function attachTooltip(el, segment, shop) {
  el.addEventListener("mousemove", (ev) => {
    const isExpanded = state.expandedRows.has(shop.number);
    const actionHint = isExpanded
      ? "Click to close address details"
      : "Click to open address details";
    showTooltip(
      `<strong>No. ${shop.number}</strong><br>${segment.from} to ${segment.to}<br>${segment.label}<span class="tooltip-action-hint">${actionHint}</span>`,
      ev.clientX,
      ev.clientY
    );
  });

  el.addEventListener("mouseleave", () => {
    hideTooltip();
  });
}

function chooseControlTickStep(minYear, maxYear) {
  const range = Math.max(0, maxYear - minYear);
  const candidates = [1, 2, 5, 10, 20, 25, 50];
  for (const step of candidates) {
    if (range / step <= 7) return step;
  }
  return 100;
}

function chooseTimelineTickStep(minYear, maxYear) {
  const range = Math.max(0, maxYear - minYear);
  const candidates = [5, 10, 20, 25, 50, 100];
  for (const step of candidates) {
    if (range / step <= 10) return step;
  }
  return 100;
}

function positionPctForYear(targetYear, bounds) {
  const minYear = Number(bounds.minYear);
  const maxYear = Number(bounds.maxYear);
  const year = Number(targetYear);
  const denominator = maxYear - minYear;
  if (denominator <= 0) return 0;
  const pct = ((year - minYear) / denominator) * 100;
  return Math.max(0, Math.min(100, pct));
}

function getLinearSegmentLayout(fromYear, toYear, bounds) {
  const minYear = Number(bounds.minYear);
  const maxYear = Number(bounds.maxYear);
  const timelineSpan = maxYear - minYear + 1;
  if (timelineSpan <= 0) return { left: 0, width: 100 };

  const start = ((Number(fromYear) - minYear) / timelineSpan) * 100;
  const end = ((Number(toYear) + 1 - minYear) / timelineSpan) * 100;
  const left = Math.max(0, Math.min(100, start));
  const right = Math.max(0, Math.min(100, end));
  return { left, width: Math.max(0, right - left) };
}

function buildControlTickScale(bounds, tickScaleEl) {
  tickScaleEl.innerHTML = "";

  const step = chooseControlTickStep(bounds.minYear, bounds.maxYear);
  const ticks = new Set([bounds.minYear, bounds.maxYear]);
  let year = Math.ceil(bounds.minYear / step) * step;

  while (year <= bounds.maxYear) {
    ticks.add(year);
    year += step;
  }

  const sortedTicks = [...ticks].sort((a, b) => a - b);
  const scaleWidth = Math.max(1, tickScaleEl.clientWidth || 210);
  const isSmallMobile =
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(max-width: 560px)").matches
      : false;
  const minLabelGapPx = isSmallMobile ? 68 : 38;
  const minLabelGapPct = Math.max(12, (minLabelGapPx / scaleWidth) * 100);
  const minYear = Number(bounds.minYear);
  const maxYear = Number(bounds.maxYear);
  const keptTicks = [];

  sortedTicks.forEach((tickYear) => {
    if (tickYear === minYear || tickYear === maxYear) {
      keptTicks.push(tickYear);
      return;
    }
    const left = positionPctForYear(tickYear, bounds);
    const lastLeft = positionPctForYear(keptTicks[keptTicks.length - 1], bounds);
    const maxLeft = positionPctForYear(maxYear, bounds);
    if (left - lastLeft >= minLabelGapPct && maxLeft - left >= minLabelGapPct) {
      keptTicks.push(tickYear);
    }
  });

  keptTicks.forEach((tickYear) => {
    const left = positionPctForYear(tickYear, bounds);
    const tick = document.createElement("span");
    const label = document.createElement("span");

    tick.className = "slider-tick";
    label.className = "slider-tick-label";
    label.textContent = String(tickYear);
    if (tickYear === bounds.minYear) label.classList.add("edge-start");
    if (tickYear === bounds.maxYear) label.classList.add("edge-end");

    tick.style.left = `${left}%`;
    label.style.left = `${left}%`;

    tickScaleEl.appendChild(tick);
    tickScaleEl.appendChild(label);
  });
}

function buildTimelineGuide(bounds) {
  const guide = document.createElement("section");
  const spacer = document.createElement("div");
  const track = document.createElement("div");
  const baseRail = document.createElement("div");
  const activeRail = document.createElement("div");

  guide.className = "timeline-guide";
  spacer.className = "guide-spacer";
  track.className = "guide-track";
  track.setAttribute("aria-hidden", "true");
  baseRail.className = "guide-rail-base";
  activeRail.className = "guide-rail-active";

  const guideBounds = {
    minIdx: bounds.minIdx,
    maxIdx: bounds.maxIdx,
    minYear: bounds.minYear,
    maxYear: bounds.maxYear
  };
  baseRail.dataset.baseLeft = "0";
  baseRail.dataset.baseWidth = "100";
  activeRail.dataset.baseLeft = "0";
  activeRail.dataset.baseWidth = "100";
  baseRail.style.left = "0%";
  baseRail.style.width = "100%";
  activeRail.style.left = "0%";
  activeRail.style.width = "100%";

  const tickStep = chooseTimelineTickStep(guideBounds.minYear, guideBounds.maxYear);
  const ticks = new Set();
  ticks.add(guideBounds.minYear);
  ticks.add(guideBounds.maxYear);

  let tickYear = Math.ceil(guideBounds.minYear / tickStep) * tickStep;
  while (tickYear <= guideBounds.maxYear) {
    ticks.add(tickYear);
    tickYear += tickStep;
  }

  [...ticks]
    .sort((a, b) => a - b)
    .forEach((year) => {
      const tick = document.createElement("span");
      const label = document.createElement("span");
      const left = positionPctForYear(year, guideBounds);

      tick.className = "guide-tick";
      label.className = "guide-label";
      label.textContent = String(year);
      tick.dataset.year = String(year);
      label.dataset.year = String(year);
      if (year === guideBounds.minYear) label.classList.add("edge-start");
      if (year === guideBounds.maxYear) label.classList.add("edge-end");

      tick.dataset.baseLeft = String(left);
      label.dataset.baseLeft = String(left);
      tick.style.left = `${left}%`;
      label.style.left = `${left}%`;

      track.appendChild(tick);
      track.appendChild(label);
    });
  track.appendChild(baseRail);
  track.appendChild(activeRail);
  guide.appendChild(spacer);
  guide.appendChild(track);
  return guide;
}

function updateGuideTickVisibility() {
  const guideTrack = refs.timeline ? refs.timeline.querySelector(".guide-track") : null;
  if (!guideTrack) return;
  const labels = [...guideTrack.querySelectorAll(".guide-label")]
    .map((label) => ({ label, left: Number(label.dataset.baseLeft || 0) }))
    .sort((a, b) => a.left - b.left);
  if (!labels.length) return;

  const ticksByYear = new Map();
  guideTrack.querySelectorAll(".guide-tick").forEach((tick) => {
    ticksByYear.set(String(tick.dataset.year || ""), tick);
  });

  const trackWidth = Math.max(1, guideTrack.clientWidth || 1);
  const minGapPx = 34;
  let lastShownPx = -Infinity;

  labels.forEach(({ label, left }) => {
    const yearKey = String(label.dataset.year || "");
    const tick = ticksByYear.get(yearKey);
    const isEdge = label.classList.contains("edge-start") || label.classList.contains("edge-end");
    const px = (left / 100) * trackWidth;
    const show = isEdge || px - lastShownPx >= minGapPx;

    label.style.display = show ? "" : "none";
    if (tick) tick.style.display = show ? "" : "none";
    if (show) lastShownPx = px;
  });
}

function updateStickyOffsets() {
  document.documentElement.style.setProperty("--controls-sticky-height", "0px");
}

function updateMobileBackToTopVisibility() {
  if (!refs.mobileQuickActions && !refs.surveyDesktopBackToTop) return;
  const isExplorer = state.activeView === "explorer";
  const isSurvey = state.activeView === "survey";
  const isSurveyTimelineDesktop =
    isSurvey && !isMobileViewport() && state.surveyMode === "timeline";
  updateFloatingActionsPosition();
  const isMobile = isMobileViewport();
  const panelRect = refs.appShell ? refs.appShell.getBoundingClientRect() : null;
  const filterOutOfView = refs.appShell
    ? panelRect.bottom <= 0 || panelRect.top < -Math.max(140, Math.round(window.innerHeight * 0.18))
    : (window.scrollY || window.pageYOffset || 0) > Math.max(240, Math.round(window.innerHeight * 0.75));

  let shouldShow = false;
  if (isExplorer && isMobile) {
    shouldShow = filterOutOfView;
  } else if (isSurvey && isMobile) {
    shouldShow = (window.scrollY || window.pageYOffset || 0) > Math.max(240, Math.round(window.innerHeight * 0.5));
  } else if (isExplorer && refs.timelineRowActions) {
    const rect = refs.timelineRowActions.getBoundingClientRect();
    const outOfView = rect.bottom < 0 || rect.top > window.innerHeight || rect.top < 0;
    shouldShow = (window.scrollY || window.pageYOffset || 0) > 0 && outOfView;
  }
  if (refs.mobileQuickActions) {
    refs.mobileQuickActions.classList.toggle("is-survey-mobile", isSurvey && isMobile);
    refs.mobileQuickActions.classList.toggle("is-visible", shouldShow);
    refs.mobileQuickActions.setAttribute("aria-hidden", shouldShow ? "false" : "true");
  }
  if (refs.surveyDesktopBackToTop) {
    const surveyViewportScrollTop = refs.surveyViewport ? refs.surveyViewport.scrollTop : 0;
    const desktopShouldShow =
      isSurveyTimelineDesktop &&
      surveyViewportScrollTop > Math.max(220, Math.round(window.innerHeight * 0.35));
    refs.surveyDesktopBackToTop.classList.toggle("is-visible", desktopShouldShow);
    refs.surveyDesktopBackToTop.setAttribute("aria-hidden", desktopShouldShow ? "false" : "true");
  }
}

function updateFloatingActionsPosition() {
  if (!refs.mobileQuickActions) return;
  const container = refs.mainPanel || refs.timeline;
  if (!container) {
    refs.mobileQuickActions.style.left = "50%";
    return;
  }
  const rect = container.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  if (!Number.isFinite(centerX) || centerX <= 0) {
    refs.mobileQuickActions.style.left = "50%";
    return;
  }
  refs.mobileQuickActions.style.left = `${Math.round(centerX)}px`;
}


function openAllVisibleRows() {
  if (!canExpandRowsAtCurrentZoom()) return;
  if (!refs.timeline) return;
  const visibleNumbers = [...refs.timeline.querySelectorAll(".shop-row[data-shop-number]")]
    .map((row) => String(row.dataset.shopNumber || "").trim())
    .filter(Boolean);
  if (!visibleNumbers.length) return;
  state.expandedRows = new Set(visibleNumbers);
  render();
}

function closeAllRows() {
  if (!state.expandedRows.size) return;
  state.expandedRows.clear();
  render();
}

function closeAllSurveyMobileRows() {
  if (!state.surveyMobileExpandedKeys.size) return;
  state.surveyMobileExpandedKeys.clear();
  renderSurveyView();
}

function togglePinnedSurveyAddress(number) {
  const normalized = compactSpace(String(number || ""));
  if (!normalized) return;
  if (state.pinnedRows.includes(normalized)) {
    state.pinnedRows = state.pinnedRows.filter((entry) => entry !== normalized);
  } else {
    state.pinnedRows.push(normalized);
  }
}

function canExpandRowsAtCurrentZoom() {
  return Number(state.zoomScale) >= ROW_EXPANSION_MIN_ZOOM;
}

function syncRowExpansionAvailability() {
  const canExpand = canExpandRowsAtCurrentZoom();
  [
    refs.openAllRowsInlineBtn,
    refs.closeAllRowsInlineBtn,
    refs.mobileOpenAllRowsBtn,
    refs.mobileCloseAllRowsBtn
  ].forEach((button) => {
    if (!button) return;
    button.disabled = !canExpand;
    button.setAttribute("aria-disabled", canExpand ? "false" : "true");
    if (!canExpand) {
      button.title = "Zoom in above 65% to open address details.";
    } else {
      button.removeAttribute("title");
    }
  });
}

function applyTimelineZoom(scale) {
  const zoom = Math.max(MIN_ZOOM_PERCENT / 100, Math.min(1, scale));
  state.zoomScale = zoom;
  syncRowExpansionAvailability();
  if (!canExpandRowsAtCurrentZoom() && state.expandedRows.size) {
    state.expandedRows.clear();
    render();
    return;
  }
  const guide = refs.timeline ? refs.timeline.querySelector(".timeline-guide") : null;
  const guideTrack = refs.timeline ? refs.timeline.querySelector(".guide-track") : null;
  const timelineStyle = refs.timeline ? window.getComputedStyle(refs.timeline) : null;
  const labelColValue = timelineStyle ? timelineStyle.getPropertyValue("--label-col-width") : "";
  const parsedLabelCol = Number.parseFloat(labelColValue);
  const labelColWidth = Number.isFinite(parsedLabelCol) && parsedLabelCol > 0 ? parsedLabelCol : 190;
  const scaledGuideLabelCol = Math.max(1, Math.round(labelColWidth * zoom));

  // Keep timeline guide text readable: zoom rows only and compensate width.
  refs.timeline.style.zoom = "";
  refs.timeline.style.transform = "";
  refs.timeline.style.transformOrigin = "";
  refs.timeline.style.setProperty("--guide-label-col-width", `${scaledGuideLabelCol}px`);
  if (guide) {
    guide.style.width = "100%";
    guide.style.maxWidth = "100%";
    guide.style.transform = "";
    guide.style.transformOrigin = "";
  }
  if (guideTrack) {
    guideTrack.style.transform = "";
    guideTrack.style.transformOrigin = "";
  }

  const canUseZoom = "zoom" in document.body.style;
  refs.timeline.querySelectorAll(".shop-row").forEach((row) => {
    row.style.transform = "";
    row.style.transformOrigin = "";
    if (canUseZoom) {
      row.style.zoom = String(zoom);
      row.style.width = "";
      return;
    }
    row.style.zoom = "";
    row.style.width = `${100 / zoom}%`;
    row.style.transform = `scale(${zoom})`;
    row.style.transformOrigin = "top left";
  });

  refs.timeline.querySelectorAll(".pinned-divider").forEach((divider) => {
    divider.style.zoom = "";
    divider.style.transform = "";
    divider.style.transformOrigin = "";
    divider.style.width = "";
  });

  refs.timeline.querySelectorAll(".segment").forEach((segment) => {
    const baseLeft = Number(segment.dataset.baseLeft || 0);
    const baseWidth = Number(segment.dataset.baseWidth || 0);
    segment.style.left = `${baseLeft}%`;
    segment.style.width = `${Math.max(baseWidth, 0.35)}%`;
  });

  refs.timeline.querySelectorAll(".guide-tick, .guide-label").forEach((node) => {
    const baseLeft = Number(node.dataset.baseLeft || 0);
    node.style.left = `${baseLeft}%`;
    node.style.display = "";
  });

  refs.timeline.querySelectorAll(".guide-rail-base, .guide-rail-active").forEach((rail) => {
    rail.style.left = "0%";
    rail.style.width = "100%";
  });

  updateGuideTickVisibility();
}

function applyZoomPercent(percent) {
  const bounded = Math.max(MIN_ZOOM_PERCENT, Math.min(MAX_ZOOM_PERCENT, percent));
  const scale = bounded / 100;
  applyTimelineZoom(scale);
  if (refs.zoomOutValue) {
    refs.zoomOutValue.textContent = `${Math.round(bounded)}%`;
  }
}

function buildTrendSeries(bounds, terms, scope, addressTerms = []) {
  if (!terms.length || !bounds) return { years: [], series: [] };
  const years = state.years.filter((year) => year >= bounds.minYear && year <= bounds.maxYear);

  const scopedShops = filterShopsByAddressTerms(
    state.shops.filter((shop) => (scope === "current" ? shop.isCurrentShop : true)),
    addressTerms
  );

  const series = terms.map((term) => {
    const values = years.map((year) => {
      let count = 0;
      scopedShops.forEach((shop) => {
        const snapshot = getShopSnapshotEntry(shop, year);
        if (!snapshot) return;
        if (snapshot.kind !== "active") return;
        const label = normalizeSearchTerm(snapshot.label || snapshot.raw || "");
        if (searchTextMatchesTerm(label, term)) count += 1;
      });
      return count;
    });
    return { term, color: getSearchColorForTerm(term), values };
  });

  return {
    years,
    series,
    bounds: { minYear: bounds.minYear, maxYear: bounds.maxYear }
  };
}

function buildTrendSvg(seriesData, scaleMode) {
  const isMobile = typeof window !== "undefined" && window.matchMedia("(max-width: 560px)").matches;
  const width = isMobile ? 360 : 980;
  const height = isMobile ? 186 : 160;
  const padLeft = 34;
  const padRight = 12;
  const padTop = 10;
  const padBottom = isMobile ? 30 : 22;
  const plotWidth = width - padLeft - padRight;
  const plotHeight = height - padTop - padBottom;
  const { years, series } = seriesData;
  if (!years.length || !series.length) return "";
  const mode = scaleMode === "year" ? "year" : "snapshot";

  const maxValue = Math.max(1, ...series.flatMap((s) => s.values));
  const yForValue = (value) => padTop + (1 - value / maxValue) * plotHeight;
  let barClusterWidth = 8;
  let xClusterStart = () => padLeft;

  if (mode === "year" && years.length > 1) {
    const axisBounds = {
      minIdx: 0,
      maxIdx: 0,
      minYear: years[0],
      maxYear: years[years.length - 1]
    };
    const centers = years.map(
      (year) => padLeft + (positionPctForYear(year, axisBounds) / 100) * plotWidth
    );
    const minGap = centers.slice(1).reduce((acc, center, idx) => {
      const gap = center - centers[idx];
      return Math.min(acc, gap);
    }, Number.POSITIVE_INFINITY);
    const safeGap = Number.isFinite(minGap) ? minGap : plotWidth;
    barClusterWidth = Math.max(2, Math.min(20, safeGap * 0.8));
    xClusterStart = (idx) =>
      Math.max(
        padLeft,
        Math.min(padLeft + plotWidth - barClusterWidth, centers[idx] - barClusterWidth / 2)
      );
  } else {
    const slotWidth = plotWidth / years.length;
    barClusterWidth = Math.max(2, Math.min(slotWidth * 0.84, 24));
    const slotGap = Math.max(0, slotWidth - barClusterWidth);
    xClusterStart = (idx) => padLeft + idx * slotWidth + slotGap / 2;
  }

  const barsPerCluster = Math.max(1, series.length);
  const intraBarGap = barsPerCluster > 1 ? 1 : 0;
  const barWidth = Math.max(
    1,
    Math.min(10, (barClusterWidth - intraBarGap * (barsPerCluster - 1)) / barsPerCluster)
  );
  const xBar = (yearIdx, seriesIdx) => xClusterStart(yearIdx) + seriesIdx * (barWidth + intraBarGap);

  const tickIndices = [];
  if (isMobile) {
    const desiredTickCount = Math.min(6, years.length);
    if (desiredTickCount <= 1) {
      tickIndices.push(0);
    } else {
      for (let i = 0; i < desiredTickCount; i += 1) {
        const idx = Math.round((i * (years.length - 1)) / (desiredTickCount - 1));
        if (!tickIndices.includes(idx)) tickIndices.push(idx);
      }
    }
  } else {
    const minLabelGapPx = 42;
    let lastLabelX = -Infinity;
    years.forEach((_, idx) => {
      const centerX = xClusterStart(idx) + barClusterWidth / 2;
      if (idx === 0 || idx === years.length - 1 || centerX - lastLabelX >= minLabelGapPx) {
        tickIndices.push(idx);
        lastLabelX = centerX;
      }
    });
  }

  const tickLines = tickIndices
    .map((idx) => {
      const x = (xClusterStart(idx) + barClusterWidth / 2).toFixed(2);
      return `<line x1="${x}" y1="${padTop}" x2="${x}" y2="${padTop + plotHeight}" stroke="rgba(32,40,58,0.12)" stroke-width="1" />`;
    })
    .join("");

  const tickLabels = tickIndices
    .map((idx) => {
      const x = (xClusterStart(idx) + barClusterWidth / 2).toFixed(2);
      return `<text class="trend-axis-label trend-axis-label-x" x="${x}" y="${height - 6}" text-anchor="middle">${years[idx]}</text>`;
    })
    .join("");

  const bars = series
    .map((item, seriesIdx) =>
      years
        .map((year, yearIdx) => {
          const value = item.values[yearIdx];
          const x = xBar(yearIdx, seriesIdx);
          const y = yForValue(value);
          const barHeight = Math.max(0, padTop + plotHeight - y);
          return `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${barWidth.toFixed(2)}" height="${barHeight.toFixed(2)}" fill="${item.color}" rx="1.5" ry="1.5" />`;
        })
        .join("")
    )
    .join("");

  const yAxisLabels = [0, Math.round(maxValue / 2), maxValue]
    .filter((v, i, arr) => arr.indexOf(v) === i)
    .map((value) => {
      const yy = yForValue(value).toFixed(2);
      return `<text class="trend-axis-label trend-axis-label-y" x="6" y="${Number(yy) + 3}">${value}</text>`;
    })
    .join("");

  const escapeXml = (value) =>
    String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");

  const hitAreas = series
    .map((item, seriesIdx) =>
      years
        .map((year, yearIdx) => {
          const value = item.values[yearIdx];
          const x = xBar(yearIdx, seriesIdx);
          const y = yForValue(value);
          const barHeight = Math.max(0, padTop + plotHeight - y);
          const hitHeight = Math.max(8, barHeight);
          const hitY = padTop + plotHeight - hitHeight;
          return `<rect class="trend-hit" x="${x.toFixed(2)}" y="${hitY.toFixed(2)}" width="${barWidth.toFixed(2)}" height="${hitHeight.toFixed(2)}" fill="rgba(0,0,0,0.001)" data-year="${year}" data-term="${escapeXml(item.term)}" data-value="${value}"></rect>`;
        })
        .join("")
    )
    .join("");

  return `<svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" role="img" aria-label="Historical trend">${tickLines}<line x1="${padLeft}" y1="${padTop + plotHeight}" x2="${width - padRight}" y2="${padTop + plotHeight}" stroke="rgba(32,40,58,0.22)" stroke-width="1"/>${bars}${hitAreas}${tickLabels}${yAxisLabels}</svg>`;
}

function updateTrendToggleLabel() {
  if (!refs.trendToggleState || !refs.trendDetails) return;
  const isOpen = !!refs.trendDetails.open;
  refs.trendToggleState.setAttribute("aria-expanded", isOpen ? "true" : "false");
  refs.trendToggleState.classList.toggle("is-open", isOpen);
}

function updateStreetContextToggleLabel() {
  if (!refs.streetContextToggleState || !refs.streetContextDetails) return;
  const isOpen = !!refs.streetContextDetails.open;
  refs.streetContextToggleState.setAttribute("aria-expanded", isOpen ? "true" : "false");
  refs.streetContextToggleState.classList.toggle("is-open", isOpen);
}

function bindTrendTooltips() {
  const hits = refs.trendChart.querySelectorAll(".trend-hit");
  hits.forEach((node) => {
    node.addEventListener("mousemove", (event) => {
      const year = node.getAttribute("data-year") || "-";
      const term = node.getAttribute("data-term") || "-";
      const value = node.getAttribute("data-value") || "0";
      showTooltip(
        `<strong>Year:</strong> ${year}<br><strong>Search keyword:</strong> ${term}<br><strong>Occurrences:</strong> ${value}`,
        event.clientX,
        event.clientY
      );
    });
    node.addEventListener("mouseleave", () => {
      hideTooltip();
    });
  });
}

function updateTrendScaleToggleUi() {
  if (!refs.trendScaleToggle) return;
  const buttons = refs.trendScaleToggle.querySelectorAll(".trend-scale-btn");
  buttons.forEach((button) => {
    const mode = button.getAttribute("data-mode") === "year" ? "year" : "snapshot";
    const isActive = mode === state.trendScaleMode;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", isActive ? "true" : "false");
  });
}

function renderTrendChart(bounds, scope, addressTerms = []) {
  const terms = state.searchTerms;
  const trend = buildTrendSeries(bounds, terms, scope, addressTerms);
  if (!terms.length) {
    refs.trendSection.style.display = "none";
    state.trendVisibleLast = false;
    refs.trendEmpty.style.display = "block";
    refs.trendChart.innerHTML = "";
    updateTrendToggleLabel();
    return;
  }

  refs.trendSection.style.display = "";
  if (!state.trendVisibleLast) {
    refs.trendDetails.open = true;
  }
  state.trendVisibleLast = true;
  refs.trendEmpty.style.display = "none";
  refs.trendChart.innerHTML = buildTrendSvg(trend, state.trendScaleMode);
  updateTrendScaleToggleUi();
  bindTrendTooltips();
  updateTrendToggleLabel();
}

function normalizeSearchTerm(value) {
  return compactSpace(String(value || "").toLowerCase());
}

function normalizeAddressSearchTerm(value) {
  return normalizeSearchTerm(normalizeSurveyAddressText(value));
}

function getKnownAddressTerms() {
  const terms = new Set();
  (state.addressIndexTerms || []).forEach((term) => {
    const normalized = normalizeAddressSearchTerm(term);
    if (normalized && isAddressLikeSearchTerm(normalized)) terms.add(normalized);
  });
  if (state.currentShopNumbers instanceof Set) {
    state.currentShopNumbers.forEach((term) => {
      const normalized = normalizeAddressSearchTerm(term);
      if (normalized && isAddressLikeSearchTerm(normalized)) terms.add(normalized);
    });
  }
  (state.shops || []).forEach((shop) => {
    const normalized = normalizeAddressSearchTerm(shop?.number);
    if (normalized && isAddressLikeSearchTerm(normalized)) terms.add(normalized);
  });
  return [...terms].sort((a, b) => {
    const pa = getAddressSortParts(a);
    const pb = getAddressSortParts(b);
    if (pa.num !== pb.num) return pa.num - pb.num;
    return pa.suffix.localeCompare(pb.suffix);
  });
}

function buildAddressOnlyFallbackShop(number) {
  const normalized = normalizeSurveyAddressText(number);
  const isCurrent =
    state.currentShopNumbers instanceof Set ? state.currentShopNumbers.has(normalized) : false;
  return {
    number: normalized,
    side: "Unknown",
    snapshots: [],
    segments: [],
    isCurrentShop: isCurrent,
    currentBusiness: "",
    currentVacancyYears: 0,
    currentVacancySinceYear: null,
    hasSurveyCoverage: false,
    surveyPhotoCount: 0
  };
}

function normalizeSearchTokenForMatching(token) {
  const raw = normalizeSearchTerm(token);
  if (!raw) return "";
  if (!/^[a-z]+$/.test(raw)) return raw;

  // Keep these words as-is; stripping trailing "s" would produce false matches.
  if (raw === "news") return raw;

  if (raw.endsWith("ies") && raw.length > 4) return `${raw.slice(0, -3)}y`;
  if (/(sses|ches|shes|xes|zes)$/.test(raw) && raw.length > 4) return raw.slice(0, -2);
  if (raw.endsWith("s") && !raw.endsWith("ss") && raw.length > 3) return raw.slice(0, -1);
  return raw;
}

function normalizeSearchTermSignature(value) {
  const tokens = extractSearchTokens(value);
  if (!tokens.length) return "";
  return tokens.map((token) => normalizeSearchTokenForMatching(token)).join(" ");
}

function getBusinessNameFromLabel(label) {
  const text = compactSpace(String(label || ""));
  if (!text) return "";
  const primary = compactSpace(text.split(",")[0] || text);
  return primary || text;
}

function getBusinessCategoryParts(label) {
  const text = compactSpace(String(label || ""));
  if (!text || !text.includes(",")) return [];
  return text
    .split(",")
    .slice(1)
    .map((part) => normalizeSearchTerm(part))
    .filter(Boolean);
}

function isGenericQuickLookupQuery(query) {
  const tokens = extractSearchTokens(query);
  return tokens.length <= 1;
}

function extractSearchTokens(value) {
  const normalized = normalizeSearchTerm(value);
  if (!normalized) return [];
  return normalized.match(/[a-z0-9]+(?:'[a-z0-9]+)*/g) || [];
}

function isAddressLikeSearchTerm(term) {
  const normalized = normalizeAddressSearchTerm(term);
  return /^\d+[a-z]?$/i.test(normalized);
}

function searchTextMatchesTerm(text, term) {
  const textTokens = extractSearchTokens(text);
  const termTokens = extractSearchTokens(term);
  if (!textTokens.length || !termTokens.length) return false;
  const normalizedTextTokens = textTokens.map((token) => normalizeSearchTokenForMatching(token));
  const normalizedTermTokens = termTokens.map((token) => normalizeSearchTokenForMatching(token));
  if (normalizedTermTokens.length === 1) return normalizedTextTokens.includes(normalizedTermTokens[0]);

  const maxStart = normalizedTextTokens.length - normalizedTermTokens.length;
  for (let i = 0; i <= maxStart; i += 1) {
    let match = true;
    for (let j = 0; j < normalizedTermTokens.length; j += 1) {
      if (normalizedTextTokens[i + j] !== normalizedTermTokens[j]) {
        match = false;
        break;
      }
    }
    if (match) return true;
  }
  return false;
}

function getSearchTextMatchStrength(text, term) {
  const rawText = String(text || "");
  const normalizedText = normalizeSearchTerm(rawText);
  const normalizedTerm = normalizeSearchTerm(term);
  if (!normalizedText || !normalizedTerm) return 0;

  if (searchTextMatchesTerm(normalizedText, normalizedTerm)) {
    return 3;
  }

  const textTokens = extractSearchTokens(normalizedText).map((token) => normalizeSearchTokenForMatching(token));
  const termTokens = extractSearchTokens(normalizedTerm).map((token) => normalizeSearchTokenForMatching(token));
  if (!textTokens.length || !termTokens.length) return 0;

  if (termTokens.length === 1) {
    const query = termTokens[0];
    if (textTokens.some((token) => token.startsWith(query))) return 2;
    if (normalizedText.includes(query)) return 1;
    return 0;
  }

  let matchedAllByPrefix = true;
  for (let idx = 0; idx < termTokens.length; idx += 1) {
    const query = termTokens[idx];
    if (!textTokens.some((token) => token.startsWith(query))) {
      matchedAllByPrefix = false;
      break;
    }
  }
  if (matchedAllByPrefix) return 2;

  if (normalizedText.includes(normalizedTerm)) return 1;
  return 0;
}

function buildSearchSuggestionIndex(shops) {
  const terms = new Set();

  const addToken = (token) => {
    const normalized = normalizeSearchTerm(token);
    if (!normalized) return;
    if (normalized.length < 2 && !isAddressLikeSearchTerm(normalized)) return;
    terms.add(normalized);
  };

  shops.forEach((shop) => {
    addToken(shop.currentBusiness);
    shop.segments.forEach((segment) => {
      if (segment.kind !== "active") return;
      addToken(segment.label);
      segment.label.split(/[^A-Za-z0-9]+/).forEach(addToken);
    });
  });

  return [...terms].sort((a, b) => a.localeCompare(b));
}

function buildQuickLookupSuggestionIndexes(shops) {
  const businessMap = new Map();
  const categoryMap = new Map();

  shops.forEach((shop) => {
    shop.segments.forEach((segment) => {
      if (segment.kind !== "active") return;
      const fullLabel = compactSpace(segment.label || "");
      if (!fullLabel) return;

      const businessName = normalizeSearchTerm(getBusinessNameFromLabel(fullLabel));
      if (businessName && !businessMap.has(businessName)) {
        businessMap.set(businessName, {
          name: businessName,
          fullLabel,
          addresses: new Set([String(shop.number || "")]),
          isCurrentShop: !!shop.isCurrentShop
        });
      } else if (businessName) {
        businessMap.get(businessName).addresses.add(String(shop.number || ""));
        businessMap.get(businessName).isCurrentShop =
          businessMap.get(businessName).isCurrentShop || !!shop.isCurrentShop;
      }

      getBusinessCategoryParts(fullLabel).forEach((part) => {
        if (!categoryMap.has(part)) {
          categoryMap.set(part, { term: part, count: 1 });
        } else {
          categoryMap.get(part).count += 1;
        }
      });
    });
  });

  return {
    businesses: [...businessMap.values()].sort((a, b) => a.name.localeCompare(b.name)),
    categories: [...categoryMap.values()].sort((a, b) => a.term.localeCompare(b.term))
  };
}

function buildAddressSuggestionIndex(shops) {
  const seen = new Set();
  const entries = [];
  shops.forEach((shop) => {
    const term = normalizeSearchTerm(shop.number);
    if (!term || !isAddressLikeSearchTerm(term) || seen.has(term)) return;
    seen.add(term);
    entries.push(term);
  });
  return entries.sort((a, b) => {
    const pa = getAddressSortParts(a);
    const pb = getAddressSortParts(b);
    if (pa.num !== pb.num) return pa.num - pb.num;
    return pa.suffix.localeCompare(pb.suffix);
  });
}

function clearSuggestions() {
  refs.searchSuggestions.innerHTML = "";
  refs.searchSuggestions.classList.remove("open");
  refs.searchInput.setAttribute("aria-expanded", "false");
  refs.searchInput.removeAttribute("aria-activedescendant");
  state.searchSuggestionActiveIndex = -1;
}

function clearAddressSuggestions() {
  if (!refs.addressSuggestions || !refs.addressInput) return;
  refs.addressSuggestions.innerHTML = "";
  refs.addressSuggestions.classList.remove("open");
  refs.addressInput.setAttribute("aria-expanded", "false");
  refs.addressInput.removeAttribute("aria-activedescendant");
  state.addressSuggestionActiveIndex = -1;
}

function setActiveSuggestion(index) {
  const options = [...refs.searchSuggestions.querySelectorAll(".search-suggestion")];
  if (!options.length) {
    refs.searchInput.removeAttribute("aria-activedescendant");
    state.searchSuggestionActiveIndex = -1;
    return;
  }

  const bounded = Math.max(0, Math.min(index, options.length - 1));
  state.searchSuggestionActiveIndex = bounded;
  options.forEach((option, idx) => {
    const isActive = idx === bounded;
    option.classList.toggle("active", isActive);
    option.setAttribute("aria-selected", isActive ? "true" : "false");
  });

  const active = options[bounded];
  if (active) {
    if (!active.id) {
      active.id = `search-suggestion-${bounded}`;
    }
    refs.searchInput.setAttribute("aria-activedescendant", active.id);
    active.scrollIntoView({ block: "nearest" });
  }
}

function setActiveAddressSuggestion(index) {
  if (!refs.addressSuggestions || !refs.addressInput) return;
  const options = [...refs.addressSuggestions.querySelectorAll(".search-suggestion")];
  if (!options.length) {
    refs.addressInput.removeAttribute("aria-activedescendant");
    state.addressSuggestionActiveIndex = -1;
    return;
  }

  const bounded = Math.max(0, Math.min(index, options.length - 1));
  state.addressSuggestionActiveIndex = bounded;
  options.forEach((option, idx) => {
    const isActive = idx === bounded;
    option.classList.toggle("active", isActive);
    option.setAttribute("aria-selected", isActive ? "true" : "false");
  });

  const active = options[bounded];
  if (active) {
    if (!active.id) active.id = `address-suggestion-${bounded}`;
    refs.addressInput.setAttribute("aria-activedescendant", active.id);
    active.scrollIntoView({ block: "nearest" });
  }
}

function selectSuggestionTerm(term) {
  addSearchTerm(term);
  renderSearchPills();
  render();
  refs.searchTextInput.value = "";
  clearSuggestions();
  refs.searchTextInput.focus();
}

function selectAddressSuggestionTerm(term) {
  addAddressTerm(term);
  renderAddressPills();
  render();
  if (refs.addressTextInput) {
    refs.addressTextInput.value = "";
    refs.addressTextInput.focus();
  }
  clearAddressSuggestions();
}

function queueRenderSuggestions(rawQuery) {
  if (state.searchSuggestionTimer) {
    window.clearTimeout(state.searchSuggestionTimer);
  }
  state.searchSuggestionTimer = window.setTimeout(() => {
    renderSuggestions(rawQuery);
  }, 40);
}

function queueRenderAddressSuggestions(rawQuery) {
  if (state.addressSuggestionTimer) {
    window.clearTimeout(state.addressSuggestionTimer);
  }
  state.addressSuggestionTimer = window.setTimeout(() => {
    renderAddressSuggestions(rawQuery);
  }, 40);
}

function renderSuggestions(rawQuery) {
  if (document.activeElement !== refs.searchTextInput) {
    clearSuggestions();
    return;
  }
  const query = normalizeSearchTerm(rawQuery);

  const bounds = getSelectedYearBounds();
  const ageBounds = getSelectedBusinessAgeBounds();
  const scope = refs.shopScopeFilter.value;
  const scopedShops = getVisibleShopsForContext(bounds, ageBounds, scope, state.addressTerms, []);
  const showAllForSelectedAddresses = !query && state.addressTerms.length > 0;
  if (!query && !showAllForSelectedAddresses) {
    clearSuggestions();
    return;
  }
  const selectedSignatures = new Set(state.searchTerms.map((term) => normalizeSearchTermSignature(term)).filter(Boolean));
  const candidateTerms = state.searchIndexTerms
    .filter((term) => {
      if (query && !term.includes(query)) return false;
      const signature = normalizeSearchTermSignature(term);
      if (!signature) return false;
      return !selectedSignatures.has(signature);
    })
    .sort((a, b) => {
      const aStarts = query && a.startsWith(query) ? 1 : 0;
      const bStarts = query && b.startsWith(query) ? 1 : 0;
      if (aStarts !== bStarts) return bStarts - aStarts;
      const aPos = query ? a.indexOf(query) : 0;
      const bPos = query ? b.indexOf(query) : 0;
      if (aPos !== bPos) return aPos - bPos;
      if (a.length !== b.length) return a.length - b.length;
      return a.localeCompare(b);
    })
    .slice(0, showAllForSelectedAddresses ? 200 : SEARCH_SUGGESTION_MAX_CANDIDATES);

  const suggestions = candidateTerms
    .map((term) => ({ term, count: getSearchTermOccurrenceCount(term, bounds, ageBounds, scope, scopedShops) }))
    .filter((entry) => entry.count > 0)
    .sort((a, b) => {
      if (showAllForSelectedAddresses) return a.term.localeCompare(b.term);
      return b.count - a.count || a.term.localeCompare(b.term);
    })
    .slice(0, showAllForSelectedAddresses ? 40 : 8);

  if (!suggestions.length) {
    clearSuggestions();
    return;
  }

  refs.searchSuggestions.innerHTML = "";
  suggestions.forEach((entry, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "search-suggestion";
    btn.id = `search-suggestion-${idx}`;
    btn.dataset.term = entry.term;
    btn.textContent = `${entry.term} (${entry.count})`;
    btn.setAttribute("role", "option");
    btn.setAttribute("aria-selected", "false");
    btn.addEventListener("mousedown", (event) => {
      event.preventDefault();
      selectSuggestionTerm(entry.term);
    });
    refs.searchSuggestions.appendChild(btn);
  });

  refs.searchSuggestions.classList.add("open");
  refs.searchInput.setAttribute("aria-expanded", "true");
  state.searchSuggestionActiveIndex = -1;
  refs.searchInput.removeAttribute("aria-activedescendant");
}

function renderAddressSuggestions(rawQuery) {
  if (!refs.addressTextInput || !refs.addressSuggestions || !refs.addressInput) return;
  if (document.activeElement !== refs.addressTextInput) {
    clearAddressSuggestions();
    return;
  }
  const query = normalizeSearchTerm(rawQuery);
  if (!query) {
    clearAddressSuggestions();
    return;
  }
  const bounds = getSelectedYearBounds();
  const ageBounds = getSelectedBusinessAgeBounds();
  const scope = refs.shopScopeFilter.value;
  const selected = new Set(state.addressTerms.map((term) => normalizeSearchTerm(term)).filter(Boolean));

  const candidates = state.addressIndexTerms
    .filter((term) => {
      if (!term.includes(query)) return false;
      return !selected.has(term);
    })
    .slice(0, SEARCH_SUGGESTION_MAX_CANDIDATES)
    .map((term) => ({
      term,
      count: getAddressTermOccurrenceCount(term, bounds, ageBounds, scope)
    }))
    .filter((entry) => entry.count > 0)
    .sort((a, b) => {
      const aStarts = a.term.startsWith(query) ? 1 : 0;
      const bStarts = b.term.startsWith(query) ? 1 : 0;
      if (aStarts !== bStarts) return bStarts - aStarts;
      const pa = getAddressSortParts(a.term);
      const pb = getAddressSortParts(b.term);
      if (pa.num !== pb.num) return pa.num - pb.num;
      return pa.suffix.localeCompare(pb.suffix);
    })
    .slice(0, 8);

  if (!candidates.length) {
    clearAddressSuggestions();
    return;
  }

  refs.addressSuggestions.innerHTML = "";
  candidates.forEach((entry, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "search-suggestion";
    btn.id = `address-suggestion-${idx}`;
    btn.dataset.term = entry.term;
    btn.textContent = `${entry.term} (${entry.count})`;
    btn.setAttribute("role", "option");
    btn.setAttribute("aria-selected", "false");
    btn.addEventListener("mousedown", (event) => {
      event.preventDefault();
      selectAddressSuggestionTerm(entry.term);
    });
    refs.addressSuggestions.appendChild(btn);
  });

  refs.addressSuggestions.classList.add("open");
  refs.addressInput.setAttribute("aria-expanded", "true");
  refs.addressInput.removeAttribute("aria-activedescendant");
  state.addressSuggestionActiveIndex = -1;
}

function getAddressTermOccurrenceCount(term, bounds, ageBounds, scope) {
  const normalizedTerm = normalizeSearchTerm(term);
  if (!normalizedTerm || !isAddressLikeSearchTerm(normalizedTerm)) return 0;
  let count = 0;
  const base = getBaseFilteredSortedShops(bounds, ageBounds, scope);
  base.forEach((shop) => {
    if (searchTextMatchesTerm(String(shop.number || ""), normalizedTerm)) count += 1;
  });
  return count;
}

function renderSearchPills() {
  refs.searchPills.innerHTML = "";
  if (refs.searchTextInput) {
    refs.searchTextInput.setAttribute(
      "placeholder",
      state.searchTerms.length ? "" : SEARCH_INPUT_DEFAULT_PLACEHOLDER
    );
  }
  const bounds = getSelectedYearBounds();
  const ageBounds = getSelectedBusinessAgeBounds();
  const scope = refs.shopScopeFilter.value;
  const addressScopedShops = getVisibleShopsForContext(bounds, ageBounds, scope, state.addressTerms, []);
  state.searchTerms.forEach((term, idx) => {
    const pill = document.createElement("span");
    const removeBtn = document.createElement("button");
    const count = getSearchTermOccurrenceCount(term, bounds, ageBounds, scope, addressScopedShops);
    const color = getSearchColorForTerm(term);
    const textColor = getReadableTextColor(color);
    pill.className = "search-pill";
    if (isSearchTermMuted(term)) pill.classList.add("is-muted");
    pill.style.setProperty("--pill-bg", color);
    pill.style.setProperty("--pill-fg", textColor);
    pill.textContent = `${term} (${count})`;
    removeBtn.type = "button";
    removeBtn.className = "search-pill-remove";
    removeBtn.textContent = "x";
    removeBtn.dataset.index = String(idx);
    removeBtn.setAttribute("aria-label", `Remove ${term}`);
    removeBtn.addEventListener("mousedown", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const index = Number(removeBtn.dataset.index);
      if (!Number.isInteger(index) || index < 0 || index >= state.searchTerms.length) return;
      const signature = getSearchSignature(state.searchTerms[index]);
      if (signature) state.mutedSearchSignatures.delete(signature);
      state.searchTerms.splice(index, 1);
      if (resetStoryPresetIfNoSearchPills()) return;
      renderSearchPills();
      clearSuggestions();
      render();
    });
    pill.addEventListener("mousedown", (event) => {
      if (event.target.closest(".search-pill-remove")) return;
      event.preventDefault();
      const signature = getSearchSignature(term);
      if (!signature) return;
      if (state.mutedSearchSignatures.has(signature)) {
        state.mutedSearchSignatures.delete(signature);
      } else {
        state.mutedSearchSignatures.add(signature);
      }
      renderSearchPills();
      render();
    });
    pill.appendChild(removeBtn);
    refs.searchPills.appendChild(pill);
  });
}

function renderAddressPills() {
  if (!refs.addressPills) return;
  refs.addressPills.innerHTML = "";
  const bounds = getSelectedYearBounds();
  const ageBounds = getSelectedBusinessAgeBounds();
  const scope = refs.shopScopeFilter ? refs.shopScopeFilter.value : "all";
  state.addressTerms.forEach((term, idx) => {
    const count = bounds ? getAddressTermOccurrenceCount(term, bounds, ageBounds, scope) : 0;
    const pill = document.createElement("span");
    pill.className = "search-pill";
    pill.style.setProperty("--pill-bg", "#2f7ab7");
    pill.style.setProperty("--pill-fg", "#ffffff");
    pill.textContent = `${term} (${count})`;
    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "search-pill-remove";
    removeBtn.textContent = "x";
    removeBtn.dataset.index = String(idx);
    removeBtn.setAttribute("aria-label", `Remove address ${term}`);
    removeBtn.addEventListener("mousedown", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const index = Number(removeBtn.dataset.index);
      if (!Number.isInteger(index) || index < 0 || index >= state.addressTerms.length) return;
      state.addressTerms.splice(index, 1);
      renderAddressPills();
      clearAddressSuggestions();
      render();
    });
    pill.appendChild(removeBtn);
    refs.addressPills.appendChild(pill);
  });
}

function addSearchTerm(rawTerm) {
  const term = normalizeSearchTerm(rawTerm);
  if (!term) return;
  const signature = normalizeSearchTermSignature(term);
  if (!signature) return;
  const alreadySelected = state.searchTerms.some(
    (existing) => normalizeSearchTermSignature(existing) === signature
  );
  if (alreadySelected) return;
  state.searchTerms.push(term);
  state.mutedSearchSignatures.delete(signature);
}

function addSearchTerms(rawValue) {
  let changed = false;
  String(rawValue || "")
    .split(/[;,]/)
    .forEach((part) => {
      const beforeCount = state.searchTerms.length;
      addSearchTerm(part);
      if (state.searchTerms.length !== beforeCount) changed = true;
    });
  if (!changed) return;
  renderSearchPills();
  render();
}

function addAddressTerm(rawTerm) {
  const term = normalizeSearchTerm(rawTerm);
  if (!term || !isAddressLikeSearchTerm(term)) return;
  const alreadySelected = state.addressTerms.some(
    (existing) => normalizeSearchTerm(existing) === term
  );
  if (alreadySelected) return;
  state.addressTerms.push(term);
}

function addAddressTerms(rawValue) {
  let changed = false;
  String(rawValue || "")
    .split(/[;,]/)
    .forEach((part) => {
      const beforeCount = state.addressTerms.length;
      addAddressTerm(part);
      if (state.addressTerms.length !== beforeCount) changed = true;
    });
  if (!changed) return;
  renderAddressPills();
  render();
}

function shopMatchesAddressTerms(shop, addressTerms) {
  if (!addressTerms.length) return true;
  const numberText = String(shop.number || "");
  return addressTerms.some((term) => searchTextMatchesTerm(numberText, term));
}

function filterShopsByAddressTerms(shops, addressTerms) {
  if (!addressTerms.length) return [...shops];
  return shops.filter((shop) => shopMatchesAddressTerms(shop, addressTerms));
}

function buildBaseFilterCacheKey(bounds, ageBounds, scope, sortMode = state.sortMode) {
  const minYear = bounds ? Number(bounds.minYear) : Number(state.minYear);
  const maxYear = bounds ? Number(bounds.maxYear) : Number(state.maxYear);
  const minAge = ageBounds ? Number(ageBounds.minAge) : Number(state.minBusinessAge);
  const maxAge = ageBounds ? Number(ageBounds.maxAge) : Number(state.maxBusinessAge);
  return `${scope}|${minYear}-${maxYear}|${minAge}-${maxAge}|${sortMode}`;
}

function getBaseFilteredSortedShops(bounds, ageBounds, scope) {
  const key = `base|${buildBaseFilterCacheKey(bounds, ageBounds, scope, state.sortMode)}`;
  const cached = state.visibleShopsCache.get(key);
  if (cached) return cached;
  const base = sortVisibleShops(
    state.shops.filter((shop) => matchesBaseFilters(shop, bounds, ageBounds, scope)),
    state.sortMode
  );
  setCacheValue(state.visibleShopsCache, key, base, VISIBLE_SHOPS_CACHE_LIMIT);
  return base;
}

function getRenderableSegmentsForShop(shop, bounds, ageBounds, showVacant) {
  const minYear = bounds ? Number(bounds.minYear) : Number(state.minYear);
  const maxYear = bounds ? Number(bounds.maxYear) : Number(state.maxYear);
  const minAge = ageBounds ? Number(ageBounds.minAge) : Number(state.minBusinessAge);
  const maxAge = ageBounds ? Number(ageBounds.maxAge) : Number(state.maxBusinessAge);
  const key = `${shop.number}|${minYear}-${maxYear}|${minAge}-${maxAge}|vac:${showVacant ? 1 : 0}`;
  const cached = state.renderableSegmentsCache.get(key);
  if (cached) return cached;

  const renderable = [];
  shop.segments.forEach((segment) => {
    if (segment.kind === "nodata") return;
    if (!showVacant && segment.kind === "vacant") return;
    if (segment.kind === "active" && !segmentMatchesBusinessAge(segment, ageBounds)) return;

    const segmentFromYear = Number(segment.from);
    const segmentToYear = Number(segment.to);
    if (segmentToYear < minYear || segmentFromYear > maxYear) return;

    const displayFrom = Math.max(segmentFromYear, minYear);
    const displayTo = Math.min(segmentToYear, maxYear);
    renderable.push({ segment, displayFrom, displayTo });
  });
  setCacheValue(state.renderableSegmentsCache, key, renderable, RENDERABLE_SEGMENTS_CACHE_LIMIT);
  return renderable;
}

function shopHasRenderableSearchHitWithRenderableSegments(shop, terms, bounds, ageBounds) {
  const activeTerms = (terms || []).map((term) => normalizeSearchTerm(term)).filter(Boolean);
  if (!activeTerms.length) return false;
  const renderable = getRenderableSegmentsForShop(shop, bounds, ageBounds, true);
  return renderable.some((item) => {
    if (item.segment.kind !== "active") return false;
    return !!getFirstMatchingSearchTerm(item.segment, activeTerms);
  });
}

function getVisibleShopsForContext(bounds, ageBounds, scope, addressTerms, activeSearchTerms) {
  const normalizedAddressTerms = (addressTerms || []).map((term) => normalizeSearchTerm(term)).filter(Boolean);
  const normalizedSearchTerms = (activeSearchTerms || [])
    .map((term) => normalizeSearchTerm(term))
    .filter(Boolean);
  const key = `visible|${buildBaseFilterCacheKey(bounds, ageBounds, scope, state.sortMode)}|addr:${normalizedAddressTerms.join(",")}|terms:${normalizedSearchTerms.join(",")}`;
  const cached = state.visibleShopsCache.get(key);
  if (cached) return cached;

  const base = getBaseFilteredSortedShops(bounds, ageBounds, scope);
  const addressVisible = filterShopsByAddressTerms(base, normalizedAddressTerms);
  const visible = normalizedSearchTerms.length
    ? addressVisible.filter((shop) =>
        shopHasRenderableSearchHitWithRenderableSegments(shop, normalizedSearchTerms, bounds, ageBounds)
      )
    : addressVisible;
  setCacheValue(state.visibleShopsCache, key, visible, VISIBLE_SHOPS_CACHE_LIMIT);
  return visible;
}

function getSearchTermOccurrenceCount(term, bounds, ageBounds, scope, candidateShops = null) {
  const normalizedTerm = normalizeSearchTerm(term);
  if (!normalizedTerm) return 0;
  const minYear = bounds ? Number(bounds.minYear) : Number(state.minYear);
  const maxYear = bounds ? Number(bounds.maxYear) : Number(state.maxYear);
  const minAge = ageBounds ? Number(ageBounds.minAge) : Number(state.minBusinessAge);
  const maxAge = ageBounds ? Number(ageBounds.maxAge) : Number(state.maxBusinessAge);
  const cacheKey = `${scope}|${minYear}-${maxYear}|${minAge}-${maxAge}|${normalizedTerm}`;
  const useCache = !Array.isArray(candidateShops);
  if (useCache) {
    const cached = state.searchCountCache.get(cacheKey);
    if (cached !== undefined) return cached;
  }

  let count = 0;
  const sourceShops = Array.isArray(candidateShops)
    ? candidateShops
    : getBaseFilteredSortedShops(bounds, ageBounds, scope);
  sourceShops.forEach((shop) => {
    count += getShopSearchTermOccurrenceCount(shop, normalizedTerm, bounds, ageBounds);
  });

  if (useCache) {
    if (state.searchCountCache.size > SEARCH_COUNT_CACHE_LIMIT) {
      state.searchCountCache.clear();
    }
    state.searchCountCache.set(cacheKey, count);
  }
  return count;
}

function getShopSearchTermOccurrenceCount(shop, term, bounds, ageBounds) {
  const normalizedTerm = normalizeSearchTerm(term);
  if (!normalizedTerm) return 0;
  let count = 0;
  shop.segments.forEach((segment) => {
    if (segment.kind !== "active") return;
    if (bounds && (segment.to < bounds.minYear || segment.from > bounds.maxYear)) return;
    if (ageBounds && !segmentMatchesBusinessAge(segment, ageBounds)) return;
    const label = normalizeSearchTerm(`${segment.label || ""} ${segment.key || ""}`);
    if (searchTextMatchesTerm(label, normalizedTerm)) count += 1;
  });
  return count;
}

function shopMatchesSearchInCurrentWindow(shop, terms, bounds, ageBounds) {
  const activeTerms = (terms || []).map((term) => normalizeSearchTerm(term)).filter(Boolean);
  if (!activeTerms.length) return true;
  const numberText = String(shop.number || "");

  return activeTerms.some((term) => {
    if (isAddressLikeSearchTerm(term) && searchTextMatchesTerm(numberText, term)) return true;
    return shopHasRenderableSearchHit(shop, [term], bounds, ageBounds);
  });
}

function shopHasRenderableSearchHit(shop, terms, bounds, ageBounds) {
  return shopHasRenderableSearchHitWithRenderableSegments(shop, terms, bounds, ageBounds);
}

function getCurrentBusinessStreetViewUrl(shop) {
  const normalizedNumber = normalizeSearchTerm(shop.number);
  const normalizedBusiness = normalizeSearchTerm(shop.currentBusiness);
  const directMatch = DIRECT_STREET_VIEW_LINKS.find((entry) => {
    if (normalizeSearchTerm(entry.number) !== normalizedNumber) return false;
    if (!entry.businessIncludes) return true;
    return normalizedBusiness.includes(normalizeSearchTerm(entry.businessIncludes));
  });
  if (directMatch && directMatch.url) return directMatch.url;

  const isVacantCurrent = shop.isCurrentShop && normalizedBusiness === "vacant";
  const query = isVacantCurrent
    ? `${shop.number} Stoke Newington Church Street, London`
    : `${shop.currentBusiness}, ${shop.number} Stoke Newington Church Street, London`;
  return `https://www.google.com/maps/search/?api=1&layer=c&query=${encodeURIComponent(query)}`;
}

function clearSearchFilters() {
  const hadStoryPreset = !!(refs.storyPresetSelect && refs.storyPresetSelect.value);
  state.mutedSearchSignatures.clear();
  state.searchTerms = [];
  refs.searchTextInput.value = "";
  clearSuggestions();
  if (hadStoryPreset) {
    applyDefaultFilterState();
    applySearchMode("keyword", { clearInactive: false });
    renderAddressPills();
    renderSearchPills();
    render();
  } else {
    renderSearchPills();
    render();
  }
  refs.searchTextInput.focus();
}

function clearAddressFilters() {
  state.addressTerms = [];
  if (refs.addressTextInput) refs.addressTextInput.value = "";
  renderAddressPills();
  clearAddressSuggestions();
  render();
  if (refs.addressTextInput) refs.addressTextInput.focus();
}

function clearQuickLookupSuggestions() {
  if (!refs.lookupSuggestions || !refs.lookupSearchBox) return;
  refs.lookupSuggestions.innerHTML = "";
  refs.lookupSuggestions.classList.remove("open");
  refs.lookupSearchBox.setAttribute("aria-expanded", "false");
  refs.lookupSearchBox.removeAttribute("aria-activedescendant");
  state.lookupSuggestionActiveIndex = -1;
}

function setActiveQuickLookupSuggestion(index) {
  if (!refs.lookupSuggestions || !refs.lookupSearchBox) return;
  const options = [...refs.lookupSuggestions.querySelectorAll(".search-suggestion")];
  if (!options.length) {
    refs.lookupSearchBox.removeAttribute("aria-activedescendant");
    state.lookupSuggestionActiveIndex = -1;
    return;
  }
  const bounded = Math.max(0, Math.min(index, options.length - 1));
  state.lookupSuggestionActiveIndex = bounded;
  options.forEach((option, idx) => {
    const isActive = idx === bounded;
    option.classList.toggle("active", isActive);
    option.setAttribute("aria-selected", isActive ? "true" : "false");
  });
  const active = options[bounded];
  if (active) {
    if (!active.id) active.id = `lookup-suggestion-${bounded}`;
    refs.lookupSearchBox.setAttribute("aria-activedescendant", active.id);
    active.scrollIntoView({ block: "nearest" });
  }
}

function applyQuickLookupQuery(rawQuery) {
  const next = compactSpace(String(rawQuery || ""));
  state.quickLookupQuery = next;
  if (refs.lookupSearchInput && refs.lookupSearchInput.value !== next) {
    refs.lookupSearchInput.value = next;
  }
  prefetchQuickLookupAddressDetails(next);
  syncQuickLookupUiVisibility(next, 0);
  renderQuickLookup();
}

function resetQuickLookup() {
  state.quickLookupQuery = "";
  if (refs.lookupSearchInput) refs.lookupSearchInput.value = "";
  clearQuickLookupSuggestions();
  closeAllShareMenus();
  syncQuickLookupUiVisibility("", 0);
  renderQuickLookup();
  if (refs.lookupSearchInput) refs.lookupSearchInput.focus();
}

function prefetchQuickLookupAddressDetails(query) {
  const activeTerms = getQuickLookupActiveTerms(query);
  activeTerms.forEach((term) => {
    if (!isAddressLikeSearchTerm(term)) return;
    const normalized = normalizeAddressSearchTerm(term);
    if (!normalized) return;
    const hasLiveShop = state.shops.some((shop) => normalizeAddressSearchTerm(shop.number) === normalized);
    if (hasLiveShop || state.shopDetailsByNumber.has(normalized)) return;
    ensureShopDetailLoaded(normalized).then((detail) => {
      if (!detail) return;
      if (compactSpace(String(state.quickLookupQuery || "")) !== compactSpace(String(query || ""))) return;
      renderQuickLookup();
    });
  });
}

function syncQuickLookupUiVisibility(query = state.quickLookupQuery, resultCount = null) {
  const liveValue =
    refs.lookupSearchInput && typeof refs.lookupSearchInput.value === "string"
      ? refs.lookupSearchInput.value
      : query;
  const normalizedQuery = compactSpace(String(liveValue || ""));
  if (refs.lookupResetBtn) {
    const hideReset = !normalizedQuery;
    refs.lookupResetBtn.hidden = hideReset;
    refs.lookupResetBtn.style.display = hideReset ? "none" : "";
  }
  if (refs.lookupCurrentOnlyControl) {
    const hasResults = typeof resultCount === "number" ? resultCount > 0 : false;
    refs.lookupCurrentOnlyControl.hidden = !hasResults;
    refs.lookupCurrentOnlyControl.style.display = hasResults ? "" : "none";
  }
}

function getQuickLookupRecordedBusinessCount() {
  return state.shops.reduce((count, shop) => {
    return (
      count +
      (shop.segments || []).reduce((shopCount, segment) => {
        return shopCount + (segment.kind === "active" ? 1 : 0);
      }, 0)
    );
  }, 0);
}

function updateQuickLookupIntro() {
  if (!refs.lookupIntro) return;
  const totalBusinesses = getQuickLookupRecordedBusinessCount();
  const minYear = Number(state.minYear || 0);
  const maxYear = Number(state.maxYear || 0);
  if (totalBusinesses > 0 && minYear > 0 && maxYear > 0) {
    refs.lookupIntro.textContent =
      `Explore the timeline of each shop and the ${totalBusinesses.toLocaleString()} businesses recorded on Stoke Newington Church Street from ${minYear} to ${maxYear}.`;
    return;
  }
  refs.lookupIntro.textContent =
    "Explore the timeline of each shop and the businesses recorded on Stoke Newington Church Street.";
}

function buildQuickLookupSuggestionEntries(rawQuery) {
  const query = normalizeSearchTerm(rawQuery);
  const addressQuery = normalizeAddressSearchTerm(rawQuery);
  if (!query) return [];
  const currentOnly = refs.lookupCurrentOnlyToggle ? refs.lookupCurrentOnlyToggle.checked : true;
  const seen = new Set();
  const entries = [];
  getKnownAddressTerms().forEach((term) => {
    const addressMatch = term.includes(addressQuery || query);
    if (!addressMatch) return;
    if (seen.has(term)) return;
    const relatedShop = state.shops.find((shop) => normalizeAddressSearchTerm(shop.number) === term);
    if (currentOnly && relatedShop && !relatedShop.isCurrentShop) return;
    seen.add(term);
    entries.push({
      term,
      value: term,
      kind: "address",
      label: `No. ${term}`,
      rank: term === addressQuery || term === query ? 0 : term.startsWith(addressQuery || query) ? 1 : 2
    });
  });
  state.quickLookupBusinessIndex.forEach((entry) => {
    if (currentOnly && !entry.isCurrentShop) return;
    const name = entry.name || "";
    const fullLabel = normalizeSearchTerm(entry.fullLabel || "");
    if (!name.includes(query) && !fullLabel.includes(query)) return;
    if (seen.has(name)) return;
    seen.add(name);
    entries.push({
      term: entry.fullLabel || name,
      value: name,
      kind: "keyword",
      label: entry.fullLabel || name,
      rank: name === query ? 0 : name.startsWith(query) ? 1 : fullLabel.startsWith(query) ? 2 : 3
    });
  });
  if (isGenericQuickLookupQuery(query)) {
    state.quickLookupCategoryIndex.forEach((entry) => {
      const term = entry.term || "";
      if (!term.includes(query)) return;
      if (seen.has(term)) return;
      seen.add(term);
      entries.push({
        term,
        value: term,
        kind: "keyword",
        label: term,
        rank: term === query ? 4 : term.startsWith(query) ? 5 : 6
      });
    });
  }
  if (query && !seen.has(query)) {
    entries.unshift({
      term: query,
      value: query,
      kind: "keyword",
      label: query,
      rank: -1
    });
  }
  return entries
    .sort((a, b) => {
      if (a.rank !== b.rank) return a.rank - b.rank;
      const aWords = (a.value || a.term).includes(" ") ? 1 : 0;
      const bWords = (b.value || b.term).includes(" ") ? 1 : 0;
      if (aWords !== bWords) return bWords - aWords;
      if (a.kind !== b.kind) return a.kind === "address" ? -1 : 1;
      return (a.value || a.term).localeCompare(b.value || b.term);
    })
    .slice(0, 8);
}

function renderQuickLookupSuggestions(rawQuery) {
  if (!refs.lookupSearchInput || !refs.lookupSuggestions || !refs.lookupSearchBox) return;
  if (document.activeElement !== refs.lookupSearchInput) {
    clearQuickLookupSuggestions();
    return;
  }
  const entries = buildQuickLookupSuggestionEntries(rawQuery);
  if (!entries.length) {
    clearQuickLookupSuggestions();
    return;
  }
  refs.lookupSuggestions.innerHTML = "";
  entries.forEach((entry, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "search-suggestion";
    btn.id = `lookup-suggestion-${idx}`;
    btn.dataset.term = entry.value || entry.term;
    btn.setAttribute("role", "option");
    btn.setAttribute("aria-selected", "false");
    btn.innerHTML = `${escapeHtml(entry.label)} <span class="lookup-suggestion-kind">${entry.kind === "address" ? "Address" : "Keyword"}</span>`;
    btn.addEventListener("mousedown", (event) => {
      event.preventDefault();
      applyQuickLookupQuery(entry.term);
      clearQuickLookupSuggestions();
      if (refs.lookupSearchInput) refs.lookupSearchInput.focus();
    });
    refs.lookupSuggestions.appendChild(btn);
  });
  refs.lookupSuggestions.classList.add("open");
  refs.lookupSearchBox.setAttribute("aria-expanded", "true");
  refs.lookupSearchBox.removeAttribute("aria-activedescendant");
  state.lookupSuggestionActiveIndex = -1;
}

function getQuickLookupActiveTerms(query) {
  return String(query || "")
    .split(/[;,]/)
    .map((part) => normalizeSearchTerm(part))
    .filter(Boolean);
}

function escapeRegExp(value) {
  return String(value || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlightQuickLookupText(text, terms) {
  const source = String(text || "");
  const activeTerms = [...new Set((terms || []).map((term) => compactSpace(String(term || ""))).filter(Boolean))]
    .sort((a, b) => b.length - a.length);
  if (!source || !activeTerms.length) return escapeHtml(source);

  const matches = [];
  activeTerms.forEach((term) => {
    const pattern = new RegExp(escapeRegExp(term), "gi");
    let match;
    while ((match = pattern.exec(source))) {
      matches.push({ start: match.index, end: match.index + match[0].length });
      if (pattern.lastIndex === match.index) pattern.lastIndex += 1;
    }
  });
  if (!matches.length) return escapeHtml(source);

  matches.sort((a, b) => {
    if (a.start !== b.start) return a.start - b.start;
    return b.end - a.end;
  });

  const merged = [];
  matches.forEach((match) => {
    const previous = merged[merged.length - 1];
    if (!previous || match.start > previous.end) {
      merged.push({ ...match });
      return;
    }
    previous.end = Math.max(previous.end, match.end);
  });

  let cursor = 0;
  let html = "";
  merged.forEach((match) => {
    if (match.start > cursor) {
      html += escapeHtml(source.slice(cursor, match.start));
    }
    html += `<mark class="lookup-highlight">${escapeHtml(source.slice(match.start, match.end))}</mark>`;
    cursor = match.end;
  });
  if (cursor < source.length) {
    html += escapeHtml(source.slice(cursor));
  }
  return html;
}

function splitTrailingInlineNote(text) {
  const source = compactSpace(String(text || ""));
  if (!source) return { main: "", note: "" };
  const match = source.match(/^(.*?)(\s*(\[[^\]]+\]))$/);
  if (!match) {
    return { main: source, note: "" };
  }
  const main = compactSpace(match[1]);
  const note = compactSpace(match[3]);
  if (!main || !note) {
    return { main: source, note: "" };
  }
  return { main, note };
}

function renderDetailLabelHtml(text, terms) {
  const { main, note } = splitTrailingInlineNote(text);
  const mainHtml = highlightQuickLookupText(main || text || "", terms);
  if (!note) return mainHtml;
  const noteHtml = highlightQuickLookupText(note, terms);
  return `${mainHtml} <span class="detail-name-note">${noteHtml}</span>`;
}

function getQuickLookupResults(query) {
  const activeTerms = getQuickLookupActiveTerms(query);
  if (!activeTerms.length) return [];
  const uniqueTerms = [...new Set(activeTerms)];
  const currentOnly = refs.lookupCurrentOnlyToggle ? refs.lookupCurrentOnlyToggle.checked : true;
  const scopedShops = state.shops.filter((shop) => {
    if (!currentOnly || !!shop.isCurrentShop) return true;
    return uniqueTerms.some((term) => {
      if (!isAddressLikeSearchTerm(term)) return false;
      const normalizedNumber = normalizeAddressSearchTerm(shop.number);
      const normalizedAddressTerm = normalizeAddressSearchTerm(term);
      return normalizedNumber === normalizedAddressTerm || normalizedNumber.startsWith(normalizedAddressTerm);
    });
  });
  const base = sortVisibleShops([...scopedShops], "address-asc");
  const results = [];

  base.forEach((shop) => {
    let score = 0;
    const matchedTerms = [];
    const matchedLabels = new Set();
    let currentMatchStrength = 0;

    uniqueTerms.forEach((term) => {
      let matched = false;
      const normalizedNumber = normalizeAddressSearchTerm(shop.number);
      const normalizedBusiness = normalizeSearchTerm(shop.currentBusiness);
      const addressLike = isAddressLikeSearchTerm(term);
      const normalizedAddressTerm = addressLike ? normalizeAddressSearchTerm(term) : term;
      if (addressLike && normalizedNumber === term) {
        score += 120;
        matched = true;
      } else if (addressLike && normalizedNumber === normalizedAddressTerm) {
        score += 120;
        matched = true;
      } else if (addressLike && normalizedNumber.startsWith(normalizedAddressTerm)) {
        score += 80;
        matched = true;
      }
      const currentStrength = getSearchTextMatchStrength(normalizedBusiness, term);
      if (currentStrength > 0) {
        score +=
          currentStrength === 3
            ? shop.currentBusiness === "Vacant"
              ? 18
              : 40
            : currentStrength === 2
              ? shop.currentBusiness === "Vacant"
                ? 12
                : 26
              : shop.currentBusiness === "Vacant"
                ? 8
                : 16;
        matched = true;
        currentMatchStrength = Math.max(currentMatchStrength, currentStrength);
      }
      shop.segments.forEach((segment) => {
        if (segment.kind !== "active") return;
        const haystack = `${segment.label || ""} ${segment.key || ""}`;
        const segmentStrength = getSearchTextMatchStrength(haystack, term);
        if (segmentStrength <= 0) return;
        score +=
          currentMatchStrength > 0
            ? 0
            : segmentStrength === 3
              ? 16
              : segmentStrength === 2
                ? 10
                : 6;
        matched = true;
        matchedLabels.add(segment.label);
      });
      if (matched) matchedTerms.push(term);
    });

    if (!score) return;
    const firstActiveSegment = shop.segments.find((segment) => segment.kind === "active") || null;
    results.push({
      shop,
      score,
      matchedTerms: [...new Set(matchedTerms)],
      currentMatchStrength,
      matchedLabels: [...matchedLabels].slice(0, 3),
      firstActiveYear: firstActiveSegment ? Number(firstActiveSegment.from) : null
    });
  });

  const seenResultNumbers = new Set(
    results.map((result) => normalizeAddressSearchTerm(result?.shop?.number || ""))
  );
  uniqueTerms.forEach((term) => {
    if (!isAddressLikeSearchTerm(term)) return;
    const normalizedAddressTerm = normalizeAddressSearchTerm(term);
    if (!normalizedAddressTerm || seenResultNumbers.has(normalizedAddressTerm)) return;
    const exactShop = state.shops.find(
      (shop) => normalizeAddressSearchTerm(shop.number) === normalizedAddressTerm
    );
    const fallbackDetail = exactShop ? null : getLoadedShopDetail(normalizedAddressTerm);
    const fallbackShop = fallbackDetail ? buildShopFromDetail(normalizedAddressTerm, fallbackDetail) : null;
    const resolvedShop = exactShop || fallbackShop;
    if (!resolvedShop) return;
    const firstActiveSegment = resolvedShop.segments.find((segment) => segment.kind === "active") || null;
    results.push({
      shop: resolvedShop,
      score: 999,
      matchedTerms: [term],
      currentMatchStrength: 0,
      matchedLabels: [],
      firstActiveYear: firstActiveSegment ? Number(firstActiveSegment.from) : null
    });
    seenResultNumbers.add(normalizedAddressTerm);
  });

  return results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.currentMatchStrength !== a.currentMatchStrength) return b.currentMatchStrength - a.currentMatchStrength;
    const aCurrent = a.shop.currentBusiness || "";
    const bCurrent = b.shop.currentBusiness || "";
    const currentDiff = normalizeSearchTerm(aCurrent).localeCompare(normalizeSearchTerm(bCurrent));
    if (currentDiff !== 0) return currentDiff;
    return compareAddressOrder(a.shop, b.shop);
  });
}

function buildQuickLookupSummary(result) {
  return "";
}

function buildQuickLookupHistoryMarkup(shop, terms) {
  const detailRows = (shop.segments || [])
    .filter((segment) => segment.kind !== "nodata")
    .map((segment) => ({
      segment,
      yearLabel: formatHistoryYearRange(segment)
    }));

  if (!detailRows.length) {
    return '<div class="detail-item"><span class="detail-years">-</span><span class="detail-name">No listed entries</span></div>';
  }

  let previousDecade = null;
  const markup = [];
  detailRows.forEach((itemData, index) => {
    const currentDecade = Math.floor(Number(itemData.segment.from) / 10) * 10;
    if (index > 0 && previousDecade !== null && currentDecade !== previousDecade) {
      markup.push('<div class="detail-decade-divider" aria-hidden="true"></div>');
    }
    const itemClass = itemData.segment.kind === "vacant" ? "detail-name vacant" : "detail-name";
    markup.push(
      `<div class="detail-item"><span class="detail-years">${itemData.yearLabel}</span><span class="${itemClass}">${renderDetailLabelHtml(getDisplayLabelForSegment(itemData.segment), terms)}</span></div>`
    );
    previousDecade = currentDecade;
  });

  return markup.join("");
}

function buildLookupShareMenuMarkup(number) {
  return `
    <div class="details-share-wrap">
      <button
        type="button"
        class="share-btn details-share-btn lookup-share-btn"
        aria-haspopup="menu"
        aria-expanded="false"
        title="Share link to address ${escapeHtml(number)}"
        data-share-number="${escapeHtml(number)}"
      >Share</button>
      <div class="share-menu" hidden>
        <button type="button" class="share-menu-item" data-share-action="copy" data-share-number="${escapeHtml(number)}">Copy Link</button>
        <button type="button" class="share-menu-item" data-share-action="copy-text" data-share-number="${escapeHtml(number)}">Copy Timeline</button>
        <button type="button" class="share-menu-item" data-share-action="email" data-share-number="${escapeHtml(number)}">Email Link</button>
      </div>
    </div>
  `;
}

function renderQuickLookup() {
  if (!refs.lookupResults || !refs.lookupMeta) return;
  const query = compactSpace(state.quickLookupQuery || "");
  if (!query) {
    syncQuickLookupUiVisibility("", 0);
    refs.lookupMeta.textContent = "";
    refs.lookupResults.innerHTML = "";
    return;
  }

  const results = getQuickLookupResults(query);
  const resultLabel = results.length === 1 ? "result" : "results";
  syncQuickLookupUiVisibility(query, results.length);
  refs.lookupMeta.textContent = `${results.length} ${resultLabel} for “${query}”`;
  if (!results.length) {
    refs.lookupResults.innerHTML = `
      <article class="lookup-empty-state">
        <h3 class="section-heading-h3">No matches found</h3>
        <p>Try a different address, a business name, or a broader keyword.</p>
      </article>
    `;
    return;
  }

  refs.lookupResults.innerHTML = results
    .slice(0, 60)
    .map((result) => {
      const { shop, matchedTerms } = result;
      const currentBusiness = shop.currentBusiness || "Vacant";
      const matchedTags = matchedTerms
        .map((term) => `<span class="lookup-match-pill">${escapeHtml(term)}</span>`)
        .join("");
      const historyMarkup = buildQuickLookupHistoryMarkup(shop, matchedTerms);
      const researchHref = buildAddressDeepLink(shop.number) || "#explorer";
      const isVacant = currentBusiness === "Vacant";
      const titleMarkup = isVacant
        ? `<h3 class="lookup-result-business lookup-result-business-vacant">Vacant since ${escapeHtml(shop.currentVacancySinceYear || "unknown")}</h3>`
        : `<h3 class="lookup-result-business">${escapeHtml(currentBusiness)}</h3>`;
      const summaryText = buildQuickLookupSummary(result);
      return `
        <article class="lookup-result-card">
          <div class="lookup-result-head">
            <div>
              <p class="lookup-result-address">No. ${escapeHtml(shop.number)}</p>
              ${titleMarkup}
            </div>
          </div>
          ${summaryText ? `<p class="lookup-result-summary">${escapeHtml(summaryText)}</p>` : ""}
          <div class="lookup-result-actions">
            <a class="details-map-link" href="${escapeHtml(getCurrentBusinessStreetViewUrl(shop))}" target="_blank" rel="noopener noreferrer">${isMobileViewport() ? "Google Maps" : "Open in Google Maps"}</a>
            <a class="timeline-action-btn lookup-research-link" href="${escapeHtml(researchHref)}">Open in Research Explorer</a>
            ${buildLookupShareMenuMarkup(shop.number)}
          </div>
          <details class="lookup-history" open>
            <summary class="lookup-history-toggle"><span class="lookup-history-chevron" aria-hidden="true">▸</span><span>Address history</span></summary>
            <div class="details-list lookup-history-list">${historyMarkup}</div>
          </details>
        </article>
      `;
    })
    .join("");
}

function resetStoryPresetIfNoSearchPills() {
  if (!refs.storyPresetSelect || !refs.storyPresetSelect.value) return false;
  if (state.searchMode !== "keyword") return false;
  if (state.searchTerms.length > 0) return false;
  applyDefaultFilterState();
  applySearchMode("keyword", { clearInactive: false });
  renderAddressPills();
  renderSearchPills();
  render();
  return true;
}

function setMetaSummary(baseText, noteText) {
  if (!refs.meta) return;
  refs.meta.innerHTML = "";
  refs.meta.appendChild(document.createTextNode(`${baseText} `));
  const note = document.createElement("span");
  note.className = "meta-note";
  note.textContent = `(${noteText})`;
  refs.meta.appendChild(note);
}

function parseNumericCell(value) {
  const raw = compactSpace(String(value || ""));
  if (!raw) return null;
  const cleaned = raw.replace(/[,£$%]/g, "");
  if (!/^-?\d+(\.\d+)?$/.test(cleaned)) return null;
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : null;
}

function looksLikeHeaderRow(row) {
  if (!row || !row.length) return false;
  let textCount = 0;
  let numericCount = 0;
  row.forEach((cell) => {
    const v = compactSpace(String(cell || ""));
    if (!v) return;
    if (parseNumericCell(v) !== null) numericCount += 1;
    else textCount += 1;
  });
  return textCount > 0 && textCount >= numericCount;
}

function parseDashboardGrid(rows) {
  const nonEmptyRows = (rows || [])
    .map((row) => row.map((cell) => compactSpace(String(cell || ""))))
    .filter((row) => row.some((cell) => !!cell));

  if (!nonEmptyRows.length) {
    return { headers: [], bodyRows: [], allRows: [] };
  }

  const maybeHeader = nonEmptyRows[0] || [];
  const hasHeader = looksLikeHeaderRow(maybeHeader);
  const bodyRows = hasHeader ? nonEmptyRows.slice(1) : nonEmptyRows;
  const maxCols = Math.max(...nonEmptyRows.map((row) => row.length), 0);
  const headers = hasHeader
    ? maybeHeader
    : Array.from({ length: maxCols }, (_, idx) => `Column ${idx + 1}`);

  return { headers, bodyRows, allRows: nonEmptyRows, maxCols };
}

function dashboardColToIndex(colRef) {
  const letters = String(colRef || "").toUpperCase().replace(/[^A-Z]/g, "");
  if (!letters) return -1;
  let index = 0;
  for (let i = 0; i < letters.length; i += 1) {
    index = index * 26 + (letters.charCodeAt(i) - 64);
  }
  return index - 1;
}

function getDashboardCell(rows, rowNumber, colRef) {
  const rowIdx = Number(rowNumber) - 1;
  const colIdx = dashboardColToIndex(colRef);
  if (!Array.isArray(rows) || rowIdx < 0 || colIdx < 0) return "";
  const row = rows[rowIdx];
  if (!row) return "";
  return compactSpace(String(row[colIdx] || ""));
}

function getDashboardMergedHorizontalValue(rows, rowNumber, startCol, endCol) {
  const start = dashboardColToIndex(startCol);
  const end = dashboardColToIndex(endCol);
  const rowIdx = Number(rowNumber) - 1;
  if (!Array.isArray(rows) || rowIdx < 0 || start < 0 || end < 0 || end < start) return "";
  const row = rows[rowIdx];
  if (!row) return "";
  for (let col = start; col <= end; col += 1) {
    const v = compactSpace(String(row[col] || ""));
    if (v) return v;
  }
  return "";
}

function formatKpiNumericValue(rawValue) {
  const raw = compactSpace(String(rawValue || ""));
  if (!raw) return "—";
  const percentValue = parsePercentCell(raw);
  if (percentValue !== null && /%/.test(raw)) {
    return Number.isInteger(percentValue) ? `${percentValue}%` : `${percentValue}%`;
  }
  const numericValue = parseNumericCell(raw);
  if (numericValue === null) return "—";
  return Number.isInteger(numericValue) ? String(numericValue) : String(numericValue);
}

function extractMetricValueToken(text) {
  const raw = compactSpace(String(text || ""));
  if (!raw) return "";
  const percentMatches = raw.match(/-?\d+(\.\d+)?\s*%/g);
  if (percentMatches && percentMatches.length) {
    return compactSpace(percentMatches[percentMatches.length - 1]);
  }
  const numberMatches = raw.match(/-?\d+(\.\d+)?/g);
  if (!numberMatches || !numberMatches.length) return "";
  // Avoid years appearing in descriptive labels.
  const filtered = numberMatches.filter((token) => {
    const n = Number(token);
    return Number.isFinite(n) && !(n >= 1800 && n <= 2099);
  });
  if (!filtered.length) return "";
  return filtered[filtered.length - 1];
}

function findDashboardValueByLabel(rows, aliases) {
  const normalizedAliases = (aliases || []).map((alias) => normalizeDashboardLabel(alias)).filter(Boolean);
  if (!Array.isArray(rows) || !rows.length || !normalizedAliases.length) return "";

  const grid = rows.map((row) => row.map((cell) => compactSpace(String(cell || ""))));
  for (let r = 0; r < grid.length; r += 1) {
    const row = grid[r];
    for (let c = 0; c < row.length; c += 1) {
      const cell = row[c];
      if (!cell) continue;
      const key = normalizeDashboardLabel(cell);
      const isLabelHit = normalizedAliases.some((alias) => key.includes(alias) || alias.includes(key));
      if (!isLabelHit) continue;

      // 1) Same cell can include value (e.g. "Independent businesses 91%").
      const sameCellValue = extractMetricValueToken(cell);
      if (sameCellValue && isDashboardValueLike(sameCellValue)) return sameCellValue;

      // 2) Search rightward in same row.
      for (let cc = c + 1; cc <= Math.min(row.length - 1, c + 6); cc += 1) {
        const v = extractMetricValueToken(row[cc]);
        if (v && isDashboardValueLike(v)) return v;
      }

      // 3) Search next row around same column (for merged heading/value blocks).
      for (let rr = r + 1; rr <= Math.min(grid.length - 1, r + 2); rr += 1) {
        const nextRow = grid[rr];
        for (let cc = Math.max(0, c - 1); cc <= Math.min(nextRow.length - 1, c + 6); cc += 1) {
          const v = extractMetricValueToken(nextRow[cc]);
          if (v && isDashboardValueLike(v)) return v;
        }
      }
    }
  }
  return "";
}

function findDashboardValueBelowLabel(rows, aliases) {
  const normalizedAliases = (aliases || []).map((alias) => normalizeDashboardLabel(alias)).filter(Boolean);
  if (!Array.isArray(rows) || !rows.length || !normalizedAliases.length) return "";

  const grid = rows.map((row) => row.map((cell) => compactSpace(String(cell || ""))));
  for (let r = 0; r < grid.length; r += 1) {
    const row = grid[r];
    for (let c = 0; c < row.length; c += 1) {
      const cell = row[c];
      if (!cell) continue;
      const key = normalizeDashboardLabel(cell);
      const isLabelHit = normalizedAliases.some((alias) => key.includes(alias) || alias.includes(key));
      if (!isLabelHit) continue;

      // Prefer values directly below the label in same column.
      for (let rr = r + 1; rr <= Math.min(grid.length - 1, r + 3); rr += 1) {
        const below = compactSpace(String((grid[rr] && grid[rr][c]) || ""));
        const token = extractMetricValueToken(below);
        if (token && isDashboardValueLike(token)) return token;
      }
    }
  }
  return "";
}

function findDashboardValueDirectlyBelowExactLabel(rows, aliases) {
  const normalizedAliases = (aliases || []).map((alias) => normalizeDashboardLabel(alias)).filter(Boolean);
  if (!Array.isArray(rows) || !rows.length || !normalizedAliases.length) return "";

  const grid = rows.map((row) => row.map((cell) => compactSpace(String(cell || ""))));
  for (let r = 0; r < grid.length; r += 1) {
    const row = grid[r];
    for (let c = 0; c < row.length; c += 1) {
      const cell = row[c];
      if (!cell) continue;
      const key = normalizeDashboardLabel(cell);
      const isExactLabelHit = normalizedAliases.some((alias) => key === alias);
      if (!isExactLabelHit) continue;
      for (let rr = r + 1; rr <= Math.min(grid.length - 1, r + 2); rr += 1) {
        const below = compactSpace(String((grid[rr] && grid[rr][c]) || ""));
        if (below && isDashboardValueLike(below)) return below;
      }
    }
  }
  return "";
}

function normalizeDashboardLabel(value) {
  return normalizeSearchTerm(value).replace(/[^a-z0-9]+/g, " ").trim();
}

function parsePercentCell(value) {
  const raw = compactSpace(String(value || ""));
  if (!raw) return null;
  const match = raw.match(/-?\d+(\.\d+)?/);
  if (!match) return null;
  const num = Number(match[0]);
  return Number.isFinite(num) ? num : null;
}

function isDashboardValueLike(value) {
  return parseNumericCell(value) !== null || parsePercentCell(value) !== null;
}

function buildDashboardMetricIndex(rows) {
  const entries = [];
  const index = new Map();
  const grid = (rows || []).map((row) => row.map((cell) => compactSpace(String(cell || ""))));
  const rowCount = grid.length;

  const addEntry = (label, value) => {
    const cleanLabel = compactSpace(String(label || ""));
    const cleanValue = compactSpace(String(value || ""));
    if (!cleanLabel || !cleanValue) return;
    if (parseNumericCell(cleanLabel) !== null) return;
    if (cleanLabel.length < 2) return;
    if (!isDashboardValueLike(cleanValue)) return;
    const key = normalizeDashboardLabel(cleanLabel);
    if (!key) return;
    const item = { key, label: cleanLabel, value: cleanValue };
    entries.push(item);
    if (!index.has(key)) index.set(key, cleanValue);
  };

  // Row-level direct mapping: first textual cell -> first value-like cell to the right.
  grid.forEach((row) => {
    if (!row || !row.length) return;
    for (let c = 0; c < row.length; c += 1) {
      const label = row[c];
      if (!label || parseNumericCell(label) !== null) continue;
      let value = "";
      for (let cc = c + 1; cc < row.length; cc += 1) {
        const candidate = row[cc];
        if (!candidate) continue;
        if (isDashboardValueLike(candidate)) {
          value = candidate;
          break;
        }
      }
      if (value) addEntry(label, value);
    }
  });

  // Column fallback: label in one row, value in same column in following rows.
  for (let r = 0; r < rowCount - 1; r += 1) {
    const row = grid[r];
    const nextRow = grid[r + 1] || [];
    const next2Row = grid[r + 2] || [];
    for (let c = 0; c < row.length; c += 1) {
      const label = row[c];
      if (!label || parseNumericCell(label) !== null) continue;
      const candidates = [nextRow[c], next2Row[c]];
      const value = candidates.find((candidate) => candidate && isDashboardValueLike(candidate));
      if (value) addEntry(label, value);
    }
  }

  return { entries, index };
}

function findMetricValue(metricData, aliases) {
  const { entries, index } = metricData;
  for (const alias of aliases) {
    const key = normalizeDashboardLabel(alias);
    if (index.has(key)) return index.get(key);
  }
  for (const alias of aliases) {
    const key = normalizeDashboardLabel(alias);
    const aliasTokens = key.split(" ").filter(Boolean);
    const hit = entries
      .map((entry) => {
        const entryTokens = entry.key.split(" ").filter(Boolean);
        const overlap = aliasTokens.filter((token) => entryTokens.includes(token)).length;
        const exact = entry.key.includes(key) || key.includes(entry.key) ? 2 : 0;
        return { entry, score: overlap + exact };
      })
      .sort((a, b) => b.score - a.score)[0];
    if (hit && hit.score > 0) return hit.entry.value;
  }

  // Fallback: best token overlap across aliases.
  let best = null;
  aliases.forEach((alias) => {
    const aliasTokens = normalizeDashboardLabel(alias).split(" ").filter(Boolean);
    entries.forEach((entry) => {
      const entryTokens = entry.key.split(" ").filter(Boolean);
      const overlap = aliasTokens.filter((token) => entryTokens.includes(token)).length;
      if (!best || overlap > best.score) best = { score: overlap, value: entry.value };
    });
  });
  if (best && best.score > 0) return best.value;

  return "—";
}

function renderMappedCards(items, metricData, options = {}) {
  const mode = options.mode === "label" ? "label" : "sentence";
  const html = items
    .map(
      ([label, aliases, overrideValue, strictOverride, sentenceTail, tooltipKind]) => {
        const mapped = compactSpace(String(overrideValue || ""));
        const valueRaw = mapped || (strictOverride ? "" : findMetricValue(metricData, aliases));
        const value = formatKpiNumericValue(valueRaw);
        if (mode === "sentence") {
          const tail = compactSpace(String(sentenceTail || ""));
          const fullSentence = tail ? `<span class="dashboard-card-sentence-value">${value}</span> ${tail}` : value;
          return `<article class="dashboard-card dashboard-card-sentence-mode"><div class="dashboard-card-sentence">${fullSentence}</div></article>`;
        }
        const labelMarkup = tooltipKind
          ? `<div class="dashboard-card-label-row">
              <div class="dashboard-card-label">${label}</div>
              <button
                type="button"
                class="kpi-info-btn"
                aria-label="More information about ${escapeHtml(label)}"
                aria-expanded="false"
                data-tooltip-kind="${escapeHtml(tooltipKind)}"
              >i</button>
            </div>`
          : `<div class="dashboard-card-label">${label}</div>`;
        return `<article class="dashboard-card">${labelMarkup}<div class="dashboard-card-value">${value}</div></article>`;
      }
    )
    .join("");
  return html;
}

function parseOccupancyRateRows(rows) {
  const allRows = Array.isArray(rows) ? rows : [];
  if (allRows.length < 4) return [];

  const yearRow = allRows[0] || [];
  const rateRow = allRows[3] || [];
  const series = [];

  yearRow.forEach((yearCell, index) => {
    const yearText = compactSpace(String(yearCell || ""));
    if (!/^\d{4}$/.test(yearText)) return;
    const year = Number(yearText);
    const rawRate = String(rateRow[index] || "");
    const parsedRate = parsePercentCell(rawRate);
    if (!Number.isFinite(year) || parsedRate === null) return;
    const normalizedRate = /%/.test(rawRate) ? parsedRate : parsedRate <= 1 ? parsedRate * 100 : parsedRate;
    series.push({ year, value: normalizedRate });
  });

  return series;
}

function getObservedOccupancySummary(bounds) {
  const series = Array.isArray(state.occupancyRateSeries) ? state.occupancyRateSeries : [];
  const fallback = parsePercentCell((state.dashboardKpiValues || {}).avgOccupancyRate);

  if (!series.length) {
    return {
      value: fallback !== null ? `${Math.round(fallback)}%` : "—",
      note: "Shows what percentage of shops were occupied on average during the selected time period."
    };
  }

  const selectedPoints = series.filter(
    (point) => Number(point.year) >= Number(bounds.minYear) && Number(point.year) <= Number(bounds.maxYear)
  );

  if (!selectedPoints.length) {
    return {
      value: "—",
      note: "No occupancy snapshots fall within the selected time period."
    };
  }

  const average =
    selectedPoints.reduce((sum, point) => sum + Number(point.value || 0), 0) / selectedPoints.length;

  return {
    value: `${Math.round(average)}%`,
    note: `Shows what percentage of shops were occupied on average during the selected time period, based on ${selectedPoints.length} occupancy snapshots.`
  };
}

function parseObservedChurnRows(rows) {
  const allRows = Array.isArray(rows) ? rows : [];
  if (allRows.length < 2) return [];

  const candidateRows = allRows.filter((row) =>
    Array.isArray(row) &&
    row.some((cell) => /(\d{4})\s*[-–—]\s*(\d{4})/.test(compactSpace(String(cell || ""))))
  );
  const labelRow = candidateRows[0] || allRows.find((row) => Array.isArray(row) && row.length);
  if (!labelRow) return [];

  const labelRowIndex = allRows.indexOf(labelRow);
  const valueRow = allRows[labelRowIndex + 1];
  if (!Array.isArray(valueRow)) return [];

  const ranges = [];
  labelRow.forEach((label, index) => {
    const text = compactSpace(String(label || "")).replace(/[–—]/g, "-");
    const match = text.match(/(\d{4})\s*-\s*(\d{4})/);
    if (!match) return;
    const rawValue = String(valueRow[index] || "");
    const parsedValue = parsePercentCell(rawValue);
    if (parsedValue === null) return;
    const fromYear = Number(match[1]);
    const toYear = Number(match[2]);
    if (!Number.isFinite(fromYear) || !Number.isFinite(toYear) || toYear < fromYear) return;
    const normalizedValue = /%/.test(rawValue) ? parsedValue : parsedValue <= 1 ? parsedValue * 100 : parsedValue;
    ranges.push({ fromYear, toYear, value: normalizedValue });
  });

  return ranges;
}

function getObservedChurnSummary(bounds) {
  const ranges = Array.isArray(state.observedChurnRanges) ? state.observedChurnRanges : [];
  const fullRange =
    bounds &&
    Number(bounds.minYear) === Number(state.minYear) &&
    Number(bounds.maxYear) === Number(state.maxYear);

  if (!ranges.length) {
    const fallback = parsePercentCell((state.dashboardKpiValues || {}).historicalRateBusinessChange);
    return {
      value: fallback !== null ? `${Math.round(fallback)}%` : "—",
      note: "Observed churn ranges are not available yet."
    };
  }

  const includedRanges = ranges.filter(
    (range) =>
      Number(range.fromYear) >= Number(bounds.minYear) &&
      Number(range.toYear) <= Number(bounds.maxYear)
  );

  if (!includedRanges.length) {
    return {
      value: "—",
      note: "No complete analysed churn ranges fall within the selected period."
    };
  }

  if (fullRange) {
    const fallback = parsePercentCell((state.dashboardKpiValues || {}).historicalRateBusinessChange);
    if (fallback !== null) {
      return {
        value: `${Math.round(fallback)}%`,
        note: `Based on ${includedRanges.length} analysed churn ranges, an average of ${Math.round(fallback)}% of businesses changed roughly every decade.`
      };
    }
  }

  const average =
    includedRanges.reduce((sum, range) => sum + Number(range.value || 0), 0) / includedRanges.length;

  return {
    value: `${Math.round(average)}%`,
    note: `Based on ${includedRanges.length} analysed churn ranges, an average of ${Math.round(average)}% of businesses changed roughly every decade.`
  };
}

function getSnapshotYearsInViewCount(bounds) {
  if (!bounds || !Array.isArray(state.years)) return 0;
  return state.years.filter(
    (year) => Number(year) >= Number(bounds.minYear) && Number(year) <= Number(bounds.maxYear)
  ).length;
}

function closeKpiInfoModal({ restoreFocus = true } = {}) {
  if (!refs.kpiInfoModal || refs.kpiInfoModal.hidden) return;
  refs.kpiInfoModal.hidden = true;
  refs.kpiInfoModal.setAttribute("aria-hidden", "true");
  if (refs.kpiInfoModalBody) refs.kpiInfoModalBody.innerHTML = "";
  const returnFocus = state.kpiInfoModalReturnFocus;
  state.kpiInfoModalReturnFocus = null;
  if (restoreFocus && returnFocus && typeof returnFocus.focus === "function") {
    returnFocus.focus();
  }
}

function resetKpiInfoButtons() {
  document.querySelectorAll(".kpi-info-btn").forEach((button) => {
    button.dataset.tooltipPinned = "false";
    button.setAttribute("aria-expanded", "false");
  });
}

function attachExplorerSummaryInfoButtons() {
  if (state.dashboardFeature?.attachExplorerSummaryInfoButtons) {
    state.dashboardFeature.attachExplorerSummaryInfoButtons();
    return;
  }
  scheduleDashboardFeatureLoad();
}

function renderExplorerSummaryCards(renderedBusinessCount, bounds, noteText = "") {
  if (!refs.explorerSummaryCards) return;
  if (!state.dashboardSupportLoaded && !state.dashboardSupportLoading) {
    ensureDashboardSupplementalDataLoaded();
  }
  const selectedBounds = bounds || getSelectedYearBounds();
  const churnSummary = getObservedChurnSummary(selectedBounds);
  const occupancySummary = getObservedOccupancySummary(selectedBounds);
  const snapshotYearsInView = getSnapshotYearsInViewCount(selectedBounds);
  if (refs.explorerSummaryTitle) {
    refs.explorerSummaryTitle.textContent = `Selected Period Summary: ${selectedBounds.minYear}-${selectedBounds.maxYear}`;
  }
  refs.explorerSummaryCards.innerHTML = `
    <article class="dashboard-card explorer-summary-card">
      <div class="dashboard-card-label">Businesses</div>
      <div class="dashboard-card-value">${renderedBusinessCount}</div>
    </article>
    <article class="dashboard-card explorer-summary-card">
      <div class="dashboard-card-label">Average Occupancy Rate</div>
      <div class="dashboard-card-value">${occupancySummary.value}</div>
      <span class="dashboard-card-note">${occupancySummary.note}</span>
    </article>
    <article class="dashboard-card explorer-summary-card">
      <div class="dashboard-card-label-row">
        <div class="dashboard-card-label">Snapshot Years in View</div>
        <button
          type="button"
          class="kpi-info-btn"
          aria-label="More information about Snapshot Years in View"
          aria-expanded="false"
          data-tooltip-kind="snapshot-years"
        >i</button>
      </div>
      <div class="dashboard-card-value">${snapshotYearsInView}</div>
      <span class="dashboard-card-note">Counts how many source snapshots fall within the selected time period.</span>
    </article>
    <article class="dashboard-card explorer-summary-card">
      <div class="dashboard-card-label-row">
        <div class="dashboard-card-label">Average Churn Rate</div>
        <button
          type="button"
          class="kpi-info-btn"
          aria-label="More information about Average Churn Rate"
          aria-expanded="false"
          data-tooltip-kind="observed-churn"
        >i</button>
      </div>
      <div class="dashboard-card-value">${churnSummary.value}</div>
      <span class="dashboard-card-note">${churnSummary.note}</span>
    </article>
  `;
  attachExplorerSummaryInfoButtons();
}

function getDidYouKnowFactForAddress(shop) {
  if (state.dashboardFeature?.getDidYouKnowFactForAddress) {
    return state.dashboardFeature.getDidYouKnowFactForAddress(shop);
  }
  scheduleDashboardFeatureLoad();
  return null;
}

function parseBusinessAgeBreakdownRows(rows) {
  if (!Array.isArray(rows) || !rows.length) return [];
  const parsed = [];
  rows.forEach((row) => {
    const cells = row.map((cell) => compactSpace(String(cell || "")));
    const label = cells[0] || "";
    if (!label) return;
    if (/business age/i.test(label)) return;
    const count = parseNumericCell(cells[1]);
    const percent = parsePercentCell(cells[2]);
    if (count === null && percent === null) return;
    parsed.push({
      label,
      value: count !== null ? count : percent,
      count: count !== null ? count : null,
      percent: percent !== null ? percent : null
    });
  });
  return parsed;
}

function extractYearSeries(rows, titleAliases) {
  const normalizedAliases = titleAliases.map((item) => normalizeDashboardLabel(item));
  const normalizedRows = rows.map((row) => row.map((cell) => compactSpace(String(cell || ""))));
  let startIdx = -1;

  for (let i = 0; i < normalizedRows.length; i += 1) {
    const rowText = normalizeDashboardLabel(normalizedRows[i].join(" "));
    if (normalizedAliases.some((alias) => rowText.includes(alias))) {
      startIdx = i + 1;
      break;
    }
  }
  if (startIdx === -1) return [];

  const series = [];
  for (let i = startIdx; i < normalizedRows.length; i += 1) {
    const row = normalizedRows[i];
    const joined = row.join(" ");
    const yearMatch = joined.match(/\b(18|19|20)\d{2}\b/);
    if (!yearMatch) {
      if (series.length) break;
      continue;
    }
    const year = Number(yearMatch[0]);
    let value = null;
    for (let c = row.length - 1; c >= 0; c -= 1) {
      value = parsePercentCell(row[c]);
      if (value !== null) break;
    }
    if (value === null) continue;
    series.push({ year, value });
  }
  return series;
}

function buildYearSeriesSvg(series, color, kind = "line") {
  if (!Array.isArray(series) || series.length < 2) return "";
  const sorted = [...series].sort((a, b) => a.year - b.year);
  const width = 860;
  const height = 180;
  const padL = 34;
  const padR = 12;
  const padT = 12;
  const padB = 24;
  const years = sorted.map((p) => p.year);
  const values = sorted.map((p) => p.value);
  const minYear = Math.min(...years);
  const maxYear = Math.max(...years);
  const minVal = 0;
  const maxVal = Math.max(...values, 1);
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const x = (year) => {
    if (maxYear === minYear) return padL;
    return padL + ((year - minYear) / (maxYear - minYear)) * plotW;
  };
  const y = (value) => padT + (1 - (value - minVal) / (maxVal - minVal || 1)) * plotH;
  const points = sorted.map((p) => `${x(p.year).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  const ticks = sorted
    .filter((_, idx) => idx === 0 || idx === sorted.length - 1 || idx % Math.ceil(sorted.length / 7) === 0)
    .map(
      (p) =>
        `<text class="dashboard-series-axis" x="${x(p.year).toFixed(1)}" y="${height - 6}" text-anchor="middle">${p.year}</text>`
    )
    .join("");

  const content =
    kind === "bar"
      ? sorted
          .map((p) => {
            const xx = x(p.year);
            const yy = y(p.value);
            return `<rect x="${(xx - 4).toFixed(1)}" y="${yy.toFixed(1)}" width="8" height="${(padT + plotH - yy).toFixed(1)}" fill="${color}" rx="2" ry="2"></rect>`;
          })
          .join("")
      : `<polyline fill="none" stroke="${color}" stroke-width="2" points="${points}"></polyline>`;

  return `<svg class="dashboard-series-svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none"><line x1="${padL}" y1="${padT + plotH}" x2="${width - padR}" y2="${padT + plotH}" stroke="rgba(9,30,66,0.25)" stroke-width="1"></line>${content}${ticks}</svg>`;
}

function buildDashboardSectionNarrative(parts) {
  const filtered = parts.filter((part) => part && part !== "—");
  if (!filtered.length) return "";
  return `<p class="dashboard-section-narrative">${filtered.join(" ")}</p>`;
}

function deriveDashboardKpiValuesFromRows(rows) {
  if (!Array.isArray(rows) || !rows.length) return {};
  return {
    businessesCurrentlyTrading:
      findDashboardValueDirectlyBelowExactLabel(rows, ["businesses currently trading"]) ||
      getDashboardMergedHorizontalValue(rows, 4, "B", "E") ||
      "",
    rateChangeSince2018:
      findDashboardValueDirectlyBelowExactLabel(rows, ["rate of business change since 2018"]) ||
      getDashboardMergedHorizontalValue(rows, 4, "F", "H") ||
      "",
    independentBusinesses:
      findDashboardValueDirectlyBelowExactLabel(rows, ["independent businesses"]) ||
      getDashboardCell(rows, 6, "B") ||
      "",
    chains:
      findDashboardValueDirectlyBelowExactLabel(rows, ["chains 10 outlets", "chains 10 outlets"]) ||
      getDashboardCell(rows, 6, "C") ||
      "",
    avgAgeYears:
      findDashboardValueDirectlyBelowExactLabel(rows, ["avg age years"]) ||
      getDashboardCell(rows, 6, "D") ||
      "",
    totalCommercialUnits:
      findDashboardValueDirectlyBelowExactLabel(rows, ["total commercial units"]) ||
      getDashboardMergedHorizontalValue(rows, 10, "B", "F") ||
      "",
    occupiedUnits:
      findDashboardValueDirectlyBelowExactLabel(rows, ["occupied units"]) ||
      getDashboardCell(rows, 12, "B") ||
      "",
    vacantUnits:
      findDashboardValueDirectlyBelowExactLabel(rows, ["vacant units"]) ||
      getDashboardCell(rows, 12, "C") ||
      "",
    occupancyRate:
      findDashboardValueDirectlyBelowExactLabel(rows, ["occupancy rate"]) ||
      getDashboardCell(rows, 12, "D") ||
      "",
    twoUnitMergers:
      findDashboardValueDirectlyBelowExactLabel(rows, ["two unit mergers"]) ||
      getDashboardCell(rows, 12, "E") ||
      "",
    largePurposeBuiltUnits:
      findDashboardValueDirectlyBelowExactLabel(rows, ["large purpose built units", "large purpose built units"]) ||
      getDashboardCell(rows, 12, "F") ||
      "",
    totalBusinessesOperated:
      findDashboardValueDirectlyBelowExactLabel(rows, ["total businesses operated"]) ||
      getDashboardCell(rows, 15, "B") ||
      "",
    avgOccupancyRate:
      findDashboardValueDirectlyBelowExactLabel(rows, ["avg occupancy rate"]) ||
      getDashboardCell(rows, 15, "C") ||
      "",
    avgChains:
      findDashboardValueDirectlyBelowExactLabel(rows, ["avg of chains", "avg of chains"]) ||
      getDashboardCell(rows, 15, "D") ||
      "",
    avgChangePerUnit:
      findDashboardValueDirectlyBelowExactLabel(rows, ["avg change per unit"]) ||
      getDashboardCell(rows, 15, "E") ||
      "",
    historicalRateBusinessChange:
      findDashboardValueDirectlyBelowExactLabel(rows, ["historical rate of business change"]) ||
      getDashboardCell(rows, 15, "F") ||
      ""
  };
}

function pruneMeaningfulDashboardKpis(kpis) {
  const next = {};
  Object.entries(kpis || {}).forEach(([key, value]) => {
    const text = compactSpace(String(value || ""));
    if (!text || text === "—") return;
    next[key] = value;
  });
  return next;
}

function renderDashboardView() {
  if (!refs.dashboardCards) return;
  if (state.dashboardFeature?.renderDashboardView) {
    state.dashboardFeature.renderDashboardView();
    if (state.activeView === "dashboard") {
      scheduleDashboardSupplementalDataLoad();
    }
    return;
  }
  const kpi = state.dashboardKpiValues || {};
  const hasDashboardData =
    Object.keys(kpi).length > 0 ||
    state.dashboardAgeBreakdown.length > 0 ||
    state.occupancyRateSeries.length > 0 ||
    state.observedChurnRanges.length > 0;
  const message = !hasDashboardData
    ? state.dashboardLiveLoading
      ? "Loading dashboard data..."
      : "Dashboard data is not available right now."
    : "Loading dashboard view...";
  refs.dashboardCards.innerHTML = `<div class="dashboard-empty">${message}</div>`;
  ensureDashboardFeatureLoaded()
    .then(() => {
      if (!state.dashboardFeature?.renderDashboardView) return;
      state.dashboardFeature.renderDashboardView();
      if (state.activeView === "dashboard") {
        scheduleDashboardSupplementalDataLoad();
      }
    })
    .catch((err) => {
      console.warn("Dashboard feature unavailable:", err);
    });
}

function render() {
  renderQuickLookup();
  if (!canExpandRowsAtCurrentZoom() && state.expandedRows.size) {
    state.expandedRows.clear();
  }
  const hasBookmarkedRows = state.pinnedRows.length > 0;
  if (refs.bookmarkedOnlyControl) {
    refs.bookmarkedOnlyControl.style.display = hasBookmarkedRows ? "" : "none";
  }
  if (!hasBookmarkedRows && refs.bookmarkedOnlyToggle) {
    refs.bookmarkedOnlyToggle.checked = false;
  }
  const bounds = getSelectedYearBounds();
  if (!bounds) return;
  const ageBounds = getSelectedBusinessAgeBounds();
  const scope = refs.shopScopeFilter.value;
  const isAddressMode = state.searchMode === "address";
  const keywordTerms = isAddressMode ? [] : state.searchTerms;
  const activeSearchTerms = keywordTerms.filter((term) => !isSearchTermMuted(term));
  const mutedSearchTerms = keywordTerms.filter((term) => isSearchTermMuted(term));
  const activeAddressTerms = isAddressMode ? state.addressTerms : [];
  const onlyAddressSearch = activeAddressTerms.length > 0 && activeSearchTerms.length === 0;
  const hasSearchFilters = activeSearchTerms.length > 0 || activeAddressTerms.length > 0;
  const snapshotCount = Array.isArray(state.years) ? state.years.length : 0;
  const startYear = state.minYear || 1847;
  const snapshotCoverageNote = `Note: Data is from ${snapshotCount} snapshots (${startYear}-present), so gaps reflect unsampled years`;

  const showVacant = refs.vacantToggle.checked;

  refs.timeline.innerHTML = "";

  const visible = getVisibleShopsForContext(bounds, ageBounds, scope, activeAddressTerms, activeSearchTerms);
  const showStreetContext = scope === "current";
  if (onlyAddressSearch) {
    if (refs.trendSection) {
      refs.trendSection.style.display = "none";
      refs.trendSection.hidden = true;
    }
    if (refs.trendDetails) refs.trendDetails.open = false;
    state.trendVisibleLast = false;
  } else {
    if (refs.trendSection) refs.trendSection.hidden = false;
    renderTrendChart(bounds, scope, activeAddressTerms);
  }
  if (refs.streetContext) {
    refs.streetContext.hidden = !showStreetContext;
    refs.streetContext.style.display = showStreetContext ? "" : "none";
  }
  if (showStreetContext) {
    const contextShops = sortVisibleShops(
      state.shops.filter((shop) => (scope === "current" ? shop.isCurrentShop : true)),
      state.sortMode
    );
    renderStreetContext(
      contextShops,
      visible,
      bounds,
      ageBounds,
      activeSearchTerms,
      activeAddressTerms
    );
  }

  if (visible.length === 0) {
    refs.timeline.innerHTML = '<div class="no-results">No matching addresses found for the current filters.</div>';
    const baseSummary = hasSearchFilters
      ? onlyAddressSearch
        ? "Showing 0 Businesses Across 0 Addresses"
        : "Showing 0 Matched Businesses Across 0 Addresses (0 Total In View)"
      : "Showing 0 Businesses Across 0 Addresses";
    setMetaSummary(baseSummary, snapshotCoverageNote);
    renderExplorerSummaryCards(0, bounds, snapshotCoverageNote);
    renderAddressPills();
    renderSearchPills();
    return;
  }

  renderAddressPills();
  renderSearchPills();

  const pinnedVisible = sortPinnedVisibleShops(visible);
  const pinnedSet = new Set(pinnedVisible.map((shop) => shop.number));
  const unpinnedVisible = visible.filter((shop) => !pinnedSet.has(shop.number));

  const fragment = document.createDocumentFragment();
  fragment.appendChild(buildTimelineGuide(bounds));
  let renderedRowCount = 0;
  let renderedBusinessCount = 0;
  let renderedMatchedBusinessCount = 0;
  const renderShopRow = (shop) => {
    const row = refs.rowTemplate.content.firstElementChild.cloneNode(true);
    row.dataset.shopNumber = shop.number;
    const label = row.querySelector(".shop-label");
    const track = row.querySelector(".track");
    const detailsClose = row.querySelector(".details-close");
    const detailsMapLink = row.querySelector(".details-map-link");
    const detailsList = row.querySelector(".details-list");
    const detailsFoot = row.querySelector(".details-foot");
    const details = row.querySelector(".details");
    const canExpandRow = canExpandRowsAtCurrentZoom();
    const isExpanded = canExpandRow && state.expandedRows.has(shop.number);
    const isPinned = state.pinnedRows.includes(shop.number);

    if (isExpanded) row.classList.add("expanded");
    if (isPinned) row.classList.add("pinned");
    row.draggable = isPinned;

    const isCurrentVacant = shop.isCurrentShop && shop.currentBusiness.toLowerCase() === "vacant";
    const isNonCurrentInAllScope = scope === "all" && !shop.isCurrentShop;
    const currentClass = isCurrentVacant
      ? "current-vacant"
      : isNonCurrentInAllScope
        ? "current-nonshop"
        : "";
    const vacancyLabel = shop.currentVacancySinceYear
      ? `Vacant since ${shop.currentVacancySinceYear}`
      : "Vacant";
    const currentText = isCurrentVacant
      ? vacancyLabel
      : isNonCurrentInAllScope
        ? "Residential/Demolished"
        : shop.currentBusiness;
    const pinLabel = isPinned ? "Unpin this address from the top" : "Pin this address to the top";
    const canOpenCurrentBusinessMap =
      shop.isCurrentShop &&
      !isNonCurrentInAllScope &&
      !!getCurrentBusinessStreetViewUrl(shop);
    const surveyLightboxContext = !isMobileViewport() ? getSurveyDefaultActiveContext(shop.number) : null;
    const changeCount = getShopChangeCount(shop);
    const changesText = `${changeCount} ${changeCount === 1 ? "Change" : "Changes"}`;
    const rowToggleTitle = canExpandRow
      ? "View a list of all the businesses that have operated at this address"
      : "Zoom in above 65% to open address details";
    label.innerHTML = `<div class="label-top"><span class="label-id row-toggle${canExpandRow ? "" : " is-disabled"}" role="button" tabindex="${canExpandRow ? "0" : "-1"}" aria-disabled="${canExpandRow ? "false" : "true"}" aria-expanded="${isExpanded ? "true" : "false"}" aria-label="Toggle details for address ${shop.number}" title="${rowToggleTitle}"><button class="row-disclosure ${isExpanded ? "is-open" : ""}" type="button" ${canExpandRow ? "" : "disabled"} aria-disabled="${canExpandRow ? "false" : "true"}" aria-expanded="${isExpanded ? "true" : "false"}" aria-label="Toggle details for address ${shop.number}" title="${rowToggleTitle}"><span class="row-disclosure-icon" aria-hidden="true">▸</span></button><span class="label-number">${shop.number}</span> <span class="label-change-count">(${changesText})</span></span><div class="row-actions">${canExpandRow ? `<button class="pin-btn" type="button" aria-pressed="${isPinned}" aria-label="${pinLabel}" title="${pinLabel}"></button>` : ""}</div></div>`;
    const currentSmall = document.createElement("small");
    const isMobileRowToggle = isMobileViewport();
    currentSmall.className = `current-business-toggle ${currentClass}`.trim();
    if (isMobileRowToggle) {
      currentSmall.setAttribute("role", "button");
      currentSmall.setAttribute("tabindex", canExpandRow ? "0" : "-1");
      currentSmall.setAttribute("aria-disabled", canExpandRow ? "false" : "true");
      currentSmall.setAttribute("aria-expanded", isExpanded ? "true" : "false");
      currentSmall.setAttribute("aria-label", `Toggle details for address ${shop.number}`);
      currentSmall.title = rowToggleTitle;
    }
    if (activeSearchTerms.length) {
      currentSmall.innerHTML = highlightQuickLookupText(currentText, activeSearchTerms);
    } else {
      currentSmall.textContent = currentText;
    }
    label.appendChild(currentSmall);

    if (detailsMapLink) {
      if (canOpenCurrentBusinessMap) {
        detailsMapLink.href = getCurrentBusinessStreetViewUrl(shop);
        detailsMapLink.textContent = isMobileViewport() ? "Google Maps" : "Open in Google Maps";
        detailsMapLink.style.display = "";
      } else {
        detailsMapLink.removeAttribute("href");
        detailsMapLink.style.display = "none";
      }
    }

    const pinBtn = label.querySelector(".pin-btn");
    const shareWrap = document.createElement("div");
    shareWrap.className = "details-share-wrap";
    const surveyBtn = document.createElement("button");
    surveyBtn.type = "button";
    surveyBtn.className = "details-map-link details-photo-survey-btn";
    surveyBtn.textContent = "Open in Photo Survey";
    surveyBtn.title = `Open photo survey for address ${shop.number}`;
    surveyBtn.style.display = surveyLightboxContext ? "" : "none";
    const shareBtn = document.createElement("button");
    shareBtn.type = "button";
    shareBtn.className = "share-btn details-share-btn";
    shareBtn.setAttribute("aria-haspopup", "menu");
    shareBtn.setAttribute("aria-expanded", "false");
    shareBtn.title = `Share link to address ${shop.number}`;
    shareBtn.textContent = "Share";
    const shareMenu = document.createElement("div");
    shareMenu.className = "share-menu";
    shareMenu.hidden = true;
    shareMenu.innerHTML = `
      <button type="button" class="share-menu-item" data-share-action="copy">Copy Link</button>
      <button type="button" class="share-menu-item" data-share-action="copy-text">Copy Timeline</button>
      <button type="button" class="share-menu-item" data-share-action="email">Email Link</button>
    `;
    shareWrap.appendChild(shareBtn);
    shareWrap.appendChild(shareMenu);
    if (detailsFoot) {
      if (detailsClose) detailsFoot.appendChild(detailsClose);
      if (detailsMapLink) detailsFoot.appendChild(detailsMapLink);
      if (!isMobileViewport()) detailsFoot.appendChild(surveyBtn);
      detailsFoot.appendChild(shareWrap);
    }
    const rowToggle = label.querySelector(".row-toggle");
    const disclosureBtn = label.querySelector(".row-disclosure");
    const toggleRowDetails = () => {
      if (!canExpandRowsAtCurrentZoom()) return;
      if (state.expandedRows.has(shop.number)) {
        state.expandedRows.delete(shop.number);
      } else {
        state.rowDidYouKnowFactByAddress.delete(String(shop.number));
        state.expandedRows.add(shop.number);
        ensureShopDetailLoaded(shop.number);
      }
      render();
    };

    if (rowToggle) {
      rowToggle.addEventListener("click", (event) => {
        if (event.target.closest(".pin-btn")) return;
        toggleRowDetails();
      });
      rowToggle.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        toggleRowDetails();
      });
    }

    if (isMobileRowToggle) {
      currentSmall.addEventListener("click", () => {
        toggleRowDetails();
      });
      currentSmall.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        toggleRowDetails();
      });
    }

    if (disclosureBtn) {
      disclosureBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        toggleRowDetails();
      });
    }

    if (pinBtn) {
      pinBtn.addEventListener("click", () => {
        if (state.pinnedRows.includes(shop.number)) {
          state.pinnedRows = state.pinnedRows.filter((number) => number !== shop.number);
        } else {
          state.pinnedRows.push(shop.number);
        }
        render();
      });
    }
    shareBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const url = buildAddressDeepLink(shop.number);
      if (!url) return;
      const willOpen = !shareMenu.classList.contains("open");
      closeAllShareMenus();
      shareMenu.classList.toggle("open", willOpen);
      shareMenu.hidden = !willOpen;
      row.classList.toggle("share-open", willOpen);
      shareBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
    shareMenu.addEventListener("click", async (event) => {
      event.stopPropagation();
      const target = event.target.closest(".share-menu-item");
      if (!target) return;
      const action = target.getAttribute("data-share-action");
      const url = buildAddressDeepLink(shop.number);
      if (!url) return;
      if (action === "copy") {
        const ok = await copyTextToClipboard(url);
        showShareToast(ok ? "Link copied" : "Could not copy link");
      } else if (action === "copy-text") {
        const timelineText = await buildAddressTimelineClipboardText(shop.number);
        const ok = await copyTextToClipboard(timelineText);
        showShareToast(ok ? "Timeline copied" : "Could not copy timeline");
      } else if (action === "email") {
        const subject = encodeURIComponent(
          `${shop.number} Stoke Newington Church Street - All the businesses that have operated there`
        );
        const bodyText = `Check out this list of all the businesses that have operated in ${shop.number} Stoke Newington Church Street since the 1840s`;
        const body = encodeURIComponent(`${bodyText}\n\n${url}`);
        window.location.href = `mailto:?subject=${subject}&body=${body}`;
      }
      closeAllShareMenus();
      shareBtn.setAttribute("aria-expanded", "false");
    });
    if (surveyLightboxContext) {
      surveyBtn.addEventListener("click", async () => {
        await openSurveyLightbox(
          surveyLightboxContext.src,
          getSurveyLightboxTitle(
            surveyLightboxContext.shop,
            surveyLightboxContext.year,
            surveyLightboxContext.snapshot
          ),
          `${surveyLightboxContext.shop.number} survey image for ${surveyLightboxContext.year}`,
          surveyBtn,
          { shopNumber: String(surveyLightboxContext.shop.number), year: Number(surveyLightboxContext.year) }
        );
      });
    }
    detailsClose.addEventListener("click", () => {
      state.expandedRows.delete(shop.number);
      render();
    });
    if (isPinned) {
      row.addEventListener("dragstart", (event) => {
        state.draggingPinnedRow = shop.number;
        row.classList.add("dragging");
        if (event.dataTransfer) {
          event.dataTransfer.effectAllowed = "move";
          event.dataTransfer.setData("text/plain", shop.number);
        }
      });
      row.addEventListener("dragend", () => {
        row.classList.remove("dragging");
        state.draggingPinnedRow = null;
      });
      row.addEventListener("dragover", (event) => {
        event.preventDefault();
        if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
      });
      row.addEventListener("drop", (event) => {
        event.preventDefault();
        const dragged =
          (event.dataTransfer && event.dataTransfer.getData("text/plain")) || state.draggingPinnedRow;
        if (!dragged || dragged === shop.number) return;
        if (reorderPinnedRows(dragged, shop.number)) {
          render();
        }
      });
    }

    const detailSegments = [];
    let rowBusinessCount = 0;
    let rowMatchedBusinessCount = 0;
    let rowHasSearchHit = false;

    shop.segments.forEach((segment) => {
      if (segment.kind === "nodata") return;
      if (!showVacant && segment.kind === "vacant") return;
      if (segment.kind === "active" && !segmentMatchesBusinessAge(segment, ageBounds)) return;

      const segmentFromYear = Number(segment.from);
      const segmentToYear = Number(segment.to);
      const isOutsideSelectedPeriod =
        segmentToYear < Number(bounds.minYear) || segmentFromYear > Number(bounds.maxYear);
      detailSegments.push({ segment, isOutsideSelectedPeriod });
    });

    const renderableSegments = getRenderableSegmentsForShop(shop, bounds, ageBounds, showVacant);
    renderableSegments.forEach(({ segment, displayFrom, displayTo }) => {
      if (segment.kind === "active") rowBusinessCount += 1;

      const layout = getLinearSegmentLayout(displayFrom, displayTo, bounds);
      const box = document.createElement("div");
      const matchedTerm = activeSearchTerms.length
        ? getFirstMatchingSearchTerm(segment, activeSearchTerms)
        : "";
      const matchedMutedTerm = mutedSearchTerms.length
        ? getFirstMatchingSearchTerm(segment, mutedSearchTerms)
        : "";

      box.className = `segment ${segment.kind}`;
      box.dataset.baseLeft = String(layout.left);
      box.dataset.baseWidth = String(layout.width);
      box.style.left = `${layout.left}%`;
      box.style.width = `${Math.max(layout.width, 0.35)}%`;
      box.style.backgroundColor = segment.kind === "vacant" ? "" : hslForText(segment.key);
      box.setAttribute(
        "aria-label",
        `Number ${shop.number}, ${segment.from} to ${segment.to}, ${segment.label}`
      );
      if (shouldShowSegmentLabel(segment, layout.width)) {
        box.classList.add("with-label");
        if (activeSearchTerms.length) {
          box.innerHTML = highlightQuickLookupText(segment.label, activeSearchTerms);
        } else {
          box.textContent = segment.label;
        }
        box.title = segment.label;
      }
      if (activeSearchTerms.length) {
        if (!matchedTerm) {
          if (matchedMutedTerm) {
            box.classList.add("search-hit-muted");
            box.style.backgroundColor = getSearchColorForTerm(matchedMutedTerm);
          } else {
            box.classList.add("dimmed");
          }
        } else {
          rowHasSearchHit = true;
          rowMatchedBusinessCount += 1;
          box.classList.add("search-hit");
          box.style.backgroundColor = getSearchColorForTerm(matchedTerm);
          box.style.borderColor = "rgba(255, 255, 255, 0.5)";
        }
      } else if (matchedMutedTerm) {
        box.classList.add("search-hit-muted");
        box.style.backgroundColor = getSearchColorForTerm(matchedMutedTerm);
      }

      attachTooltip(box, segment, shop);
      box.addEventListener("click", () => {
        if (!canExpandRowsAtCurrentZoom()) return;
        if (state.expandedRows.has(shop.number)) {
          state.expandedRows.delete(shop.number);
        } else {
          state.expandedRows.add(shop.number);
        }
        render();
      });
      track.appendChild(box);
    });

    if (detailSegments.length === 0) {
      detailsList.style.removeProperty("--detail-divider-width");
      const emptyItem = document.createElement("div");
      emptyItem.className = "detail-item";
      emptyItem.innerHTML = '<span class="detail-years">-</span><span class="detail-name">No listed entries for current filter</span>';
      detailsList.appendChild(emptyItem);
    } else {
      const detailRows = detailSegments.map((itemData) => ({
        ...itemData,
        yearLabel: formatHistoryYearRange(itemData.segment),
      }));
      const maxRowChars = detailRows.reduce((maxChars, itemData) => {
        const rowChars = `${itemData.yearLabel} ${getDisplayLabelForSegment(itemData.segment)}`.length;
        return Math.max(maxChars, rowChars);
      }, 0);
      const dividerWidthCh = Math.max(16, Math.min(maxRowChars + 2, 72));
      detailsList.style.setProperty("--detail-divider-width", `${dividerWidthCh}ch`);

      let previousDecade = null;
      detailRows.forEach((itemData, index) => {
        const currentDecade = Math.floor(Number(itemData.segment.from) / 10) * 10;
        if (index > 0 && previousDecade !== null && currentDecade !== previousDecade) {
          const decadeDivider = document.createElement("div");
          decadeDivider.className = "detail-decade-divider";
          decadeDivider.setAttribute("aria-hidden", "true");
          detailsList.appendChild(decadeDivider);
        }

        const item = document.createElement("div");
        const years = document.createElement("span");
        const name = document.createElement("span");

        item.className = `detail-item${itemData.isOutsideSelectedPeriod ? " is-context-muted" : ""}`;
        years.className = "detail-years";
        name.className = `detail-name ${itemData.segment.kind === "vacant" ? "vacant" : ""}`;

        years.textContent = itemData.yearLabel;
        if (activeSearchTerms.length) {
          name.innerHTML = renderDetailLabelHtml(getDisplayLabelForSegment(itemData.segment), activeSearchTerms);
        } else {
          name.innerHTML = renderDetailLabelHtml(getDisplayLabelForSegment(itemData.segment), []);
        }
        name.title = getDisplayLabelForSegment(itemData.segment);

        item.appendChild(years);
        item.appendChild(name);
        detailsList.appendChild(item);
        previousDecade = currentDecade;
      });
    }

    const detailsNote = document.createElement("p");
    detailsNote.className = "details-source-note";
    const detailsEmailSubject = encodeURIComponent(
      `Question regarding the history of the shop at ${shop.number} Stoke Newington Church Street`
    );
    detailsNote.innerHTML = `Source note: This list is compiled from ${snapshotCount} snapshots (${startYear}-present) using street directories, historic photos, ongoing documented changes, and occasional community input; gaps reflect unsampled years. <a href="https://stokenewingtonhistory.com/church-st-property-survey" target="_blank" rel="noopener noreferrer">How the survey was compiled</a>. <a href="mailto:historyofstokey@gmail.com?subject=${detailsEmailSubject}">Email me about this list</a>.`;
    detailsList.appendChild(detailsNote);

    if (details) {
      const didYouKnowFact = getDidYouKnowFactForAddress(shop);
      if (didYouKnowFact) {
        if (isMobileViewport()) {
          const didYouKnowMobile = document.createElement("div");
          didYouKnowMobile.className = "details-did-you-know details-did-you-know--mobile";
          const didYouKnowLink = didYouKnowFact.showDashboardLink
            ? '<a class="details-did-you-know-link" href="#dashboard">Explore more interesting statistics about the street</a>'
            : "";
          didYouKnowMobile.innerHTML = `
            <h4 class="details-did-you-know-title section-heading-h3">Did you know?</h4>
            <p class="details-did-you-know-copy">${didYouKnowFact.html}</p>
            ${didYouKnowLink}
          `;
          detailsList.appendChild(didYouKnowMobile);
        } else {
          row.classList.add("has-did-you-know");
          const didYouKnow = document.createElement("aside");
          didYouKnow.className = "details-did-you-know";
          const didYouKnowLink = didYouKnowFact.showDashboardLink
            ? '<a class="details-did-you-know-link" href="#dashboard">Explore more interesting statistics about the street</a>'
            : "";
          didYouKnow.innerHTML = `
            <h4 class="details-did-you-know-title section-heading-h3">Did you know?</h4>
            <p class="details-did-you-know-copy">${didYouKnowFact.html}</p>
            ${didYouKnowLink}
          `;
          details.appendChild(didYouKnow);
        }
      }
    }

    if (activeSearchTerms.length && !rowHasSearchHit) return;
    fragment.appendChild(row);
    renderedRowCount += 1;
    renderedBusinessCount += rowBusinessCount;
    renderedMatchedBusinessCount += rowMatchedBusinessCount;
  };

  pinnedVisible.forEach(renderShopRow);

  if (pinnedVisible.length && unpinnedVisible.length) {
    const divider = document.createElement("div");
    divider.className = "pinned-divider";
    divider.setAttribute("aria-hidden", "true");
    fragment.appendChild(divider);
  }

  unpinnedVisible.forEach(renderShopRow);

  refs.timeline.appendChild(fragment);
  const baseSummary = hasSearchFilters
    ? onlyAddressSearch
      ? `Showing ${renderedBusinessCount} Businesses Across ${renderedRowCount} Addresses`
      : `Showing ${renderedMatchedBusinessCount} Matched Businesses Across ${renderedRowCount} Addresses (${renderedBusinessCount} Total In View)`
    : `Showing ${renderedBusinessCount} Businesses Across ${renderedRowCount} Addresses`;
  setMetaSummary(baseSummary, snapshotCoverageNote);
  renderExplorerSummaryCards(renderedBusinessCount, bounds, snapshotCoverageNote);

  applyTimelineZoom(state.zoomScale);
  applyAddressDeepLinkIfNeeded();
}

function applyLoadedState(summary) {
  const preserveLiveDashboardState =
    state.dashboardLiveLoaded ||
    state.dashboardLiveLoading ||
    state.dashboardRows.length > 0;
  const nextDashboardRows = preserveLiveDashboardState ? state.dashboardRows : [];
  const nextDashboardKpiValues = preserveLiveDashboardState
    ? state.dashboardKpiValues
    : { ...(summary.dashboardKpiValues || {}) };
  const nextDashboardAgeBreakdown = preserveLiveDashboardState
    ? state.dashboardAgeBreakdown
    : Array.isArray(summary.dashboardAgeBreakdown)
      ? summary.dashboardAgeBreakdown
      : [];
  const nextObservedChurnRanges = preserveLiveDashboardState
    ? state.observedChurnRanges
    : Array.isArray(summary.observedChurnRanges)
      ? summary.observedChurnRanges
      : [];
  const nextOccupancyRateSeries = preserveLiveDashboardState
    ? state.occupancyRateSeries
    : Array.isArray(summary.occupancyRateSeries)
      ? summary.occupancyRateSeries
      : [];

  state.shops = summary.shops;
  state.years = summary.years.map((year) => Number(year));
  state.minYear = Number(summary.minYear || state.years[0] || 0);
  state.maxYear = Number(summary.maxYear || state.years[state.years.length - 1] || 0);
  state.currentShopNumbers = new Set((summary.currentShopNumbers || []).map((entry) => normalizeSurveyAddressText(entry)));
  state.dashboardRows = nextDashboardRows;
  state.dashboardKpiValues = nextDashboardKpiValues;
  state.dashboardAgeBreakdown = nextDashboardAgeBreakdown;
  state.observedChurnRanges = nextObservedChurnRanges;
  state.occupancyRateSeries = nextOccupancyRateSeries;
  state.timelineRefinements = Array.isArray(summary.timelineRefinements) ? summary.timelineRefinements : [];
  if (!preserveLiveDashboardState) {
    state.dashboardLiveLoading = false;
    state.dashboardLiveFailed = false;
  }

  updateAddressSetLabels();
  updateSurveyNavLabel();
  state.searchIndexTerms = Array.isArray(summary.searchIndexTerms) ? summary.searchIndexTerms : buildSearchSuggestionIndex(state.shops);
  state.addressIndexTerms = Array.isArray(summary.addressIndexTerms) ? summary.addressIndexTerms : buildAddressSuggestionIndex(state.shops);
  const quickLookupIndexes = buildQuickLookupSuggestionIndexes(state.shops);
  state.quickLookupBusinessIndex = quickLookupIndexes.businesses;
  state.quickLookupCategoryIndex = quickLookupIndexes.categories;
  state.searchCountCache.clear();
  clearDerivedSelectorCaches();
  const activeAges = state.shops.flatMap((shop) =>
    shop.segments.filter((segment) => segment.kind === "active").map((segment) => getSegmentAgeYears(segment))
  );
  const minBusinessAge = activeAges.length ? Math.min(...activeAges) : 1;
  const maxBusinessAge = activeAges.length ? Math.max(...activeAges) : 1;
  state.minBusinessAge = minBusinessAge;
  state.maxBusinessAge = maxBusinessAge;

  const maxIndex = state.years.length - 1;
  state.selectedMinIdx = 0;
  state.selectedMaxIdx = maxIndex;
  state.selectedMinBusinessAge = minBusinessAge;
  state.selectedMaxBusinessAge = maxBusinessAge;
  updateQuickLookupIntro();
  updateYearRangeUi();
  updateBusinessAgeUi();

  const stillVisibleExpanded = new Set();
  state.expandedRows.forEach((number) => {
    if (state.shops.some((shop) => shop.number === number)) stillVisibleExpanded.add(number);
  });
  state.expandedRows = stillVisibleExpanded;
  state.pinnedRows = state.pinnedRows.filter((number) => state.shops.some((shop) => shop.number === number));

  window.timelineDebug = {
    getShop(number) {
      return state.shops.find((shop) => String(shop.number) === String(number));
    },
    async getShopDetail(number) {
      return ensureShopDetailLoaded(number);
    },
    search(text) {
      const q = String(text || "").toLowerCase();
      return state.shops
        .map((shop) => ({
          number: shop.number,
          currentBusiness: shop.currentBusiness,
          isCurrentShop: shop.isCurrentShop,
          matches: getLoadedShopSnapshots(shop)
            .filter((snapshot) => String(snapshot.raw || snapshot.label || "").toLowerCase().includes(q))
        }))
        .filter((row) => row.matches.length > 0);
    },
    currentShopNumbers: [...state.currentShopNumbers],
    years: state.years,
    timelineRefinements: state.timelineRefinements
  };

  updateStickyOffsets();
  renderDashboardView();
  renderSurveyView();
  render();
  if (state.activeView === "survey") {
    ensureSurveyManifestLoaded();
    resetSurveyViewport({ center: true });
  }
}

async function loadLiveExplorerData() {
  const [surveyGvizBody, simplifiedBody, currentShopsBody, timelineRefinementsPayload] = await Promise.all([
    fetchTextCached(GOOGLE_SHEET_SURVEY_GVIZ_URL),
    fetchTextCached(GOOGLE_SHEET_SIMPLIFIED_JSON_URL),
    fetchTextCached(GOOGLE_SHEET_CURRENT_SHOPS_JSON_URL),
    fetchJsonCached(DATA_TIMELINE_REFINEMENTS_URL).catch(() => ({ refinements: [] }))
  ]);

  const surveyRows = parseGvizJsonRows(surveyGvizBody);
  const simplifiedRows = parseGvizJsonRows(simplifiedBody);
  const currentShopsRows = parseGvizJsonRows(currentShopsBody);
  const simplifiedIndex = buildSimplifiedIndex(simplifiedRows);
  const currentShopNumbers = buildCurrentShopNumberSet(currentShopsRows);
  const parsed = parseDatasetFromRows(surveyRows, simplifiedIndex);
  const timelineRefinements = normalizeTimelineRefinements(timelineRefinementsPayload);
  applyTimelineRefinements(parsed, timelineRefinements);
  if (!parsed.shops.length || !parsed.years.length) {
    throw new Error("Live Google Sheet loaded, but no shop/year rows were parsed.");
  }

  const years = parsed.years.map((year) => Number(year));
  const maxYear = Math.max(...years);

  parsed.shops.forEach((shop) => {
    shop.isCurrentShop = currentShopNumbers.has(normalizeSurveyAddressText(shop.number));
    shop.currentBusiness = getCurrentBusinessFromSegments(shop, maxYear);
    shop.currentVacancyYears = getCurrentVacancyYearsFromSegments(shop, maxYear);
    shop.currentVacancySinceYear = getCurrentVacancySinceYearFromSegments(shop, maxYear);
    shop.hasSurveyCoverage = SURVEY_YEARS.some((year) => {
      const snapshot = shop.snapshots.find((entry) => Number(entry.year) === Number(year));
      return !!snapshot && snapshot.kind !== "nodata";
    });
    shop.surveyPhotoCount = SURVEY_YEARS.reduce((count, year) => {
      const snapshot = shop.snapshots.find((entry) => Number(entry.year) === Number(year));
      return count + (snapshot && snapshot.kind === "active" ? 1 : 0);
    }, 0);
  });

  return {
    shops: parsed.shops,
    years,
    minYear: Math.min(...years),
    maxYear,
    currentShopNumbers: [...currentShopNumbers],
    dashboardKpiValues: {},
    dashboardAgeBreakdown: [],
    observedChurnRanges: [],
    occupancyRateSeries: [],
    timelineRefinements,
    searchIndexTerms: buildSearchSuggestionIndex(parsed.shops),
    addressIndexTerms: buildAddressSuggestionIndex(parsed.shops)
  };
}

async function ensureDashboardLiveDataLoaded() {
  if (state.dashboardLiveLoaded || state.dashboardLiveLoading) return;
  state.dashboardLiveLoading = true;
  state.dashboardLiveFailed = false;
  if (state.activeView === "dashboard") {
    renderDashboardView();
  }
  try {
    const dashboardBody = await fetchTextCached(GOOGLE_SHEET_DASHBOARD_JSON_URL);
    state.dashboardRows = parseGvizJsonRows(dashboardBody);
    const liveKpis = pruneMeaningfulDashboardKpis(deriveDashboardKpiValuesFromRows(state.dashboardRows));
    state.dashboardKpiValues = {
      ...state.dashboardKpiValues,
      ...liveKpis
    };
    state.dashboardLiveLoaded = true;
    state.dashboardLiveLoading = false;
    renderDashboardView();
    if (state.activeView === "explorer") render();
  } catch (err) {
    state.dashboardLiveLoading = false;
    state.dashboardLiveFailed = true;
    console.warn("Dashboard live data unavailable:", err);
    if (state.activeView === "dashboard") {
      renderDashboardView();
    }
  }
}

async function ensureDashboardSupplementalDataLoaded() {
  if (state.dashboardSupportLoaded || state.dashboardSupportLoading) return;
  state.dashboardSupportLoading = true;
  state.dashboardSupportFailed = false;
  try {
    const [businessAgeBody, observedChurnBody, occupancyRateBody] = await Promise.all([
      fetchTextCached(`${GOOGLE_SHEET_BUSINESS_AGE_ANALYSIS_JSON_URL}&range=${encodeURIComponent("C36:E45")}`),
      fetchTextCached(`${GOOGLE_SHEET_OBSERVED_CHURN_JSON_URL}&range=${encodeURIComponent("B266:Q267")}`),
      fetchTextCached(`${GOOGLE_SHEET_OCCUPANCY_RATE_JSON_URL}&range=${encodeURIComponent("B1:ZZ4")}`)
    ]);
    state.dashboardAgeBreakdown = parseBusinessAgeBreakdownRows(parseGvizJsonRows(businessAgeBody).slice(1));
    state.observedChurnRanges = parseObservedChurnRows(parseGvizJsonRows(observedChurnBody));
    state.occupancyRateSeries = parseOccupancyRateRows(parseGvizJsonRows(occupancyRateBody));
    state.dashboardSupportLoaded = true;
    state.dashboardSupportLoading = false;
    if (state.activeView === "dashboard") renderDashboardView();
    if (state.activeView === "explorer") render();
  } catch (err) {
    state.dashboardSupportLoading = false;
    state.dashboardSupportFailed = true;
    console.warn("Dashboard supporting data unavailable:", err);
  }
}

function scheduleDashboardSupplementalDataLoad() {
  if (
    typeof window === "undefined" ||
    state.dashboardSupportLoaded ||
    state.dashboardSupportLoading ||
    !refs.dashboardCards
  ) {
    return;
  }
  const chartCard = refs.dashboardCards.querySelector(".dashboard-chart-card");
  if (!chartCard) return;

  if (state.dashboardSupportObserver) {
    state.dashboardSupportObserver.disconnect();
    state.dashboardSupportObserver = null;
  }

  if (!("IntersectionObserver" in window)) {
    if (window.requestIdleCallback) {
      window.requestIdleCallback(() => ensureDashboardSupplementalDataLoaded(), { timeout: 1500 });
    } else {
      window.setTimeout(() => ensureDashboardSupplementalDataLoaded(), 900);
    }
    return;
  }

  state.dashboardSupportObserver = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    if (state.dashboardSupportObserver) {
      state.dashboardSupportObserver.disconnect();
      state.dashboardSupportObserver = null;
    }
    ensureDashboardSupplementalDataLoaded();
  }, { rootMargin: "200px 0px" });
  state.dashboardSupportObserver.observe(chartCard);
}

async function loadData() {
  if (refs.meta) refs.meta.textContent = "Loading data...";
  applyLoadedState(await loadLiveExplorerData());
  console.info("Loaded live timeline data from Google Sheets.");
  schedulePageHeaderStripLoad();
  scheduleDashboardFeatureLoad();
}

function attachEvents() {
  if (refs.lookupSearchInput) {
    refs.lookupSearchInput.addEventListener("input", () => {
      applyQuickLookupQuery(refs.lookupSearchInput.value);
      renderQuickLookupSuggestions(refs.lookupSearchInput.value);
    });
    refs.lookupSearchInput.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        if (!refs.lookupSuggestions.classList.contains("open")) {
          renderQuickLookupSuggestions(refs.lookupSearchInput.value);
        }
        const options = refs.lookupSuggestions.querySelectorAll(".search-suggestion");
        if (!options.length) return;
        const direction = event.key === "ArrowDown" ? 1 : -1;
        const nextIndex =
          state.lookupSuggestionActiveIndex === -1
            ? direction > 0
              ? 0
              : options.length - 1
            : (state.lookupSuggestionActiveIndex + direction + options.length) % options.length;
        setActiveQuickLookupSuggestion(nextIndex);
        return;
      }
      if (event.key === "Enter") {
        if (
          refs.lookupSuggestions.classList.contains("open") &&
          state.lookupSuggestionActiveIndex >= 0
        ) {
          event.preventDefault();
          const activeSuggestion = refs.lookupSuggestions.querySelector(
            `.search-suggestion:nth-child(${state.lookupSuggestionActiveIndex + 1})`
          );
          if (activeSuggestion) {
            applyQuickLookupQuery(activeSuggestion.dataset.term || "");
            clearQuickLookupSuggestions();
            return;
          }
        }
        applyQuickLookupQuery(refs.lookupSearchInput.value);
        clearQuickLookupSuggestions();
        return;
      }
      if (event.key === "Escape") {
        clearQuickLookupSuggestions();
      }
    });
    refs.lookupSearchInput.addEventListener("focus", () => {
      renderQuickLookupSuggestions(refs.lookupSearchInput.value);
    });
    refs.lookupSearchInput.addEventListener("blur", () => {
      window.setTimeout(clearQuickLookupSuggestions, 120);
    });
  }
  document.querySelectorAll(".lookup-example-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const query = button.getAttribute("data-query") || "";
      applyQuickLookupQuery(query);
      clearQuickLookupSuggestions();
      if (refs.lookupSearchInput) refs.lookupSearchInput.focus();
    });
  });
  if (refs.lookupResetBtn) {
    const handleLookupResetPress = (event) => {
      event.preventDefault();
      resetQuickLookup();
    };
    refs.lookupResetBtn.addEventListener("pointerdown", handleLookupResetPress);
    refs.lookupResetBtn.addEventListener("touchstart", handleLookupResetPress, { passive: false });
    refs.lookupResetBtn.addEventListener("click", resetQuickLookup);
  }
  if (refs.lookupCurrentOnlyToggle) {
    refs.lookupCurrentOnlyToggle.addEventListener("change", () => {
      clearQuickLookupSuggestions();
      renderQuickLookup();
      if (refs.lookupSearchInput && document.activeElement === refs.lookupSearchInput) {
        renderQuickLookupSuggestions(refs.lookupSearchInput.value);
      }
    });
  }
  if (refs.lookupResults) {
    refs.lookupResults.addEventListener("click", async (event) => {
      const shareBtn = event.target.closest(".lookup-share-btn");
      if (shareBtn) {
        event.stopPropagation();
        const shareWrap = shareBtn.closest(".details-share-wrap");
        const shareMenu = shareWrap ? shareWrap.querySelector(".share-menu") : null;
        const card = shareBtn.closest(".lookup-result-card");
        const number = shareBtn.getAttribute("data-share-number") || "";
        const url = buildQuickLookupDeepLink(number);
        if (!shareMenu || !card || !url) return;
        const willOpen = !shareMenu.classList.contains("open");
        closeAllShareMenus();
        shareMenu.classList.toggle("open", willOpen);
        shareMenu.hidden = !willOpen;
        card.classList.toggle("share-open", willOpen);
        shareBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
        return;
      }

      const shareItem = event.target.closest(".lookup-result-card .share-menu-item");
      if (!shareItem) return;
      event.stopPropagation();
      const action = shareItem.getAttribute("data-share-action");
      const number = shareItem.getAttribute("data-share-number") || "";
      const url = buildQuickLookupDeepLink(number);
      if (!url) return;
      if (action === "copy") {
        const ok = await copyTextToClipboard(url);
        showShareToast(ok ? "Link copied" : "Could not copy link");
      } else if (action === "copy-text") {
        const timelineText = await buildAddressTimelineClipboardText(number);
        const ok = await copyTextToClipboard(timelineText);
        showShareToast(ok ? "Timeline copied" : "Could not copy timeline");
      } else if (action === "email") {
        const subject = encodeURIComponent(
          `${number} Stoke Newington Church Street - All the businesses that have operated there`
        );
        const bodyText = `Check out this list of all the businesses that have operated in ${number} Stoke Newington Church Street since the 1840s`;
        const body = encodeURIComponent(`${bodyText}\n\n${url}`);
        window.location.href = `mailto:?subject=${subject}&body=${body}`;
      }
      closeAllShareMenus();
      const shareBtnForItem = shareItem.closest(".details-share-wrap")?.querySelector(".lookup-share-btn");
      if (shareBtnForItem) shareBtnForItem.setAttribute("aria-expanded", "false");
    });
  }
  if (refs.addressTextInput) {
    refs.addressTextInput.addEventListener("input", () => {
      queueRenderAddressSuggestions(refs.addressTextInput.value);
    });
    refs.addressTextInput.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        if (!refs.addressSuggestions.classList.contains("open")) {
          renderAddressSuggestions(refs.addressTextInput.value);
        }
        const options = refs.addressSuggestions.querySelectorAll(".search-suggestion");
        if (!options.length) return;
        const direction = event.key === "ArrowDown" ? 1 : -1;
        const nextIndex =
          state.addressSuggestionActiveIndex === -1
            ? direction > 0
              ? 0
              : options.length - 1
            : (state.addressSuggestionActiveIndex + direction + options.length) % options.length;
        setActiveAddressSuggestion(nextIndex);
        return;
      }

      if (event.key === "Enter" || event.key === ",") {
        if (
          event.key === "Enter" &&
          refs.addressSuggestions.classList.contains("open") &&
          state.addressSuggestionActiveIndex >= 0
        ) {
          event.preventDefault();
          const activeSuggestion = refs.addressSuggestions.querySelector(
            `.search-suggestion:nth-child(${state.addressSuggestionActiveIndex + 1})`
          );
          if (activeSuggestion) {
            selectAddressSuggestionTerm(activeSuggestion.dataset.term || "");
            return;
          }
        }
        event.preventDefault();
        addAddressTerms(refs.addressTextInput.value);
        refs.addressTextInput.value = "";
        clearAddressSuggestions();
        return;
      }
      if (event.key === "Backspace" && !refs.addressTextInput.value && state.addressTerms.length) {
        state.addressTerms.pop();
        renderAddressPills();
        render();
      }
    });
    refs.addressTextInput.addEventListener("blur", () => {
      window.setTimeout(clearAddressSuggestions, 120);
    });
    refs.addressTextInput.addEventListener("focus", () => {
      renderAddressSuggestions(refs.addressTextInput.value);
    });
  }

  refs.searchTextInput.addEventListener("input", () => {
    queueRenderSuggestions(refs.searchTextInput.value);
  });
  refs.searchTextInput.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!refs.searchSuggestions.classList.contains("open")) {
        renderSuggestions(refs.searchTextInput.value);
      }
      const options = refs.searchSuggestions.querySelectorAll(".search-suggestion");
      if (!options.length) return;
      const direction = event.key === "ArrowDown" ? 1 : -1;
      const nextIndex =
        state.searchSuggestionActiveIndex === -1
          ? direction > 0
            ? 0
            : options.length - 1
          : (state.searchSuggestionActiveIndex + direction + options.length) % options.length;
      setActiveSuggestion(nextIndex);
      return;
    }

    if (event.key === "Enter" || event.key === ",") {
      if (
        event.key === "Enter" &&
        refs.searchSuggestions.classList.contains("open") &&
        state.searchSuggestionActiveIndex >= 0
      ) {
        event.preventDefault();
        const activeSuggestion = refs.searchSuggestions.querySelector(
          `.search-suggestion:nth-child(${state.searchSuggestionActiveIndex + 1})`
        );
        if (activeSuggestion) {
          selectSuggestionTerm(activeSuggestion.dataset.term || "");
          return;
        }
      }
      event.preventDefault();
      addSearchTerms(refs.searchTextInput.value);
      refs.searchTextInput.value = "";
      clearSuggestions();
      return;
    }
    if (event.key === "Backspace" && !refs.searchTextInput.value && state.searchTerms.length) {
      const removed = state.searchTerms.pop();
      const removedSignature = getSearchSignature(removed);
      if (removedSignature) state.mutedSearchSignatures.delete(removedSignature);
      if (resetStoryPresetIfNoSearchPills()) return;
      renderSearchPills();
      render();
    }
  });
  refs.searchTextInput.addEventListener("blur", () => {
    window.setTimeout(clearSuggestions, 120);
  });
  refs.searchTextInput.addEventListener("focus", () => {
    renderSuggestions(refs.searchTextInput.value);
  });
  if (refs.addressClearBtn) refs.addressClearBtn.addEventListener("click", clearAddressFilters);
  refs.searchClearBtn.addEventListener("click", clearSearchFilters);
  if (refs.storyPresetSelect) {
    refs.storyPresetSelect.addEventListener("change", () => {
      applyStoryPreset(refs.storyPresetSelect.value);
    });
  }
  if (refs.storyPresetResetBtn) {
    refs.storyPresetResetBtn.addEventListener("click", () => {
      applyDefaultFilterState();
      renderSearchPills();
      render();
    });
  }
  if (refs.searchModeToggle) {
    refs.searchModeToggle.addEventListener("click", (event) => {
      const button = event.target.closest(".theme-segment-btn");
      if (!button) return;
      const nextMode = button.getAttribute("data-search-mode");
      if (nextMode !== "keyword" && nextMode !== "address") return;
      if (state.searchMode === nextMode) return;
      applySearchMode(nextMode, { clearInactive: true });
      render();
      if (nextMode === "address" && refs.addressTextInput) refs.addressTextInput.focus();
      if (nextMode === "keyword" && refs.searchTextInput) refs.searchTextInput.focus();
    });
  }
  if (refs.trendScaleToggle) {
    refs.trendScaleToggle.addEventListener("click", (event) => {
      const target = event.target instanceof HTMLElement ? event.target.closest(".trend-scale-btn") : null;
      if (!target) return;
      const nextMode = target.getAttribute("data-mode") === "year" ? "year" : "snapshot";
      if (state.trendScaleMode === nextMode) return;
      state.trendScaleMode = nextMode;
      render();
    });
  }
  refs.shopScopeFilter.addEventListener("change", render);
  if (refs.currentStatusFilter) refs.currentStatusFilter.addEventListener("change", render);
  if (refs.changeIntensityFilter) refs.changeIntensityFilter.addEventListener("change", render);
  refs.sortSelect.addEventListener("change", () => {
    state.sortMode = refs.sortSelect.value;
    clearDerivedSelectorCaches();
    if (refs.sortSelectMobile && refs.sortSelectMobile.value !== state.sortMode) {
      refs.sortSelectMobile.value = state.sortMode;
    }
    render();
  });
  if (refs.sortSelectMobile) {
    refs.sortSelectMobile.addEventListener("change", () => {
      state.sortMode = refs.sortSelectMobile.value;
      clearDerivedSelectorCaches();
      if (refs.sortSelect && refs.sortSelect.value !== state.sortMode) {
        refs.sortSelect.value = state.sortMode;
      }
      render();
    });
  }

  refs.yearMinRange.addEventListener("input", () => {
    state.selectedMinIdx = Number(refs.yearMinRange.value);
    if (state.selectedMinIdx > state.selectedMaxIdx) {
      state.selectedMaxIdx = state.selectedMinIdx;
    }
    updateYearRangeUi();
    render();
  });

  refs.yearMaxRange.addEventListener("input", () => {
    state.selectedMaxIdx = Number(refs.yearMaxRange.value);
    if (state.selectedMaxIdx < state.selectedMinIdx) {
      state.selectedMinIdx = state.selectedMaxIdx;
    }
    updateYearRangeUi();
    render();
  });

  refs.yearRangeResetBtn.addEventListener("click", resetYearRangeToDefault);
  refs.ageRangeResetBtn.addEventListener("click", resetBusinessAgeToDefault);

  refs.ageMinRange.addEventListener("input", () => {
    state.selectedMinBusinessAge = Number(refs.ageMinRange.value);
    if (state.selectedMinBusinessAge > state.selectedMaxBusinessAge) {
      state.selectedMaxBusinessAge = state.selectedMinBusinessAge;
    }
    updateBusinessAgeUi();
    render();
  });

  refs.ageMaxRange.addEventListener("input", () => {
    state.selectedMaxBusinessAge = Number(refs.ageMaxRange.value);
    if (state.selectedMaxBusinessAge < state.selectedMinBusinessAge) {
      state.selectedMinBusinessAge = state.selectedMaxBusinessAge;
    }
    updateBusinessAgeUi();
    render();
  });

  refs.vacantToggle.addEventListener("change", render);
  if (refs.bookmarkedOnlyToggle) refs.bookmarkedOnlyToggle.addEventListener("change", render);

  window.addEventListener("resize", () => {
    updateStickyOffsets();
    applyTimelineZoom(state.zoomScale);
    const currentlyCollapsed = refs.appShell
      ? refs.appShell.classList.contains("is-sidebar-collapsed")
      : false;
    applySidePanelCollapsed(currentlyCollapsed);
    updateMobileBackToTopVisibility();
    applyMobileHeaderImageVariant();
    positionSurveyLightboxTimelinePanel();
    if (state.activeView === "survey") {
      renderSurveyView();
    }
  });
  window.addEventListener(
    "scroll",
    () => {
      closeAllShareMenus();
      resetKpiInfoButtons();
      hideTooltip();
      updateMobileBackToTopVisibility();
    },
    { passive: true }
  );
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".share-btn, .share-menu")) {
      closeAllShareMenus();
      document.querySelectorAll(".share-btn[aria-expanded='true']").forEach((btn) => {
        btn.setAttribute("aria-expanded", "false");
      });
    }
    if (!event.target.closest(".kpi-info-btn")) {
      resetKpiInfoButtons();
      hideTooltip();
    }
  });
  if (refs.kpiInfoModalCloseBtn) {
    refs.kpiInfoModalCloseBtn.addEventListener("click", () => {
      resetKpiInfoButtons();
      closeKpiInfoModal();
    });
  }
  if (refs.kpiInfoModalBackdrop) {
    refs.kpiInfoModalBackdrop.addEventListener("click", () => {
      resetKpiInfoButtons();
      closeKpiInfoModal();
    });
  }
  window.addEventListener("hashchange", () => {
    const targetView = getTopViewFromLocation();
    if (targetView && targetView !== state.activeView) {
      setActiveTopView(targetView);
      updateStickyOffsets();
      updateMobileBackToTopVisibility();
    }
    const address = getAddressDeepLinkFromLocation();
    if (address) {
      state.pendingDeepLinkAddress = address;
      if (state.activeView === "explorer") render();
    }
  });
  refs.trendDetails.addEventListener("toggle", updateTrendToggleLabel);
  if (refs.trendToggleState && refs.trendDetails) {
    refs.trendToggleState.addEventListener("click", () => {
      refs.trendDetails.open = !refs.trendDetails.open;
      updateTrendToggleLabel();
    });
  }
  if (refs.streetContextDetails) {
    refs.streetContextDetails.addEventListener("toggle", updateStreetContextToggleLabel);
  }
  if (refs.streetContextToggleState && refs.streetContextDetails) {
    refs.streetContextToggleState.addEventListener("click", () => {
      refs.streetContextDetails.open = !refs.streetContextDetails.open;
      updateStreetContextToggleLabel();
    });
  }
  if (refs.explorerSummaryDetails) {
    refs.explorerSummaryDetails.addEventListener("toggle", () => {
      if (!refs.explorerSummaryToggleState) return;
      refs.explorerSummaryToggleState.classList.toggle("is-open", refs.explorerSummaryDetails.open);
      refs.explorerSummaryToggleState.setAttribute(
        "aria-expanded",
        refs.explorerSummaryDetails.open ? "true" : "false"
      );
    });
  }
  if (refs.explorerSummaryToggleState && refs.explorerSummaryDetails) {
    refs.explorerSummaryToggleState.addEventListener("click", () => {
      refs.explorerSummaryDetails.open = !refs.explorerSummaryDetails.open;
      refs.explorerSummaryToggleState.classList.toggle("is-open", refs.explorerSummaryDetails.open);
      refs.explorerSummaryToggleState.setAttribute(
        "aria-expanded",
        refs.explorerSummaryDetails.open ? "true" : "false"
      );
    });
  }
  refs.zoomSlider.addEventListener("input", () => {
    const sliderValue = Number(refs.zoomSlider.value);
    applyZoomPercent(sliderValue);
  });
  if (refs.themeToggleGroup) {
    refs.themeToggleGroup.addEventListener("click", (event) => {
      const button = event.target.closest(".theme-segment-btn");
      if (!button) return;
      const nextTheme = button.getAttribute("data-theme");
      if (nextTheme !== "light" && nextTheme !== "dark") return;
      applyTheme(nextTheme);
    });
  }
  if (refs.sidePanelToggle) {
    refs.sidePanelToggle.addEventListener("click", () => {
      const currentlyCollapsed = refs.appShell
        ? refs.appShell.classList.contains("is-sidebar-collapsed")
        : false;
      applySidePanelCollapsed(!currentlyCollapsed);
    });
  }
  if (refs.mobileBackToTop) {
    refs.mobileBackToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  if (refs.surveyDesktopBackToTop) {
    refs.surveyDesktopBackToTop.addEventListener("click", () => {
      if (refs.surveyViewport && state.activeView === "survey" && state.surveyMode === "timeline" && !isMobileViewport()) {
        refs.surveyViewport.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  if (refs.openAllRowsInlineBtn) refs.openAllRowsInlineBtn.addEventListener("click", openAllVisibleRows);
  if (refs.closeAllRowsInlineBtn) refs.closeAllRowsInlineBtn.addEventListener("click", closeAllRows);
  if (refs.mobileOpenAllRowsBtn) refs.mobileOpenAllRowsBtn.addEventListener("click", openAllVisibleRows);
  if (refs.mobileCloseAllRowsBtn) {
    refs.mobileCloseAllRowsBtn.addEventListener("click", () => {
      if (state.activeView === "survey" && isMobileViewport()) {
        closeAllSurveyMobileRows();
        return;
      }
      closeAllRows();
    });
  }
  if (refs.navLookupBtn) {
    refs.navLookupBtn.addEventListener("click", () => {
      setActiveTopView("lookup", { syncHash: true });
      updateStickyOffsets();
      updateMobileBackToTopVisibility();
    });
  }
  if (refs.navExplorerBtn) {
    refs.navExplorerBtn.addEventListener("click", () => {
      setActiveTopView("explorer", { syncHash: true });
      updateStickyOffsets();
      updateMobileBackToTopVisibility();
    });
  }
  if (refs.navDashboardBtn) {
    refs.navDashboardBtn.addEventListener("click", () => {
      setActiveTopView("dashboard", { syncHash: true });
      updateStickyOffsets();
      updateMobileBackToTopVisibility();
    });
  }
  if (refs.navSurveyBtn) {
    refs.navSurveyBtn.addEventListener("click", () => {
      setActiveTopView("survey", { syncHash: true });
      renderSurveyView();
      resetSurveyViewport({ center: true });
      scheduleHydrateVisibleSurveyImages();
      scheduleSurveyIdlePreload();
      updateStickyOffsets();
      updateMobileBackToTopVisibility();
    });
  }
  if (refs.navDocumentBtn) {
    refs.navDocumentBtn.addEventListener("click", () => {
      setActiveTopView("book", { syncHash: true });
      updateStickyOffsets();
      updateMobileBackToTopVisibility();
    });
  }
  if (refs.navAboutBtn) {
    refs.navAboutBtn.addEventListener("click", () => {
      setActiveTopView("about", { syncHash: true });
      updateStickyOffsets();
      updateMobileBackToTopVisibility();
    });
  }
  if (refs.navMoreBtn) {
    refs.navMoreBtn.addEventListener("click", () => {
      const nextOpen = refs.navMoreBtn.getAttribute("aria-expanded") !== "true";
      setMobileMoreMenuOpen(nextOpen);
    });
  }
  if (refs.mobileNavOpenBtn) {
    refs.mobileNavOpenBtn.addEventListener("click", () => {
      setMobileMoreMenuOpen(true);
    });
  }
  document.addEventListener("click", (event) => {
    if (!refs.navMoreBtn || !refs.navMorePanel || refs.navMorePanel.hidden) return;
    const target = event.target;
    if (target instanceof Node && refs.topNav && refs.topNav.contains(target)) return;
    if (target instanceof Node && refs.mobileNavOpenBtn && refs.mobileNavOpenBtn.contains(target)) return;
    setMobileMoreMenuOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMobileMoreMenuOpen(false);
    if (event.key === "Escape" && refs.kpiInfoModal && !refs.kpiInfoModal.hidden) {
      resetKpiInfoButtons();
      closeKpiInfoModal();
    }
  });
  if (typeof window !== "undefined") {
    window.addEventListener("resize", () => {
      if (window.innerWidth > 560) setMobileMoreMenuOpen(false);
    });
  }
  if (refs.surveyStreetModeBtn) {
    refs.surveyStreetModeBtn.addEventListener("click", () => {
      const wasStreet = state.surveyMode === "street";
      state.surveyMode = "street";
      renderSurveyView();
      if (!wasStreet && typeof window !== "undefined") {
        window.requestAnimationFrame(() => {
          resetSurveyViewport({ center: true });
        });
      }
    });
  }
  if (refs.surveyTimelineModeBtn) {
    refs.surveyTimelineModeBtn.addEventListener("click", () => {
      state.surveyMode = "timeline";
      renderSurveyView();
    });
  }
  if (refs.surveyAnnualModeBtn) {
    refs.surveyAnnualModeBtn.addEventListener("click", () => {
      state.surveyMode = "annual";
      renderSurveyView();
    });
  }
  if (refs.surveyMobileAddressModeBtn) {
    refs.surveyMobileAddressModeBtn.addEventListener("click", () => {
      state.surveyMobileMode = "address";
      renderSurveyView();
    });
  }
  if (refs.surveyMobileYearModeBtn) {
    refs.surveyMobileYearModeBtn.addEventListener("click", () => {
      state.surveyMobileMode = "year";
      renderSurveyView();
    });
  }
  if (refs.surveyAnnualYearSelect) {
    refs.surveyAnnualYearSelect.addEventListener("change", () => {
      state.surveyAnnualYear = Number(refs.surveyAnnualYearSelect.value || 0);
      if (state.surveyMode === "annual") renderSurveyView();
    });
  }
  if (refs.surveyAnnualCurrentToggle) {
    refs.surveyAnnualCurrentToggle.addEventListener("change", () => {
      state.surveyAnnualDimNonCurrent = !!refs.surveyAnnualCurrentToggle.checked;
      if (state.surveyMode === "annual") renderSurveyView();
    });
  }
  if (refs.surveyTimelineSortSelect) {
    refs.surveyTimelineSortSelect.addEventListener("change", () => {
      state.surveyTimelineSort = refs.surveyTimelineSortSelect.value || "odd-first";
      if (state.surveyMode === "timeline") renderSurveyView();
    });
  }
  if (refs.surveyChangeFilterSelect) {
    refs.surveyChangeFilterSelect.addEventListener("change", () => {
      state.surveyChangeFilter = refs.surveyChangeFilterSelect.value || "all";
      renderSurveyView();
    });
  }
  if (refs.surveyZoomOverviewBtn) {
    refs.surveyZoomOverviewBtn.addEventListener("click", () => {
      setSurveyZoomPercent(0);
      renderSurveyView();
    });
  }
  if (refs.surveyZoomInspectBtn) {
    refs.surveyZoomInspectBtn.addEventListener("click", () => {
      setSurveyZoomPercent(1);
      renderSurveyView();
    });
  }
  if (refs.surveyResetViewBtn) {
    refs.surveyResetViewBtn.addEventListener("click", () => {
      state.surveyZoomLevelIndex = 1;
      state.surveyZoomPercent = SURVEY_ZOOM_LEVELS[1].percent;
      resetSurveyViewport({ center: true });
      renderSurveyView();
    });
  }
  const attachSurveyPanButton = (button, dx, dy) => {
    if (!button) return;
    button.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      if (button.setPointerCapture) {
        try {
          button.setPointerCapture(event.pointerId);
        } catch (_error) {}
      }
      startSurveyPanHold(dx, dy, event.pointerId);
    });
    const stop = (event) => {
      if (event && button.releasePointerCapture) {
        try {
          button.releasePointerCapture(event.pointerId);
        } catch (_error) {}
      }
      stopSurveyPanHold();
    };
    button.addEventListener("pointerup", stop);
    button.addEventListener("pointercancel", stop);
    button.addEventListener("lostpointercapture", stop);
    button.addEventListener("pointerleave", (event) => {
      if ((event.buttons || 0) === 0) stop(event);
    });
    button.addEventListener("click", (event) => {
      event.preventDefault();
    });
  };
  attachSurveyPanButton(refs.surveyPanUpBtn, 0, -180);
  attachSurveyPanButton(refs.surveyPanLeftBtn, -180, 0);
  attachSurveyPanButton(refs.surveyPanRightBtn, 180, 0);
  attachSurveyPanButton(refs.surveyPanDownBtn, 0, 180);
  if (refs.surveyLightboxCloseBtn) {
    refs.surveyLightboxCloseBtn.addEventListener("click", closeSurveyLightbox);
  }
  if (refs.surveyLightboxTimelineBtn) {
    refs.surveyLightboxTimelineBtn.addEventListener("click", openSurveyLightboxTimeline);
  }
  if (refs.surveyLightboxPrevBtn) {
    refs.surveyLightboxPrevBtn.addEventListener("click", () => stepSurveyLightbox(-1));
  }
  if (refs.surveyLightboxNextBtn) {
    refs.surveyLightboxNextBtn.addEventListener("click", () => stepSurveyLightbox(1));
  }
  if (refs.surveyLightboxImage) {
    refs.surveyLightboxImage.addEventListener("load", () => {
      positionSurveyLightboxTimelinePanel();
    });
  }
  if (refs.surveyLightboxAddressInput) {
    refs.surveyLightboxAddressInput.addEventListener("change", () => {
      jumpSurveyLightboxAddress(refs.surveyLightboxAddressInput.value);
    });
    refs.surveyLightboxAddressInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        jumpSurveyLightboxAddress(refs.surveyLightboxAddressInput.value);
      }
    });
    refs.surveyLightboxAddressInput.addEventListener("input", () => {
      refs.surveyLightboxAddressInput.setCustomValidity("");
      renderSurveyLightboxAddressSuggestions(refs.surveyLightboxAddressInput.value);
    });
    refs.surveyLightboxAddressInput.addEventListener("focus", () => {
      const value = compactSpace(refs.surveyLightboxAddressInput.value || "");
      if (value) {
        renderSurveyLightboxAddressSuggestions(value);
      } else if (refs.surveyLightboxAddressSuggestions) {
        refs.surveyLightboxAddressSuggestions.hidden = true;
      }
    });
    refs.surveyLightboxAddressInput.addEventListener("blur", () => {
      window.setTimeout(() => {
        if (refs.surveyLightboxAddressSuggestions) refs.surveyLightboxAddressSuggestions.hidden = true;
      }, 120);
    });
  }
  if (refs.surveyLightboxAddressSuggestions) {
    refs.surveyLightboxAddressSuggestions.addEventListener("click", (event) => {
      const option = event.target instanceof HTMLElement ? event.target.closest(".survey-lightbox-address-option") : null;
      if (!option || !refs.surveyLightboxAddressInput) return;
      const address = option.getAttribute("data-address") || "";
      refs.surveyLightboxAddressInput.value = address;
      refs.surveyLightboxAddressSuggestions.hidden = true;
      jumpSurveyLightboxAddress(address);
    });
  }
  if (refs.surveyLightboxBackdrop) {
    refs.surveyLightboxBackdrop.addEventListener("click", closeSurveyLightbox);
  }
  if (refs.surveyLightbox) {
    refs.surveyLightbox.addEventListener("click", (event) => {
      if (event.target === refs.surveyLightbox) closeSurveyLightbox();
    });
  }
  if (refs.surveyViewport) {
    refs.surveyViewport.addEventListener("keydown", (event) => {
      if (state.activeView !== "survey") return;
      const step = event.shiftKey ? 320 : 180;
      if (event.key === "ArrowUp") {
        event.preventDefault();
        panSurveyViewport(0, -step);
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        panSurveyViewport(0, step);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        panSurveyViewport(-step, 0);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        panSurveyViewport(step, 0);
      }
    });
    refs.surveyViewport.addEventListener(
      "scroll",
      () => {
        clearSurveyIdlePreload();
        scheduleHydrateVisibleSurveyImages();
        updateSurveyMinimapViewport();
        scheduleSurveyIdlePreload();
        updateMobileBackToTopVisibility();
      },
      { passive: true }
    );
    refs.surveyViewport.addEventListener("pointerdown", (event) => {
      if (event.target.closest(".survey-thumb, .survey-address-label, .survey-timeline-address")) return;
      clearSurveyIdlePreload();
      event.preventDefault();
      if (refs.surveyViewport.setPointerCapture) {
        try {
          refs.surveyViewport.setPointerCapture(event.pointerId);
        } catch (_error) {}
      }
      state.surveyDrag = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        scrollLeft: refs.surveyViewport.scrollLeft,
        scrollTop: refs.surveyViewport.scrollTop,
        activated: false
      };
    });
    refs.surveyViewport.addEventListener("pointermove", (event) => {
      if (!state.surveyDrag) return;
      if (event.buttons === 0) {
        state.surveyDrag = null;
        refs.surveyViewport.classList.remove("is-dragging");
        scheduleSurveyIdlePreload();
        return;
      }
      const dx = event.clientX - state.surveyDrag.startX;
      const dy = event.clientY - state.surveyDrag.startY;
      if (!state.surveyDrag.activated) {
        const threshold = 8;
        if (Math.abs(dx) < threshold && Math.abs(dy) < threshold) return;
        state.surveyDrag.activated = true;
        refs.surveyViewport.classList.add("is-dragging");
        if (document.activeElement instanceof HTMLElement) {
          document.activeElement.blur();
        }
      }
      event.preventDefault();
      refs.surveyViewport.scrollLeft = state.surveyDrag.scrollLeft - dx;
      refs.surveyViewport.scrollTop = state.surveyDrag.scrollTop - dy;
      scheduleHydrateVisibleSurveyImages();
      updateSurveyMinimapViewport();
    });
    const clearSurveyDrag = (event) => {
      if (event && refs.surveyViewport.releasePointerCapture && state.surveyDrag?.pointerId === event.pointerId) {
        try {
          refs.surveyViewport.releasePointerCapture(event.pointerId);
        } catch (_error) {}
      }
      state.surveyDrag = null;
      refs.surveyViewport.classList.remove("is-dragging");
      scheduleSurveyIdlePreload();
    };
    refs.surveyViewport.addEventListener("pointerup", clearSurveyDrag);
    refs.surveyViewport.addEventListener("pointerleave", clearSurveyDrag);
    refs.surveyViewport.addEventListener("pointercancel", clearSurveyDrag);
    refs.surveyViewport.addEventListener("lostpointercapture", clearSurveyDrag);
    window.addEventListener("pointerup", clearSurveyDrag);
    window.addEventListener("blur", () => {
      state.surveyDrag = null;
      refs.surveyViewport.classList.remove("is-dragging");
    });
  }
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && refs.surveyLightbox && !refs.surveyLightbox.hidden) {
      event.preventDefault();
      closeSurveyLightbox();
      return;
    }
    if (refs.surveyLightbox && !refs.surveyLightbox.hidden) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepSurveyLightbox(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stepSurveyLightbox(1);
      }
    }
  });
  window.addEventListener("blur", stopSurveyPanHold);
  window.addEventListener("pointerup", stopSurveyPanHold);
  if (refs.surveyMinimapToggle) {
    refs.surveyMinimapToggle.addEventListener("click", () => {
      state.surveyMinimapCollapsed = !state.surveyMinimapCollapsed;
      updateSurveyMinimapVisibility();
      updateSurveyMinimapViewport();
    });
  }
  if (refs.surveyOpenNavigatorBtn) {
    refs.surveyOpenNavigatorBtn.addEventListener("click", () => {
      state.surveyMinimapCollapsed = false;
      updateSurveyMinimapVisibility();
      updateSurveyMinimapViewport();
    });
  }
  if (refs.surveyMinimapHeader && refs.surveyMinimap) {
    refs.surveyMinimapHeader.addEventListener("pointerdown", (event) => {
      const target = event.target instanceof HTMLElement ? event.target : null;
      if (!target || target.closest("button")) return;
      const rect = refs.surveyMinimap.getBoundingClientRect();
      state.surveyMinimapDrag = {
        active: true,
        mode: "panel",
        pointerId: event.pointerId,
        offsetX: event.clientX - rect.left,
        offsetY: event.clientY - rect.top
      };
      if (refs.surveyMinimapHeader.setPointerCapture) {
        try {
          refs.surveyMinimapHeader.setPointerCapture(event.pointerId);
        } catch (_error) {}
      }
      event.preventDefault();
      event.stopPropagation();
    });
    const clearPanelDrag = (event) => {
      if (
        event &&
        refs.surveyMinimapHeader.releasePointerCapture &&
        state.surveyMinimapDrag?.mode === "panel" &&
        state.surveyMinimapDrag.pointerId === event.pointerId
      ) {
        try {
          refs.surveyMinimapHeader.releasePointerCapture(event.pointerId);
        } catch (_error) {}
      }
      if (state.surveyMinimapDrag?.mode === "panel") {
        state.surveyMinimapDrag = null;
      }
    };
    refs.surveyMinimapHeader.addEventListener("pointermove", (event) => {
      if (!state.surveyMinimapDrag || state.surveyMinimapDrag.mode !== "panel" || !refs.surveyMinimap) return;
      const stageRect = refs.surveyView?.getBoundingClientRect();
      const panelRect = refs.surveyMinimap.getBoundingClientRect();
      const nextLeft = stageRect
        ? Math.max(
            8,
            Math.min(stageRect.width - panelRect.width - 8, event.clientX - stageRect.left - state.surveyMinimapDrag.offsetX)
          )
        : event.clientX - state.surveyMinimapDrag.offsetX;
      const nextTop = stageRect
        ? Math.max(
            8,
            Math.min(stageRect.height - panelRect.height - 8, event.clientY - stageRect.top - state.surveyMinimapDrag.offsetY)
          )
        : event.clientY - state.surveyMinimapDrag.offsetY;
      state.surveyMinimapPosition = { left: nextLeft, top: nextTop };
      refs.surveyMinimap.style.left = `${nextLeft}px`;
      refs.surveyMinimap.style.top = `${nextTop}px`;
      refs.surveyMinimap.style.right = "auto";
      event.preventDefault();
    });
    refs.surveyMinimapHeader.addEventListener("pointerup", clearPanelDrag);
    refs.surveyMinimapHeader.addEventListener("pointercancel", clearPanelDrag);
    refs.surveyMinimapHeader.addEventListener("lostpointercapture", clearPanelDrag);
  }
  if (refs.surveyMinimapCanvas) {
    const startMinimapDrag = (event) => {
      event.stopPropagation();
      if (refs.surveyMinimapCanvas.setPointerCapture) {
        refs.surveyMinimapCanvas.setPointerCapture(event.pointerId);
      }
      const viewportTarget =
        refs.surveyMinimapViewportRect &&
        (event.target === refs.surveyMinimapViewportRect || refs.surveyMinimapViewportRect.contains(event.target));
      if (viewportTarget && refs.surveyMinimapViewportRect) {
        const viewportRect = refs.surveyMinimapViewportRect.getBoundingClientRect();
        state.surveyMinimapDrag = {
          active: true,
          mode: "viewport",
          offsetX: event.clientX - viewportRect.left,
          offsetY: event.clientY - viewportRect.top
        };
      } else {
        state.surveyMinimapDrag = { active: true, mode: "jump" };
        navigateSurveyViewportFromMinimap(event.clientX, event.clientY);
      }
      event.preventDefault();
    };
    refs.surveyMinimapCanvas.addEventListener("pointerdown", startMinimapDrag);
    refs.surveyMinimapCanvas.addEventListener("pointermove", (event) => {
      if (!state.surveyMinimapDrag || !state.surveyMinimapDrag.active) return;
      event.stopPropagation();
      if (state.surveyMinimapDrag.mode === "viewport") {
        const canvasRect = refs.surveyMinimapCanvas.getBoundingClientRect();
        const viewportWidth = refs.surveyMinimapViewportRect?.offsetWidth || 0;
        const viewportHeight = refs.surveyMinimapViewportRect?.offsetHeight || 0;
        const mapLeft = Math.max(
          0,
          Math.min(canvasRect.width - viewportWidth, event.clientX - canvasRect.left - state.surveyMinimapDrag.offsetX)
        );
        const mapTop = Math.max(
          0,
          Math.min(canvasRect.height - viewportHeight, event.clientY - canvasRect.top - state.surveyMinimapDrag.offsetY)
        );
        setSurveyViewportFromMinimapBox(mapLeft, mapTop);
      } else {
        navigateSurveyViewportFromMinimap(event.clientX, event.clientY);
      }
      event.preventDefault();
    });
    const clearMinimapDrag = (event) => {
      if (event && refs.surveyMinimapCanvas.releasePointerCapture) {
        try {
          refs.surveyMinimapCanvas.releasePointerCapture(event.pointerId);
        } catch (_error) {}
      }
      state.surveyMinimapDrag = null;
    };
    refs.surveyMinimapCanvas.addEventListener("pointerup", clearMinimapDrag);
    refs.surveyMinimapCanvas.addEventListener("pointerleave", clearMinimapDrag);
    refs.surveyMinimapCanvas.addEventListener("pointercancel", clearMinimapDrag);
  }
}

attachEvents();
loadThemePreference();
loadSidePanelPreference();
const initialTopView = getTopViewFromLocation() || "lookup";
setActiveTopView(initialTopView, { syncHash: true });
state.quickLookupQuery = getQuickLookupQueryFromLocation() || "";
if (refs.lookupSearchInput && state.quickLookupQuery) {
  refs.lookupSearchInput.value = state.quickLookupQuery;
}
syncQuickLookupUiVisibility(state.quickLookupQuery, 0);
window.requestAnimationFrame(() => {
  syncQuickLookupUiVisibility(state.quickLookupQuery, 0);
  if (!compactSpace(refs.lookupSearchInput?.value || "")) {
    renderQuickLookup();
  }
});
state.pendingDeepLinkAddress = getAddressDeepLinkFromLocation() || null;
applySearchMode("keyword", { clearInactive: false });
updateStickyOffsets();
updateMobileBackToTopVisibility();
applyMobileHeaderImageVariant(true);
applyZoomPercent(Number(refs.zoomSlider.value || 100));
updateStreetContextToggleLabel();
console.info("Timeline app build:", APP_BUILD);
loadData().catch((err) => {
  if (refs.meta) refs.meta.textContent = `Error: ${err.message}`;
  if (refs.lookupMeta) refs.lookupMeta.textContent = `Error: ${err.message}`;
});
