import React from 'react';

function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border-color)', padding: '40px 20px', backgroundColor: 'var(--bg-secondary)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center' }}>
          <h3 style={{ marginBottom: '15px', fontSize: '1.3rem', fontWeight: '600' }}>Let's connect and collaborate!</h3>
          <p style={{ marginBottom: '25px', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Bringing ideas to life through innovative design and building seamless digital experiences.
          </p>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '25px' }}>
            <a 
              href="https://github.com/AkashBS-008" 
              target="_blank" 
              rel="noopener noreferrer" 
              style={{ fontSize: '1.8rem', textDecoration: 'none', color: 'var(--text-primary)' }}
              title="GitHub"
            >
              github
            </a>
            <a 
              href="https://www.linkedin.com/in/akash-bs008/" 
              target="_blank" 
              rel="noopener noreferrer" 
              style={{ fontSize: '1.8rem', textDecoration: 'none', color: 'var(--text-primary)' }}
              title="LinkedIn"
            >
              linkedin
            </a>
            <a 
              href="https://www.instagram.com/atman_akash_/" 
              target="_blank" 
              rel="noopener noreferrer" 
              style={{ fontSize: '1.8rem', textDecoration: 'none', color: 'var(--text-primary)' }}
              title="Instagram"
            >
              instagram
            </a>
          </div>

          <hr style={{ borderColor: 'var(--border-color)', margin: '20px 0' }} />
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>© 2024 My Portfolio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
