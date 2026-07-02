// A layered two-card photo composition with a red banner label on each card
// and a dotted accent pattern, matching the brand's editorial style.
// Pass `imageA` / `imageB` (a URL string) once real program photography is
// available — until then, each card falls back to a styled duotone
// placeholder so the layout never looks broken.
function MediaCard({ label, image, className = '' }) {
  return (
    <div className={`media-card ${className}`}>
      <div className="media-card__banner">{label}</div>
      <div className="media-card__photo">
        {image ? (
          <img src={image} alt={label} />
        ) : (
          <div className="media-card__placeholder" aria-hidden="true" />
        )}
      </div>
    </div>
  );
}

function MediaShowcase({ labelA, labelB, imageA, imageB, caption }) {
  return (
    <div className="media-showcase">
      <span className="media-showcase__dots media-showcase__dots--a" aria-hidden="true" />
      <MediaCard label={labelA} image={imageA} className="media-card--back" />
      <MediaCard label={labelB} image={imageB} className="media-card--front" />
      {caption && (
        <div className="media-showcase__caption">
          <span className="media-showcase__dots media-showcase__dots--b" aria-hidden="true" />
          <span className="media-showcase__caption-text">{caption}</span>
          <span className="media-showcase__dots media-showcase__dots--c" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}

export default MediaShowcase;
