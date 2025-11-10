// Dark mode toggle and simple client-side search for posts
(function(){
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const search = document.getElementById('search');
  const postsGrid = document.getElementById('postsGrid');
  const POSTS = Array.from(document.querySelectorAll('.post-card'));

  // initialize theme from localStorage
  if(localStorage.getItem('theme') === 'dark'){
    document.documentElement.classList.add('dark');
    toggle.textContent = '☀️';
  }

  toggle.addEventListener('click', ()=>{
    const isDark = document.documentElement.classList.toggle('dark');
    toggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });

  function filterPosts(q){
    const term = (q || '').trim().toLowerCase();
    POSTS.forEach(post => {
      const title = post.dataset.title.toLowerCase();
      const tags = (post.dataset.tags || '').toLowerCase();
      const show = !term || title.includes(term) || tags.includes(term);
      post.style.display = show ? '' : 'none';
    });
  }

  search.addEventListener('input', (e)=>filterPosts(e.target.value));

  // optional: support pressing / to focus search
  window.addEventListener('keydown', (e)=>{
    if(e.key === '/' && document.activeElement !== search){
      e.preventDefault(); search.focus();
    }
  });
})();
