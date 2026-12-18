---
layout: page
permalink: /papers/coconet/
title: "CoCoNet"
description: "Convex Conformal Network for Multi-dimensional Uncertainty Regions"
nav: false
---

<style>
  .post-header { display: none; } /* this page has its own centred title */
  .cc-page { --cc-accent: var(--global-theme-color); --cc-line: var(--global-divider-color); --cc-soft: rgba(127, 127, 127, 0.07); }
  .cc-page h2 { font-size: 1.55rem; font-weight: 700; line-height: 1.25; margin: 3.4rem 0 1rem; }
  .cc-page p { line-height: 1.65; }
  .cc-kicker { display: block; font-size: 0.72rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--cc-accent); margin-bottom: 0.4rem; }

  /* hero */
  .cc-hero { text-align: center; padding: 2.4rem 1rem 2.1rem; margin: 0 0 1rem; border: 1px solid var(--cc-line); border-radius: 18px;
    background: radial-gradient(ellipse 80% 90% at 50% 0%, color-mix(in srgb, var(--cc-accent) 16%, transparent), transparent 72%); }
  .cc-badge { display: inline-flex; align-items: center; gap: 7px; padding: 5px 14px; border-radius: 999px; background: var(--cc-accent); color: #fff;
    font-size: 0.8rem; font-weight: 600; letter-spacing: 0.04em; }
  .cc-title { font-size: clamp(2.6rem, 8vw, 4.4rem); font-weight: 800; letter-spacing: -0.02em; line-height: 1.1; margin: 0.9rem 0 0.3rem; padding-bottom: 0.1em;
    background: linear-gradient(100deg, var(--global-text-color) 35%, var(--cc-accent)); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .cc-subtitle { font-size: 1.2rem; font-weight: 500; line-height: 1.4; max-width: 38rem; margin: 0 auto 0.3rem; }
  .cc-tagline { font-size: 1rem; opacity: 0.7; margin: 0 0 1.4rem; }
  .cc-authors { font-size: 1.05rem; margin-bottom: 0.3rem; }
  .cc-authors a { color: inherit; }
  .cc-authors sup, .cc-affil sup { font-size: 0.7em; margin-left: 1px; }
  .cc-affil { font-size: 0.86rem; opacity: 0.75; line-height: 1.5; }
  .cc-links { display: flex; justify-content: center; flex-wrap: wrap; gap: 8px; margin-top: 1.3rem; }
  .cc-links a { display: inline-flex; align-items: center; gap: 7px; padding: 7px 18px; border-radius: 999px; font-size: 0.92rem; border: 1px solid var(--cc-line);
    color: var(--global-text-color); background: var(--global-bg-color); text-decoration: none;
    transition: transform 0.15s, border-color 0.15s, color 0.15s, box-shadow 0.15s; }
  .cc-links a:hover { border-color: var(--cc-accent); color: var(--cc-accent); text-decoration: none; transform: translateY(-2px); box-shadow: 0 6px 16px rgba(0, 0, 0, 0.14); }
  .cc-links a.cc-primary { background: var(--cc-accent); border-color: var(--cc-accent); color: #fff; }
  .cc-links a.cc-primary:hover { color: #fff; filter: brightness(1.1); }

  /* videos and figures */
  .cc-video { margin: 1.3rem 0 0.4rem; border: 1px solid var(--cc-line); border-radius: 14px; overflow: hidden; background: #fff; line-height: 0;
    box-shadow: 0 14px 40px rgba(0, 0, 0, 0.16); }
  .cc-video video { display: block; width: 100%; height: auto; }
  .cc-figure { margin: 1.4rem 0 0.4rem; }
  .cc-figure img { width: 100%; height: auto; border-radius: 10px; }
  .cc-figure img[data-zoomable] { cursor: zoom-in; }
  .cc-fig2 { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; align-items: start; }
  .cc-fig2 .cc-figure { margin-top: 0.6rem; }
  .cc-caption { font-size: 0.85rem; opacity: 0.8; margin-top: 0.55rem; line-height: 1.5; }
  .cc-tldr { border-left: 3px solid var(--cc-accent); padding: 0.8rem 1.1rem; margin: 2rem 0 0; font-size: 1.02rem; line-height: 1.6;
    background: var(--cc-soft); border-radius: 0 10px 10px 0; }

  /* cards */
  .cc-steps3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin: 1.2rem 0 0.9rem; }
  .cc-two { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin: 1.2rem 0 0.9rem; }
  .cc-card { border: 1px solid var(--cc-line); border-radius: 12px; padding: 1rem 1.05rem; font-size: 0.92rem; line-height: 1.55; background: var(--cc-soft);
    transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s; }
  .cc-card:hover { transform: translateY(-4px); border-color: var(--cc-accent); box-shadow: 0 10px 26px rgba(0, 0, 0, 0.13); }
  .cc-card b.cc-num { display: inline-block; width: 1.7rem; height: 1.7rem; line-height: 1.7rem; text-align: center; border-radius: 50%;
    background: var(--cc-accent); color: #fff; font-size: 0.85rem; margin-right: 8px; }
  .cc-card .cc-card-title { font-weight: 700; font-size: 1rem; margin-bottom: 0.4rem; }
  .cc-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin: 1.6rem 0 0.6rem; text-align: center; }
  .cc-stat { border: 1px solid var(--cc-line); border-radius: 12px; padding: 1rem 0.4rem 0.85rem; background: var(--cc-soft); }
  .cc-stat .v { font-size: 2.1rem; font-weight: 800; color: var(--cc-accent); line-height: 1.15; font-variant-numeric: tabular-nums; }
  .cc-stat .v span { color: inherit; } /* the theme gives every span the text colour */
  .cc-stat .l { font-size: 0.8rem; opacity: 0.75; line-height: 1.4; }

  .cc-bib { position: relative; }
  .cc-bib pre { font-size: 0.78rem; padding: 0.9rem 1rem; border-radius: 10px; border: 1px solid var(--cc-line); white-space: pre-wrap; }
  .cc-bib button { position: absolute; top: 8px; right: 8px; border: 1px solid var(--cc-line); background: var(--global-bg-color);
    color: var(--global-text-color); border-radius: 6px; font-size: 0.75rem; padding: 2px 10px; cursor: pointer; }

  /* sections fade in as they are scrolled to (assets/js/paper_page.js adds .cc-anim, then .in) */
  .cc-anim .cc-reveal { opacity: 0; transform: translateY(22px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .cc-anim .cc-reveal.in { opacity: 1; transform: none; }

  @media (max-width: 640px) {
    .cc-steps3, .cc-two, .cc-fig2 { grid-template-columns: 1fr; }
    .cc-stats { grid-template-columns: 1fr 1fr; }
    .cc-hero { padding: 1.8rem 0.8rem 1.6rem; }
  }
</style>

<div class="cc-page">

<div class="cc-hero cc-reveal">
  <div class="cc-badge"><i class="fa-solid fa-award"></i> Accepted at ICLR 2027</div>
  <h1 class="cc-title">CoCoNet</h1>
  <p class="cc-subtitle">Convex Conformal Network for Multi-dimensional Uncertainty Regions</p>
  <p class="cc-tagline">Same guarantee. Smaller region.</p>
  <div class="cc-authors">
    <a href="{{ '/' | relative_url }}"><b>Alireza Moradi</b></a><sup>1,3</sup> &nbsp;·&nbsp;
    Thomas Bruys<sup>2,3</sup> &nbsp;·&nbsp;
    <a href="https://www.isye.gatech.edu/users/pascal-van-hentenryck">Pascal Van Hentenryck</a><sup>1,3</sup> &nbsp;·&nbsp;
    <a href="https://www.isye.gatech.edu/users/reza-zandehshahvar">Reza Zandehshahvar</a><sup>1,3</sup>
  </div>
  <div class="cc-affil">
    <sup>1</sup>H. Milton Stewart School of Industrial and Systems Engineering, Georgia Tech &nbsp;
    <sup>2</sup>School of Electrical and Computer Engineering, Georgia Tech<br>
    <sup>3</sup>NSF AI Institute for Advances in Optimization (AI4OPT)
  </div>
  <div class="cc-links">
    <a class="cc-primary" href="https://arxiv.org/abs/2610.24246"><i class="ai ai-arxiv"></i> Paper</a>
    <a href="https://arxiv.org/pdf/2610.24246"><i class="fa-solid fa-file-pdf"></i> PDF</a>
    <a href="https://github.com/AI4OPT/CoCoNet"><i class="fa-brands fa-github"></i> Code</a>
    <a href="#demo"><i class="fa-solid fa-play"></i> Demo</a>
    <a href="#citation"><i class="fa-solid fa-quote-right"></i> BibTeX</a>
  </div>
</div>

<h2 id="problem" class="cc-reveal"><span class="cc-kicker">The problem</span>A single predicted point is not enough</h2>

<p class="cc-reveal">A self-driving car sees a person about to cross and predicts where they will be in two seconds. Many futures are possible, so the car cannot plan against one predicted point. It needs a <b>region</b> that holds the future with probability 1 − α. The region should be <b>small</b>, so that the plan is not overly cautious, and <b>convex</b>, so that planning against every point in it stays tractable.</p>

<div class="cc-video cc-reveal">
  <video data-autoplay muted loop playsinline controls preload="metadata" width="1152" height="684" poster="{{ '/assets/img/papers/coconet/problem-poster.jpg' | relative_url }}" aria-label="Animation: a self-driving car plans against a convex prediction region for a crossing pedestrian">
    <source src="{{ '/assets/video/coconet/problem.mp4' | relative_url }}" type="video/mp4">
  </video>
</div>
<div class="cc-caption"><b>From a point to a region.</b> The model predicts one future position, but many are possible. A convex region that holds the future with probability 1 − α lets the car plan against the whole region, and it has already stopped when the person crosses.</div>

<div class="cc-tldr cc-reveal"><b>TL;DR.</b> Instead of fixing the shape of a multivariate conformal region (a box, a ball, an ellipsoid), CoCoNet <i>learns</i> it: a convex score trained to make regions small, followed by split-conformal calibration so that coverage is guaranteed in finite samples.</div>

<h2 class="cc-reveal"><span class="cc-kicker">The paper</span>Abstract</h2>

<p class="cc-reveal">Conformal prediction (CP) provides distribution-free coverage guarantees under exchangeability, but the efficiency of its prediction regions depends critically on the choice of the conformity score. This is particularly important in multivariate regression, where dependencies across output dimensions induce complex joint uncertainty structures. This paper introduces CoCoNet (<b><i>Co</i></b>nvex <b><i>Co</i></b>nformal <b><i>Net</i></b>work) for learning convex conformity scores that induce flexible, data-adaptive prediction regions. CoCoNet learns the score from held-out data by optimizing prediction-region efficiency while enforcing convexity with respect to the residual. CoCoNet then applies split-conformal calibration to retain finite-sample coverage guarantees. The paper presents two variants of the method: CoCoNet<sub>Spline</sub>, based on piecewise-linear scores aggregated by an ℓ<sub>∞</sub> or an ℓ<sub>1</sub> norm, which induce hyperrectangular and polytope prediction regions, respectively, and CoCoNet<sub>ICNN</sub>, based on Input Convex Neural Networks, which induces more flexible convex regions. Experiments compare CoCoNet with other CP baselines over synthetic and real-world datasets with output dimensions ranging from 2 to 16. The results demonstrate the flexibility of CoCoNet in learning different response types. Across 8 models and 30 multi-dimensional regression tasks, CoCoNet<sub>ICNN</sub> and CoCoNet<sub>Spline-ℓ<sub>1</sub></sub> achieve the best efficiencies with average ranks of 1.70 and 3.17, respectively. In particular, CoCoNet<sub>ICNN</sub> ranks first on 20 tasks out of 30 in terms of efficiency.</p>

<h2 id="method" class="cc-reveal"><span class="cc-kicker">The method</span>How it works</h2>

<div class="cc-figure cc-reveal">
  <img src="{{ '/assets/img/papers/coconet/figure1.png' | relative_url }}" alt="Overview of CoCoNet" loading="lazy" width="1800" height="710" data-zoomable>
  <div class="cc-caption"><b>Overview.</b> CoCoNet learns a conformity score that is convex in the residual r = y − ŷ from held-out data, calibrates its threshold τ̂<sub>α</sub> with split conformal prediction, and predicts the convex region {r : S<sub>θ</sub>(x, r) ≤ τ̂<sub>α</sub>} around the forecast.</div>
</div>

<div class="cc-steps3 cc-reveal">
  <div class="cc-card"><div class="cc-card-title"><b class="cc-num">1</b>Learn</div>Train a score S<sub>θ</sub>(x, r), convex in the residual r, to make the prediction region as small as possible at the target coverage.</div>
  <div class="cc-card"><div class="cc-card-title"><b class="cc-num">2</b>Calibrate</div>On a separate calibration set, take the conformal quantile τ̂<sub>α</sub> of the scores. This gives coverage ≥ 1 − α with no distributional assumptions.</div>
  <div class="cc-card"><div class="cc-card-title"><b class="cc-num">3</b>Predict</div>The region {r : S<sub>θ</sub>(x, r) ≤ τ̂<sub>α</sub>} is a convex sublevel set, so membership and volume are easy to compute and use downstream.</div>
</div>

<p class="cc-reveal">Two score families are studied, with different levels of capacity for learning the geometry of the region from data.</p>

<div class="cc-two cc-reveal">
  <div class="cc-card"><div class="cc-card-title">CoCoNet<sub>ICNN</sub></div>An input-convex neural network parameterizes the score. It yields smooth convex regions with flexible geometries.</div>
  <div class="cc-card"><div class="cc-card-title">CoCoNet<sub>Spline</sub></div>The residual is rotated, each coordinate gets a convex piecewise-linear score, and the scores are aggregated with a norm: ℓ<sub>∞</sub> gives rotated, asymmetric hyperrectangles and ℓ<sub>1</sub> gives asymmetric polytopes.</div>
</div>

<div class="cc-figure cc-reveal">
  <img src="{{ '/assets/img/papers/coconet/spline.png' | relative_url }}" alt="CoCoNet Spline" loading="lazy" width="1600" height="656" data-zoomable>
  <div class="cc-caption"><b>CoCoNet<sub>Spline</sub>.</b> A learned rotation z = Qᵀr, convex piecewise-linear scores G<sub>1</sub>, G<sub>2</sub> per coordinate, and an ℓ<sub>1</sub> or ℓ<sub>∞</sub> aggregation, which induce polygonal prediction regions.</div>
</div>

<h2 id="demo" class="cc-reveal"><span class="cc-kicker">Try it</span>Interactive demo</h2>

<p>Pick a synthetic geometry and a method, press <b>Train</b> to replay how its score is learned (drag the 3-D plot to rotate it at any time), then move α to calibrate. The dashed line is the true smallest region at the same coverage.</p>

<div id="cc-demo" data-base="{{ '/assets/json/coconet_demo/' | relative_url }}">
  <div class="cc-top"><div id="cc-shapes" class="cc-group"></div></div>
  <div class="cc-top" style="margin-top:8px"><div id="cc-methods" class="cc-group"></div></div>
  <div class="cc-bar">
    <span class="cc-step">1&nbsp; Train</span><span class="cc-arrow">→</span>
    <span class="cc-step">2&nbsp; Calibrate</span><span class="cc-arrow">→</span>
    <span class="cc-step">3&nbsp; Predict</span>
    <span class="cc-btns"><button id="cc-train" type="button">▶ Train</button><button id="cc-reset" type="button">↺ Reset</button></span>
  </div>
  <div id="cc-calib" class="off">
    <span>α = <b id="cc-alpha-val">0.10</b></span>
    <input id="cc-alpha" type="range" min="0.02" max="0.40" step="0.01" value="0.10" disabled aria-label="alpha">
    <span>target coverage <b id="cc-target">90%</b></span>
    <label class="cc-toggle"><input id="cc-all" type="checkbox"> all methods</label>
  </div>
  <div id="cc-status"></div>
  <div class="cc-plots"><div id="cc-3d" class="cc-plot"></div><div id="cc-set" class="cc-plot"></div></div>
</div>

<style>
  #cc-demo { border: 1px solid var(--global-divider-color); border-radius: 10px; padding: 16px 18px 6px; margin: 1rem 0 0.4rem; }
  #cc-demo .cc-top { display: flex; justify-content: center; }
  #cc-demo .cc-group { display: inline-flex; flex-wrap: wrap; border: 1px solid var(--global-divider-color); border-radius: 999px; overflow: hidden; }
  #cc-demo .cc-seg { border: 0; background: transparent; color: var(--global-text-color); padding: 4px 13px; font-size: 0.85rem; cursor: pointer; }
  #cc-demo .cc-seg + .cc-seg { border-left: 1px solid var(--global-divider-color); }
  #cc-demo .cc-seg.on { background: var(--global-theme-color); color: #fff; }
  #cc-demo .cc-bar { display: flex; align-items: center; gap: 10px; margin: 14px 0 6px; font-size: 0.85rem; flex-wrap: wrap; }
  #cc-demo .cc-step { opacity: 0.4; }
  #cc-demo .cc-step.on { opacity: 1; font-weight: 600; }
  #cc-demo .cc-step.past { opacity: 0.7; }
  #cc-demo .cc-arrow { opacity: 0.35; }
  #cc-demo .cc-btns { margin-left: auto; display: inline-flex; gap: 6px; }
  #cc-demo .cc-btns button { border: 1px solid var(--global-theme-color); color: var(--global-theme-color); background: transparent;
    border-radius: 999px; padding: 3px 14px; font-size: 0.85rem; cursor: pointer; }
  #cc-demo #cc-reset { border-color: var(--global-divider-color); color: var(--global-text-color); }
  #cc-demo .cc-btns button:disabled { opacity: 0.4; cursor: default; }
  #cc-demo #cc-calib { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; font-size: 0.85rem; }
  #cc-demo #cc-calib.off { opacity: 0.35; pointer-events: none; }
  #cc-demo input[type="range"] { flex: 1; min-width: 140px; max-width: 320px; accent-color: var(--global-theme-color); }
  #cc-demo .cc-toggle { margin: 0 0 0 auto; cursor: pointer; }
  #cc-demo #cc-status { font-size: 0.82rem; opacity: 0.8; min-height: 1.4em; margin: 6px 0 0; }
  #cc-demo .cc-plots { display: grid; grid-template-columns: 1.1fr 1fr; gap: 4px; }
  #cc-demo .cc-plot { height: 380px; min-width: 0; }
  @media (max-width: 768px) { #cc-demo .cc-plots { grid-template-columns: 1fr; } #cc-demo .cc-plot { height: 320px; } }
</style>

<script src="https://cdn.jsdelivr.net/npm/plotly.js@3.0.1/dist/plotly.min.js" integrity="sha256-oy6Be7Eh6eiQFs5M7oXuPxxm9qbJXEtTpfSI93dW16Q=" crossorigin="anonymous"></script>
<script src="{{ '/assets/js/coconet_demo.js' | relative_url }}"></script>

<h2 id="results" class="cc-reveal"><span class="cc-kicker">Results</span>Same coverage, smaller regions</h2>

<div class="cc-video cc-reveal">
  <video data-autoplay muted loop playsinline controls preload="none" width="1800" height="446" poster="{{ '/assets/img/papers/coconet/compare-poster.jpg' | relative_url }}" aria-label="Animation: calibrated regions of five methods on the triangle distribution as the coverage level rises to 90%">
    <source src="{{ '/assets/video/coconet/compare.mp4' | relative_url }}" type="video/mp4">
  </video>
</div>
<div class="cc-caption"><b>Five methods on a triangular residual distribution.</b> As the coverage level rises to 90%, CoCoNet<sub>ICNN</sub> follows the true 90% set and ends with the smallest region: area 2.67, against 3.71 to 3.96 for the other four methods.</div>

<div class="cc-stats cc-reveal">
  <div class="cc-stat"><div class="v" data-count="30">30</div><div class="l">regression tasks<br>output dim. 2–16</div></div>
  <div class="cc-stat"><div class="v" data-count="8">8</div><div class="l">conformal methods<br>compared</div></div>
  <div class="cc-stat"><div class="v" data-count="1.70">1.70</div><div class="l">mean efficiency rank<br>CoCoNet<sub>ICNN</sub></div></div>
  <div class="cc-stat"><div class="v"><span data-count="20">20</span> / 30</div><div class="l">tasks where<br>CoCoNet<sub>ICNN</sub> ranks first</div></div>
</div>

<div class="cc-figure cc-reveal">
  <img src="{{ '/assets/img/papers/coconet/methods-rank-box.png' | relative_url }}" alt="Efficiency ranks" loading="lazy" width="1400" height="630" data-zoomable>
  <div class="cc-caption"><b>Efficiency ranks across 30 tasks</b> (lower is better), with the number of tasks on which each method is the most efficient.</div>
</div>

<div class="cc-fig2">
  <div class="cc-figure cc-reveal">
    <img src="{{ '/assets/img/papers/coconet/geo-sets.png' | relative_url }}" alt="Synthetic geometries" loading="lazy" width="1400" height="1075" data-zoomable>
    <div class="cc-caption"><b>Synthetic geometries with known optimal regions.</b> Calibrated 90% regions for four residual distributions. CoCoNet<sub>ICNN</sub> follows the minimum set closely, including the asymmetric triangle and trapezoid, where symmetric baselines must cover empty space.</div>
  </div>
  <div class="cc-figure cc-reveal">
    <img src="{{ '/assets/img/papers/coconet/casp-sets.png' | relative_url }}" alt="Regions on CASP" loading="lazy" width="1400" height="969" data-zoomable>
    <div class="cc-caption"><b>Input-adaptive regions on CASP.</b> Four test inputs with the same point predictor: the learned regions change shape and orientation with x.</div>
  </div>
</div>

<h2 id="citation" class="cc-reveal"><span class="cc-kicker">Cite</span>Citation</h2>

<div class="cc-bib">
<button type="button" onclick="navigator.clipboard.writeText(this.nextElementSibling.innerText); this.textContent='Copied';">Copy</button>
<pre>@inproceedings{moradi2027coconet,
  title     = {CoCoNet: Convex Conformal Network for Multi-Dimensional Uncertainty Regions},
  author    = {Moradi, Alireza and Bruys, Thomas and Van Hentenryck, Pascal and Zandehshahvar, Reza},
  booktitle = {International Conference on Learning Representations (ICLR)},
  year      = {2027}
}</pre>
</div>

</div>

<script src="{{ '/assets/js/paper_page.js' | relative_url }}"></script>
