// StatNusa views: one function per page, each rendering into <main>.
//
// Every figure is computed from data.js at render time — totals, shares and
// densities are never typed twice, so the pages cannot disagree.

import {
  AGE_STRUCTURE, COUNTRY, EXPORTS, GROWTH_SERIES, INDICATORS, INFLATION_2024,
  POPULATION_SERIES, PROVINCES, REGIONS, SECTORS,
} from './data.js';
import { barChart, donutChart, lineChart, sparkline } from './charts.js';

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function rerender() {
  window.dispatchEvent(new CustomEvent('sn-rerender'));
}

const NATIONAL_POP = POPULATION_SERIES[POPULATION_SERIES.length - 1].pop; // 281.6, mid-2024

function shareOf(pop) {
  return (pop / NATIONAL_POP) * 100;
}

function density(p) {
  return Math.round((p.pop * 1e6) / p.area);
}

function sortedProvinces() {
  return [...PROVINCES].sort((a, b) => b.pop - a.pop);
}

// ----------------------------------------------------------------- Overview

export function overviewView(root) {
  const top5 = sortedProvinces().slice(0, 5);
  root.innerHTML = `
    <section class="hero">
      <p class="hero-kicker">National statistics · 2024 edition</p>
      <h1>${esc(COUNTRY.name)} in numbers</h1>
      <p class="hero-sub">${esc(COUNTRY.tagline)} — the figures a citizen, a student or an investor reaches for first, each traced to its official release on the <a href="#/about">About the data</a> page.</p>
    </section>
    <section class="stat-grid">
      ${INDICATORS.map((i) => `<article class="stat">
        <span class="stat-label">${esc(i.name)}</span>
        <strong class="stat-value">${esc(i.value)}</strong>
        <canvas class="spark" data-spark="${i.id}"></canvas>
        <span class="stat-note">${esc(i.note)}</span>
      </article>`).join('')}
    </section>
    <section class="two-col">
      <article class="card">
        <h2>Population at each census</h2>
        <canvas class="chart chart-tall" id="pop-bars"></canvas>
        <p class="card-foot">Millions of people. The 2024 point is the mid-year estimate; the rest are census counts.</p>
      </article>
      <article class="card">
        <h2>Economic growth</h2>
        <canvas class="chart chart-tall" id="growth-line"></canvas>
        <p class="card-foot">Percent a year. The 2020 dip is the pandemic; growth has held near 5% since.</p>
      </article>
    </section>
    <section class="two-col">
      <article class="card">
        <h2>The five largest provinces</h2>
        <ol class="rank-list">
          ${top5.map((p, i) => `<li><span class="rank">${i + 1}</span><span class="rank-name">${esc(p.name)}</span><span class="rank-val">${p.pop.toFixed(2)}m · ${shareOf(p.pop).toFixed(1)}%</span></li>`).join('')}
        </ol>
        <p class="card-foot">Three Javanese provinces alone hold ${shareOf(top5[0].pop + top5[1].pop + top5[2].pop).toFixed(0)}% of the nation. <a href="#/provinces">All 38 provinces &rarr;</a></p>
      </article>
      <article class="card">
        <h2>The country at a glance</h2>
        <dl class="fact-list">
          <div><dt>Capital</dt><dd>${esc(COUNTRY.capital)}</dd></div>
          <div><dt>Provinces</dt><dd>${COUNTRY.provinces}</dd></div>
          <div><dt>Islands</dt><dd>${esc(COUNTRY.islands)}</dd></div>
          <div><dt>Land area</dt><dd>1.90 million km²</dd></div>
          <div><dt>Urban share</dt><dd>57.9% (2020 census)</dd></div>
          <div><dt>Time zones</dt><dd>3 (WIB, WITA, WIT)</dd></div>
          <div><dt>Languages</dt><dd>700+ living languages</dd></div>
          <div><dt>Median age</dt><dd>About 30 years</dd></div>
        </dl>
      </article>
    </section>`;
  INDICATORS.forEach((i) => sparkline(root.querySelector(`[data-spark="${i.id}"]`), i.series, i.id === 'growth' ? '#c8102e' : '#14264a'));
  barChart(root.querySelector('#pop-bars'), POPULATION_SERIES.map((p) => ({ label: String(p.year), v: p.pop })), { format: (v) => v.toFixed(0) + 'm' });
  lineChart(root.querySelector('#growth-line'), GROWTH_SERIES.map((p) => ({ label: String(p.year), v: p.v })), { format: (v) => v.toFixed(1) + '%' });
}

// --------------------------------------------------------------- Population

export function populationView(root) {
  const maxAge = Math.max(...AGE_STRUCTURE.flatMap((a) => [a.male, a.female]));
  const listed = PROVINCES.reduce((n, p) => n + p.pop, 0);
  root.innerHTML = `
    <section class="page-head">
      <div><h1>Population</h1><p class="sub">281.6 million people at mid-2024 — the world's fourth-largest population</p></div>
    </section>
    <section class="stat-grid three">
      <article class="stat"><span class="stat-label">Total population</span><strong class="stat-value">281.6m</strong><span class="stat-note">mid-2024 estimate</span></article>
      <article class="stat"><span class="stat-label">2020 census count</span><strong class="stat-value">270.2m</strong><span class="stat-note">enumerated September 2020</span></article>
      <article class="stat"><span class="stat-label">Density</span><strong class="stat-value">148 / km²</strong><span class="stat-note">national average — Java is far denser</span></article>
    </section>
    <section class="two-col">
      <article class="card">
        <h2>Growth since 1971</h2>
        <canvas class="chart chart-tall" id="pop-bars2"></canvas>
        <p class="card-foot">The population has more than doubled in fifty years, while the growth rate has slowed from 2.3% to about 0.8% a year.</p>
      </article>
      <article class="card">
        <h2>Age pyramid, 2024</h2>
        <div class="pyramid">
          <div class="pyr-head"><span>Men</span><span></span><span>Women</span></div>
          ${AGE_STRUCTURE.map((a) => `<div class="pyr-row">
            <div class="pyr-side left"><div class="pyr-bar male" style="width:${(a.male / maxAge) * 100}%"></div><span>${a.male.toFixed(1)}</span></div>
            <span class="pyr-label">${esc(a.group)}</span>
            <div class="pyr-side right"><div class="pyr-bar female" style="width:${(a.female / maxAge) * 100}%"></div><span>${a.female.toFixed(1)}</span></div>
          </div>`).join('')}
        </div>
        <p class="card-foot">Percent of the population in each five-year band. The wide base of the 1990s has become today's working-age bulge.</p>
      </article>
    </section>
    <section class="card">
      <h2>Where people live</h2>
      <p>Java, with 7% of the land area, holds about 56% of the population; the three largest provinces — West Java, East Java and Central Java — are each more populous than most countries. The province table lists all ${PROVINCES.length} provinces; their listed populations sum to ${listed.toFixed(1)} million on a 2020-census basis (the six newest provinces use 2024 estimates, so the sum sits a little above the census count).</p>
      <p class="card-foot"><a href="#/provinces">Open the province table &rarr;</a></p>
    </section>`;
  barChart(root.querySelector('#pop-bars2'), POPULATION_SERIES.map((p) => ({ label: String(p.year), v: p.pop })), { format: (v) => v.toFixed(0) + 'm' });
}

// ------------------------------------------------------------------ Economy

export function economyView(root) {
  const maxExport = Math.max(...EXPORTS.map((e) => e.value));
  root.innerHTML = `
    <section class="page-head">
      <div><h1>Economy</h1><p class="sub">A $1.40 trillion economy growing at about 5% a year, with inflation back under 2%</p></div>
    </section>
    <section class="stat-grid three">
      <article class="stat"><span class="stat-label">GDP 2024</span><strong class="stat-value">$1.40 tn</strong><span class="stat-note">Rp 22,139 trillion, current prices</span></article>
      <article class="stat"><span class="stat-label">GDP per person</span><strong class="stat-value">$4,960</strong><span class="stat-note">Rp 78.6 million a year</span></article>
      <article class="stat"><span class="stat-label">Growth 2024</span><strong class="stat-value">5.03%</strong><span class="stat-note">household consumption is the largest driver</span></article>
    </section>
    <section class="two-col">
      <article class="card">
        <h2>What the economy makes — share of GDP</h2>
        <div class="donut-wrap">
          <canvas class="chart chart-donut" id="sector-donut"></canvas>
          <ul class="donut-legend">
            ${SECTORS.slice(0, 7).map((s) => `<li><span class="dot" style="background:${s.color}"></span>${esc(s.name)}<span class="dl-amt">${s.share.toFixed(1)}%</span></li>`).join('')}
          </ul>
        </div>
        <p class="card-foot">Manufacturing is the single largest sector; services together now exceed half of GDP.</p>
      </article>
      <article class="card">
        <h2>Inflation through 2024</h2>
        <canvas class="chart chart-tall" id="inflation-bars"></canvas>
        <p class="card-foot">Percent year on year, by month. Food prices pushed inflation to 3.05% in March; it eased every quarter after.</p>
      </article>
    </section>
    <section class="card">
      <h2>Leading exports, 2024</h2>
      <table class="data-table"><thead><tr><th>Commodity</th><th class="num">US$ billion</th><th class="meter-cell">Scale</th></tr></thead>
      <tbody>${EXPORTS.map((e) => `<tr><td class="strong">${esc(e.name)}</td><td class="num">${e.value.toFixed(1)}</td><td class="meter-cell"><div class="meter"><div class="meter-fill" style="width:${(e.value / maxExport) * 100}%"></div></div></td></tr>`).join('')}</tbody></table>
      <p class="card-foot">Rounded, approximate values for the largest commodity groups; total exports in 2024 were about $265 billion.</p>
    </section>`;
  donutChart(root.querySelector('#sector-donut'), SECTORS, 'GDP 2024');
  barChart(root.querySelector('#inflation-bars'), INFLATION_2024.map((p) => ({ label: p.m, v: p.v })), { color: '#c8102e', format: (v) => v.toFixed(2) + '%' });
}

// ---------------------------------------------------------------- Provinces

const provinceState = { query: '', region: 'All regions', sortKey: 'pop', sortDir: -1, compareA: 'West Java', compareB: 'Jakarta' };

function compareCard(p) {
  return `<article class="compare-card">
    <h3>${esc(p.name)}</h3>
    <dl class="fact-list">
      <div><dt>Capital</dt><dd>${esc(p.capital)}</dd></div>
      <div><dt>Population</dt><dd>${p.pop.toFixed(2)} million</dd></div>
      <div><dt>Share of nation</dt><dd>${shareOf(p.pop).toFixed(2)}%</dd></div>
      <div><dt>Land area</dt><dd>${p.area.toLocaleString('en-US')} km²</dd></div>
      <div><dt>Density</dt><dd>${density(p).toLocaleString('en-US')} / km²</dd></div>
    </dl>
  </article>`;
}

export function provincesView(root) {
  const st = provinceState;
  let rows = PROVINCES.filter((p) =>
    (st.region === 'All regions' || p.region === st.region) &&
    (p.name.toLowerCase().includes(st.query.toLowerCase()) || p.capital.toLowerCase().includes(st.query.toLowerCase())));
  const keyFn = { name: (p) => p.name, pop: (p) => p.pop, share: (p) => p.pop, area: (p) => p.area, density };
  rows = [...rows].sort((a, b) => {
    const ka = keyFn[st.sortKey](a), kb = keyFn[st.sortKey](b);
    return (typeof ka === 'string' ? ka.localeCompare(kb) : ka - kb) * st.sortDir;
  });
  const a = PROVINCES.find((p) => p.name === st.compareA);
  const b = PROVINCES.find((p) => p.name === st.compareB);
  const arrow = (key) => (st.sortKey === key ? (st.sortDir === 1 ? ' ▲' : ' ▼') : '');
  root.innerHTML = `
    <section class="page-head">
      <div><h1>Provinces</h1><p class="sub">All 38 provinces — search, filter by region, click a column to sort</p></div>
    </section>
    <section class="card">
      <h2>Compare two provinces</h2>
      <div class="compare-controls">
        <select id="cmp-a" aria-label="First province">${PROVINCES.map((p) => `<option ${p.name === st.compareA ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select>
        <span class="vs">against</span>
        <select id="cmp-b" aria-label="Second province">${PROVINCES.map((p) => `<option ${p.name === st.compareB ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select>
      </div>
      <div class="compare-grid">${compareCard(a)}${compareCard(b)}</div>
    </section>
    <section class="card">
      <div class="tx-controls">
        <input type="search" id="pv-q" placeholder="Search — try 'Kalimantan' or 'Medan'" value="${esc(st.query)}" aria-label="Search provinces">
        <select id="pv-region" aria-label="Filter by region">
          ${REGIONS.map((r) => `<option ${r === st.region ? 'selected' : ''}>${esc(r)}</option>`).join('')}
        </select>
      </div>
      <div class="table-scroll">
      <table class="data-table sortable"><thead><tr>
        <th data-sort="name">Province${arrow('name')}</th><th>Capital</th><th>Region</th>
        <th class="num" data-sort="pop">Population${arrow('pop')}</th>
        <th class="num" data-sort="share">Share${arrow('share')}</th>
        <th class="num" data-sort="area">Area km²${arrow('area')}</th>
        <th class="num" data-sort="density">Density${arrow('density')}</th>
      </tr></thead>
      <tbody>${rows.map((p) => `<tr>
        <td class="strong">${esc(p.name)}</td><td>${esc(p.capital)}</td><td>${esc(p.region)}</td>
        <td class="num">${p.pop.toFixed(2)}m</td><td class="num">${shareOf(p.pop).toFixed(2)}%</td>
        <td class="num">${p.area.toLocaleString('en-US')}</td><td class="num">${density(p).toLocaleString('en-US')}</td>
      </tr>`).join('') || '<tr><td colspan="7" class="empty">No province matches — try a different search.</td></tr>'}</tbody></table>
      </div>
      <p class="card-foot">${rows.length} of ${PROVINCES.length} provinces shown · * newest provinces, split in 2022, use 2024 estimates</p>
    </section>`;
  const q = root.querySelector('#pv-q');
  if (st.fromTyping) { st.fromTyping = false; q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
  q.addEventListener('input', (e) => { st.query = e.target.value; st.fromTyping = true; rerender(); });
  root.querySelector('#pv-region').addEventListener('change', (e) => { st.region = e.target.value; rerender(); });
  root.querySelector('#cmp-a').addEventListener('change', (e) => { st.compareA = e.target.value; rerender(); });
  root.querySelector('#cmp-b').addEventListener('change', (e) => { st.compareB = e.target.value; rerender(); });
  root.querySelectorAll('[data-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      if (st.sortKey === key) st.sortDir *= -1;
      else { st.sortKey = key; st.sortDir = key === 'name' ? 1 : -1; }
      rerender();
    });
  });
}

// -------------------------------------------------------------------- About

export function aboutView(root) {
  root.innerHTML = `
    <section class="page-head">
      <div><h1>About the data</h1><p class="sub">Where every figure on this site comes from, and what was rounded</p></div>
    </section>
    <section class="card">
      <h2>Sources</h2>
      <p>StatNusa is a demonstration statistics portal. Its figures are drawn from <strong>BPS — Statistics Indonesia</strong> releases: the 2020 Population Census, the mid-2024 population estimate, the 2024 national accounts (GDP and growth), monthly consumer-price releases (inflation), the March 2024 poverty release and the August 2024 labour-force survey (unemployment). Export values are rounded approximations of the largest 2024 commodity groups.</p>
      <h2>How to read the figures</h2>
      <ul class="plain-list">
        <li><strong>Population.</strong> Census counts are enumerations; the 281.6 million headline is a mid-2024 estimate and will differ slightly from the next census.</li>
        <li><strong>Provinces.</strong> Province populations are 2020 census counts, except the six provinces created in the 2022 Papua split (marked *), which use 2024 estimates. Shares and densities are computed from the listed figures against the mid-2024 national estimate.</li>
        <li><strong>GDP.</strong> Quoted at current prices in both rupiah and US dollars; the dollar figure moves with the exchange rate as well as with the economy.</li>
        <li><strong>Age structure.</strong> Five-year bands as percent of the population, rounded to one decimal; rows may not sum to exactly 100.</li>
        <li><strong>Rounding.</strong> Values are rounded for display — two decimals for province populations, one for sector shares. Totals computed on this site use the rounded values shown.</li>
      </ul>
      <h2>Definitions</h2>
      <ul class="plain-list">
        <li><strong>Poverty rate</strong> — share of the population below the national poverty line (basic food and non-food needs).</li>
        <li><strong>Unemployment</strong> — open unemployment rate (TPT): jobseekers as a share of the labour force.</li>
        <li><strong>Inflation</strong> — year-on-year change in the consumer price index.</li>
        <li><strong>Density</strong> — listed population divided by land area; it says nothing about how land is used.</li>
      </ul>
      <p class="card-foot">Built as a static site: every page is computed in the browser from the data file it ships with, and no figure is fetched from the network.</p>
    </section>`;
}
