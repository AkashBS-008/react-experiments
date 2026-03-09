import React from 'react';
import { skillsData } from '../data/skillsData';

function Skills() {
  return (
    <section
      style={{
        padding: '80px 20px 60px',
        maxWidth: '1200px',
        margin: '0 auto',
        width: '100%',
      }}
    >
     <h2>
        Skills
      </h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '30px',
          marginBottom: '80px',
        }}
      >
        {skillsData.map((skill, index) => (
          <div
            key={index}
            style={{
              padding: '20px',
              backgroundColor: 'var(--bg-secondary)',
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '10px',
              }}
            >
              <span style={{ fontWeight: '600' }}>{skill.name}</span>
              <span style={{ color: 'var(--text-secondary)' }}>
                {skill.level}%
              </span>
            </div>

            <div
              style={{
                width: '100%',
                height: '8px',
                backgroundColor: 'var(--border-color)',
                borderRadius: '4px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${skill.level}%`,
                  height: '100%',
                  backgroundColor: 'var(--text-primary)',
                  transition: 'width 0.3s',
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <h2>
        Internship Experience
      </h2>

      <div
        style={{
          padding: '30px',
          backgroundColor: 'var(--bg-secondary)',
          borderRadius: '10px',
          border: '1px solid var(--border-color)',
        }}
      >
        <h3 style={{ marginBottom: '10px' }}>
          App Development Intern - Flutter 
        </h3>

        <p style={{ color: 'var(--text-secondary)', marginBottom: '15px' }}>
         Ariv Executions | Duration (e.g., June 2024 – Aug 2024)
        </p>

        <ul style={{ lineHeight: '1.8', paddingLeft: '20px' }}>
          <li>
            Developed FUSION GREEN mobile application using Flutter framework.
          </li>
          <li>
            Worked on API integration and improved UI performance.
          </li>
          <li>
            Collaborated with team members using Git and GitHub.
          </li>
          <li>
            Gained hands-on experience in real-world project development.
          </li>
        </ul>
      </div>
    </section>
  );
}

export default Skills;
