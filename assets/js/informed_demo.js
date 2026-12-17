// Interactive demo for "Informed Forecasting" (PLOS ONE, 2026): the Air Passengers example.
// GPT-4o-mini forecasts with the No-Covariate prompt and with the Coupled prompt (Date or Month covariate) for
// 1-, 6- and 12-month horizons, together with the prompts that produce them.
// Data: assets/json/informed_demo/air_passengers.json, exported from the cached LLM outputs of the paper's
// repository (github.com/mohammadmgh78/Informed-Forecasting); the errors equal Table 4 of the paper.
(function () {
  const root = document.getElementById("if-demo");
  if (!root) return;
  const STEPS = [["1", "1 month"], ["6", "6 months"], ["12", "12 months"]];
  const COVS = [["date", "Date"], ["month", "Month"]];
  const SERIES = { light: { cov: "#257de0", none: "#f47230" }, dark: { cov: "#338ced", none: "#e76624" } };
  const state = { step: "12", cov: "date" };
  let data = null;

  const $ = (id) => root.querySelector("#" + id);
  const num = (v) => (Number.isInteger(v) ? v.toFixed(1) : String(v)); // as Python prints a float
  const monthYear = (d) => new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "long", year: "numeric" });

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function segmented(id, items, get, set) {
    const box = $(id);
    box.innerHTML = "";
    items.forEach(([k, label]) => {
      const b = el("button", "if-seg" + (get() === k ? " on" : ""), label);
      b.type = "button";
      b.onclick = () => { if (get() !== k) { set(k); render(); } };
      box.appendChild(b);
    });
  }

  function theme() {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    // read the theme variables: the computed body colour is still fading when the theme has just changed
    const cs = getComputedStyle(document.documentElement);
    return { text: cs.getPropertyValue("--global-text-color").trim() || "#333", bg: cs.getPropertyValue("--global-bg-color").trim() || "#fff", grid: "rgba(128,128,128,0.18)", series: dark ? SERIES.dark : SERIES.light };
  }

  // The prompts exactly as the paper's code builds them; the middle of the history is folded for display.
  function promptNone(pre, hist, step) {
    pre.append("data: [" + hist.slice(0, 4).map(num).join(", ") + ", ");
    pre.append(el("span", "if-omit", "… " + (hist.length - 8) + " more values …"));
    pre.append(", " + hist.slice(-4).map(num).join(", ") + "]\n\n" +
      "Predict the next " + step + " values of the time series.\n" +
      "JUST return the values as a list. No explanation, no code.");
  }

  function promptCoupled(pre, hist, covHist, covNext, step) {
    const row = (i) => covHist[i] + ": " + num(hist[i]) + "\n";
    const n = hist.length;
    pre.append("Sequence:\n" + [0, 1, 2].map(row).join(""));
    pre.append(el("span", "if-omit", "… " + (n - 6) + " more rows …"));
    pre.append("\n" + [n - 3, n - 2, n - 1].map(row).join("") + covNext.map((c) => c + ": \n").join("") + "\n" +
      "Predict the next " + step + " values in the sequence.\n" +
      "JUST return the values as a list. No explanation.");
  }

  function answer(box, label, values) {
    const p = el("div", "if-answer");
    p.append(el("span", "if-answer-label", label), el("code", "", "[" + values.map(num).join(", ") + "]"));
    box.appendChild(p);
  }

  function render() {
    if (!data) return;
    segmented("if-steps", STEPS, () => state.step, (k) => { state.step = k; });
    segmented("if-covs", COVS, () => state.cov, (k) => { state.cov = k; });
    const step = +state.step, covName = COVS.find((c) => c[0] === state.cov)[1];
    const cfg = data.configs[state.step], none = cfg.none, cov = cfg[state.cov];
    const n = data.y.length, start = n - data.n_forecast, testStart = start + data.n_valid;
    const t = theme();

    // summary sentence (test RMSE, as in Table 4)
    const change = (cov.test[0] - none.test[0]) / none.test[0];
    const text = $("if-text");
    text.textContent = "";
    text.append("With the ", el("b", "", covName), " covariate, the " + step + "-month-ahead forecasts reach a test RMSE of ",
      el("b", "", cov.test[0].toFixed(2)), ", against ", el("b", "", none.test[0].toFixed(2)), " for the No-Covariate prompt (",
      el("b", "", Math.abs(100 * change).toFixed(0) + "% " + (change <= 0 ? "lower" : "higher")), ").");

    // chart: two years of history, then the 48 forecast months
    const from = start - 24, xf = data.dates.slice(start);
    const hover = "%{y:.0f}<extra>%{fullData.name}</extra>";
    const traces = [
      { x: data.dates.slice(from), y: data.y.slice(from), mode: "lines", name: "Actual", line: { color: t.text, width: 2 }, hovertemplate: hover },
      { x: xf, y: none.pred, mode: "lines", name: "No-Covariate prompt", line: { color: t.series.none, width: 2, dash: "dash" }, hovertemplate: hover },
      { x: xf, y: cov.pred, mode: "lines", name: "Coupled prompt + " + covName, line: { color: t.series.cov, width: 2 }, hovertemplate: hover },
    ];
    const vline = (i) => ({ type: "line", xref: "x", yref: "paper", x0: data.dates[i], x1: data.dates[i], y0: 0, y1: 1,
      line: { color: t.text, width: 1, dash: "dot" }, opacity: 0.45 });
    const label = (i, s) => ({ xref: "x", yref: "paper", x: data.dates[i], y: 1, xanchor: "left", yanchor: "top", xshift: 4,
      text: s, showarrow: false, font: { size: 11, color: t.text }, opacity: 0.75 });
    Plotly.react($("if-plot"), traces, {
      margin: { l: 56, r: 12, t: 8, b: 40 }, paper_bgcolor: "rgba(0,0,0,0)", plot_bgcolor: "rgba(0,0,0,0)",
      font: { color: t.text, size: 12 }, hovermode: "x unified",
      hoverlabel: { bgcolor: t.bg, font: { color: t.text } },
      xaxis: { gridcolor: t.grid, zeroline: false, hoverformat: "%B %Y" },
      yaxis: { title: { text: "Monthly passengers (thousands)" }, gridcolor: t.grid, zeroline: false },
      legend: { orientation: "h", x: 0, y: 1.02, yanchor: "bottom", font: { size: 11 } },
      shapes: [vline(start), vline(testStart)],
      annotations: [label(from, "history"), label(start, "validation"), label(testStart, "test")],
    }, { displayModeBar: false, responsive: true });

    // error table (table view of the comparison)
    const table = $("if-table");
    table.textContent = "";
    const head = el("tr");
    ["", "RMSE", "MAE", "MAPE (%)", "RMSE", "MAE", "MAPE (%)"].forEach((h) => head.appendChild(el("th", "", h)));
    const group = el("tr");
    group.append(el("th", "", ""), el("th", "", "Validation (1957–1958)"), el("th", "", "Test (1959–1960)"));
    group.children[1].colSpan = 3; group.children[2].colSpan = 3;
    table.append(group, head);
    const line = (name, c, color, dash) => {
      const tr = el("tr"), th = el("th", "if-name");
      const key = el("span", "if-key");
      key.style.borderTop = "2px " + (dash ? "dashed " : "solid ") + color;
      th.append(key, name);
      tr.appendChild(th);
      c.valid.concat(c.test).forEach((v) => tr.appendChild(el("td", "", v.toFixed(2))));
      table.appendChild(tr);
    };
    line("No-Covariate prompt", none, t.series.none, true);
    line("Coupled prompt + " + covName, cov, t.series.cov, false);
    const diff = el("tr", "if-diff");
    diff.appendChild(el("th", "if-name", "Change"));
    none.valid.concat(none.test).forEach((v, i) => {
      const w = cov.valid.concat(cov.test)[i], ch = 100 * (w - v) / v;
      diff.appendChild(el("td", "", (ch <= 0 ? "−" : "+") + Math.abs(ch).toFixed(0) + "%"));
    });
    table.appendChild(diff);

    // the two prompts of the first forecast window and the model's answers
    const hist = data.y.slice(0, start), covAll = data[state.cov === "date" ? "dates" : "month"];
    $("if-window").textContent = "First forecast window: history " + monthYear(data.dates[0]) + " to " + monthYear(data.dates[start - 1]) +
      " (" + start + " months), forecast " + monthYear(data.dates[start]) +
      (step > 1 ? " to " + monthYear(data.dates[start + step - 1]) : "") + ".";
    const pNone = $("if-prompt-none"), pCov = $("if-prompt-cov");
    pNone.textContent = ""; pCov.textContent = "";
    promptNone(pNone, hist, step);
    promptCoupled(pCov, hist, covAll.slice(0, start), covAll.slice(start, start + step), step);
    $("if-title-cov").textContent = "Coupled prompt with the " + covName + " covariate";
    const aNone = $("if-answer-none"), aCov = $("if-answer-cov"), actual = $("if-actual");
    aNone.textContent = ""; aCov.textContent = ""; actual.textContent = "";
    answer(aNone, "GPT-4o-mini answered ", none.pred.slice(0, step));
    answer(aCov, "GPT-4o-mini answered ", cov.pred.slice(0, step));
    answer(actual, "Actual values ", data.y.slice(start, start + step));
  }

  fetch(root.dataset.base + "air_passengers.json").then((r) => r.json()).then((d) => { data = d; render(); });
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  // The site's theme switch also runs its own Plotly handler. That handler only understands charts written as
  // markdown code blocks and stops the light/dark switch with an error on this chart, so switch it off here:
  // the demo recolours its chart itself (observer above).
  if (typeof setPlotlyTheme !== "undefined") setPlotlyTheme = () => {};
})();
