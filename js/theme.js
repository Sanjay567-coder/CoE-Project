// theme.js
// Handles theme toggle and persistence in localStorage.
// Exposes: theme.toggle(), theme.apply()

const theme = (function(){
  const key = 'outpass_theme'; // 'light' | 'dark'
  const root = document.documentElement;

  function current(){
    return localStorage.getItem(key) || 'light';
  }

  function apply(t){
    if(!t) t = current();
    if(t === 'dark'){
      root.setAttribute('data-theme', 'dark');
    } else {
      root.setAttribute('data-theme', 'light');
    }
    localStorage.setItem(key, t);
    // update toggle UI if present
    const toggle = document.querySelector('.theme-toggle');
    if(toggle) toggle.setAttribute('aria-pressed', t==='dark');
  }

  function toggle(){
    const next = current() === 'dark' ? 'light' : 'dark';
    apply(next);
  }

  // initialize on load
  document.addEventListener('DOMContentLoaded', () => {
    apply(current());
  });

  return { apply, toggle, current };
})();
