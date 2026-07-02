import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';

const OPTIONS = [
  {
    to: '/volunteer',
    icon: 'V',
    title: 'Volunteer',
    desc: "Give your time and skills directly to a livelihood program — mentoring, training, or on-ground support.",
    cta: 'Volunteer with us →'
  },
  {
    to: '/partner',
    icon: 'P',
    title: 'Partner with us',
    desc: 'Direct CSR funding, employee volunteering, or pro-bono support from Corporate India toward credible programs.',
    cta: 'Partner with us →'
  },
  {
    to: '/empanel',
    icon: 'N',
    title: 'NGO Empanelment',
    desc: 'Join our network of empanelled NGOs to access government schemes, corporate funding, and shared infrastructure.',
    cta: 'Get empanelled →'
  }
];

function GetInvolved() {
  return (
    <section className="get-involved">
      <div className="wrap">
        <Reveal>
          <h1 className="get-involved__title">Get involved</h1>
          <p className="get-involved__sub">
            Whether you're an individual, an NGO, or a business, choose how
            you'd like to contribute — each path takes you to a short, focused
            form.
          </p>
        </Reveal>

        <div className="get-involved__grid">
          {OPTIONS.map((o, i) => (
            <Reveal key={o.to} delay={i * 90}>
              <Link to={o.to} className="involve-card">
                <div className="involve-card__icon">{o.icon}</div>
                <div className="involve-card__title">{o.title}</div>
                <p className="involve-card__desc">{o.desc}</p>
                <span className="involve-card__cta">{o.cta}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GetInvolved;
