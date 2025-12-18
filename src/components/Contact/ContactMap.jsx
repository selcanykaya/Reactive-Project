import React from 'react';

const ContactMap = () => {
  return (
    <div className="contact-map">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3060.2760901004893!2d32.85237007583651!3d39.91987687151696!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d347d520732db1%3A0xaa18442622690907!2zS8SxesSxbGF5LCBBY25rYXJh!5e0!3m2!1str!2str!4v1234567890123!5m2!1str!2str"
        width="100%"
        height="450"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        title="Google Maps Location"
      ></iframe>
    </div>
  );
};

export default ContactMap;
