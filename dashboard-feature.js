export function createDashboardFeature(ctx) {
  const {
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
    hideTooltip
  } = ctx;

  function formatKpiNumericValue(rawValue) {
    const raw = compactSpace(String(rawValue || ""));
    if (!raw) return "—";
    const percentValue = parsePercentCell(raw);
    if (percentValue !== null && /%/.test(raw)) {
      return `${percentValue}%`;
    }
    const numericValue = parseNumericCell(raw);
    if (numericValue === null) return "—";
    return Number.isInteger(numericValue) ? String(numericValue) : String(numericValue);
  }

  function getObservedChurnMethodologyHtml() {
    return [
      "<strong>What this measures</strong>",
      "This KPI shows the observed share of shop units that changed occupier at least once during the analysed periods.",
      "<strong>How it is calculated</strong>",
      "The rate is based on historical snapshots taken at intervals of about 8 to 11 years. For each interval, a unit is counted if it changed occupier at least once between the two snapshots.",
      "<strong>What it does not capture</strong>",
      "If a unit changed occupier more than once within the same interval, those additional changes are not counted here. That means this is a minimum observed churn rate, and the underlying level of change was likely somewhat higher."
    ]
      .map((line) => `<div class="tooltip-paragraph">${line}</div>`)
      .join("");
  }

  function getSnapshotYearsMethodologyHtml() {
    const snapshotYears = Array.isArray(state.years) ? state.years.join(", ") : "";
    return [
      "<strong>What this measures</strong>",
      "This KPI counts how many source snapshots fall within the selected time period.",
      "<strong>How the data was compiled</strong>",
      "The project began by manually copying the contents of 24 street directories into a spreadsheet. The snapshots are not annual throughout the whole timeline because directories were not available for every year and there was no need to capture every year to reveal long-term change.",
      "<strong>How it has developed</strong>",
      "The dataset has been updated over time as shops closed, reopened, or changed. Since 2015, the street has been updated every year.",
      "<strong>Snapshot years used</strong>",
      snapshotYears || "Snapshot years are loaded from the source data."
    ]
      .map((line) => `<div class="tooltip-paragraph">${line}</div>`)
      .join("");
  }

  function getLargePurposeBuiltUnitsMethodologyHtml() {
    return [
      "<strong>What this measures</strong>",
      "This KPI counts the street's large purpose-built commercial units.",
      "<strong>What is included</strong>",
      "Including 3 purpose-built pubs (The Red Lion, The Rose and Crown, The Clarence Tavern), the other two being Nando's and Wholefoods, both built in the 2000s as large commercial units."
    ]
      .map((line) => `<div class="tooltip-paragraph">${line}</div>`)
      .join("");
  }

  function getAverageChainsMethodologyHtml() {
    return [
      "<strong>What this measures</strong>",
      "This KPI shows the average percentage of shops that were chains at any given point since 1951.",
      "<strong>How the average was calculated</strong>",
      "For each point in time since 1951, the project looked at what percentage of shops were chains, using the definition of a chain as a business with 10 or more outlets. The KPI is the average of those percentages over time.",
      "<strong>Why it starts in 1951</strong>",
      "The first known chain branch appeared in 1951 (Maynards, Gift Shop at no. 93). Including earlier years, when no chains existed, would skew the average and understate how chain presence developed after chains first appeared on the street."
    ]
      .map((line) => `<div class="tooltip-paragraph">${line}</div>`)
      .join("");
  }

  function getAverageChangesPerShopMethodologyHtml() {
    return [
      "<strong>What this measures</strong>",
      "This KPI shows the average number of business changes per shop since 1847.",
      "<strong>How it was calculated</strong>",
      "The value was derived by analysing how many times every shop on the street has changed since 1847 and then calculating the average across all shop units."
    ]
      .map((line) => `<div class="tooltip-paragraph">${line}</div>`)
      .join("");
  }

  function showInfoTooltipForElement(element, html) {
    if (!element) return;
    const rect = element.getBoundingClientRect();
    showTooltip(html, rect.left + rect.width / 2, rect.bottom);
  }

  function shouldUseKpiInfoModal() {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(max-width: 760px), (hover: none), (pointer: coarse)").matches;
  }

  function getKpiInfoTitleForButton(button) {
    if (!button) return "More Information";
    const label = button.closest(".dashboard-card")?.querySelector(".dashboard-card-label");
    const text = compactSpace(label?.textContent || "");
    return text || "More Information";
  }

  function resetKpiInfoButtons() {
    document.querySelectorAll(".kpi-info-btn").forEach((button) => {
      button.dataset.tooltipPinned = "false";
      button.setAttribute("aria-expanded", "false");
    });
  }

  function openKpiInfoModal(button, html) {
    if (!refs.kpiInfoModal || !refs.kpiInfoModalTitle || !refs.kpiInfoModalBody) return;
    refs.kpiInfoModalTitle.textContent = getKpiInfoTitleForButton(button);
    refs.kpiInfoModalBody.innerHTML = html;
    refs.kpiInfoModal.hidden = false;
    refs.kpiInfoModal.setAttribute("aria-hidden", "false");
    state.kpiInfoModalReturnFocus = button || null;
    if (refs.kpiInfoModalCloseBtn) refs.kpiInfoModalCloseBtn.focus();
  }

  function attachExplorerSummaryInfoButtons() {
    document.querySelectorAll(".kpi-info-btn").forEach((button) => {
      const html =
        button.dataset.tooltipKind === "observed-churn"
          ? getObservedChurnMethodologyHtml()
          : button.dataset.tooltipKind === "snapshot-years"
            ? getSnapshotYearsMethodologyHtml()
            : button.dataset.tooltipKind === "large-purpose-built-units"
              ? getLargePurposeBuiltUnitsMethodologyHtml()
              : button.dataset.tooltipKind === "average-chains"
                ? getAverageChainsMethodologyHtml()
                : button.dataset.tooltipKind === "average-changes-per-shop"
                  ? getAverageChangesPerShopMethodologyHtml()
                  : "";
      if (!html) return;

      if (shouldUseKpiInfoModal()) {
        button.addEventListener("click", (event) => {
          event.preventDefault();
          event.stopPropagation();
          resetKpiInfoButtons();
          button.dataset.tooltipPinned = "true";
          button.setAttribute("aria-expanded", "true");
          hideTooltip();
          openKpiInfoModal(button, html);
        });
        return;
      }

      button.addEventListener("mouseenter", () => {
        button.dataset.tooltipPinned = "false";
        showInfoTooltipForElement(button, html);
      });
      button.addEventListener("mousemove", () => {
        if (button.dataset.tooltipPinned === "true") return;
        showInfoTooltipForElement(button, html);
      });
      button.addEventListener("mouseleave", () => {
        if (button.dataset.tooltipPinned === "true") return;
        hideTooltip();
      });
      button.addEventListener("focus", () => {
        button.dataset.tooltipPinned = "false";
        showInfoTooltipForElement(button, html);
      });
      button.addEventListener("blur", () => {
        if (button.dataset.tooltipPinned === "true") return;
        hideTooltip();
      });
      button.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        const isPinned = button.dataset.tooltipPinned === "true";
        document.querySelectorAll(".kpi-info-btn").forEach((otherButton) => {
          otherButton.dataset.tooltipPinned = "false";
          otherButton.setAttribute("aria-expanded", "false");
        });
        if (isPinned) {
          hideTooltip();
          return;
        }
        button.dataset.tooltipPinned = "true";
        button.setAttribute("aria-expanded", "true");
        showInfoTooltipForElement(button, html);
      });
    });
  }

  function buildDidYouKnowFacts() {
    const kpi = state.dashboardKpiValues || {};
    const v = (key) => formatKpiNumericValue(kpi[key]);
    const facts = [];
    const addFact = (html, values = []) => {
      if (!html) return;
      const allValid = values.every((value) => value && value !== "—");
      if (!allValid) return;
      facts.push({ html, showDashboardLink: true });
    };

    const rateSince2018 = v("rateChangeSince2018");
    const longTermRate = v("historicalRateBusinessChange");
    const occupancyRate = v("occupancyRate");
    const totalShops = v("totalCommercialUnits");
    const occupiedShops = v("occupiedUnits");
    const vacantShops = v("vacantUnits");
    const averageAgeYears = v("avgAgeYears");
    const avgChangesPerShop = v("avgChangePerUnit");
    const totalBusinessesOperated = v("totalBusinessesOperated");
    const businessesTradingNow = v("businessesCurrentlyTrading");

    addFact(`Since 2018, <strong>${rateSince2018}</strong> of businesses on Stoke Newington Church Street have changed. The long-term business change rate is <strong>${longTermRate}</strong> (average over 8-11 year periods since 1890), which suggests that roughly half the businesses on the street change every decade.`, [rateSince2018, longTermRate]);
    addFact(`<strong>${occupancyRate}</strong> of shops on Stoke Newington Church Street are currently occupied, with <strong>${occupiedShops}</strong> occupied out of <strong>${totalShops}</strong> shops.`, [occupancyRate, occupiedShops, totalShops]);
    addFact(`<strong>${vacantShops}</strong> shops on Stoke Newington Church Street are currently vacant, out of <strong>${totalShops}</strong> shops in total.`, [vacantShops, totalShops]);
    addFact(`The average age of current businesses on Stoke Newington Church Street is <strong>${averageAgeYears}</strong> years.`, [averageAgeYears]);
    addFact(`Since 1847, each shop has changed business <strong>${avgChangesPerShop}</strong> times on average.`, [avgChangesPerShop]);
    addFact(`<strong>${totalBusinessesOperated}</strong> businesses have traded on Stoke Newington Church Street since 1847.`, [totalBusinessesOperated]);
    addFact(`There are <strong>${businessesTradingNow}</strong> businesses currently trading on Stoke Newington Church Street, across <strong>${occupiedShops}</strong> occupied shops.`, [businessesTradingNow, occupiedShops]);

    return facts;
  }

  function shopHasConfectionerHistory(shop) {
    if (!shop || !Array.isArray(shop.segments)) return false;
    return shop.segments.some((segment) => {
      if (!segment || segment.kind !== "active") return false;
      const text = normalizeSearchTerm(`${segment.label || ""} ${segment.key || ""}`);
      return text.includes("confectioner");
    });
  }

  function buildAddressSpecificDidYouKnowFacts(shop) {
    const facts = [];
    const number = String(shop && shop.number ? shop.number : "");
    if (number === "103") {
      facts.push({
        showDashboardLink: false,
        html: "No. 103 Stoke Newington Church Street is one of only <strong>two</strong> shops that have never changed business type (the other is No. 100, a chemist since the 1860s). No. 103 has continuously been a wine shop since the 1880s, although ownership and trading names changed over time. Across the street, many shops change hands while keeping the same trade, often because existing fixtures and fittings allow immediate reuse."
      });
    }
    if (number === "46") {
      facts.push({
        showDashboardLink: false,
        html: "No. 46 (KAC Builders Merchants) is the shop that has changed the fewest number of times, with just <strong>one</strong> change. Before that, it was John Weeden's oil shop. By comparison, No. 15 has changed <strong>18</strong> times to date. KAC is also one of the street's longest-running businesses (opened in 1951), having passed through different owners while retaining continuity."
      });
    }
    return facts;
  }

  function buildConfectionerDidYouKnowFacts(shop) {
    if (!shopHasConfectionerHistory(shop)) return [];
    return [{
      showDashboardLink: false,
      html: "There have been <strong>61</strong> different confectioners in Stoke Newington Church Street since the 1840s, accounting for <strong>3.3%</strong> of the <strong>1,844</strong> businesses recorded over that period. In 1937, there were <strong>15</strong> confectioners on the street. Over time, confectioners often merged with newsagents, tobacconists, and stationers, which were once separate shop types, into what became the off-licence or post office model. Rising awareness of sugar and dental health may also have contributed to the decline of dedicated confectionery shops, alongside other factors."
    }];
  }

  function buildGeneralNarrativeDidYouKnowFacts() {
    return [{
      showDashboardLink: false,
      html: "Some businesses have relocated within Stoke Newington Church Street, often due to rent changes or a need for different premises. Examples include Fenn Edwin (22 to 37), Olive Loves Alfie (84 to 111), G K Locksmiths (45 to 50), Early Bird (86 to 3), Kitchen Provisions (134 to 92), Search & Rescue (121 to 129), John Pollock (178 to 163), and Route 73 Kids (88 to 86 to 92)."
    }];
  }

  function getDidYouKnowFactForAddress(shop) {
    const key = String(shop && shop.number ? shop.number : "");
    if (!key) return null;
    if (state.rowDidYouKnowFactByAddress.has(key)) return state.rowDidYouKnowFactByAddress.get(key);
    const addressSpecificFacts = buildAddressSpecificDidYouKnowFacts(shop);
    if (addressSpecificFacts.length) {
      const picked = addressSpecificFacts[Math.floor(Math.random() * addressSpecificFacts.length)];
      state.rowDidYouKnowFactByAddress.set(key, picked);
      return picked;
    }
    const confectionerFacts = buildConfectionerDidYouKnowFacts(shop);
    if (confectionerFacts.length) {
      const picked = confectionerFacts[Math.floor(Math.random() * confectionerFacts.length)];
      state.rowDidYouKnowFactByAddress.set(key, picked);
      return picked;
    }
    const facts = [...buildGeneralNarrativeDidYouKnowFacts(), ...buildDidYouKnowFacts()];
    if (!facts.length) return null;
    const picked = facts[Math.floor(Math.random() * facts.length)];
    state.rowDidYouKnowFactByAddress.set(key, picked);
    return picked;
  }

  function buildBusinessAgeHistogram(data, color) {
    if (!Array.isArray(data) || data.length < 2) return "";
    const points = data
      .map((item) => ({
        label: item.label,
        value: item.count !== null ? item.count : item.value
      }))
      .filter((item) => item.value !== null && item.value !== undefined);
    if (points.length < 2) return "";
    const max = Math.max(...points.map((p) => Number(p.value) || 0), 1);
    const yMax = Math.max(5, Math.ceil(max / 5) * 5);
    const axisTicks = [0, yMax / 3, (2 * yMax) / 3, yMax].map((v) => Math.round(v));
    const uniqueTicks = [...new Set(axisTicks)];
    return `<div class="dashboard-histogram"><div class="dashboard-histogram-y">${uniqueTicks.map((tick) => `<div class="dashboard-histogram-y-tick"><span>${tick}</span><i></i></div>`).reverse().join("")}</div><div class="dashboard-histogram-bars">${points.map((item) => { const h = Math.max(2, Math.round((Number(item.value) / yMax) * 100)); return `<div class="dashboard-histogram-item"><div class="dashboard-histogram-bar-wrap"><div class="dashboard-histogram-bar" style="height:${h}%;background:${color};"><span class="dashboard-histogram-value">${item.value}</span></div></div><div class="dashboard-histogram-label">${escapeHtml(item.label)}</div></div>`; }).join("")}</div></div>`;
  }

  function buildSimpleBarChart(data, color) {
    if (!Array.isArray(data) || data.length < 2) return "";
    const max = Math.max(...data.map((d) => d.value), 1);
    return `<div class="dashboard-mini-bars">${data.map((item) => { const height = Math.max(6, Math.round((item.value / max) * 80)); return `<div class="dashboard-mini-bar-item"><div class="dashboard-mini-bar" style="height:${height}px;background:${color};"></div><div class="dashboard-mini-bar-label">${escapeHtml(item.label)}</div><div class="dashboard-mini-bar-value">${item.value}%</div></div>`; }).join("")}</div>`;
  }

  function renderDashboardView() {
    if (!refs.dashboardCards) return;
    const kpi = state.dashboardKpiValues || {};
    const hasDashboardData = Object.keys(kpi).length > 0 || state.dashboardAgeBreakdown.length > 0 || state.occupancyRateSeries.length > 0 || state.observedChurnRanges.length > 0;
    if (!hasDashboardData) {
      const message = state.dashboardLiveLoading ? "Loading dashboard data..." : "Dashboard data is not available right now.";
      refs.dashboardCards.innerHTML = `<div class="dashboard-empty">${message}</div>`;
      return;
    }
    const metricData = { entries: [], index: new Map() };
    const changeCardsMarkup = renderMappedCards([
      ["Business Change Since 2018", ["rate of business change since 2018"], kpi.rateChangeSince2018 || "—", true, "of businesses have changed since 2018"],
      ["Average Churn Rate", ["historical rate of business change"], kpi.historicalRateBusinessChange || "—", true, "is the long-term business change rate (avg. over 8-11 year periods since 1890)", "observed-churn"],
      ["Average Changes per Shop", ["avg change per unit"], kpi.avgChangePerUnit || "—", true, "is the average number of business changes per shop", "average-changes-per-shop"]
    ], metricData, { mode: "label" });
    const occupancyCardsMarkup = renderMappedCards([
      ["Total Shop Units", ["total commercial units"], kpi.totalCommercialUnits || "—", true, "shops are on the street"],
      ["Occupied Units", ["occupied units"], kpi.occupiedUnits || "—", true, "shops are occupied"],
      ["Vacant Units", ["vacant units"], kpi.vacantUnits || "—", true, "shops are vacant"],
      ["Occupancy Rate", ["occupancy rate"], kpi.occupancyRate || "—", true, "of shops are occupied"],
      ["Average Occupancy Rate", ["avg occupancy rate"], kpi.avgOccupancyRate || "—", true, "is the average occupancy rate since 1847"]
    ], metricData, { mode: "label" });
    const mixCardsMarkup = renderMappedCards([
      ["Independent Businesses", ["independent businesses"], kpi.independentBusinesses || "—", true, "are independent businesses"],
      ["Chain Businesses (10+ Outlets)", ["chains"], kpi.chains || "—", true, "are chain businesses (10+ outlets)"],
      ["Average Chain Share", ["avg of chains"], kpi.avgChains || "—", true, "is the average share of chain businesses over time", "average-chains"],
      ["Merged Two-Shop Premises", ["two unit mergers"], kpi.twoUnitMergers || "—", true, "merged two-shop premises"],
      ["Large Purpose-Built Units", ["large purpose built units"], kpi.largePurposeBuiltUnits || "—", true, "large purpose-built units", "large-purpose-built-units"]
    ], metricData, { mode: "label" });
    const scaleCardsMarkup = renderMappedCards([
      ["Businesses Trading Now", ["businesses currently trading"], kpi.businessesCurrentlyTrading || "—", true, "businesses are trading now"],
      ["Businesses Since 1847", ["total businesses operated"], kpi.totalBusinessesOperated || "—", true, "businesses have operated in the street since 1847"],
      ["Average Business Age (Years)", ["avg age years"], kpi.avgAgeYears || "—", true, "years is the average age of current businesses"]
    ], metricData, { mode: "label" });
    const ageBreakdown = state.dashboardAgeBreakdown || [];
    const ageHistogramMarkup = buildBusinessAgeHistogram(ageBreakdown, "#4a7dde") || '<div class="dashboard-empty-inline">No age breakdown found.</div>';
    const ageMiniBarsMarkup = buildSimpleBarChart(ageBreakdown.map((item) => ({ label: item.label, value: item.percent !== null ? Math.round(item.percent) : item.count || item.value || 0 })).filter((item) => Number.isFinite(item.value) && item.value > 0), "#4a7dde") || '<div class="dashboard-empty-inline">No age breakdown found.</div>';
    const occupancyNarrative = buildDashboardSectionNarrative([`There are <strong>${formatKpiNumericValue(kpi.totalCommercialUnits)}</strong> shop units on the street.`, `<strong>${formatKpiNumericValue(kpi.occupiedUnits)}</strong> are occupied and <strong>${formatKpiNumericValue(kpi.vacantUnits)}</strong> are vacant, which means the current occupancy rate is <strong>${formatKpiNumericValue(kpi.occupancyRate)}</strong>.`, `Across the full timeline, the average occupancy rate has been <strong>${formatKpiNumericValue(kpi.avgOccupancyRate)}</strong>.`]);
    const churnNarrative = buildDashboardSectionNarrative([`Since 2018, <strong>${formatKpiNumericValue(kpi.rateChangeSince2018)}</strong> of businesses have changed.`, `Across the longer historical record, the average churn rate is <strong>${formatKpiNumericValue(kpi.historicalRateBusinessChange)}</strong>.`, `On average, each shop unit has changed business <strong>${formatKpiNumericValue(kpi.avgChangePerUnit)}</strong> times since 1847.`]);
    const mixNarrative = buildDashboardSectionNarrative([`<strong>${formatKpiNumericValue(kpi.independentBusinesses)}</strong> of current businesses are independent, while <strong>${formatKpiNumericValue(kpi.chains)}</strong> are chains with 10 or more outlets.`, `Over time, chain businesses have averaged <strong>${formatKpiNumericValue(kpi.avgChains)}</strong> of the street.`, `The built form has also shifted, with <strong>${formatKpiNumericValue(kpi.twoUnitMergers)}</strong> merged two-shop premises and <strong>${formatKpiNumericValue(kpi.largePurposeBuiltUnits)}</strong> large purpose-built commercial units.`]);
    const tenureNarrative = buildDashboardSectionNarrative([`<strong>${formatKpiNumericValue(kpi.businessesCurrentlyTrading)}</strong> businesses are trading on the street now.`, `Since 1847, the street has hosted <strong>${formatKpiNumericValue(kpi.totalBusinessesOperated)}</strong> businesses in total.`, `The average current business has been trading for <strong>${formatKpiNumericValue(kpi.avgAgeYears)}</strong> years.`]);
    refs.dashboardCards.innerHTML = `<section class="dashboard-section"><div class="dashboard-kpi-group"><div class="dashboard-kpi-group-header"><h2 class="dashboard-kpi-group-title section-heading-h2">Occupancy & Stock</h2></div>${occupancyNarrative}<div class="dashboard-cards dashboard-cards-five dashboard-cards-compact dashboard-cards-section">${occupancyCardsMarkup}</div></div><div class="dashboard-kpi-group"><div class="dashboard-kpi-group-header"><h2 class="dashboard-kpi-group-title section-heading-h2">Change & Churn</h2></div>${churnNarrative}<div class="dashboard-cards dashboard-cards-three dashboard-cards-compact dashboard-cards-section">${changeCardsMarkup}</div></div><div class="dashboard-kpi-group"><div class="dashboard-kpi-group-header"><h2 class="dashboard-kpi-group-title section-heading-h2">Business Mix & Structure</h2></div>${mixNarrative}<div class="dashboard-cards dashboard-cards-five dashboard-cards-compact dashboard-cards-section">${mixCardsMarkup}</div></div><div class="dashboard-kpi-group"><div class="dashboard-kpi-group-header"><h2 class="dashboard-kpi-group-title section-heading-h2">Scale & Tenure</h2></div>${tenureNarrative}<div class="dashboard-cards dashboard-cards-three dashboard-cards-compact dashboard-cards-section">${scaleCardsMarkup}</div></div><div class="dashboard-chart-grid dashboard-chart-grid-single"><article class="dashboard-chart-card"><h2 class="dashboard-chart-title section-heading-h2">Age Of Businesses Currently Trading (Years)</h2><p class="dashboard-chart-note">Shows whether the current street is dominated by newer arrivals or longer-standing businesses.</p><div class="dashboard-chart-desktop">${ageHistogramMarkup}</div><div class="dashboard-chart-mobile">${ageMiniBarsMarkup}</div></article></div></section>`;
    attachExplorerSummaryInfoButtons();
  }

  return {
    attachExplorerSummaryInfoButtons,
    getDidYouKnowFactForAddress,
    renderDashboardView
  };
}
