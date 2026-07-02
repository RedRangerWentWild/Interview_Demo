import { Link } from 'react-router-dom';
import PartnerForm from '../components/PartnerForm';
import Reveal from '../components/Reveal';

function Partner() {
  return (
    <>
      <section className="dedicated-hero">
        <div className="wrap">
          <Reveal>
            <Link to="/get-involved" className="dedicated-hero__back">← Get involved</Link>
            <div className="locked-type-badge">Corporate Partner</div>
            <h1 className="dedicated-hero__title">Partner with us</h1>
            <p className="dedicated-hero__sub">
              Direct CSR funding, employee volunteering, or pro-bono support
              toward credible, on-ground livelihood programs. Tell us about
              your organisation and what you're looking to support.
            </p>
          </Reveal>
        </div>
      </section>
      <Reveal as="div">
        <PartnerForm lockedType="Corporate Partner" />
      </Reveal>
    </>
  );
}

export default Partner;
