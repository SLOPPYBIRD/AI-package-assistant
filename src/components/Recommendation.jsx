import { useState } from 'react'
import RecommendationForm from './RecommendationForm.jsx'
import RecommendationResult from './RecommendationResult.jsx'
import { useAuth } from '../context/useAuth.js'
import { eventPackages } from '../data/eventPackages.js'

const initialForm = {
  customerName: '',
  email: '',
  phone: '',
  eventType: '',
  budget: '',
  guestCount: '',
  location: '',
  services: [],
  priority: 'balanced',
}

function createInitialForm(user) {
  if (!user) return initialForm

  return {
    ...initialForm,
    ...user.savedEvent,
    customerName: user.name || '',
    email: user.email || '',
    phone: user.phone || user.savedEvent?.phone || '',
    location: user.savedEvent?.location || user.location || '',
  }
}

const priorityLabels = {
  balanced: 'Balanced planning',
  budget: 'Stay within budget',
  premium: 'Premium experience',
}

function currency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

function estimateCost(pkg, form) {
  const budget = Number(form.budget)
  const guests = Number(form.guestCount)
  const [minPrice, maxPrice] = pkg.priceRange
  const [minGuests, maxGuests] = pkg.capacity
  const guestRatio = clamp((guests - minGuests) / Math.max(maxGuests - minGuests, 1), 0, 1)
  const base = minPrice + (maxPrice - minPrice) * guestRatio
  const serviceBoost = Math.max(form.services.length - 2, 0) * 5500
  const premiumBoost = form.priority === 'premium' ? 18000 : 0
  const budgetGuard = form.priority === 'budget' && budget ? Math.min(base, budget * 0.92) : base

  return Math.round((budgetGuard + serviceBoost + premiumBoost) / 1000) * 1000
}

function scorePackage(pkg, form) {
  const budget = Number(form.budget)
  const guests = Number(form.guestCount)
  const reasons = []
  let score = 0

  if (pkg.idealFor.includes(form.eventType)) {
    score += 34
    reasons.push(`Strong fit for ${form.eventType.toLowerCase()} events`)
  } else {
    score += 12
  }

  if (budget >= pkg.priceRange[0] && budget <= pkg.priceRange[1]) {
    score += 28
    reasons.push(`Fits the ${currency(budget)} budget band`)
  } else if (budget > pkg.priceRange[1]) {
    score += 18
    reasons.push('Leaves room for premium add-ons')
  } else {
    score += 8
  }

  if (guests >= pkg.capacity[0] && guests <= pkg.capacity[1]) {
    score += 22
    reasons.push(`Comfortably handles ${guests} guests`)
  } else if (guests < pkg.capacity[0]) {
    score += 11
  } else {
    score += 4
  }

  const matchedServices = form.services.filter((service) => pkg.services.includes(service))
  score += matchedServices.length * 5

  if (matchedServices.length > 0) {
    reasons.push(`Includes ${matchedServices.slice(0, 3).join(', ')}`)
  }

  if (form.priority === 'budget' && pkg.priceRange[0] <= budget) {
    score += 8
    reasons.unshift(`Prioritizes cost control with a starting range from ${currency(pkg.priceRange[0])}`)
  }

  if (form.priority === 'premium') {
    if (pkg.id === 'premium') {
      score += 10
      reasons.unshift('Prioritizes premium decor, coordination, and guest experience')
    } else if (budget > pkg.priceRange[1]) {
      reasons.unshift('Keeps budget available for premium add-ons and upgrades')
    }
  }

  if (form.priority === 'balanced' && pkg.id === 'classic') {
    score += 6
    reasons.unshift('Balances budget, service coverage, and event execution support')
  }

  if (form.eventType === 'Corporate' && pkg.id === 'corporate') score += 14

  return { pkg, score, reasons, matchedServices }
}

function getRecommendation(form) {
  const ranked = eventPackages
    .map((pkg) => scorePackage(pkg, form))
    .sort((a, b) => b.score - a.score)

  const best = ranked[0]
  const estimatedCost = estimateCost(best.pkg, form)
  const missingServices = form.services.filter((service) => !best.pkg.services.includes(service))
  const addOns = [...new Set([...missingServices, ...best.pkg.addOns])].slice(0, 4)
  const budget = Number(form.budget)
  const guests = Number(form.guestCount)
  const guidance = []

  if (budget < best.pkg.priceRange[0]) {
    guidance.push(
      `Your budget is below this package's usual starting range. Reduce premium services or start with ${best.pkg.name} plus selected add-ons.`,
    )
  }

  if (budget > best.pkg.priceRange[1]) {
    guidance.push('There is extra budget available for upgraded decor, entertainment, or guest experience add-ons.')
  }

  if (guests > best.pkg.capacity[1]) {
    guidance.push('Guest count is above the usual capacity, so SLV Events should confirm venue scale and staffing.')
  }

  if (guests < best.pkg.capacity[0]) {
    guidance.push('Guest count is intimate for this package; consider trimming service scope if cost control is the priority.')
  }

  return {
    ...best,
    estimatedCost,
    addOns,
    guidance,
    priority: priorityLabels[form.priority],
    customerName: form.customerName.trim(),
    email: form.email.trim(),
    phone: form.phone.trim(),
    location: form.location.trim(),
    ranked,
  }
}

function validate(form) {
  const errors = {}
  const budget = Number(form.budget)
  const guests = Number(form.guestCount)

  if (!form.eventType) errors.eventType = 'Select an event type.'
  if (!form.customerName.trim()) errors.customerName = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Enter a valid email.'
  if (!/^[0-9]{10}$/.test(form.phone.trim())) errors.phone = 'Enter a valid 10-digit phone number.'
  if (!form.budget) errors.budget = 'Enter an approximate budget.'
  if (form.budget && (Number.isNaN(budget) || budget < 10000)) errors.budget = 'Budget should be at least Rs. 10,000.'
  if (!form.guestCount) errors.guestCount = 'Enter the expected guest count.'
  if (form.guestCount && (Number.isNaN(guests) || guests < 10)) errors.guestCount = 'Guest count should be at least 10.'
  if (!form.location.trim()) errors.location = 'Enter the event location.'
  if (form.services.length === 0) errors.services = 'Choose at least one required service.'

  return errors
}

function Recommendation() {
  const { currentUser, isSignedIn, saveEventDetails } = useAuth()
  const [form, setForm] = useState(() => createInitialForm(currentUser))
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setResult(null)
      return
    }

    const nextResult = getRecommendation(form)
    setResult(nextResult)
    saveEventDetails({
      customerName: form.customerName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      eventType: form.eventType,
      budget: form.budget,
      guestCount: form.guestCount,
      location: form.location.trim(),
      services: form.services,
      priority: form.priority,
    })
  }

  return (
    <section className="assistant-section" id="assistant">
      <div className="section-heading">
        <p className="eyebrow">Recommendation engine</p>
        <h2>Tell us the event plan. Get a package recommendation instantly.</h2>
      </div>

      <div className="assistant-layout">
        <RecommendationForm
          errors={errors}
          form={form}
          isSignedIn={isSignedIn}
          priorityLabels={priorityLabels}
          setErrors={setErrors}
          setForm={setForm}
          onSubmit={handleSubmit}
        />

        <RecommendationResult result={result} />
      </div>
    </section>
  )
}

export default Recommendation
