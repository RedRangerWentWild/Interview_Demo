import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';

const INITIATIVES = [
  {
    tag: 'Skilling',
    title: 'Vocational Skill Training',
    desc: 'Hands-on training in trades like textiles, handicrafts, and light manufacturing — designed with local market demand in mind, so every skill learned leads somewhere.',
    points: ['6–12 week structured modules', 'Women-led household focus', 'Certification on completion']
  },
  {
    tag: 'Placement',
    title: 'Urban Livelihood Bridge',
    desc: 'Connecting informal urban workers with structured, dignified employment through our network of corporate partners across Delhi NCR and Mumbai.',
    points: ['Direct employer tie-ups', 'Post-placement support', 'Fair-wage verification']
  },
  {
    tag: 'Network',
    title: 'NGO Empanelment Drive',
    desc: "Growing our network of empanelled organisations so more grassroots NGOs can access government schemes, corporate CSR funding, and shared infrastructure.",
    points: ['Due-diligence & onboarding', 'Shared compliance support', 'Joint funding access']
  },
  {
    tag: 'Enterprise',
    title: 'Micro-Enterprise Incubation',
    desc: 'Supporting first-generation entrepreneurs from underserved communities with seed capital, mentorship, and market linkages to get small businesses off the ground.',
    points: ['Seed grants & soft loans', '1:1 business mentoring', 'Market access support']
  },
  {
    tag: 'Youth',
    title: 'Youth Employability Program',
    desc: 'Bridging the gap between education and employment for young people through soft-skills training, internships, and direct corporate mentorship.',
    points: ['Internship placements', 'Soft-skills & interview prep', 'Corporate mentor pairing']
  },
  {
    tag: 'Advocacy',
    title: 'Policy & Corporate Bridge-Building',
    desc: "Using our trustees' networks across Corporate India to unlock CSR funding, pro-bono expertise, and employee volunteering for credible, on-ground programs.",
    points: ['CSR fund routing', 'Pro-bono expert matching', 'Employee volunteering drives']
  }
];

function Initiatives() {
  return (
    <section className="initiatives">
      <div className="wrap">
        <Reveal>
          <span className="initiatives__eyebrow">Our Initiatives</span>
          <h1 className="initiatives__title">Where the work happens</h1>
          <p className="initiatives__sub">
            Every initiative sits at the intersection of society, government, and
            market — built to be measurable, fundable, and dignified for the people
            it serves.
          </p>
        </Reveal>
      </div>

      <div className="initiatives__list">
        {INITIATIVES.map((item, i) => (
          <Reveal
            key={item.title}
            as="div"
            className="initiative-block wrap"
            dir={i % 2 === 0 ? 'left' : 'right'}
          >
            <div className={`initiative-block__inner ${i % 2 === 1 ? 'initiative-block__inner--reverse' : ''}`}>
              <div className="initiative-block__image" aria-hidden="true">
                <div className="media-card__placeholder" />
              </div>
              <div className="initiative-block__content">
                <span className="initiative-block__tag">{item.tag}</span>
                <h2 className="initiative-block__title">{item.title}</h2>
                <p className="initiative-block__desc">{item.desc}</p>
                <ul className="initiative-block__points">
                  {item.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="wrap">
        <Reveal className="initiatives__cta">
          <h2>Want to be part of one of these?</h2>
          <p>Whether it's funding, time, or your organisation's network — there's a place for you.</p>
          <div className="initiatives__cta-actions">
            <Link to="/partner" className="btn btn--primary">Partner with us</Link>
            <Link to="/volunteer" className="btn btn--secondary">Volunteer</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Initiatives;
