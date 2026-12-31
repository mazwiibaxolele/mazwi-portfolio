'use strict';

/* ─────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────── */
const PROJECTS = [
  {
    id: 1,
    title: 'Customer Retention & Churn Analysis',
    summary: 'Analysed 7,032 telecom customers in Python, MySQL, and Power BI. Found a 26.58% overall churn rate, 42.71% churn on month-to-month contracts, and 47.68% of new customers leaving in year one.',
    tools: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'MySQL', 'Power BI'],
    problem: 'A telecoms company was losing customers without knowing which groups were most at risk or when they were leaving. Retention decisions were being made without solid numbers behind them.',
    approach: 'Cleaned and explored a dataset of 7,032 customers in Python using Pandas, then segmented churn by contract type, tenure, and service usage. Built visualisations in Matplotlib and Seaborn, loaded the data into MySQL for structured queries, and put together an interactive Power BI dashboard for reporting.',
    outcome: 'Found a 26.58% overall churn rate, with 42.71% churn among month-to-month customers and 47.68% of new customers leaving within their first year. That pointed straight to an onboarding and early-retention gap.',
    github: 'https://github.com/mazwiibaxolele/Telco-Customer-Churn-Analysis',
    image: 'images/proj-telco.png',
    tag: 'Data analysis',
    result: '26.58% churn identified',
  },
  {
    id: 2,
    title: 'E-Commerce Funnel & Revenue Analysis',
    summary: 'Analysed a 30-day event-level e-commerce funnel in Google BigQuery SQL from page view to purchase. Found ~17% overall conversion, ~80% checkout completion, email out-converting social, and zero repeat purchases.',
    tools: ['Google BigQuery', 'SQL', 'Funnel Analysis', 'Revenue Analytics'],
    problem: 'An online store needed to see where shoppers were dropping off, which traffic channels actually brought paying buyers, and whether customers were coming back after their first order.',
    approach: 'Worked directly in Google BigQuery using six SQL scripts over event-level data (page views, add-to-cart, checkout starts, payment info, and purchases). Calculated stage-by-stage drop-off, split conversion by traffic source, measured average order value and revenue per visitor, and checked time-to-conversion and repeat buying.',
    outcome: 'Showed that checkout was already working well (~80% completion) and overall conversion sat around 17%, while email out-converted social despite lower traffic. The real gap was zero repeat purchases in the 30-day window, showing that post-purchase retention mattered more than redesigning checkout.',
    github: 'https://github.com/mazwiibaxolele/ecommerce-funnel-analysis-bigquery',
    image: 'images/proj-ecommerce.png',
    tag: 'BigQuery SQL',
    result: '~17% conversion · ~80% checkout',
  },
  {
    id: 3,
    title: 'Predictive Poisson Model — 2026 FIFA World Cup',
    summary: 'Built a weighted Poisson regression GLM in Python (statsmodels & SciPy) on 3,092 historical international matches to simulate all 104 fixtures of the 48-team 2026 World Cup — predicting scores, corners, cards, and the knockout bracket (32 upvotes on DataCamp DataLab).',
    tools: ['Python', 'Pandas', 'NumPy', 'statsmodels', 'SciPy', 'Poisson GLM'],
    problem: 'DataCamp\'s 2026 FIFA World Cup competition challenged entrants to predict every match of the expanded 48-team, 104-fixture tournament — not only scores and knockout winners, but also corners, yellow cards, red cards, and penalties.',
    approach: 'Loaded and standardised 3,092 historical international matches (5,832 team-match training rows across 216 national teams) in Pandas and NumPy. Fitted a weighted Poisson regression GLM in statsmodels using tournament-importance weights, exponential time decay (exp(-days/540)), and host-nation advantage for USA, Canada, and Mexico, then used a 9×9 SciPy Poisson PMF grid to forecast scores alongside 48-team corner and card profiles and full group-to-final bracket logic.',
    outcome: 'Simulated all 72 group-stage games and 32 knockout fixtures cleanly with every submission validation check passing — forecasting Spain to beat England 1–0 in the Final. Published on DataCamp DataLab with 32 community upvotes.',
    github: 'https://github.com/mazwiibaxolele/fifa-world-cup-2026-ml-prediction',
    appLink: 'https://www.datacamp.com/datalab/w/04ca8357-c1f5-4eda-a47b-eb28b665f25e',
    appLabel: 'View DataLab Notebook',
    image: 'images/proj-fifa.png',
    tag: 'Statistical ML',
    result: '104 matches simulated · 32 upvotes',
  },
  {
    id: 4,
    title: 'Marketing Funnel Conversion Analysis',
    summary: 'Analysed a bank marketing campaign in MySQL and Power BI to see where leads were dropping off and which channels brought the best conversions.',
    tools: ['MySQL', 'Power BI', 'Excel'],
    problem: 'A bank marketing team was running campaigns across channels without a clear picture of where leads dropped off or which channels actually converted.',
    approach: 'Queried campaign data in MySQL to group leads by stage, channel, and outcome, calculated stage conversion rates, and built a Power BI dashboard showing performance by channel and campaign type.',
    outcome: 'Pinpointed an 88.73% funnel drop-off and highlighted the channels that converted best, making it clear where marketing spend was working and where it was being wasted.',
    github: 'https://github.com/mazwiibaxolele/Bank-Marketing-Campaign-Analysis',
    image: 'images/proj-bank.png',
    tag: 'Data analysis',
    result: '88.73% funnel drop-off found',
  },
  {
    id: 5,
    title: 'Business Sales Analytics Dashboard',
    summary: 'Built an interactive Power BI dashboard tracking $2.30M in retail sales across products, regions, and customer segments so managers could spot margin drivers quickly.',
    tools: ['Power BI', 'Power Query', 'DAX', 'Excel'],
    problem: 'A retail business had sales and profit numbers spread across Excel spreadsheets, making it hard to see which products, segments, and regions were pulling weight.',
    approach: 'Cleaned and reshaped the raw Excel data in Power Query, built a proper data model, wrote DAX measures for revenue, profit margin, and year-on-year growth, and designed an interactive Power BI view with region, product, and date filters.',
    outcome: 'Pulled $2.30M in sales into one clear dashboard showing which categories and regions were falling behind and where the strongest margins came from.',
    github: 'https://github.com/mazwiibaxolele/Sales-Performance-Analytics',
    image: 'images/proj-sales.png',
    tag: 'BI dashboard',
    result: '$2.30M sales analysed',
  }
];

const VISIBLE_PROJECTS_COUNT = 3;

const EXPERIENCES = [
  {
    role: 'Peer Mentor',
    org: 'WITS School of Construction Economics and Management',
    period: 'Apr 2026 - Oct 2026',
    desc: 'Guided first- and second-year construction students through weekly mentoring sessions, helping them stay on top of quantities, specifications, construction economics, and exam prep.',
    skills: ['Mentoring', 'Academic Support', 'Construction Economics']
  },
  {
    role: 'Quantities and Specifications II Tutor',
    org: 'ASAQS',
    period: 'Feb 2026 - Jun 2026',
    desc: 'Tutored undergraduate students on Bill of Quantities preparation, measurement principles, and SANS standards, and put together practice exercises for pricing and specification work.',
    skills: ['Quantity Surveying', 'BOQ & SANS', 'Tutoring']
  },
  {
    role: 'Treasurer & Member (Wits Novus Subcommittee)',
    org: 'The Chartered Institute of Building (CIOB)',
    period: 'Feb 2025 - Nov 2025',
    desc: 'Managed subcommittee budgets, tracked spending, and handled financial reporting for CIOB student chapter activities at Wits.',
    skills: ['Budget Tracking', 'Financial Reporting', 'Leadership']
  },
  {
    role: 'Soup Kitchen Volunteer (WCCO)',
    org: 'University of the Witwatersrand',
    period: 'Feb 2025 - Oct 2025',
    desc: 'Helped prepare and hand out meals at the campus soup kitchen with the Wits Community Citizenship Organisation.',
    skills: ['Community Service', 'Teamwork', 'Reliability']
  },
  {
    role: 'Marketing Team (EBESC Subcommittee)',
    org: 'University of the Witwatersrand',
    period: 'Feb 2025 - Oct 2025',
    desc: 'Helped with student communications, content, and event promotion across the School of Construction Economics and Management.',
    skills: ['Communications', 'Event Promotion', 'Teamwork']
  },
  {
    role: 'Peer Mentor (CEM)',
    org: 'WITS School of Construction Economics and Management',
    period: 'Feb 2025 - Oct 2025',
    desc: 'Supported junior construction students with academic mentoring, study habits, and group workshops during the academic year.',
    skills: ['Mentoring', 'Academic Support']
  },
  {
    role: 'Student Intern',
    org: 'AZRA Developments',
    period: 'Jun 2025 - Jul 2025',
    desc: 'Worked on active roadworks and retaining wall sites in Johannesburg, checking site work against technical drawings, doing manual and GNSS surveying, and helping with trench prep and traffic safety.',
    skills: ['GNSS Surveying', 'Construction Drawings', 'Site Delivery']
  },
  {
    role: 'Student Intern',
    org: 'Priotech Projects',
    period: 'Jun 2024',
    desc: 'Assisted with project coordination, progress tracking, documentation, and daily site reports in Northam, seeing first-hand how site planning and risk are managed.',
    skills: ['Project Coordination', 'Progress Tracking', 'Site Reporting']
  }
];

const CERTIFICATIONS = [
  {
    title: 'Civic Leadership Programme',
    issuer: 'University of the Witwatersrand',
    detail: 'Seven-day programme · June 2026',
    downloadLabel: 'Download transcript (PDF)',
    link: 'documents/civic-leadership-programme-transcript.pdf'
  },
  {
    title: 'AI Skills Fest 2026',
    issuer: 'Microsoft',
    detail: 'Issued June 2026',
    verifyLabel: 'Verify badge (Credly)',
    link: 'https://www.credly.com/badges/99cf29eb-9e0d-4570-9cf3-c64e1684ba92/linked_in_profile'
  },
  {
    title: 'Data Analyst Associate',
    issuer: 'DataCamp',
    credentialId: 'DAA0017949742800',
    link: 'https://www.datacamp.com/certificate/DAA0017949742800'
  },
  {
    title: 'Data Engineer Associate',
    issuer: 'DataCamp',
    credentialId: 'DEA0011274287496',
    link: 'https://www.datacamp.com/certificate/DEA0011274287496'
  },
  {
    title: 'Professional Foundations',
    issuer: 'ALX Africa',
    detail: 'Issued February 2026',
    verifyLabel: 'Verify certificate',
    link: 'https://savanna.alxafrica.com/certificates/3z2JCsx5Fy'
  },
  {
    title: 'IBM Data Analyst Professional',
    issuer: 'IBM',
    credentialId: '8QBWSDZZOGDQ',
    link: 'https://www.coursera.org/account/accomplishments/professional-cert/certificate/8QBWSDZZOGDQ'
  },
  {
    title: 'Microsoft Certifications (SQL Foundations)',
    issuer: 'Microsoft',
    credentialId: 'Y0UXIBLA0J49',
    link: 'https://www.coursera.org/account/accomplishments/verify/Y0UXIBLA0J49'
  },
  {
    title: 'The introduction to and effective use of the WinQS Quantity Surveying System',
    issuer: 'ACE Solutions (WinQS)',
    credentialId: '6810ef1004de31ea31061ec7',
    link: null
  }
];

/* ─────────────────────────────────────────────────────
   UTILITY
───────────────────────────────────────────────────── */
function qs(sel, ctx = document) { return ctx.querySelector(sel); }
function qsa(sel, ctx = document) { return [...ctx.querySelectorAll(sel)]; }

function createEl(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'className') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'style') el.style.cssText = v;
    else el.setAttribute(k, v);
  });
  children.forEach(c => { if (c) el.append(typeof c === 'string' ? document.createTextNode(c) : c); });
  return el;
}

function createSkillTags(skills, className = 'tl-skills') {
  const wrap = createEl('div', { className });
  skills.forEach(skill => wrap.appendChild(createEl('span', { className: 'tl-skill' }, skill)));
  return wrap;
}

/* ─────────────────────────────────────────────────────
   THEME TOGGLE
───────────────────────────────────────────────────── */
function initTheme() {
  const html = document.documentElement;
  const btn  = qs('#theme-toggle');
  const saved = localStorage.getItem('portfolio-theme') || 'dark';
  html.setAttribute('data-theme', saved);

  btn.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
  });
}

/* ─────────────────────────────────────────────────────
   SCROLL REVEAL & TYPEWRITER
───────────────────────────────────────────────────── */
let revealObserver;
function initReveal() {
  if (revealObserver) revealObserver.disconnect();
  
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });

  qsa('.reveal:not(.is-visible)').forEach(el => revealObserver.observe(el));
}

function initTypewriter() {
  const target = document.getElementById('typewriter-target');
  if (!target) {
    initReveal();
    return;
  }

  const text = "hello, Baxolele here";
  let i = 0;

  // Respect reduced-motion or direct deep-link to a non-home section
  const homeActive = qs('#home')?.classList.contains('active');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !homeActive) {
    target.textContent = text;
    qsa('.reveal-after-type').forEach(el => el.classList.add('is-visible'));
    initReveal();
    return;
  }

  function typeWriter() {
    if (i < text.length) {
      target.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 50); // Typing speed
    } else {
      // Done typing, reveal the rest of the page!
      setTimeout(() => {
        document.querySelectorAll('.reveal-after-type').forEach(el => {
          el.classList.add('is-visible');
        });
        // Start observing scroll reveals after typing completes
        initReveal(); 
      }, 200);
    }
  }
  
  // Start typing after a tiny delay
  setTimeout(typeWriter, 300);
}

/* ─────────────────────────────────────────────────────
   NAVIGATION (TABBED UI)
───────────────────────────────────────────────────── */
function initNavigation() {
  const sections = qsa('section[id]');
  const sectionIds = sections.map(s => s.id);

  // Deep-link support: honour a URL hash like #projects on first load
  const initial = location.hash.slice(1);
  activateSection(sectionIds.includes(initial) ? initial : 'home');

  document.body.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const id = link.getAttribute('href').replace('#', '');
    const targetSection = document.getElementById(id);

    if (targetSection && targetSection.tagName.toLowerCase() === 'section') {
      e.preventDefault();
      activateSection(id);
      history.replaceState(null, '', id === 'home' ? location.pathname : `#${id}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  function activateSection(id) {
    sections.forEach(s => s.classList.toggle('active', s.id === id));
    
    qsa('a[href^="#"]').forEach(l => {
      const linkId = l.getAttribute('href').replace('#', '');
      if (document.getElementById(linkId) && document.getElementById(linkId).tagName.toLowerCase() === 'section') {
        l.classList.toggle('active', linkId === id);
      }
    });

    const activeSection = qs(`#${id}`);
    if (activeSection) {
      // Tab-switched content: reveal reliably with a subtle stagger.
      // (The IntersectionObserver can't re-fire for elements it already
      // tracked while the section was display:none, so drive it directly.)
      qsa('.reveal', activeSection).forEach((el, i) => {
        if (revealObserver) revealObserver.unobserve(el);
        el.classList.remove('is-visible');
        requestAnimationFrame(() => {
          setTimeout(() => el.classList.add('is-visible'), Math.min(i, 8) * 55);
        });
      });
      // reveal-after-type items are always shown once the section is active
      qsa('.reveal-after-type', activeSection).forEach(el => {
        el.classList.add('is-visible');
      });
    }
  }
}

/* ─────────────────────────────────────────────────────
   RENDER: TIMELINE
───────────────────────────────────────────────────── */
function renderTimeline() {
  const container = qs('#experience-timeline');
  if(!container) return;
  
  container.innerHTML = '';
  EXPERIENCES.forEach(exp => {
    const el = createEl('div', { className: 'tl-item reveal' },
      createEl('div', { className: 'tl-left' },
        createEl('div', { className: 'tl-date' }, exp.period)
      ),
      createEl('div', { className: 'tl-divider' },
        createEl('div', { className: 'tl-dot' })
      ),
      createEl('div', { className: 'tl-right' },
        createEl('div', { className: 'tl-company' }, exp.org),
        createEl('div', { className: 'tl-role' }, exp.role),
        createEl('div', { className: 'tl-desc' }, exp.desc),
        createSkillTags(exp.skills)
      )
    );
    container.appendChild(el);
  });
}

/* ─────────────────────────────────────────────────────
   MOMENTS CAROUSEL (Home)
   One photo per view; arrows, dots, swipe.
───────────────────────────────────────────────────── */
const MOMENTS = [
  { src: 'images/exp-intern-civil.jpg',     alt: 'On site during a civil engineering internship' },
  { src: 'images/exp-mentor.jpg',           alt: 'Mentoring students at Wits' },
  { src: 'images/exp-intern-priotech.jpg',  alt: 'Interning at Priotech Projects' },
  { src: 'images/exp-tutor.jpg',            alt: 'Tutoring quantities and specification' },
  { src: 'images/moments/moment-01.jpg',    alt: 'Student event group photo' },
  { src: 'images/moments/moment-02.jpg',    alt: 'Site investigation in hard hats' },
  { src: 'images/moments/moment-03.jpg',    alt: 'Industry visit under a solar carport' },
  { src: 'images/moments/moment-04.jpg',    alt: 'Football team lineup before a match' },
  { src: 'images/moments/moment-05.jpg',    alt: 'With friends on campus' },
  { src: 'images/moments/moment-06.jpg',    alt: 'Group selfie at a campus event' },
  { src: 'images/moments/moment-07.jpg',    alt: 'Classmates after a session' },
  { src: 'images/moments/moment-08.jpg',    alt: 'Campus roadworks in progress' },
  { src: 'images/moments/moment-09.jpg',    alt: 'Site team in high visibility vests' },
  { src: 'images/moments/moment-10.jpg',    alt: 'Reading drawings on site' },
  { src: 'images/moments/moment-11.jpg',    alt: 'Pipe inspection equipment on site' },
  { src: 'images/moments/moment-12.jpg',    alt: 'Excavation works near campus' },
  { src: 'images/moments/moment-13.jpg',    alt: 'Off duty' },
];

function initCarousel() {
  const root = qs('#moments-carousel');
  if (!root) return;

  const track = qs('#carousel-track');
  const dotsWrap = qs('#carousel-dots');
  const prev = qs('#carousel-prev');
  const next = qs('#carousel-next');
  let index = 0;

  MOMENTS.forEach((m, i) => {
    const slide = createEl('div', { className: 'carousel-slide' },
      createEl('img', { src: m.src, alt: m.alt, loading: i === 0 ? 'eager' : 'lazy', decoding: 'async', draggable: 'false' })
    );
    track.appendChild(slide);

    const dot = createEl('button', { className: 'carousel-dot', 'aria-label': `Go to photo ${i + 1}` });
    dot.addEventListener('click', () => go(i));
    dotsWrap.appendChild(dot);
  });

  const dots = qsa('.carousel-dot', dotsWrap);

  function go(i) {
    index = Math.max(0, Math.min(MOMENTS.length - 1, i));
    // The track is as wide as one slide, so 100% steps one photo at a time
    track.style.transform = `translateX(${-index * 100}%)`;
    prev.disabled = index === 0;
    next.disabled = index === MOMENTS.length - 1;
    dots.forEach((d, j) => d.classList.toggle('active', j === index));
  }

  prev.addEventListener('click', () => go(index - 1));
  next.addEventListener('click', () => go(index + 1));

  // Swipe: 40px of horizontal drag moves one photo
  let startX = null;
  root.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    startX = e.clientX;
  });
  root.addEventListener('pointerup', e => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    if (dx <= -40) go(index + 1);
    else if (dx >= 40) go(index - 1);
    startX = null;
  });
  root.addEventListener('pointercancel', () => { startX = null; });

  // Keyboard: arrow keys while the carousel has focus
  root.tabIndex = 0;
  root.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
  });

  go(0);
}

/* ─────────────────────────────────────────────────────
   RENDER: PROJECTS
───────────────────────────────────────────────────── */
function renderProjects() {
  // Top 3 visible by default; remaining projects toggle via "Show more"
  const list = qs('#projects-list');
  const moreWrap = qs('#projects-more-wrap');
  if(!list) return;
  
  list.innerHTML = '';
  let expanded = false;

  PROJECTS.forEach((proj, idx) => {
    const media = createEl('div', { className: 'proj-media' },
      createEl('img', {
        src: proj.image,
        alt: `${proj.title} preview`,
        className: 'proj-thumb',
        loading: idx < VISIBLE_PROJECTS_COUNT ? 'eager' : 'lazy',
      }),
      proj.tag ? createEl('span', { className: 'proj-tag' }, proj.tag) : null
    );

    const head = createEl('div', { className: 'proj-head' },
      createEl('div', { className: 'proj-title' }, proj.title),
      createEl('span', { className: 'proj-open', html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>' })
    );

    const content = createEl('div', { className: 'proj-content' },
      head,
      proj.result ? createEl('div', { className: 'proj-result' },
        createEl('span', { className: 'proj-result__dot' }),
        proj.result
      ) : null,
      createEl('div', { className: 'proj-desc' }, proj.summary),
      createSkillTags(proj.tools)
    );

    const isExtra = idx >= VISIBLE_PROJECTS_COUNT;
    const el = createEl('article', {
      className: isExtra ? 'project-item reveal is-hidden-project' : 'project-item reveal',
      role: 'button',
      tabindex: '0',
      'aria-label': `View ${proj.title}`,
    }, media, content);

    el.addEventListener('click', () => openProject(proj.id));
    el.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      openProject(proj.id);
    });
    list.appendChild(el);
  });

  if (moreWrap) {
    moreWrap.innerHTML = '';
    const extraCount = PROJECTS.length - VISIBLE_PROJECTS_COUNT;
    if (extraCount > 0) {
      const btn = createEl('button', {
        type: 'button',
        className: 'btn-show-more',
        'aria-expanded': 'false',
      }, `Show more projects (${extraCount})`);

      btn.addEventListener('click', () => {
        expanded = !expanded;
        const extras = qsa('.project-item', list).slice(VISIBLE_PROJECTS_COUNT);
        extras.forEach((card, i) => {
          card.classList.toggle('is-hidden-project', !expanded);
          if (expanded) {
            requestAnimationFrame(() => {
              setTimeout(() => card.classList.add('is-visible'), i * 60);
            });
          }
        });
        btn.setAttribute('aria-expanded', String(expanded));
        btn.textContent = expanded ? 'Show fewer projects' : `Show more projects (${extraCount})`;
      });

      moreWrap.appendChild(btn);
    }
  }
}

/* ─────────────────────────────────────────────────────
   RENDER: CERTIFICATIONS
───────────────────────────────────────────────────── */
function renderCerts() {
  const container = qs('#certs-container');
  if(!container) return;
  
  container.innerHTML = '';
  CERTIFICATIONS.forEach((cert, idx) => {
    const card = createEl('div', { className: 'cert-card reveal', style: `transition-delay: ${idx * 0.05}s` });

    const header = createEl('div', { className: 'cert-header' },
      createEl('div', { className: 'cert-info' },
        createEl('div', { className: 'cert-title' }, cert.title),
        createEl('div', { className: 'cert-issuer' }, cert.issuer)
      )
    );
    card.appendChild(header);

    if (cert.detail) {
      card.appendChild(createEl('div', { className: 'cert-detail' }, cert.detail));
    }

    if (cert.downloadLabel && cert.link) {
      const downloadContainer = createEl('div', { className: 'cert-cred' });
      downloadContainer.appendChild(createEl('a', {
        className: 'cert-cred-link',
        href: cert.link,
        download: '',
        'aria-label': `${cert.downloadLabel} for ${cert.title}`
      }, cert.downloadLabel));
      card.appendChild(downloadContainer);
    }

    if (cert.verifyLabel && cert.link && !cert.credentialId) {
      const verifyContainer = createEl('div', { className: 'cert-cred' });
      verifyContainer.appendChild(createEl('a', {
        className: 'cert-cred-link',
        href: cert.link,
        target: '_blank',
        rel: 'noopener noreferrer',
        html: `${cert.verifyLabel} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`
      }));
      card.appendChild(verifyContainer);
    }

    if (cert.credentialId) {
      const credText = `Credential ID ${cert.credentialId}`;
      const credContainer = createEl('div', { className: 'cert-cred' });
      if (cert.link) {
        credContainer.appendChild(createEl('a', {
          className: 'cert-cred-link',
          href: cert.link,
          target: '_blank',
          rel: 'noopener noreferrer',
          html: `${credText} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`
        }));
      } else {
        credContainer.appendChild(createEl('span', {}, credText));
      }
      card.appendChild(credContainer);
    }

    container.appendChild(card);
  });
}

/* ─────────────────────────────────────────────────────
   MODAL LOGIC
───────────────────────────────────────────────────── */
let lastFocusedEl = null;
let modalBackgroundStates = null;

function setModalBackgroundInert(inert) {
  const main = qs('#main');
  const dialog = qs('#project-detail');

  if (inert) {
    const background = [
      ...[...document.body.children].filter(el => el !== main && el.tagName !== 'SCRIPT'),
      ...[...main.children].filter(el => el !== dialog)
    ];
    modalBackgroundStates = new Map(background.map(el => [el, el.inert]));
    background.forEach(el => { el.inert = true; });
    return;
  }

  modalBackgroundStates?.forEach((wasInert, el) => { el.inert = wasInert; });
  modalBackgroundStates = null;
}

function openProject(id) {
  const proj = PROJECTS.find(p => p.id === id);
  if (!proj) return;

  lastFocusedEl = document.activeElement;
  const content = qs('#detail-content');
  content.innerHTML = `
    <img src="${proj.image}" alt="${proj.title}" class="pd-img">
    <h2 class="pd-title" id="project-dialog-title">${proj.title}</h2>
    <div class="tl-skills pd-skills">
      ${proj.tools.map(t => `<span class="tl-skill">${t}</span>`).join('')}
    </div>
    
    <h3>The Problem / Motive</h3>
    <p class="pd-desc">${proj.problem}</p>
    
    <h3>The Approach</h3>
    <p class="pd-desc">${proj.approach}</p>
    
    <h3>The Outcome</h3>
    <p class="pd-desc">${proj.outcome}</p>
    
    <div class="pd-links">
      ${proj.github ? `<a href="${proj.github}" target="_blank" rel="noopener noreferrer" class="btn-primary">View GitHub</a>` : ''}
      ${proj.appLink ? `<a href="${proj.appLink}" target="_blank" rel="noopener noreferrer" class="btn-show-more">${proj.appLabel || 'View Live App'}</a>` : ''}
      ${proj.note ? `<p class="pd-note">${proj.note}</p>` : ''}
    </div>
  `;

  qs('#project-detail').classList.remove('hidden');
  setModalBackgroundInert(true);
  document.body.style.overflow = 'hidden'; // prevent bg scroll
  window.scrollTo({ top: 0 }); // Just to be safe
  qs('#back-btn').focus();
}

function closeProjectDetail() {
  qs('#project-detail').classList.add('hidden');
  setModalBackgroundInert(false);
  document.body.style.overflow = '';
  if (lastFocusedEl) {
    lastFocusedEl.focus();
    lastFocusedEl = null;
  }
}

function initBackBtn() {
  qs('#back-btn').addEventListener('click', closeProjectDetail);
  
  // Keep keyboard focus inside the modal and close it with Escape.
  document.addEventListener('keydown', e => {
    const dialog = qs('#project-detail');
    if (dialog.classList.contains('hidden')) return;

    if (e.key === 'Escape') {
      closeProjectDetail();
      return;
    }

    if (e.key === 'Tab') {
      const focusable = [...dialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')];
      if (!focusable.length) {
        e.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
        e.preventDefault();
        first.focus();
      }
    }
  });
  
  // Close when clicking the overlay area (outside detail-inner)
  qs('#project-detail').addEventListener('click', e => {
    if (e.target === qs('#project-detail')) {
      closeProjectDetail();
    }
  });
}

/* ─────────────────────────────────────────────────────
   MOBILE HAMBURGER
───────────────────────────────────────────────────── */
function initHamburger() {
  const btn = qs('#nav-hamburger');
  const drawer = qs('#mobile-nav');
  if (!btn || !drawer) return;

  btn.addEventListener('click', () => {
    const open = btn.classList.toggle('open');
    drawer.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  });

  // Close drawer when a link is clicked
  qsa('.nav-link', drawer).forEach(link => {
    link.addEventListener('click', () => {
      btn.classList.remove('open');
      drawer.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ─────────────────────────────────────────────────────
   INIT
───────────────────────────────────────────────────── */
/* ─────────────────────────────────────────────────────
   HOME <-> NAV ALIGNMENT
   The home content column is guarded by the navbar's two
   outer landmarks: it starts under the avatar bubble and
   wraps before the theme toggle's right edge. Measured
   from the real elements so it survives font and window
   changes.
───────────────────────────────────────────────────── */
function alignHomeToNav() {
  const home = qs('#home');
  const avatar = qs('.nav-avatar');
  const toggle = qs('#theme-toggle');
  const hero = qs('.home-hero');
  if (!home || !avatar || !toggle || !hero) return;

  const a = avatar.getBoundingClientRect();
  const t = toggle.getBoundingClientRect();
  const width = t.right - a.left;
  // The avatar hides on small screens; fall back to the plain column there.
  if (a.width < 10 || width < 200) {
    home.style.removeProperty('--nav-align-left');
    home.style.removeProperty('--nav-align-width');
    home.classList.remove('nav-aligned');
    return;
  }
  // getBoundingClientRect().left is the border-box edge, so it is stable
  // regardless of the padding this function itself applies.
  const inset = Math.max(0, a.left - hero.getBoundingClientRect().left);
  home.style.setProperty('--nav-align-left', `${Math.round(inset)}px`);
  home.style.setProperty('--nav-align-width', `${Math.round(width)}px`);
  home.classList.add('nav-aligned');
}

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = qs('#footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  initTheme();
  alignHomeToNav();
  window.addEventListener('resize', alignHomeToNav);
  // Font metrics shift the nav strip once Inter loads; re-measure then.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      alignHomeToNav();
      window.dispatchEvent(new Event('resize')); // let the folder re-layout too
    });
  }
  renderTimeline();
  initCarousel();
  renderProjects();
  renderCerts();
  initBackBtn();
  initNavigation();
  initHamburger();

  // Kick off animations
  requestAnimationFrame(() => {
    initTypewriter(); 
  });
});
