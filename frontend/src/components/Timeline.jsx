function Timeline({ items }) {
  return (
    <div className="timeline">
      {items.map((item) => (
        <article className="timeline-item" key={`${item.period}-${item.title}`}>
          <p className="timeline-item__period">{item.period}</p>
          <div className="timeline-item__content">
            <span className="timeline-item__dot" aria-hidden="true" />
            <h3>{item.title}</h3>
            <p className="timeline-item__organization">{item.organization}</p>
            <p className="timeline-item__details">{item.details}</p>
          </div>
        </article>
      ))}
    </div>
  )
}

export default Timeline
