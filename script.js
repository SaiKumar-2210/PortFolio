/* ═══════════════════════════════════════════════════════════
   PORTFOLIO — script.js
   ═══════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ─── Project Data for Modals ──────────────────────────
  const projectData = {
    crafthost: {
      name: 'CraftHost',
      role: 'Full-Stack Developer / Systems Architect',
      image: 'assets/crafthost.png',
      liveUrl: 'https://crafthost.saikumar.co.in',
      githubUrl: 'https://github.com/SaiKumar-2210',
      description: 'CraftHost is a custom-built cloud hosting platform designed to make deploying and managing Minecraft servers effortless. Built from the ground up, the platform features a centralized web dashboard that communicates with distributed backend daemons running on Azure Virtual Machines to orchestrate game servers inside Docker containers.',
      features: [
        '<strong>Instant Provisioning:</strong> Users can deploy a server to various global regions (India, Korea) with a single click.',
        '<strong>Real-Time Console:</strong> A live, web-based terminal powered by WebSockets that streams stdout/stderr directly from the game server\'s Docker container, allowing real-time command injection.',
        '<strong>Granular Server Management:</strong> A seamless UI for users to modify server.properties, manage ports, adjust world generation seeds, and toggle security settings like whitelists and online-mode.',
        '<strong>Distributed Daemon Architecture:</strong> The web dashboard communicates with a custom Node.js daemon running via PM2 on Azure. The daemon pulls the latest server .jar files, builds Docker instances, and manages the server lifecycle.',
        '<strong>Dynamic Configuration:</strong> Responsive React dashboard allowing users to dynamically modify server configurations, automatically synchronizing changes with the backend daemon.',
      ],
      challenges: [
        '<strong>Real-Time Log Streaming:</strong> Bridging the gap between a running Java process inside a Docker container and a web frontend required carefully piping child_process streams into a WebSocket server without memory leaks.',
        '<strong>Game State Synchronization:</strong> Solved the challenge of Minecraft caching world difficulty by engineering a hook that monitors startup logs and automatically injects settings via stdin the moment the server finishes booting.',
        '<strong>Container Orchestration:</strong> Designed a resilient container startup sequence that dynamically handles port mapping and forcibly cleans up orphaned Docker containers to prevent port conflict crashes.',
      ],
      tech: ['React', 'React Router', 'Vite', 'Node.js', 'Express', 'WebSockets (Socket.io)', 'Microsoft Azure', 'Docker', 'PM2', 'JavaScript', 'Bash/Shell'],
    },

    nexura: {
      name: 'Nexura',
      role: 'Full-Stack Developer',
      image: 'assets/nexura.png',
      liveUrl: 'https://nexura-rho.vercel.app/',
      githubUrl: 'https://github.com/SaiKumar-2210',
      description: 'Nexura is a production-grade, full-stack e-commerce platform designed to deliver a seamless online shopping experience. It supports a catalog of 50+ products with a sophisticated role-based access control system that separates customer and admin workflows. The platform handles the entire purchase lifecycle — from product browsing and cart management to secure payment processing and order tracking.',
      features: [
        '<strong>Scalable Product Catalog:</strong> Browse 50+ products with category filtering, search, and detailed product pages featuring image galleries powered by Cloudinary CDN.',
        '<strong>Secure Authentication & RBAC:</strong> Role-based access control distinguishing between customers and administrators, with secure JWT-based session management.',
        '<strong>Automated Payment Processing:</strong> Integrated Razorpay payment gateway automating the entire transaction workflow, reducing manual handling by 90%.',
        '<strong>High-Performance Backend:</strong> Asynchronous FastAPI services engineered to handle concurrent requests, improving response efficiency by 30% compared to synchronous alternatives.',
        '<strong>Optimized Media Delivery:</strong> Cloudinary integration for image storage, transformation, and CDN delivery, decreasing image load time by 25%.',
        '<strong>Admin Dashboard:</strong> Complete inventory management, order tracking, and analytics for store administrators.',
      ],
      challenges: [
        '<strong>Payment Flow Reliability:</strong> Engineered webhook-based order confirmation to ensure payment state consistency even with network interruptions during Razorpay transactions.',
        '<strong>Concurrent Request Handling:</strong> Leveraged FastAPI\'s async capabilities with motor (async MongoDB driver) to handle high-throughput scenarios without blocking.',
        '<strong>Image Optimization Pipeline:</strong> Built an automated pipeline that resizes, compresses, and serves images through Cloudinary transformations based on device viewport.',
      ],
      tech: ['React 18', 'FastAPI', 'MongoDB Atlas', 'Cloudinary', 'Razorpay', 'JWT Authentication', 'Python', 'JavaScript', 'Vercel'],
    },

    airesearch: {
      name: 'AI Research Paper Generator',
      role: 'Full-Stack Developer',
      image: 'assets/ai_research.png',
      liveUrl: null,
      githubUrl: 'https://github.com/SaiKumar-2210',
      description: 'An intelligent, AI-driven system that transforms user-provided research titles into fully structured academic documents in .docx format. The platform leverages Google\'s Gemini API to generate comprehensive research papers with proper academic formatting — including abstracts, introductions, literature reviews, methodology sections, and references. Over 1,000 formatted documents have been generated to date.',
      features: [
        '<strong>AI-Powered Generation:</strong> Transforms a simple title into a multi-section academic paper using Google\'s Gemini API with intelligent prompt engineering.',
        '<strong>Secure OAuth 2.0 Authentication:</strong> Google Sign-In with JWT-based authorization, safeguarding API endpoints and enabling stateless session handling.',
        '<strong>Robust Input Validation:</strong> Integrated Zod schema validation for all API inputs, decreasing malformed responses and runtime failures by 40%.',
        '<strong>Optimized Database Performance:</strong> MongoDB Atlas with strategic indexing, accelerating document retrieval by 35% across large collections.',
        '<strong>Low-Latency Generation:</strong> Optimized API workflows and response parsing to reduce document generation latency from 4.2s to 2.8s — a 33% improvement.',
        '<strong>Professional Document Output:</strong> Generates properly formatted .docx files with headers, sections, citations, and academic styling ready for submission.',
      ],
      challenges: [
        '<strong>LLM Response Quality:</strong> Engineered multi-stage prompts with Zod validation to ensure Gemini API responses conform to strict academic structure requirements.',
        '<strong>Session Security:</strong> Designed a stateless JWT architecture that scales horizontally while maintaining secure user sessions across API calls.',
        '<strong>Performance at Scale:</strong> Optimized MongoDB queries and API pipeline to maintain sub-3s generation times even as the document database grew past 1,000 entries.',
      ],
      tech: ['Next.js', 'Node.js', 'MongoDB Atlas', 'Google Gemini API', 'Google OAuth 2.0', 'Zod', 'JWT', 'docx', 'JavaScript'],
    },
  };

  // ─── Modal Logic ──────────────────────────────────────
  const modalOverlay = document.getElementById('projectModal');
  const modalContent = document.getElementById('modalContent');
  const modalCloseBtn = document.getElementById('modalClose');

  function buildModalHTML(data) {
    const liveLink = data.liveUrl
      ? `<a href="${data.liveUrl}" target="_blank" rel="noopener" class="modal-link-btn primary">
           <i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo
         </a>`
      : `<span class="modal-link-btn secondary" style="opacity:0.5;cursor:default;">
           <i class="fa-solid fa-clock"></i> Coming Soon
         </span>`;

    return `
      <img src="${data.image}" alt="${data.name}" class="modal-hero-img" />
      <div class="modal-title-row">
        <div>
          <h3 class="modal-project-name">${data.name}</h3>
          <p class="modal-project-role">${data.role}</p>
        </div>
        <div class="modal-links">
          ${liveLink}
          <a href="${data.githubUrl}" target="_blank" rel="noopener" class="modal-link-btn secondary">
            <i class="fa-brands fa-github"></i> GitHub
          </a>
        </div>
      </div>

      <h4 class="modal-section-title"><i class="fa-solid fa-circle-info"></i> Overview</h4>
      <p class="modal-description">${data.description}</p>

      <h4 class="modal-section-title"><i class="fa-solid fa-bolt"></i> Key Features</h4>
      <ul class="modal-features">
        ${data.features.map((f) => `<li>${f}</li>`).join('')}
      </ul>

      <h4 class="modal-section-title"><i class="fa-solid fa-puzzle-piece"></i> Technical Challenges</h4>
      <ul class="modal-challenges">
        ${data.challenges.map((c) => `<li>${c}</li>`).join('')}
      </ul>

      <h4 class="modal-section-title"><i class="fa-solid fa-layer-group"></i> Tech Stack</h4>
      <div class="modal-tech-grid">
        ${data.tech.map((t) => `<span>${t}</span>`).join('')}
      </div>
    `;
  }

  // Make globally accessible so inline onclick works
  window.openProjectModal = function (key) {
    const data = projectData[key];
    if (!data) return;
    modalContent.innerHTML = buildModalHTML(data);
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalCloseBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) closeModal();
  });

  // ─── Typed Text Effect ────────────────────────────────
  const phrases = [
    'Full Stack Developer',
    'React & Next.js Engineer',
    'Cloud & DevOps Enthusiast',
    'Problem Solver',
  ];

  const typedEl = document.getElementById('typedText');
  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function typeLoop() {
    const current = phrases[phraseIdx];
    if (isDeleting) {
      typedEl.textContent = current.substring(0, charIdx--);
      if (charIdx < 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(typeLoop, 400);
        return;
      }
      setTimeout(typeLoop, 35);
    } else {
      typedEl.textContent = current.substring(0, charIdx++);
      if (charIdx > current.length) {
        isDeleting = true;
        setTimeout(typeLoop, 1800);
        return;
      }
      setTimeout(typeLoop, 70);
    }
  }
  typeLoop();

  // ─── Navbar: Scroll & Active Link ────────────────────
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section, .hero');

  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 60);

    let current = '';
    sections.forEach((s) => {
      const top = s.offsetTop - 200;
      if (window.scrollY >= top) current = s.getAttribute('id');
    });
    navLinks.forEach((link) => {
      link.classList.toggle(
        'active',
        link.getAttribute('href') === '#' + current
      );
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ─── Stars Opacity on Scroll ──────────────────────────
  const starsContainer = document.querySelector('.stars-container');
  window.addEventListener('scroll', () => {
    if (!starsContainer) return;
    const maxScroll = window.innerHeight;
    let scrollVal = window.scrollY;
    if (scrollVal > maxScroll) scrollVal = maxScroll;
    const progress = scrollVal / maxScroll;
    starsContainer.style.opacity = 1 - (progress * 0.5); // 1.0 at top, 0.5 after scrolling past hero
  }, { passive: true });

  // ─── Mobile Nav Toggle ────────────────────────────────
  const navToggle = document.getElementById('navToggle');
  const navLinksContainer = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinksContainer.classList.toggle('open');
  });

  navLinksContainer.querySelectorAll('.nav-link').forEach((l) =>
    l.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinksContainer.classList.remove('open');
    })
  );

  // ─── Cursor Glow ─────────────────────────────────────
  const cursorGlow = document.getElementById('cursorGlow');
  let glowX = 0, glowY = 0, curX = 0, curY = 0;

  document.addEventListener('mousemove', (e) => {
    glowX = e.clientX;
    glowY = e.clientY;
  });

  function animateGlow() {
    curX += (glowX - curX) * 0.12;
    curY += (glowY - curY) * 0.12;
    cursorGlow.style.left = curX + 'px';
    cursorGlow.style.top = curY + 'px';
    requestAnimationFrame(animateGlow);
  }
  animateGlow();

  // ─── Project Card Glow (follows mouse) ────────────────
  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--mouse-y', (e.clientY - rect.top) + 'px');
    });
  });

  // ─── Scroll Reveal ────────────────────────────────────
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));

  // ─── Counter Animation ────────────────────────────────
  const statNumbers = document.querySelectorAll('.stat-number');

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseFloat(el.dataset.target);
          const isDecimal = el.dataset.decimal === 'true';
          const duration = 1500;
          const start = performance.now();

          function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - (1 - progress) * (1 - progress);
            const val = eased * target;
            el.textContent = isDecimal ? val.toFixed(2) : Math.floor(val);
            if (progress < 1) requestAnimationFrame(update);
          }
          requestAnimationFrame(update);
          counterObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach((el) => counterObserver.observe(el));

  // ─── Contact Form (prevent default) ───────────────────
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button');
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<span>Message Sent!</span> <i class="fa-solid fa-check"></i>';
    btn.style.background = 'linear-gradient(135deg, #059669, #34d399)';
    setTimeout(() => {
      btn.innerHTML = originalHTML;
      btn.style.background = '';
      form.reset();
    }, 2500);
  });

  // ─── Smooth Anchor Links ──────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
})();
