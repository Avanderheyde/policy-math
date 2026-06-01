import './styles.css'

let activeMarket = 'home'

const mkRates = (base, spread = 5) => ({
  US: { 2025: [base + 1.8, base + 3.2, base - 1.1, base + 0.4, base + 2.1], 2024: [base + 0.8, base + 2.4, base - 1.8, base - 0.2, base + 1.3], 2023: [base - 0.4, base + 1.5, base - 2.5, base - 1.0, base + 0.5] },
  FL: { 2025: [base + 4.2, base + 5.6, base + 1.1, base + 3.7, base + 4.9], 2024: [base + 3.2, base + 4.7, base + 0.5, base + 2.8, base + 3.9], 2023: [base + 2.1, base + 3.8, base - 0.2, base + 1.9, base + 3.0] },
  CA: { 2025: [base + 0.7, base + 2.0, base - 2.2, base - 0.4, base + 1.2], 2024: [base - 0.1, base + 1.3, base - 2.8, base - 1.0, base + 0.5], 2023: [base - 1.0, base + 0.4, base - 3.4, base - 1.7, base - 0.1] },
  TX: { 2025: [base + 2.8, base + 4.4, base + 0.3, base + 1.8, base + 3.4], 2024: [base + 1.9, base + 3.5, base - 0.5, base + 1.0, base + 2.5], 2023: [base + 0.8, base + 2.7, base - 1.2, base + 0.2, base + 1.6] }
})

const datasets = {
  home: {
    title: 'Homeowners',
    names: ['State Farm', 'Allstate', 'USAA', 'Liberty Mutual', 'Farmers'],
    label: 'claims closed without payment',
    paidLabel: 'Paid-claim probability',
    defaultPremium: 500,
    defaultDeductible: 5000,
    defaultAsset: 25000,
    defaultClaimProbability: 5,
    defaultCatastrophicLoss: 250000,
    defaultCoverageShare: 85,
    defaultYears: 20,
    assetLabel: 'Average covered claim size',
    claimLabel: 'Claim probability, annual',
    catastropheLabel: 'Catastrophic property loss scenario',
    interpretation: 'Home insurance is often lender-required, so this is accountability and deductible strategy, not a clean opt-out call.',
    rates: {
      US: { 2025: [43.8, 45.7, 42.2, 44.5, 44.9], 2024: [41.9, 44.8, 40.7, 42.6, 43.4], 2023: [39.8, 42.1, 38.9, 40.2, 41.0] },
      FL: { 2025: [48.4, 51.2, 46.1, 49.7, 50.5], 2024: [45.9, 49.6, 44.3, 47.4, 48.8], 2023: [43.0, 46.2, 41.7, 44.0, 45.5] },
      CA: { 2025: [45.0, 47.8, 43.1, 46.2, 46.9], 2024: [42.4, 45.6, 41.1, 43.9, 44.8], 2023: [40.5, 43.2, 39.4, 41.6, 42.0] },
      TX: { 2025: [44.7, 48.5, 43.5, 45.9, 46.4], 2024: [42.8, 46.1, 41.8, 43.5, 44.7], 2023: [40.2, 43.9, 39.6, 41.4, 42.8] }
    },
    complaints: { 'State Farm': 0.83, Allstate: 1.18, USAA: 0.74, 'Liberty Mutual': 1.05, Farmers: 1.12 }
  },
  health: {
    title: 'Health',
    names: ['UnitedHealthcare', 'Elevance', 'Cigna', 'Aetna', 'Kaiser'],
    label: 'claims denied or unpaid',
    paidLabel: 'Expected payout probability',
    defaultPremium: 650,
    defaultDeductible: 3500,
    defaultAsset: 12000,
    defaultClaimProbability: 68,
    defaultCatastrophicLoss: 300000,
    defaultCoverageShare: 90,
    defaultYears: 30,
    assetLabel: 'Annual expected medical spend',
    claimLabel: 'Chance you use meaningful care, annual',
    catastropheLabel: 'Catastrophic medical bill scenario',
    interpretation: 'Health insurance can often be opted out of, but opting out means funding routine care, surviving tail risk, and losing negotiated network rates.',
    rates: {
      US: { 2025: [23.4, 18.8, 20.6, 17.9, 12.5], 2024: [22.1, 18.0, 19.4, 17.2, 12.0], 2023: [20.5, 17.3, 18.8, 16.5, 11.4] },
      FL: { 2025: [25.1, 20.2, 22.4, 19.1, 13.7], 2024: [23.8, 19.5, 21.1, 18.2, 13.0], 2023: [22.7, 18.6, 20.0, 17.4, 12.4] },
      CA: { 2025: [21.2, 17.4, 18.6, 16.8, 10.9], 2024: [20.1, 16.6, 17.8, 16.0, 10.6], 2023: [18.9, 15.8, 17.0, 15.3, 10.2] },
      TX: { 2025: [24.5, 19.7, 21.8, 18.6, 13.2], 2024: [23.0, 18.8, 20.7, 17.9, 12.5], 2023: [21.9, 18.1, 19.8, 17.1, 11.9] }
    },
    complaints: { UnitedHealthcare: 1.26, Elevance: 1.08, Cigna: 1.16, Aetna: 0.98, Kaiser: 0.72 }
  },
  auto: {
    title: 'Auto', names: ['State Farm', 'GEICO', 'Progressive', 'Allstate', 'USAA'], label: 'claims closed without payment', paidLabel: 'Paid-claim probability',
    defaultPremium: 180, defaultDeductible: 1000, defaultAsset: 9000, defaultClaimProbability: 8, defaultCatastrophicLoss: 85000, defaultCoverageShare: 80, defaultYears: 35,
    assetLabel: 'Average covered accident claim', claimLabel: 'Accident claim probability, annual', catastropheLabel: 'Catastrophic accident liability scenario',
    interpretation: 'Auto is partly mandatory and partly optional. Liability is ruin protection; collision/comprehensive is repair-cost transfer.', rates: mkRates(28), complaints: { 'State Farm': .86, GEICO: 1.04, Progressive: .98, Allstate: 1.18, USAA: .74 }
  },
  flood: {
    title: 'Flood', names: ['NFIP', 'Neptune Flood', 'Assurant', 'Zurich', 'Aon Edge'], label: 'claims closed without payment', paidLabel: 'Paid-claim probability',
    defaultPremium: 95, defaultDeductible: 2000, defaultAsset: 45000, defaultClaimProbability: 2.5, defaultCatastrophicLoss: 180000, defaultCoverageShare: 75, defaultYears: 20,
    assetLabel: 'Average covered flood claim', claimLabel: 'Flood claim probability, annual', catastropheLabel: 'Catastrophic flood loss scenario',
    interpretation: 'Flood is tail-risk heavy. The expected payout line can look small until one severe event dominates the decision.', rates: mkRates(34), complaints: { NFIP: .92, 'Neptune Flood': .88, Assurant: 1.11, Zurich: .97, 'Aon Edge': 1.03 }
  },
  pet: {
    title: 'Pet', names: ['Trupanion', 'Nationwide Pet', 'Healthy Paws', 'Embrace', 'Pets Best'], label: 'claims denied or unpaid', paidLabel: 'Expected payout probability',
    defaultPremium: 65, defaultDeductible: 500, defaultAsset: 2200, defaultClaimProbability: 32, defaultCatastrophicLoss: 12000, defaultCoverageShare: 80, defaultYears: 10,
    assetLabel: 'Annual expected vet spend', claimLabel: 'Vet claim probability, annual', catastropheLabel: 'Emergency vet bill scenario',
    interpretation: 'Pet insurance is a clean self-insure comparison because most people can choose to opt out and build a reserve.', rates: mkRates(21), complaints: { Trupanion: .95, 'Nationwide Pet': 1.22, 'Healthy Paws': .86, Embrace: .91, 'Pets Best': 1.04 }
  },
  travel: {
    title: 'Travel', names: ['Allianz Travel', 'AIG Travel Guard', 'Generali', 'Berkshire Travel', 'World Nomads'], label: 'claims denied or unpaid', paidLabel: 'Expected payout probability',
    defaultPremium: 55, defaultDeductible: 0, defaultAsset: 3500, defaultClaimProbability: 12, defaultCatastrophicLoss: 50000, defaultCoverageShare: 70, defaultYears: 1,
    assetLabel: 'Average trip loss exposure', claimLabel: 'Trip claim probability', catastropheLabel: 'Emergency travel loss scenario',
    interpretation: 'Travel insurance is mostly event-specific. The key question is whether medical evacuation and interruption risk justify the premium.', rates: mkRates(30), complaints: { 'Allianz Travel': .94, 'AIG Travel Guard': 1.08, Generali: 1.02, 'Berkshire Travel': .89, 'World Nomads': 1.18 }
  },
  disability: {
    title: 'Disability', names: ['Unum', 'MetLife', 'The Hartford', 'Guardian', 'Mutual of Omaha'], label: 'claims denied or unpaid', paidLabel: 'Expected payout probability',
    defaultPremium: 120, defaultDeductible: 0, defaultAsset: 42000, defaultClaimProbability: 3, defaultCatastrophicLoss: 500000, defaultCoverageShare: 60, defaultYears: 30,
    assetLabel: 'Annual income benefit at risk', claimLabel: 'Disability claim probability, annual', catastropheLabel: 'Lost earnings catastrophe scenario',
    interpretation: 'Disability is mostly income-ruin protection. Expected value understates the purpose because one valid claim can protect years of earnings.', rates: mkRates(18), complaints: { Unum: 1.2, MetLife: .96, 'The Hartford': .91, Guardian: .82, 'Mutual of Omaha': .89 }
  },
  ltc: {
    title: 'Long-term care', names: ['Genworth', 'Mutual of Omaha', 'New York Life', 'Northwestern Mutual', 'John Hancock'], label: 'claims denied or unpaid', paidLabel: 'Expected payout probability',
    defaultPremium: 240, defaultDeductible: 0, defaultAsset: 90000, defaultClaimProbability: 2, defaultCatastrophicLoss: 350000, defaultCoverageShare: 70, defaultYears: 25,
    assetLabel: 'Annual care cost exposure', claimLabel: 'LTC claim probability, annual', catastropheLabel: 'Long-term care cost scenario',
    interpretation: 'Long-term care insurance protects against a slow-moving ruin scenario: years of care costs rather than one sudden bill.', rates: mkRates(16), complaints: { Genworth: 1.35, 'Mutual of Omaha': .9, 'New York Life': .72, 'Northwestern Mutual': .7, 'John Hancock': 1.1 }
  },
  life: {
    title: 'Life', names: ['Northwestern Mutual', 'New York Life', 'MassMutual', 'Prudential', 'MetLife'], label: 'claims denied, delayed, or disputed', paidLabel: 'Benefit reliability probability',
    defaultPremium: 75, defaultDeductible: 0, defaultAsset: 500000, defaultClaimProbability: .2, defaultCatastrophicLoss: 500000, defaultCoverageShare: 100, defaultYears: 30,
    assetLabel: 'Death benefit amount', claimLabel: 'Mortality claim probability, annual', catastropheLabel: 'Family support need',
    interpretation: 'Life insurance is not a routine-claims product. The chart is about family ruin protection versus investing premiums.', rates: mkRates(5), complaints: { 'Northwestern Mutual': .62, 'New York Life': .66, MassMutual: .7, Prudential: .95, MetLife: 1.02 }
  }
}

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const pct = value => `${value.toFixed(1)}%`
const $ = id => document.getElementById(id)
const dataset = () => datasets[activeMarket]

function rowsFor(state, year) {
  const d = dataset()
  return d.names.map((name, i) => {
    const nonpay = d.rates[state][year][i]
    const previous = d.rates[state][Math.max(2023, Number(year) - 1)]?.[i] ?? nonpay - 1.8
    return { name, nonpay, previous, paid: 100 - nonpay, complaint: d.complaints[name] }
  }).sort((a, b) => b.nonpay - a.nonpay)
}

function renderLeaderboard() {
  activeMarket = $('marketFilter').value
  const state = $('stateFilter').value
  const year = $('yearFilter').value
  const d = dataset()
  const rows = rowsFor(state, year)
  document.querySelector('th:nth-child(3)').textContent = d.label[0].toUpperCase() + d.label.slice(1)
  document.querySelector('th:nth-child(5)').textContent = d.paidLabel
  $('leaderboardRows').innerHTML = rows.map((row, index) => {
    const delta = row.nonpay - row.previous
    return `<tr>
      <td>${index + 1}</td>
      <td><button class="link-button" data-profile="${row.name}">${row.name}</button></td>
      <td><div class="rate"><span style="width:${row.nonpay}%"></span></div><strong>${pct(row.nonpay)}</strong></td>
      <td class="${delta >= 0 ? 'bad' : 'good'}">${delta >= 0 ? '+' : ''}${pct(delta)}</td>
      <td>${pct(row.paid)}</td>
    </tr>`
  }).join('')
  renderProfiles(state, year)
  syncInsurers()
}

function renderProfiles(state, year) {
  const rows = rowsFor(state, year)
  const d = dataset()
  const median = [...rows].sort((a, b) => a.nonpay - b.nonpay)[Math.floor(rows.length / 2)].nonpay
  $('profileGrid').innerHTML = rows.map(row => `
    <article class="profile-card" id="profile-${row.name.replaceAll(' ', '-')}">
      <div>
        <h3>${row.name}</h3>
        <p><strong>${pct(row.nonpay)}</strong> modeled ${year} ${d.label} in ${state}.</p>
      </div>
      <dl>
        <div><dt>Vs median</dt><dd>${row.nonpay >= median ? '+' : ''}${pct(row.nonpay - median)}</dd></div>
        <div><dt>Payout probability</dt><dd>${pct(row.paid)}</dd></div>
        <div><dt>Complaint ratio</dt><dd>${row.complaint.toFixed(2)}</dd></div>
      </dl>
    </article>`).join('')
}

function syncInsurers() {
  const state = $('calcState').value
  const year = $('yearFilter').value
  const current = $('insurer').value
  const rows = rowsFor(state, year)
  $('insurer').innerHTML = rows.map(row => `<option value="${row.name}">${row.name} (${pct(row.nonpay)} friction)</option>`).join('')
  if ([...$('insurer').options].some(option => option.value === current)) $('insurer').value = current
}

function applyMarketDefaults(resetValues = false) {
  const d = dataset()
  $('assetLabel').textContent = d.assetLabel
  $('claimLabel').textContent = d.claimLabel
  $('premiumLabel').textContent = `Monthly ${d.title.toLowerCase()} premium`
  $('deductibleLabel').textContent = activeMarket === 'health' ? 'Deductible / first-dollar exposure' : 'Deductible / retained exposure'
  if (resetValues) {
    $('premium').value = d.defaultPremium
    $('deductible').value = d.defaultDeductible
    $('homeValue').value = d.defaultAsset
    $('claimProbability').value = d.defaultClaimProbability
    $('catastrophicLoss').value = d.defaultCatastrophicLoss
    $('coverageShare').value = d.defaultCoverageShare
    $('years').value = d.defaultYears
  }
  $('catastropheLabel').textContent = d.catastropheLabel
  document.querySelectorAll('.toggle').forEach(btn => btn.classList.toggle('active', btn.dataset.market === activeMarket))
}

function futureValue(monthly, years, annualReturn) {
  const months = years * 12
  const monthlyRate = annualReturn / 100 / 12
  if (monthlyRate === 0) return monthly * months
  return monthly * (((1 + monthlyRate) ** months - 1) / monthlyRate)
}


function renderEvChart({ premium, years, returnRate, claimProbability, paidProbability, deductible, assetOrSpend, catastrophicLoss, coverageShare }) {
  const svg = $('evChart')
  const width = 680, height = 280
  const pad = { left: 58, right: 18, top: 18, bottom: 42 }
  const pointsInvest = []
  const pointsClaim = []
  const pointsShield = []
  const annualPremium = premium * 12
  const expectedAnnualPaid = Math.max(0, (assetOrSpend - deductible)) * claimProbability * paidProbability
  const effectiveShield = Math.max(0, catastrophicLoss - deductible) * paidProbability * coverageShare
  for (let year = 0; year <= years; year++) {
    pointsInvest.push({ year, value: futureValue(premium, year, returnRate) })
    pointsClaim.push({ year, value: expectedAnnualPaid * year })
    pointsShield.push({ year, value: effectiveShield })
  }
  const maxValue = Math.max(1, ...pointsInvest.map(p => p.value), ...pointsClaim.map(p => p.value), ...pointsShield.map(p => p.value))
  const x = year => pad.left + (year / years) * (width - pad.left - pad.right)
  const y = value => height - pad.bottom - (value / maxValue) * (height - pad.top - pad.bottom)
  const path = points => points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${x(p.year).toFixed(1)} ${y(p.value).toFixed(1)}`).join(' ')
  const crossover = pointsInvest.find(p => p.value >= effectiveShield)
  const crossoverLabel = crossover
    ? `At about year ${crossover.year}, invested premiums exceed the insurer-adjusted catastrophe shield of ${money.format(effectiveShield)}. That does not mean risk disappears; it means your reserve is larger than this modeled protection amount.`
    : `Within ${years} years, invested premiums do not catch up to the insurer-adjusted catastrophe shield of ${money.format(effectiveShield)}.`
  $('crossoverText').textContent = crossoverLabel
  const ticks = [0, .25, .5, .75, 1].map(t => maxValue * t)
  const yearTicks = [0, Math.round(years / 2), years]
  svg.innerHTML = `
    <defs>
      <linearGradient id="investFill" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="oklch(58% 0.16 145 / .24)" />
        <stop offset="1" stop-color="oklch(58% 0.16 145 / 0)" />
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="${width}" height="${height}" rx="14" fill="oklch(98% 0.006 75)" />
    ${ticks.map(v => `<g><line x1="${pad.left}" x2="${width-pad.right}" y1="${y(v)}" y2="${y(v)}" stroke="oklch(88% 0.016 72)"/><text x="${pad.left-10}" y="${y(v)+4}" text-anchor="end" class="chart-label">${money.format(v).replace(',000','k')}</text></g>`).join('')}
    ${yearTicks.map(v => `<text x="${x(v)}" y="${height-16}" text-anchor="middle" class="chart-label">Y${v}</text>`).join('')}
    <path d="${path(pointsInvest)} L ${x(years)} ${height-pad.bottom} L ${pad.left} ${height-pad.bottom} Z" fill="url(#investFill)" />
    <path d="${path(pointsShield)}" fill="none" stroke="oklch(50% 0.15 255)" stroke-width="4" stroke-linecap="round" stroke-dasharray="8 7" />
    <path d="${path(pointsClaim)}" fill="none" stroke="oklch(56% 0.16 35)" stroke-width="4" stroke-linecap="round" />
    <path d="${path(pointsInvest)}" fill="none" stroke="oklch(52% 0.14 145)" stroke-width="4" stroke-linecap="round" />
    <circle cx="${x(years)}" cy="${y(pointsInvest.at(-1).value)}" r="5" fill="oklch(52% 0.14 145)" />
    <circle cx="${x(years)}" cy="${y(pointsClaim.at(-1).value)}" r="5" fill="oklch(56% 0.16 35)" />
    <circle cx="${x(years)}" cy="${y(pointsShield.at(-1).value)}" r="5" fill="oklch(50% 0.15 255)" />
    <text x="${x(years)-8}" y="${y(pointsInvest.at(-1).value)-10}" text-anchor="end" class="chart-value">${money.format(pointsInvest.at(-1).value)}</text>
    <text x="${x(years)-8}" y="${y(pointsClaim.at(-1).value)+18}" text-anchor="end" class="chart-value">${money.format(pointsClaim.at(-1).value)}</text>
    <text x="${x(years)-8}" y="${y(pointsShield.at(-1).value)-10}" text-anchor="end" class="chart-value">${money.format(pointsShield.at(-1).value)}</text>
  `
}

function calculate() {
  const premium = Number($('premium').value || 0)
  const deductible = Number($('deductible').value || 0)
  const assetOrSpend = Number($('homeValue').value || 0)
  const years = Number($('years').value || 1)
  const returnRate = Number($('returnRate').value || 0)
  const claimProbability = Number($('claimProbability').value || 0) / 100
  const catastrophicLoss = Number($('catastrophicLoss').value || 0)
  const coverageShare = Number($('coverageShare').value || 0) / 100
  const state = $('calcState').value
  const year = $('yearFilter').value
  const insurer = $('insurer').value || dataset().names[0]
  const row = rowsFor(state, year).find(item => item.name === insurer) || rowsFor(state, year)[0]
  const paidProbability = row.paid / 100
  const invested = futureValue(premium, years, returnRate)
  const premiumsPaid = premium * 12 * years
  const expectedPaidClaimBreakEven = invested / years
  const grossLossNeeded = expectedPaidClaimBreakEven / Math.max(0.0001, claimProbability * paidProbability) + deductible
  const cap = activeMarket === 'home' ? Math.max(assetOrSpend * 4, 100000) : Math.max(assetOrSpend * 3, 25000)

  $('futureValue').textContent = money.format(invested)
  $('heroFutureValue').textContent = money.format(futureValue(500, 20, 7)).replace(',000', 'k')
  $('premiumsPaid').textContent = money.format(premiumsPaid)
  $('paidProbability').textContent = pct(row.paid)
  $('breakEven').textContent = `${money.format(expectedPaidClaimBreakEven)}/yr`
  const effectiveShield = Math.max(0, catastrophicLoss - deductible) * paidProbability * coverageShare
  $('grossLossNeeded').textContent = money.format(Math.min(grossLossNeeded, cap * 2))
  $('ruinProtection').textContent = money.format(effectiveShield)
  renderEvChart({ premium, years, returnRate, claimProbability, paidProbability, deductible, assetOrSpend, catastrophicLoss, coverageShare })
  const expectedAnnualPaid = Math.max(0, (assetOrSpend - deductible)) * claimProbability * paidProbability
  $('interpretation').textContent = `For ${insurer} in ${state}, the chart compares investing premiums against cumulative expected paid value of ${money.format(expectedAnnualPaid)}/yr. ${dataset().interpretation}`
}

function bind() {
  for (const id of ['marketFilter', 'stateFilter', 'yearFilter']) $(id).addEventListener('change', () => { renderLeaderboard(); applyMarketDefaults(id === 'marketFilter'); calculate() })
  $('calcState').addEventListener('change', () => { syncInsurers(); calculate() })
  document.querySelectorAll('.toggle').forEach(btn => btn.addEventListener('click', () => {
    activeMarket = btn.dataset.market
    $('marketFilter').value = activeMarket
    renderLeaderboard()
    applyMarketDefaults(true)
    calculate()
  }))
  for (const id of ['premium', 'deductible', 'homeValue', 'returnRate', 'claimProbability', 'years', 'insurer', 'catastrophicLoss', 'coverageShare']) $(id).addEventListener('input', calculate)
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-profile]')
    if (!button) return
    const target = document.getElementById(`profile-${button.dataset.profile.replaceAll(' ', '-')}`)
    target?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  })
}

renderLeaderboard()
applyMarketDefaults(false)
bind()
calculate()
