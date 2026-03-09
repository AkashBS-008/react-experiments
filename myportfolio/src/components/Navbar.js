import React from 'react';
import { Link } from 'react-router-dom';
import { themeService } from '../services/themeService';

function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [theme, setTheme] = React.useState(themeService.getTheme());

  const toggleTheme = () => {
    const newTheme = themeService.toggleTheme();
    setTheme(newTheme);
  };

  return (
    <nav style={{
      backgroundColor: 'var(--bg-secondary)',
      borderBottom: '1px solid var(--border-color)',
      padding: '15px 20px',
      position: 'fixed',
      width: '100%',
      top: 0,
      zIndex: 1000
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Portfolio</Link>
          <button 
            onClick={toggleTheme}
            style={{
              padding: '6px 12px',
              backgroundColor: 'var(--text-primary)',
              color: 'var(--bg-primary)',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '500',
              fontSize: '0.85rem'
            }}
          >
            {theme === 'light' ? 'dark' : 'light'}
          </button>
        </div>
        
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          style={{ display: 'none', '@media (max-width: 768px)': { display: 'block' }, backgroundColor: 'transparent', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}
        >
          ☰
        </button>

        <ul style={{
          display: 'flex',
          gap: '30px',
          listStyle: 'none',
          '@media (max-width: 768px)': { display: isOpen ? 'flex' : 'none', flexDirection: 'column' }
        }}>
          <li><Link to="/" style={{ textDecoration: 'none', color: 'inherit', fontWeight: '500' }}>Home</Link></li>
          <li><Link to="/about" style={{ textDecoration: 'none', color: 'inherit', fontWeight: '500' }}>About</Link></li>
          <li><Link to="/skills" style={{ textDecoration: 'none', color: 'inherit', fontWeight: '500' }}>Skills</Link></li>
          <li><Link to="/projects" style={{ textDecoration: 'none', color: 'inherit', fontWeight: '500' }}>Projects</Link></li>
          <li><Link to="/contact" style={{ textDecoration: 'none', color: 'inherit', fontWeight: '500' }}>Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
