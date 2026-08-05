// Interactions: accordion, reveal on scroll, nav glass effect and parallax
document.addEventListener('DOMContentLoaded', ()=>{
  // Accordion
  // Primary: event delegation to avoid issues with dynamic elements or overlapping layers
  document.querySelectorAll('.accordion-item').forEach(item=>{
    const content = item.querySelector('.accordion-content');
    // ensure initial collapsed state
    content.style.maxHeight = 0;
  });
  document.addEventListener('click', (e)=>{
    const btn = e.target.closest('.accordion-btn');
    if(!btn) return;
    const item = btn.closest('.accordion-item');
    const content = item.querySelector('.accordion-content');
    const isOpen = item.classList.toggle('open');
    btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if(isOpen){
      content.style.maxHeight = content.scrollHeight + 'px';
    } else {
      content.style.maxHeight = 0;
    }
  });

  // Reveal on scroll
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('in-view');
        io.unobserve(e.target);
      }
    })
  },{threshold:0.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
  // Nav glass effect on scroll (simple)
  const nav = document.getElementById('site-nav');
  const NAV_THRESHOLD = 28;
  const onScrollNav = ()=>{
    if(window.scrollY > NAV_THRESHOLD){
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScrollNav, {passive:true});
  onScrollNav();

  // Parallax: disabled (minimal). Reset transforms.
  document.querySelectorAll('[data-parallax]').forEach(el=> el.style.transform = 'none');
});
