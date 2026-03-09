import React from 'react';

function Projects({ projects }) {
  return (
    <section style={{ padding: '80px 20px 60px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '40px', textAlign: 'center' }}>My Projects</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
        {projects.map((project) => (
          <div 
            key={project.id} 
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              overflow: 'hidden',
              transition: 'transform 0.3s, box-shadow 0.3s',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <img src={project.image} alt={project.title} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
            <div style={{ padding: '20px' }}>
              <h5 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '10px' }}>{project.title}</h5>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '15px', fontSize: '0.95rem' }}>{project.description}</p>
              <a href={project.link} style={{ color: 'var(--text-primary)', fontWeight: '500', textDecoration: 'underline' }}>View Project</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
