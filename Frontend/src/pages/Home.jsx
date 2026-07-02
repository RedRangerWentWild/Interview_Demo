import { Link } from 'react-router-dom';
import Programs from '../components/Programs';
import Testimonial from '../components/Testimonial';
import Reveal from '../components/Reveal';
import MediaShowcase from '../components/MediaShowcase';

function Home() {
  return (
    <>
      <section className="hero">
        <span className="hero__blob hero__blob--a" aria-hidden="true" />
        <span className="hero__blob hero__blob--b" aria-hidden="true" />
        <div className="wrap hero__grid">
          <div className="hero__col">
            <Reveal delay={0}>
              <span className="hero__eyebrow">Samaaj · Sarkaar · Bazaar</span>
            </Reveal>
            <Reveal delay={90}>
              <h1 className="hero__title">Empowering <em>dignity</em> through livelihood</h1>
            </Reveal>
            <Reveal delay={180}>
              <p className="hero__subtitle">
                We connect communities, government bodies, and businesses to build
                sustainable livelihoods for underserved groups across India.
              </p>
            </Reveal>
            <Reveal delay={270}>
              <div className="hero__actions">
                <Link to="/get-involved" className="btn btn--primary">Donate</Link>
                <Link to="/volunteer" className="btn btn--secondary">Volunteer</Link>
                <Link to="/partner" className="btn btn--secondary">Partner with us</Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} dir="right" className="hero__col hero__col--media">
            <MediaShowcase
              labelA="Community-Led Impact"
              labelB="Unorganised Sector"
              caption="Public-Private Partnership"
            />
          </Reveal>
        </div>
      </section>

      <section className="stat-strip">
        <div className="wrap stat-strip__inner">
          <Reveal as="div" delay={0}><span className="stat-strip__number">4,200+</span><span className="stat-strip__label">Livelihoods supported</span></Reveal>
          <Reveal as="div" delay={80}><span className="stat-strip__number">38</span><span className="stat-strip__label">Corporate partners</span></Reveal>
          <Reveal as="div" delay={160}><span className="stat-strip__number">120+</span><span className="stat-strip__label">NGOs empanelled</span></Reveal>
          <Reveal as="div" delay={240}><span className="stat-strip__number">9</span><span className="stat-strip__label">Years active</span></Reveal>
        </div>
      </section>

      <Programs />
      <Testimonial />

      <section className="home-more">
        <Reveal as="div" className="wrap">
          <p>
            Our work rests on connecting three pillars — society, government, and market.
            <Link to="/about"> Read more about how we work →</Link>
          </p>
        </Reveal>
      </section>
    </>
  );
}

export default Home;
