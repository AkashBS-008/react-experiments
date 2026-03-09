import React from 'react';
import { useTypingEffect } from '../services/typingService';
import photo from '../assets/AKASH.jpg';

function Home() {
  const roles = ['Programmer', 'MERN Stack Developer', 'Designer'];
  const displayText = useTypingEffect(roles);

  return (
    <section style={{ padding: '100px 20px 60px', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '10px' }}>Akash BS</h1>
            <div style={{ fontSize: '1.5rem', marginBottom: '20px' }}>
              <span>I'm a <span style={{ fontWeight: 'bold' }}>{displayText}</span></span>
              <span style={{ animation: 'blink 1s infinite', marginLeft: '5px' }}>|</span>
            </div>
            <p style={{ fontSize: '1rem', marginBottom: '30px', color: 'var(--text-secondary)' }}>
              Creating beautiful and functional web experiences with modern technologies.
            </p>
            <div style={{ display: 'flex', gap: '15px' }}>
              <a href="/contact" style={{ padding: '10px 25px', backgroundColor: 'var(--text-primary)', color: 'var(--bg-primary)', borderRadius: '4px', fontWeight: '500' }}>
                Get in Touch
              </a>
              <a href="/projects" style={{ padding: '10px 25px', border: '2px solid var(--text-primary)', borderRadius: '4px', fontWeight: '500' }}>
                View My Work
              </a>
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <img
              src={photo}
              alt="Profile"
              style={{ width: '250px', height: '250px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--text-primary)' }}
            />
          </div>
        </div>
      </div>
      <style>{`@keyframes blink { 0%, 50% { opacity: 1; } 51%, 100% { opacity: 0; } }`}</style>
    </section>
  );
}

export default Home;
