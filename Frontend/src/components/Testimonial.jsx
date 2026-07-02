import Reveal from './Reveal';

function Testimonial() {
  return (
    <section className="testimonial">
      <div className="wrap">
        <Reveal>
          <blockquote className="testimonial__quote">
            The skill training program gave me a trade I could rely on. Within six
            months I was earning enough to support my family without depending on
            seasonal work.
          </blockquote>
          <div className="testimonial__attribution">— Program participant, Rural UP</div>
        </Reveal>
      </div>
    </section>
  );
}

export default Testimonial;
