// Theme Service
export const themeService = {
  getTheme: () => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  },

  setTheme: (theme) => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  },

  toggleTheme: () => {
    const current = localStorage.getItem('theme') || 'light';
    const newTheme = current === 'light' ? 'dark' : 'light';
    themeService.setTheme(newTheme);
    return newTheme;
  },

  initTheme: () => {
    const theme = themeService.getTheme();
    document.documentElement.setAttribute('data-theme', theme);
  }
};
