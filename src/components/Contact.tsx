import './Contact.css';
import { contactEmail, generalEnquiry, publicPhone } from '../data/contact';
import EnquiryLinks from './EnquiryLinks';

const Contact = () => {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="contact-container">
        <div className="contact-intro">
          <h2 id="contact-title">Contact us</h2>
          <p>Ask about a programme or volunteering.</p>
          <EnquiryLinks action={generalEnquiry} subject="Website enquiry | Utthan Foundation" />
        </div>
        <dl className="contact-details">
          <dt>Email</dt>
          <dd>{contactEmail}</dd>
          <dt>Call</dt>
          <dd><a href={`tel:${publicPhone}`}>{publicPhone}</a></dd>
          <dt>Hours</dt>
          <dd>Mon–Sat, 9 am–6 pm IST</dd>
          <dt>Locations</dt>
          <dd>Lucknow, Varanasi, Ballia and Noida (Delhi NCR), India</dd>
        </dl>
      </div>
    </section>
  );
};

export default Contact;
