---
layout: page
permalink: /papers/informed-forecasting/
title: "Informed forecasting with LLMs"
description: "Informed Forecasting: Leveraging Auxiliary Knowledge to Boost LLM Performance on Time Series Forecasting"
nav: false
---

<style>
  .cc-page { --cc-accent: var(--global-theme-color); --cc-line: var(--global-divider-color); }
  .cc-page h2 { font-size: 1.35rem; font-weight: 600; margin: 2.6rem 0 0.9rem; padding-bottom: 0.35rem; border-bottom: 1px solid var(--cc-line); }
  .cc-page p { line-height: 1.65; }
  .cc-hero { text-align: center; margin: 0.4rem 0 1.6rem; }
  .cc-authors { font-size: 1.05rem; margin-bottom: 0.3rem; }
  .cc-authors a { color: inherit; }
  .cc-authors sup, .cc-affil sup { font-size: 0.7em; margin-left: 1px; }
  .cc-affil { font-size: 0.86rem; opacity: 0.75; line-height: 1.5; }
  .cc-venue { display: inline-block; margin: 0.8rem 0 0.2rem; font-size: 0.78rem; letter-spacing: 0.08em; text-transform: uppercase; opacity: 0.7; }
  .cc-links { display: flex; justify-content: center; flex-wrap: wrap; gap: 8px; margin-top: 0.8rem; }
  .cc-links a { display: inline-flex; align-items: center; gap: 6px; padding: 6px 16px; border-radius: 999px; font-size: 0.9rem;
    border: 1px solid var(--cc-line); color: var(--global-text-color); text-decoration: none; transition: all 0.15s; }
  .cc-links a:hover { border-color: var(--cc-accent); color: var(--cc-accent); }
  .cc-figure { margin: 1.2rem 0 0.4rem; }
  .cc-figure img { width: 100%; height: auto; border-radius: 6px; background: #fff; }
  .cc-caption { font-size: 0.85rem; opacity: 0.8; margin-top: 0.5rem; line-height: 1.5; }
  .cc-tldr { border-left: 3px solid var(--cc-accent); padding: 0.6rem 1rem; margin: 1.4rem 0; font-size: 1rem;
    background: rgba(127, 127, 127, 0.06); border-radius: 0 6px 6px 0; }
  .cc-steps3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 1rem 0 0.6rem; }
  .cc-card { border: 1px solid var(--cc-line); border-radius: 8px; padding: 0.8rem 0.95rem; font-size: 0.9rem; line-height: 1.5; }
  .cc-card b.cc-num { display: inline-block; width: 1.6rem; height: 1.6rem; line-height: 1.6rem; text-align: center; border-radius: 50%;
    background: var(--cc-accent); color: #fff; font-size: 0.85rem; margin-right: 6px; }
  .cc-card .cc-card-title { font-weight: 600; margin-bottom: 0.3rem; }
  .cc-card code { display: block; margin-top: 0.5rem; font-size: 0.78rem; white-space: normal; }
  .cc-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin: 1rem 0 0.4rem; text-align: center; }
  .cc-stat { border: 1px solid var(--cc-line); border-radius: 8px; padding: 0.7rem 0.4rem; }
  .cc-stat .v { font-size: 1.6rem; font-weight: 600; color: var(--cc-accent); line-height: 1.2; }
  .cc-stat .l { font-size: 0.78rem; opacity: 0.75; }
  .cc-bib { position: relative; }
  .cc-bib pre { font-size: 0.78rem; padding: 0.9rem 1rem; border-radius: 8px; border: 1px solid var(--cc-line); white-space: pre-wrap; }
  .cc-bib button { position: absolute; top: 8px; right: 8px; border: 1px solid var(--cc-line); background: var(--global-bg-color);
    color: var(--global-text-color); border-radius: 6px; font-size: 0.75rem; padding: 2px 10px; cursor: pointer; }
  @media (max-width: 640px) { .cc-steps3 { grid-template-columns: 1fr; } .cc-stats { grid-template-columns: 1fr 1fr; } }
</style>

<div class="cc-page">

<div class="cc-hero">
  <div class="cc-authors">
    Mohammadmahdi Ghasemloo<sup>1</sup> &nbsp;·&nbsp;
    <a href="{{ '/' | relative_url }}"><b>Alireza Moradi</b></a><sup>2</sup>
  </div>
  <div class="cc-affil">
    <sup>1</sup>Department of Industrial and Systems Engineering, Texas A&amp;M University &nbsp;
    <sup>2</sup>Georgia Institute of Technology
  </div>
  <div class="cc-venue">PLOS ONE · 2026</div>
  <div class="cc-links">
    <a href="https://doi.org/10.1371/journal.pone.0358970"><i class="fa-solid fa-book-open"></i> Paper</a>
    <a href="https://arxiv.org/abs/2505.10213"><i class="ai ai-arxiv"></i> arXiv</a>
    <a href="https://github.com/mohammadmgh78/Informed-Forecasting"><i class="fa-brands fa-github"></i> Code</a>
    <a href="#demo"><i class="fa-solid fa-play"></i> Demo</a>
    <a href="#citation"><i class="fa-solid fa-quote-right"></i> BibTeX</a>
  </div>
</div>

<div class="cc-figure">
  <img src="{{ '/assets/img/papers/informed-forecasting/figure1.png' | relative_url }}" alt="Overview of covariate integration in LLM forecasting" loading="lazy">
  <div class="cc-caption"><b>Overview.</b> A time-dependent covariate is integrated with the raw time series to generate forecasts through natural language interaction. The No-Covariate prompt gives the model only the past values; the Coupled prompt pairs every value with its covariate and leaves the future values blank. (Figure 1 of the paper.)</div>
</div>

<div class="cc-tldr"><b>TL;DR.</b> A large language model can forecast a time series from a plain-text prompt, but a bare list of numbers hides the calendar structure of the data. Writing each observation next to a time-dependent covariate (the date, the month, the day of the week) lets GPT-4o-mini line up past and future points, and reduces prediction errors by up to 70% compared with a prompt without covariates.</div>

<h2>Abstract</h2>

<p>The rapid adoption of large language models (LLMs) has sparked growing interest in extending their capabilities beyond traditional natural language tasks, including applications in time series forecasting. This work explores the enhancement of time series forecasting with LLMs by incorporating time-dependent covariates. We propose a set of representative prompting strategies that span a wide range of formats while incorporating covariates, and then implement the proposed framework to evaluate performance across three real-world time series datasets in healthcare, service operations, and transportation. In our experiments, we use GPT-4o-mini and show that incorporating relevant covariate information through an appropriate prompt design can substantially improve forecasting accuracy, reducing prediction errors by up to 70% compared with the no-covariate baseline. Furthermore, the analysis reveals that both the choice of covariate and the prompt structure are critical, as poorly aligned configurations may degrade performance. Finally, we conduct sensitivity analyses to assess the effect of covariate integration in censored settings and quantify uncertainty, confirming that our method achieves statistically significant improvements over existing approaches. These findings underscore the potential of covariate integration in prompt design to bridge the gap between general-purpose LLMs and forecasting tasks.</p>

<h2>How it works</h2>

<p>The paper studies three simple ways of putting a covariate <i>x</i> next to the series <i>y</i> in a prompt. None of them uses external knowledge or example completions.</p>

<div class="cc-steps3">
  <div class="cc-card"><div class="cc-card-title"><b class="cc-num">1</b>Coupled prompt</div>Every observation is a covariate–value pair, in order. The covariates of the forecast horizon follow with their values left blank, so the model continues the sequence.<code>x<sub>1</sub>: y<sub>1</sub>, …, x<sub>T</sub>: y<sub>T</sub>, x<sub>T+1</sub>: , …, x<sub>T+H</sub>:</code></div>
  <div class="cc-card"><div class="cc-card-title"><b class="cc-num">2</b>Decoupled prompt</div>The values and the covariates are given as two separate lists, followed by the list of covariates for the forecast horizon.<code>Data: [y<sub>1</sub>, …, y<sub>T</sub>]. Covariates: [x<sub>1</sub>, …, x<sub>T</sub>]. Prediction covariates: [x<sub>T+1</sub>, …, x<sub>T+H</sub>].</code></div>
  <div class="cc-card"><div class="cc-card-title"><b class="cc-num">3</b>Contextualized prompt</div>The Decoupled prompt plus a short note that the covariates follow recurring patterns, such as weekly or seasonal cycles, without revealing anything specific to the dataset.</div>
</div>

<p>The prompt and the covariate are chosen together on a validation set. The designs are compared with a No-Covariate prompt, PromptCast and a Knowledge-Guided prompt, all with GPT-4o-mini.</p>

<h2 id="demo">Interactive demo</h2>

<p>The example is the Air Passengers experiment of the paper: monthly international airline passengers from 1949 to 1960, with the last four years forecast in windows of 1, 6 or 12 months. Pick a forecast horizon and a covariate to compare what GPT-4o-mini returned for the No-Covariate prompt and for the Coupled prompt. The forecasts are the cached model outputs from the paper's repository, and the errors are those of Table 4.</p>

<div id="if-demo" data-base="{{ '/assets/json/informed_demo/' | relative_url }}">
  <div class="if-row">
    <span class="if-lab">forecast horizon</span><div id="if-steps" class="if-group"></div>
    <span class="if-lab">covariate</span><div id="if-covs" class="if-group"></div>
  </div>
  <div id="if-text"></div>
  <div id="if-plot"></div>
  <div class="if-scroll"><table id="if-table"></table></div>
  <div id="if-window"></div>
  <div class="if-prompts">
    <div class="if-prompt">
      <div class="if-prompt-title">No-Covariate prompt</div>
      <div id="if-prompt-none" class="if-pre"></div>
      <div id="if-answer-none"></div>
    </div>
    <div class="if-prompt">
      <div class="if-prompt-title" id="if-title-cov"></div>
      <div id="if-prompt-cov" class="if-pre"></div>
      <div id="if-answer-cov"></div>
    </div>
  </div>
  <div id="if-actual"></div>
</div>

<style>
  #if-demo { border: 1px solid var(--global-divider-color); border-radius: 10px; padding: 16px 18px 12px; margin: 1rem 0 0.4rem; }
  #if-demo .if-row { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 12px; margin-bottom: 10px; }
  #if-demo .if-group { display: inline-flex; flex-wrap: wrap; border: 1px solid var(--global-divider-color); border-radius: 999px; overflow: hidden; margin-right: 10px; }
  #if-demo .if-seg { border: 0; background: transparent; color: var(--global-text-color); padding: 4px 13px; font-size: 0.85rem; cursor: pointer; }
  #if-demo .if-seg + .if-seg { border-left: 1px solid var(--global-divider-color); }
  #if-demo .if-seg.on { background: var(--global-theme-color); color: #fff; }
  #if-demo .if-lab { font-size: 0.82rem; opacity: 0.75; }
  #if-demo #if-text { font-size: 0.9rem; line-height: 1.55; margin: 2px 0 10px; padding: 0.5rem 0.8rem;
    border-left: 3px solid var(--global-theme-color); background: rgba(127, 127, 127, 0.06); border-radius: 0 6px 6px 0; }
  #if-demo #if-plot { height: 380px; }
  #if-demo .if-scroll { overflow-x: auto; margin: 6px 0 14px; }
  #if-demo table { width: 100%; border-collapse: collapse; font-size: 0.82rem; font-variant-numeric: tabular-nums; }
  #if-demo th, #if-demo td { padding: 4px 8px; text-align: right; border-bottom: 1px solid var(--global-divider-color); white-space: nowrap; }
  #if-demo th { font-weight: 600; }
  #if-demo tr:first-child th { text-align: center; opacity: 0.75; font-weight: 500; }
  #if-demo th.if-name { text-align: left; font-weight: 500; }
  #if-demo .if-key { display: inline-block; width: 22px; margin-right: 8px; vertical-align: middle; }
  #if-demo tr.if-diff td, #if-demo tr.if-diff th { border-bottom: 0; opacity: 0.8; }
  #if-demo #if-window { font-size: 0.85rem; opacity: 0.85; margin-bottom: 8px; }
  #if-demo .if-prompts { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  #if-demo .if-prompt { min-width: 0; }
  #if-demo .if-prompt-title { font-size: 0.85rem; font-weight: 600; margin-bottom: 4px; }
  #if-demo .if-pre { font-family: var(--bs-font-monospace, monospace); font-size: 0.74rem; line-height: 1.45; padding: 0.7rem 0.8rem; margin: 0 0 6px;
    border-radius: 8px; border: 1px solid var(--global-divider-color); white-space: pre-wrap; word-break: break-word; }
  #if-demo .if-omit { opacity: 0.55; font-style: italic; }
  #if-demo .if-answer { font-size: 0.8rem; line-height: 1.5; margin-bottom: 6px; }
  #if-demo .if-answer-label { opacity: 0.75; }
  #if-demo .if-answer code { font-size: 0.76rem; white-space: normal; word-break: break-word; color: inherit; background: transparent; padding: 0; }
  @media (max-width: 640px) { #if-demo .if-prompts { grid-template-columns: 1fr; } #if-demo #if-plot { height: 320px; } }
</style>

<script src="https://cdn.jsdelivr.net/npm/plotly.js@3.0.1/dist/plotly.min.js" integrity="sha256-oy6Be7Eh6eiQFs5M7oXuPxxm9qbJXEtTpfSI93dW16Q=" crossorigin="anonymous"></script>
<script src="{{ '/assets/js/informed_demo.js' | relative_url }}"></script>

<h2>Results</h2>

<div class="cc-stats">
  <div class="cc-stat"><div class="v">3</div><div class="l">real-world datasets<br>healthcare · service operations · transportation</div></div>
  <div class="cc-stat"><div class="v">6</div><div class="l">prompt designs compared,<br>all with GPT-4o-mini</div></div>
  <div class="cc-stat"><div class="v">up to 70%</div><div class="l">lower prediction error than<br>the No-Covariate prompt</div></div>
  <div class="cc-stat"><div class="v">19 / 19</div><div class="l">covariate settings where the Coupled prompt<br>has a lower test RMSE (Table 4)</div></div>
</div>

<div class="cc-figure">
  <img src="{{ '/assets/img/papers/informed-forecasting/figure2.png' | relative_url }}" alt="Coupled prompt with covariates versus the No-Covariate prompt" loading="lazy">
  <div class="cc-caption"><b>Covariates against no covariate.</b> Forecasts of the Coupled prompt with covariate integration versus the No-Covariate prompt across datasets, forecast horizons, and covariates for both validation and test sets. (Figure 2 of the paper.)</div>
</div>

<div class="cc-figure">
  <img src="{{ '/assets/img/papers/informed-forecasting/figure3.png' | relative_url }}" alt="Coupled prompt versus PromptCast and the Knowledge-Guided prompt" loading="lazy">
  <div class="cc-caption"><b>Comparison with existing prompting strategies.</b> Forecasts of the Coupled prompt compared to PromptCast and Knowledge-Guided prompt across datasets and forecast horizons. (Figure 3 of the paper.)</div>
</div>

<p style="font-size: 0.82rem; opacity: 0.75;">Figures from the published article, © 2026 Ghasemloo, Moradi, distributed under the <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> license.</p>

<h2 id="citation">Citation</h2>

<div class="cc-bib">
<button type="button" onclick="navigator.clipboard.writeText(this.nextElementSibling.innerText); this.textContent='Copied';">Copy</button>
<pre>@article{ghasemloo2026informed,
  title   = {Informed Forecasting: Leveraging Auxiliary Knowledge to Boost LLM Performance on Time Series Forecasting},
  author  = {Ghasemloo, Mohammadmahdi and Moradi, Alireza},
  journal = {PLOS ONE},
  volume  = {21},
  number  = {10},
  pages   = {e0358970},
  year    = {2026},
  doi     = {10.1371/journal.pone.0358970}
}</pre>
</div>

</div>
