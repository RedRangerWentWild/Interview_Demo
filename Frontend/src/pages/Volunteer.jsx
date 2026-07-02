import { Link } from 'react-router-dom';
import PartnerForm from '../components/PartnerForm';
import Reveal from '../components/Reveal';

function Volunteer() {
  return (
    <>
      <section className="dedicated-hero">
        <div className="wrap">
          <Reveal>
            <Link to="/get-involved" className="dedicated-hero__back">← Get involved</Link>
            <div className="locked-type-badge">Individual Volunteer</div>
            <h1 className="dedicated-hero__title">Volunteer with us</h1>
            <p className="dedicated-hero__sub">
              Give your time and skills directly to livelihood programs — from
              mentoring to on-ground program support. Tell us a bit about
              yourself and we'll match you to the right initiative.
            </p>
          </Reveal>
        </div>
      </section>
      <Reveal as="div">
        <PartnerForm lockedType="Individual Volunteer" />
      </Reveal>
    </>
  );
}

export default Volunteer;
