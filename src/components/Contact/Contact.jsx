import React from 'react';
import ContactInfo from './ContactInfo';
import ContactForm from './ContactForm';
import ContactMap from './ContactMap';

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <h2 className="section-title contact-title">CONTACT US</h2>
        <p className="section-description">
          Lorem ipsum is not simply random text. It has roots in a piece of classical at<br />
          Hampden-Sydney College.
        </p>
        <div className="contact-content">
          <div className="contact-form-wrapper">
            <ContactInfo />
            <ContactForm />
          </div>
          <ContactMap />
        </div>
      </div>
    </section>
  );
};

export default Contact;
