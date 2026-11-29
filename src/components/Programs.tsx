import { programmeHref, programmes } from '../data/programmes';
import './Programs.css';

const Programs = () => (
  <section id="programs" className="programs" tabIndex={-1} aria-labelledby="programs-title">
    <div className="programs-container">
      <p className="programme-eyebrow">Guidance. Skills. Possibility.</p>
      <h2 id="programs-title" className="section-title">Our Programmes</h2>
      <p className="section-subtitle">
        Four focused initiatives in preparation, opening pathways to learning and guidance.
        Explore the plans and ways to express interest.
      </p>
      <div className="programs-grid">
        {programmes.map((programme) => (
          <a key={programme.slug} className="program-card" href={programmeHref(programme.slug)}
            aria-labelledby={`programme-title-${programme.slug}`}>
            <img className="program-image" src={programme.image} alt={programme.imageAlt}
              width="1200" height="675" loading="lazy" />
            <div className="program-card-content">
              <h3 id={`programme-title-${programme.slug}`} className="program-title">{programme.title}</h3>
              <p className="program-description">{programme.summary}</p>
              <ul className="program-highlights">
                {programme.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
              <span className="programme-link">
                Explore programme <span aria-hidden="true">&rarr;</span>
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default Programs;
