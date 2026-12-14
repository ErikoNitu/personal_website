const PAPER_URL =
  'https://events.roedu.net/event/9/papers/787/files/919-Beyond__Let_It_Crash__An_Empirical_Study_of_the_Reliability_of_Supervised_Recovery_in_Elixir_OTP.pdf'

const findings = [
  { value: '112', label: 'fault-injection experiments' },
  { value: '99.99% → 22.11%', label: 'response retention from 1 to 5 worker faults/s under a strict restart budget' },
  { value: '174 ms → 986 ms', label: 'p99 latency as ledger history grows from 0 to 200k transactions' },
]

const tags = ['Elixir', 'Erlang/OTP', 'Fault injection', 'Tail latency', 'Idempotency']

function Research() {
  return (
    <section id="research" className="section">
      <div className="section-header">
        <p className="small-title">Publications</p>
        <h2>Research</h2>
      </div>

      <article className="paper">
        <p className="paper-venue">RoEduNet Conference 2026 · Nov 2026</p>

        <h3 className="paper-title">
          Beyond “Let It Crash”: An Empirical Study of the Reliability of Supervised
          Recovery in Elixir/OTP
        </h3>

        <p className="paper-authors">
          <strong>Eriko-Laurențiu Nițu</strong>, Paul Burcă, Marius Dumitrașcu, Dinu Țurcanu
        </p>

        <p className="paper-summary">
          Restarting a crashed process is not the same as recovering the application. Using a
          stateful, banking-style Elixir/OTP service under continuous load, the study separates two
          failure mechanisms: a strict supervisor restart budget that takes down the whole
          subsystem, and ledger state reconstruction that gets interrupted before readiness as the
          transaction history grows. Transaction IDs make ambiguous retries safe without duplicate
          commits.
        </p>

        <dl className="paper-findings">
          {findings.map((finding) => (
            <div key={finding.label}>
              <dt>{finding.value}</dt>
              <dd>{finding.label}</dd>
            </div>
          ))}
        </dl>

        <div className="paper-footer">
          <ul className="paper-tags">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <a href={PAPER_URL} target="_blank" rel="noopener noreferrer" className="paper-link">
            Read the paper ↗
          </a>
        </div>
      </article>
    </section>
  )
}

export default Research
