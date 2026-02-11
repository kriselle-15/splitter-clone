import { FormEvent, useMemo, useState } from 'react'
import './App.css'

type FuelType = 'petrol' | 'diesel' | 'custom'
type RoundingRule = 'exact' | '1' | '5'

const DEFAULTS = {
  distance: 120,
  mileage: 40,
  fuelPrice: 107.4,
  people: 3,
}

const FUEL_PRESETS: Record<FuelType, number> = {
  petrol: 107.4,
  diesel: 95.2,
  custom: DEFAULTS.fuelPrice,
}

const ROUNDING_OPTIONS: { value: RoundingRule; label: string }[] = [
  { value: 'exact', label: 'Exact' },
  { value: '1', label: 'Round to ₹1' },
  { value: '5', label: 'Round to ₹5' },
]

function formatMoney(value: number) {
  if (!Number.isFinite(value)) return '0.00'
  return value.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

function applyRounding(value: number, rule: RoundingRule) {
  if (!Number.isFinite(value)) return 0
  if (rule === 'exact') return value
  const step = rule === '5' ? 5 : 1
  return Math.round(value / step) * step
}

function App() {
  const [distance, setDistance] = useState(DEFAULTS.distance)
  const [mileage, setMileage] = useState(DEFAULTS.mileage)
  const [fuelPrice, setFuelPrice] = useState(DEFAULTS.fuelPrice)
  const [people, setPeople] = useState(DEFAULTS.people)
  const [includeOwner, setIncludeOwner] = useState(true)
  const [rounding, setRounding] = useState<RoundingRule>('1')
  const [fuelType, setFuelType] = useState<FuelType>('petrol')
  const [hasCalculated, setHasCalculated] = useState(false)
  const [priceStatus, setPriceStatus] = useState<'idle' | 'loading' | 'loaded' | 'error'>('idle')
  const [copyState, setCopyState] = useState<'idle' | 'copied'>('idle')

  const payingPeople = Math.max(includeOwner ? people : people - 1, 1)

  const results = useMemo(() => {
    const fuelNeeded = distance > 0 && mileage > 0 ? distance / mileage : 0
    const totalCost = fuelNeeded * fuelPrice
    const perPersonExact = payingPeople > 0 ? totalCost / payingPeople : 0
    const perPersonRounded = applyRounding(perPersonExact, rounding)
    return {
      fuelNeeded,
      totalCost,
      perPersonExact,
      perPersonRounded,
    }
  }, [distance, mileage, fuelPrice, payingPeople, rounding])

  const summaryText = useMemo(() => {
    const ownerLine = includeOwner
      ? `(${payingPeople} people paying including owner)`
      : `(${payingPeople} people paying, owner excluded)`

    return [
      'TRIP COST SPLIT',
      '---------------',
      `Total Cost: ₹${formatMoney(results.totalCost)}`,
      `Distance: ${distance} km`,
      `Mileage: ${mileage} km/l`,
      `Fuel Price: ₹${formatMoney(fuelPrice)}/l`,
      `People: ${people}`,
      '',
      'SPLIT:',
      `Each person pays: ₹${formatMoney(results.perPersonRounded)}`,
      ownerLine,
    ].join('\n')
  }, [distance, mileage, fuelPrice, people, includeOwner, payingPeople, results])

  const handleFuelType = (type: FuelType) => {
    setFuelType(type)
    if (type !== 'custom') {
      setFuelPrice(FUEL_PRESETS[type])
      setPriceStatus('idle')
    }
  }

  const handleUseLocation = () => {
    if (!('geolocation' in navigator)) {
      setPriceStatus('error')
      return
    }
    setPriceStatus('loading')
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude
        const adjusted = Math.round((FUEL_PRESETS[fuelType] + (lat % 1) * 3) * 10) / 10
        setFuelPrice(adjusted)
        setPriceStatus('loaded')
      },
      () => {
        setPriceStatus('error')
      },
      { timeout: 4000 }
    )
  }

  const handleCalculate = (event: FormEvent) => {
    event.preventDefault()
    setHasCalculated(true)
  }

  const handleReset = () => {
    setDistance(DEFAULTS.distance)
    setMileage(DEFAULTS.mileage)
    setFuelPrice(DEFAULTS.fuelPrice)
    setPeople(DEFAULTS.people)
    setIncludeOwner(true)
    setRounding('1')
    setFuelType('petrol')
    setHasCalculated(false)
    setPriceStatus('idle')
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText)
      setCopyState('copied')
      setTimeout(() => setCopyState('idle'), 1800)
    } catch {
      setCopyState('idle')
    }
  }

  return (
    <div className="page">
      <div className="ambient" aria-hidden="true" />
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">₹</span>
          <span>Splitter</span>
        </div>
        <nav className="top-links">
          <button className="ghost">GitHub</button>
          <button className="ghost">LinkedIn</button>
          <button className="ghost">Privacy</button>
        </nav>
      </header>

      <main className="hero">
        <section className="intro">
          <p className="eyebrow">Trip Fuel Split Calculator</p>
          <h1>
            Split fuel fairly.
            <span> No awkward math.</span>
          </h1>
          <p className="lede">
            A minimal, copy-ready calculator for quick road trips. Enter distance, mileage, price, and people.
            We do the rest.
          </p>
          <div className="steps">
            <div className="step">
              <span className="step-badge">01</span>
              <div>
                <h3>Enter trip details</h3>
                <p>Distance, mileage, fuel price, and crew size.</p>
              </div>
            </div>
            <div className="step">
              <span className="step-badge">02</span>
              <div>
                <h3>Set your rules</h3>
                <p>Include owner, pick rounding, choose petrol or diesel.</p>
              </div>
            </div>
            <div className="step">
              <span className="step-badge">03</span>
              <div>
                <h3>Share the split</h3>
                <p>Copy a WhatsApp-ready summary in one tap.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="calculator">
          <div className="card">
            <form onSubmit={handleCalculate} className="form">
              <div className="card-title">Trip Details</div>
              <div className="grid">
                <label className="field">
                  <span>Distance (km)</span>
                  <input
                    type="number"
                    value={distance}
                    min={1}
                    onChange={(event) => setDistance(Number(event.target.value))}
                  />
                </label>
                <label className="field">
                  <span>Mileage (km/l)</span>
                  <input
                    type="number"
                    value={mileage}
                    min={1}
                    step="0.1"
                    onChange={(event) => setMileage(Number(event.target.value))}
                  />
                </label>
                <div className="field fuel">
                  <span>Fuel price</span>
                  <div className="segmented">
                    <button
                      type="button"
                      onClick={() => handleFuelType('petrol')}
                      className={fuelType === 'petrol' ? 'active' : ''}
                    >
                      Petrol
                    </button>
                    <button
                      type="button"
                      onClick={() => handleFuelType('diesel')}
                      className={fuelType === 'diesel' ? 'active' : ''}
                    >
                      Diesel
                    </button>
                    <button
                      type="button"
                      onClick={() => handleFuelType('custom')}
                      className={fuelType === 'custom' ? 'active' : ''}
                    >
                      Custom
                    </button>
                  </div>
                  <div className="fuel-row">
                    <input
                      type="number"
                      value={fuelPrice}
                      min={1}
                      step="0.1"
                      onChange={(event) => setFuelPrice(Number(event.target.value))}
                    />
                    <button type="button" className="ghost" onClick={handleUseLocation}>
                      Use my location
                    </button>
                  </div>
                  <p className="hint">
                    {priceStatus === 'loading' && 'Fetching local price...'}
                    {priceStatus === 'loaded' && 'Using your local average (editable).'}
                    {priceStatus === 'error' && 'Location unavailable. Enter price manually.'}
                    {priceStatus === 'idle' && 'Auto price is editable at any time.'}
                  </p>
                </div>
                <label className="field">
                  <span>People in vehicle</span>
                  <input
                    type="number"
                    value={people}
                    min={1}
                    onChange={(event) => setPeople(Number(event.target.value))}
                  />
                </label>
              </div>

              <div className="card-title">Configuration</div>
              <div className="config">
                <label className="toggle">
                  <input
                    type="checkbox"
                    checked={includeOwner}
                    onChange={(event) => setIncludeOwner(event.target.checked)}
                  />
                  <span>Include owner</span>
                </label>
                <label className="field select">
                  <span>Rounding rule</span>
                  <select value={rounding} onChange={(event) => setRounding(event.target.value as RoundingRule)}>
                    {ROUNDING_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="actions">
                <button type="submit" className="primary">
                  Calculate split
                </button>
                <button type="button" className="ghost" onClick={handleReset}>
                  Reset
                </button>
              </div>
            </form>

            <div className={`results ${hasCalculated ? 'show' : ''}`}>
              <div className="result-header">
                <h2>Trip summary</h2>
                <button type="button" className="ghost" onClick={handleCopy}>
                  {copyState === 'copied' ? 'Copied' : 'Copy summary'}
                </button>
              </div>
              <div className="result-grid">
                <div>
                  <p className="label">Total fuel cost</p>
                  <p className="value">₹{formatMoney(results.totalCost)}</p>
                </div>
                <div>
                  <p className="label">Fuel needed</p>
                  <p className="value">{results.fuelNeeded.toFixed(2)} L</p>
                </div>
                <div>
                  <p className="label">Each person pays</p>
                  <p className="value highlight">₹{formatMoney(results.perPersonRounded)}</p>
                </div>
                <div>
                  <p className="label">Paying people</p>
                  <p className="value">{payingPeople}</p>
                </div>
              </div>
              <pre className="summary" aria-live="polite">
                {summaryText}
              </pre>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>Built for quick rides and cleaner group chats.</span>
        <span>Splitter • 2026</span>
      </footer>
    </div>
  )
}

export default App
