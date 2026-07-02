import Reveal from '../components/Reveal';

const LEADERSHIP = [
  {
    name: 'Rama Shankar Pandey',
    role: 'CEO',
    initials: 'RP',
    bio: `Former CEO of Tata Green Batteries and former MD & CEO of Hella India Lighting Ltd. He joined Work With Dignity Foundation after national service as a Social Defence Fellow under the Indian Administrative Fellowship 2024–25 Cohort with the Ministry of Social Justice & Empowerment (MoSJE), Government of India. With 28+ years of entrepreneurial and turnaround leadership, he's built a strong record in road safety and is a staunch advocate of the Right to Repair movement.`
  },
  {
    name: 'Rachana Vyas',
    role: 'Partnerships & People',
    initials: 'RV',
    bio: `20+ years in HR, leadership development, and organizational strategy — including as Chief People Officer at Great Manager Institute®, plus roles at Redbrick Offices, Zee Learn, and in executive search. At Work With Dignity, she drives partnerships between academia, corporates, and government to create dignified livelihoods, especially for youth and women.`
  }
];

const TRUSTEES = [
  {
    name: 'Dalreen Patrao',
    role: 'Trustee',
    initials: 'DP',
    bio: `Director and Co-founder at Great Manager Institute, with extensive experience working with leadership teams across industries. Her expertise spans culture transformation, change management, leadership capability, and people-practice redesign.`
  },
  {
    name: 'Preeti Malhotra',
    role: 'Trustee',
    initials: 'PM',
    bio: `22+ years of experience, including as Co-owner of Great Place to Work® India for 15 years, partnering with leaders across industries on workplace culture. Holds a Master's in Science and a gold-medal HR diploma from AMA, Ahmedabad.`
  },
  {
    name: 'Basuri Dutta',
    role: 'Trustee',
    initials: 'BD',
    bio: `25+ years spanning law, HR at Mahindra & Mahindra, and 16 years building Great Place to Work® Institute India's workplace-culture research and advisory practice. Holds a Bachelor's in Law, a Master's in Personnel Management, and an MBA from SIBM, Pune.`
  }
];

const BRIDGES = [
  'Enable volunteering efforts by employees working across organisations of Corporate India.',
  'Enable allocation of CSR funds by organisations in Corporate India to credible NGOs and projects, on causes of their choice.',
  'Create livelihood opportunities for the beneficiaries of certified NGOs by leveraging relationships with corporations across India.',
  'Connect corporations with pro-bono opportunities for social causes in government or NGO projects, using people leaders from Work With Dignity Foundation to maximise impact.'
];

function About() {
  return (
    <section className="about">
      <div className="wrap">
        <Reveal>
          <h1 className="about__title">Who we are</h1>
          <p className="about__intro">
            Work With Dignity was founded on the belief that lasting livelihood
            change happens when society, government, and market work together —
            not in isolation.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="about__heading">Our model</h2>
          <div className="pillars">
            <div className="pillar-card">
              <div className="pillar-card__tag">Samaaj</div>
              <p className="pillar-card__text">
                Individuals and community groups who volunteer time, skills, and
                local knowledge.
              </p>
            </div>
            <div className="pillar-card">
              <div className="pillar-card__tag">Sarkaar</div>
              <p className="pillar-card__text">
                Empanelled NGOs and government schemes that provide the
                regulatory and funding backbone for livelihood programs.
              </p>
            </div>
            <div className="pillar-card">
              <div className="pillar-card__tag">Bazaar</div>
              <p className="pillar-card__text">
                Corporate partners who bring CSR funding, market access, and
                skill-building opportunities.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="about__heading">Leadership</h2>
        </Reveal>
        <div className="people-grid">
          {LEADERSHIP.map((p, i) => (
            <Reveal as="div" key={p.name} delay={i * 110} dir={i % 2 === 0 ? 'left' : 'right'}>
              <div className="people-card">
                <div className="people-card__photo">{p.initials}</div>
                <div>
                  <div className="people-card__name">{p.name}</div>
                  <div className="people-card__role">{p.role}</div>
                  <p className="people-card__bio">{p.bio}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <h2 className="about__heading">Meet the trustees</h2>
        </Reveal>
        <div className="people-grid">
          {TRUSTEES.map((p, i) => (
            <Reveal as="div" key={p.name} delay={i * 100} dir={i % 2 === 0 ? 'left' : 'right'}>
              <div className="people-card">
                <div className="people-card__photo">{p.initials}</div>
                <div>
                  <div className="people-card__name">{p.name}</div>
                  <div className="people-card__role">{p.role}</div>
                  <p className="people-card__bio">{p.bio}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <h2 className="about__heading">Building bridges: our corporate connections</h2>
          <p className="about__subheading">
            Through the trustees' professional networks, Work With Dignity has
            built a wide relationship network across Corporate India — its
            "circle of influence" — which powers a community that can:
          </p>
          <div className="bridges">
            {BRIDGES.map((text) => (
              <div className="bridge-card" key={text}>{text}</div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="about__heading">Transparency</h2>
          <p className="about__text">
            Registration details and annual reports are available on request.
            Reach out to us at info@workwithdignity.org for documentation.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export default About;
