const highlights = [
  { value: 'PDQ', label: 'SWE Intern · return offer' },
  { value: 'ACS UPB', label: 'Teaching Assistant' },
  { value: 'RoEduNet 2026', label: 'Published paper' },
  { value: 'Ashihara Karate', label: 'World Champion' },
]

function Description() {
  return (
    <section className="description">
      <div className="description-text">
        <p className="description-title">Computer Science &amp; Engineering @ ACS UPB</p>

        <h1>Eriko Nitu</h1>

        <p>
          Computer engineering student, professional athlete and driven programmer fueled by
          technology and innovation, with a sharp eye for details and a passion for building great projects.
          I have always been actively involved in the programming field, enriching my knowledge with every
          opportunity that comes my way. I am also an Ashihara Karate World Champion and currently a karate trainer,
          bringing discipline, leadership, focus and a competitive mindset into everything I do, both in sports
          and in engineering.
        </p>

        <div className="description-buttons">
          <a href="/CV.pdf" className="first-button" target="_blank" rel="noopener noreferrer">
            View CV
          </a>

          <a href="#projects" className="second-button">
            See Projects
          </a>
        </div>

        <dl className="highlights">
          {highlights.map((item) => (
            <div key={item.value}>
              <dt>{item.value}</dt>
              <dd>{item.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="profile-photo">
        <img src="/image.jpg" alt="Profile" className="photo" />
      </div>
    </section>
  )
}

export default Description
