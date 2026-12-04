// RIFT Architecture — interactions for a fictional, location-neutral practice concept.
(() => {
  'use strict';

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('pageshow', () => {
    if (!location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  });

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      toggle.textContent = open ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
      toggle.textContent = '☰';
    }));
  }

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('visible'));

  const filterButtons = document.querySelectorAll('[data-filter]');
  const projectCards = document.querySelectorAll('[data-category]');
  filterButtons.forEach(button => button.addEventListener('click', () => {
    filterButtons.forEach(item => {
      item.classList.remove('active');
      item.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');
    const filter = button.dataset.filter;
    projectCards.forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  }));

  const projects = {
    'courtyard-house': {
      name: 'Courtyard House', type: 'Residential', location: 'Unassigned concept site', year: 'Design study · 2026', area: '280 m²',
      image: 'assets/courtyard-house.svg', gallery: ['assets/courtyard-house.svg', 'assets/ridge-house.svg', 'assets/pine-fold-cabin.svg'],
      summary: 'A 280 m² family home organised around a planted court on a compact rectangular site.',
      idea: 'The plan turns the main living spaces toward a protected central garden. Bedrooms are grouped on the quieter side, while the kitchen and dining area connect directly to a covered outdoor table. A short circulation loop keeps the entrance, living room and private rooms easy to navigate.',
      focus: 'Courtyard plan · Daylight access · Indoor / outdoor connection'
    },
    'ridge-house': {
      name: 'Ridge House', type: 'Residential', location: 'Sloping concept site', year: 'Design study · 2026', area: '245 m²',
      image: 'assets/ridge-house.svg', gallery: ['assets/ridge-house.svg', 'assets/courtyard-house.svg', 'assets/pine-fold-cabin.svg'],
      summary: 'A 245 m² house arranged as two offset levels to reduce excavation on a sloping site.',
      idea: 'The upper level contains the entrance, kitchen and shared living areas. Bedrooms and a sheltered terrace sit one half-level below. The section uses the natural change in ground height to separate active and quiet spaces without creating a long internal corridor.',
      focus: 'Building section · Split-level circulation · Retaining strategy'
    },
    'corner-cafe': {
      name: 'Corner Café', type: 'Hospitality', location: 'Unassigned concept site', year: 'Design study · 2026', area: '180 m²',
      image: 'assets/corner-cafe.svg', gallery: ['assets/corner-cafe.svg', 'assets/west-yard-store.svg', 'assets/courtyard-house.svg'],
      summary: 'A 180 m² café with distinct routes for ordering, seated guests and deliveries.',
      idea: 'The order counter is visible from the entrance and placed before the main seating area. A long banquette uses the window edge, while smaller tables can be joined for groups. The service door, storage and wash-up area are kept behind the counter so deliveries do not cross guest circulation.',
      focus: 'Customer flow · Seating layout · Back-of-house planning'
    },
    'west-yard-store': {
      name: 'West Yard Store', type: 'Retail', location: 'Unassigned concept site', year: 'Design study · 2026', area: '95 m²',
      image: 'assets/west-yard-store.svg', gallery: ['assets/west-yard-store.svg', 'assets/corner-cafe.svg', 'assets/switchyard-office.svg'],
      summary: 'A 95 m² retail fit-out with a visible shopfront and shelving that can be reconfigured.',
      idea: 'The main display wall is arranged on a modular grid so shelves and hanging rails can move as the product mix changes. A clear line from the entrance to the service desk helps visitors understand the layout, while stock and staff storage stay out of the public area.',
      focus: 'Shopfront elevation · Modular display · Customer circulation'
    },
    'switchyard-office': {
      name: 'Switchyard Office', type: 'Workplace', location: 'Unassigned concept site', year: 'Design study · 2026', area: '410 m²',
      image: 'assets/switchyard-office.svg', gallery: ['assets/switchyard-office.svg', 'assets/west-yard-store.svg', 'assets/corner-cafe.svg'],
      summary: 'A 410 m² workplace combining shared desks, enclosed meeting rooms and quieter work booths.',
      idea: 'The shared work area sits near daylight, with phone booths and meeting rooms arranged along the more enclosed edge. A central storage and print zone gives teams a shared destination without interrupting the main route between the entrance, desks and meeting rooms.',
      focus: 'Workplace zoning · Furniture plan · Acoustic separation'
    },
    'pine-fold-cabin': {
      name: 'Pine Fold Cabin', type: 'Residential', location: 'Woodland concept site', year: 'Design study · 2026', area: '120 m²',
      image: 'assets/pine-fold-cabin.svg', gallery: ['assets/pine-fold-cabin.svg', 'assets/ridge-house.svg', 'assets/courtyard-house.svg'],
      summary: 'A 120 m² compact retreat with a folded roof, covered deck and a small service core.',
      idea: 'The shared living space opens onto a covered deck, while the bathroom, utility and kitchen sit together to keep plumbing routes compact. A raised sleeping loft uses the roof volume without making the main room feel crowded.',
      focus: 'Compact plan · Roof section · Covered outdoor space'
    }
  };

  const detailRoot = document.querySelector('[data-project-detail]');
  if (detailRoot) {
    const key = new URLSearchParams(location.search).get('project');
    const project = projects[key];
    if (!project) {
      detailRoot.innerHTML = '<div class="not-found wrap"><p class="eyebrow">Project not found</p><h1>This study is not in the archive.</h1><a class="button" href="projects.html">Back to projects</a></div>';
    } else {
      const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
      detailRoot.innerHTML = `
        <section class="wrap page-intro"><p class="eyebrow">${esc(project.type)} · Fictional design study</p><h1>${esc(project.name)}</h1><p>${esc(project.summary)}</p></section>
        <div class="wrap project-detail-hero"><img src="${esc(project.image)}" alt="Original architectural study illustration for ${esc(project.name)}" loading="eager"></div>
        <section class="wrap"><div class="detail-meta"><div><span>Site</span><strong>${esc(project.location)}</strong></div><div><span>Status</span><strong>${esc(project.year)}</strong></div><div><span>Sample area</span><strong>${esc(project.area)}</strong></div><div><span>Type</span><strong>${esc(project.type)}</strong></div></div></section>
        <section class="wrap detail-body"><div><p class="eyebrow">Project brief</p><h2>${esc(project.name)}</h2></div><div><p>${esc(project.idea)}</p><p><strong>Study includes:</strong> ${esc(project.focus)}.</p><a class="text-link" href="contact.html">Send a project enquiry <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 10h13M10 4l6 6-6 6"/></svg></a></div></section>
        <section class="wrap detail-gallery"><img class="wide" src="${esc(project.gallery[0])}" alt="${esc(project.name)} architectural study drawing" loading="lazy"><img class="small" src="${esc(project.gallery[1])}" alt="Related building study" loading="lazy"><img class="small" src="${esc(project.gallery[2])}" alt="Related spatial study" loading="lazy"></section>
        <section class="wrap section"><div class="cta-panel"><div><p class="eyebrow">Planning a project?</p><h2>Share the brief and site details.</h2><p>This sample website is a portfolio concept. Its projects and practice identity are fictional.</p></div><a class="button" href="contact.html">Open enquiry form <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 10h13M10 4l6 6-6 6"/></svg></a></div></section>`;
    }
  }

  const form = document.querySelector('[data-demo-form]');
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const feedback = form.querySelector('.form-feedback');
    if (feedback) {
      feedback.textContent = 'Demo only: the fields validated in your browser, but no message was sent or stored.';
      feedback.classList.add('show');
    }
    form.reset();
  });
})();
