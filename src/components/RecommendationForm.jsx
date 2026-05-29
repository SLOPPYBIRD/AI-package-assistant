import { useMemo } from 'react'
import { eventTypes, services } from '../data/eventPackages.js'

function RecommendationForm({ errors, form, isSignedIn, priorityLabels, setErrors, setForm, onSubmit }) {
  const selectedServices = useMemo(() => new Set(form.services), [form.services])

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  function toggleService(service) {
    setForm((current) => {
      const exists = current.services.includes(service)
      return {
        ...current,
        services: exists
          ? current.services.filter((item) => item !== service)
          : [...current.services, service],
      }
    })
    setErrors((current) => ({ ...current, services: '' }))
  }

  return (
    <form className="recommendation-form" onSubmit={onSubmit} noValidate>
      <div className="form-banner">
        <span>01</span>
        <div>
          <strong>Event details</strong>
          <p>
            {isSignedIn
              ? 'Your saved details are ready. Update anything before getting a recommendation.'
              : 'Share your details once, then sign up to save them for next time.'}
          </p>
        </div>
      </div>

      <div className="form-grid">
        <label>
          Full name
          <input
            name="customerName"
            onChange={updateField}
            placeholder="Example: Sandesh"
            type="text"
            value={form.customerName}
          />
          {errors.customerName && <span className="error-text">{errors.customerName}</span>}
        </label>

        <label>
          Email
          <input
            name="email"
            onChange={updateField}
            placeholder="Example: you@email.com"
            type="email"
            value={form.email}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </label>

        <label>
          Phone
          <input
            name="phone"
            onChange={updateField}
            placeholder="10-digit mobile number"
            type="tel"
            value={form.phone}
          />
          {errors.phone && <span className="error-text">{errors.phone}</span>}
        </label>

        <label>
          Event type
          <select name="eventType" value={form.eventType} onChange={updateField}>
            <option value="">Select event type</option>
            {eventTypes.map((eventType) => (
              <option key={eventType} value={eventType}>
                {eventType}
              </option>
            ))}
          </select>
          {errors.eventType && <span className="error-text">{errors.eventType}</span>}
        </label>

        <label>
          Budget
          <input
            min="10000"
            name="budget"
            onChange={updateField}
            placeholder="Example: 150000"
            type="number"
            value={form.budget}
          />
          {errors.budget && <span className="error-text">{errors.budget}</span>}
        </label>

        <label>
          Guest count
          <input
            min="10"
            name="guestCount"
            onChange={updateField}
            placeholder="Example: 180"
            type="number"
            value={form.guestCount}
          />
          {errors.guestCount && <span className="error-text">{errors.guestCount}</span>}
        </label>

        <label>
          Location
          <input
            name="location"
            onChange={updateField}
            placeholder="Example: Bengaluru"
            type="text"
            value={form.location}
          />
          {errors.location && <span className="error-text">{errors.location}</span>}
        </label>
      </div>

      <fieldset className="service-picker">
        <legend>Required services</legend>
        <div>
          {services.map((service) => (
            <button
              className={selectedServices.has(service) ? 'service-chip active' : 'service-chip'}
              key={service}
              onClick={() => toggleService(service)}
              type="button"
            >
              {service}
            </button>
          ))}
        </div>
        {errors.services && <span className="error-text">{errors.services}</span>}
      </fieldset>

      <fieldset className="priority-picker">
        <legend>Planning priority</legend>
        {Object.entries(priorityLabels).map(([value, label]) => (
          <label key={value}>
            <input
              checked={form.priority === value}
              name="priority"
              onChange={updateField}
              type="radio"
              value={value}
            />
            <span>{label}</span>
          </label>
        ))}
      </fieldset>

      <button className="primary-button form-submit" type="submit">
        Recommend Package
      </button>
    </form>
  )
}

export default RecommendationForm
