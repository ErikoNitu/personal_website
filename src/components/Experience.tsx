type Role = {
  role: string
  org: string
  period?: string
  points: string[]
}

const roles: Role[] = [
  {
    role: 'Software Engineering Intern',
    org: 'PDQ',
    period: 'Jul 2026 – Sep 2026',
    points: [
      'Built a configurable device simulator tool and API in Elixir, supporting 14 system scans, deployments, custom datasets, scheduled scans and Windows updates, which significantly improved testing coverage and team efficiency.',
      'Received a return offer.',
    ],
  },
  {
    role: 'Teaching Assistant',
    org: 'ACS UPB',
    points: ['Object-Oriented Programming and Data Structures & Algorithms.'],
  },
  {
    role: 'Member of the Technical Committee',
    org: 'Software Interoperability Olympiad (AcadNet)',
    period: 'Feb 2026 – Jun 2026',
    points: ['Evaluated and proposed C++ debugging problems.'],
  },
  {
    role: 'Instructor',
    org: 'Hackademy',
    period: 'Aug 2025 – Present',
    points: ['Teaching CCNA3 to university students.'],
  },
  {
    role: 'Computer Operator',
    org: 'Pieczarki Podlaskie Export SRL',
    period: '2024 – 2026',
    points: ['WordPress development, online shop management, blog posts and SEO optimization.'],
  },
]

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section-header">
        <p className="small-title">Career</p>
        <h2>Experience</h2>
      </div>

      <ol className="timeline">
        {roles.map((item) => (
          <li className="timeline-entry" key={`${item.role}-${item.org}`}>
            <h3 className="timeline-role">{item.role}</h3>
            <p className="timeline-org">
              {item.org}
              {item.period && <span className="timeline-period"> · {item.period}</span>}
            </p>
            <ul className="timeline-points">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Experience
