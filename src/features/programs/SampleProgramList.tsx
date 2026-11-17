import { samplePrograms } from './sample-programs'

export function SampleProgramList() {
  return (
    <section aria-labelledby="programs-heading">
      <div className="section-heading">
        <h2 id="programs-heading">Sample Ohio child care programs</h2>
        <span className="program-count">{samplePrograms.length} programs</span>
      </div>
      <ul className="program-list" role="list">
        {samplePrograms.map(({ id, name, type, city, county }) => (
          <li className="program-row" key={id}>
            <div className="program-summary">
              <span className="program-name">{name}</span>
              <span className="secondary-text">{type}</span>
            </div>
            <span className="secondary-text">{city}, {county} County</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
