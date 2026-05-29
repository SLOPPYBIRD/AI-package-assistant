import Recommendation from '../components/Recommendation.jsx'

function AssistantPage() {
  return (
    <div className="route-page assistant-page">
      <section className="page-hero compact-hero">
        <p className="eyebrow">AI recommendation flow</p>
        <h1>Match every customer enquiry to the right SLV Events package.</h1>
        <p>
          Enter event details once and get a clear package, price estimate,
          reasoning, and add-on direction for the planning team.
        </p>
      </section>
      <Recommendation />
    </div>
  )
}

export default AssistantPage
