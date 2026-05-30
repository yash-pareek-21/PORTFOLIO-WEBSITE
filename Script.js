//<!-- ── SCRIPTS ────────────────────────────────── -->
  /* ── Custom cursor ── */
  const cursor = document.getElementById('cursor');
  const ring   = document.getElementById('cursor-ring');
  let mx=0, my=0, rx=0, ry=0;
  document.addEventListener('mousemove', e => { mx=e.clientX; my=e.clientY; });
  function animateCursor() {
    rx += (mx-rx)*0.15; ry += (my-ry)*0.15;
    cursor.style.left = mx+'px'; cursor.style.top = my+'px';
    ring.style.left  = rx+'px'; ring.style.top  = ry+'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
  document.querySelectorAll('a,button,.skill-card,.project-card,.stat-box').forEach(el => {
    el.addEventListener('mouseenter', ()=>{ cursor.style.width='20px'; cursor.style.height='20px'; ring.style.width='50px'; ring.style.height='50px'; });
    el.addEventListener('mouseleave', ()=>{ cursor.style.width='12px'; cursor.style.height='12px'; ring.style.width='36px'; ring.style.height='36px'; });
  });

  /* ── Navbar scroll behavior ── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    highlightNav();
  });

  /* ── Mobile toggle ── */
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navToggle.classList.remove('open'); navLinks.classList.remove('open');
  }));

  /* ── Active nav link ── */
  function highlightNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.scrollY + 100;
    sections.forEach(s => {
      const top = s.offsetTop, h = s.offsetHeight, id = s.getAttribute('id');
      const link = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (link) link.classList.toggle('active', scrollY >= top && scrollY < top+h);
    });
  }

  /* ── Scroll reveal ── */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  /* ── Contact form ── */
  function handleSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById('submitBtn');
    btn.textContent = 'Sending…'; btn.disabled = true;
    setTimeout(() => {
      btn.textContent = '✓ Message Sent!';
      btn.style.background = '#22c55e';
      document.getElementById('contactForm').reset();
      setTimeout(()=>{ btn.textContent='Send Message →'; btn.style.background=''; btn.disabled=false; }, 3000);
    }, 1200);
  }

  /* ── Trigger hero reveals immediately ── */
  document.querySelectorAll('#home .reveal').forEach(el => el.classList.add('visible'));
