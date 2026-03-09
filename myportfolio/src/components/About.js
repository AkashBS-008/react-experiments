import React from 'react';
import image from '../assets/ak_suit.jpg';

function About() {
  return (
    <section style={{ padding: '80px 20px 60px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '40px', textAlign: 'center' }}>About Me</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', alignItems: 'center' }}>
        <div>
          <img
            src={image}
            style={{ width: '100%', borderRadius: '8px', border: '1px solid var(--border-color)' }}
            alt="About"
          />
        </div>
        <div>
          <h3 style={{ fontSize: '1.3rem', marginBottom: '20px', fontWeight: '600' }}>
            Final Year Student ● Ethical hacker ● NSS Pupil Leader
          </h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '15px' }}>
            Passionate and attentive B.Tech Information Technology student at Thiagarajar College of Engineering, Madurai, with a strong enthusiasm for MLOPS & web development. Eager to leverage my skills and dedication to contribute effectively to innovative projects and continuously learn and grow in the field of technology.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
