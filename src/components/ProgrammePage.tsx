import { enquiryHref, programmeHref, programmes } from '../data/programmes';
import type { Programme } from '../data/programmes';
import { contactEmail, generalContactHref } from '../data/contact';
import './ProgrammePage.css';

const ProgrammePage = ({ programme }: { programme: Programme }) => (
  <article className="programme-page">
    <div className="programme-container">
      <a className="programme-link programme-back" href="#programs">&larr; All programmes</a>
      <header className="programme-hero">
        <div>
          <p className="programme-eyebrow">Utthan Foundation / Our programmes</p>
          <h1>{programme.title}</h1>
          <p className="programme-introduction">{programme.introduction}</p>
          <a className="programme-button" href={enquiryHref(programme.title, programme.actions[0])}
            target="_blank" rel="noopener noreferrer">
            {programme.actions[0].label}
            <span className="sr-only"> (opens Gmail in a new tab)</span>
          </a>
          <p className="programme-enquiry-note">Opens an editable message in Gmail. Sign-in may be required.</p>
        </div>
        <figure>
          <img src={programme.image} alt={programme.imageAlt} width="1200" height="675" />
        </figure>
      </header>
      <div className="programme-sections">
        {programme.sections.map((section) => (
          <section key={section.title} className="programme-section">
            <h2>{section.title}</h2>
            <p>{section.text}</p>
            {section.items && (section.ordered ? (
              <ol>{section.items.map((item) => <li key={item}>{item}</li>)}</ol>
            ) : (
              <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>
            ))}
          </section>
        ))}
      </div>
      <section className="programme-enquiry" aria-labelledby="enquiry-title">
        <div>
          <p className="programme-eyebrow">Start a conversation</p>
          <h2 id="enquiry-title">Help shape the next step</h2>
          <p>{programme.enquiryNote}</p>
          <p className="programme-enquiry-note">
            These links open Gmail in a new tab with a prefilled message. Sign-in may be required.
            Replace the bracketed details before sending and avoid sensitive personal records.
            Enquiries are not confirmed bookings or enrolments.
          </p>
        </div>
        <div className="programme-actions">
          {programme.actions.map((action) => (
            <a key={action.label} className="programme-button" href={enquiryHref(programme.title, action)}
              target="_blank" rel="noopener noreferrer">
              {action.label}<span className="sr-only"> (opens Gmail in a new tab)</span>
            </a>
          ))}
          <a className="programme-link" href={generalContactHref} target="_blank" rel="noopener noreferrer">
            {contactEmail}<span className="sr-only"> (opens Gmail in a new tab)</span>
          </a>
          <a className="programme-link" href="tel:+919452784478">Call +91-9452-784478</a>
        </div>
      </section>
      <nav className="programme-related" aria-label="Other programmes">
        <h2>Explore our other programmes</h2>
        <div>
          {programmes.filter((other) => other.slug !== programme.slug).map((other) => (
            <a className="programme-link" key={other.slug} href={programmeHref(other.slug)}>{other.title} &rarr;</a>
          ))}
        </div>
      </nav>
    </div>
  </article>
);

export default ProgrammePage;
