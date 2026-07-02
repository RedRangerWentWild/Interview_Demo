import Reveal from './Reveal';

const PROGRAMS = [
  {
    name: 'Skill Training — Rural Uttar Pradesh',
    goal: 60,
    funded: 41,
    unit: 'artisans',
    desc: 'Vocational training in textile and handicraft skills for women-led households.'
  },
  {
    name: 'Urban Livelihood Bridge — Delhi NCR',
    goal: 200,
    funded: 132,
    unit: 'workers placed',
    desc: 'Connecting informal workers to structured employment through corporate partners.'
  },
  {
    name: 'NGO Empanelment Drive',
    goal: 40,
    funded: 27,
    unit: 'NGOs onboarded',
    desc: 'Expanding our network of empanelled organisations for government scheme access.'
  }
];

function Programs() {
  return (
    <section className="programs">
      <div className="wrap">
        <Reveal>
          <h2 className="programs__heading">Programs in progress</h2>
          <p className="programs__sub">Where support is going right now, and how far each one has come.</p>
        </Reveal>

        <div className="programs__grid">
          {PROGRAMS.map((p, i) => {
            const pct = Math.round((p.funded / p.goal) * 100);
            return (
              <Reveal key={p.name} className="program-card" delay={i * 90}>
                <h3 className="program-card__name">{p.name}</h3>
                <p className="program-card__desc">{p.desc}</p>
                <div className="program-card__bar">
                  <div className="program-card__bar-fill" style={{ width: `${pct}%` }} />
                </div>
                <div className="program-card__meta">
                  <span>{p.funded} of {p.goal} {p.unit}</span>
                  <span>{pct}%</span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Programs;
