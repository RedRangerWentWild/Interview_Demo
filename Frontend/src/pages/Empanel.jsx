import { Link } from 'react-router-dom';
import PartnerForm from '../components/PartnerForm';
import Reveal from '../components/Reveal';

function Empanel() {
  return (
    <>
      <section className="dedicated-hero">
        <div className="wrap">
          <Reveal>
            <Link to="/get-involved" className="dedicated-hero__back">← Get involved</Link>
            <div className="locked-type-badge">NGO Empanelment</div>
            <h1 className="dedicated-hero__title">Get empanelled</h1>
            <p className="dedicated-hero__sub">
              Join our network of empanelled NGOs to access government
              scheme routing, corporate CSR funding, and shared program
              infrastructure. Tell us about your organisation below.
            </p>
          </Reveal>
        </div>
      </section>
      <Reveal as="div">
        <PartnerForm lockedType="NGO Empanelment" />
      </Reveal>
    </>
  );
}

export default Empanel;
