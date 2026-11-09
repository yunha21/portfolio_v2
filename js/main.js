(() => {
  'use strict';

  const data = window.portfolioData;
  const allItems = [...data.projects, ...data.technicalExperiences];
  const byId = new Map(allItems.map(item => [item.id, item]));
  const layer = document.getElementById('panel-layer');
  const panel = document.getElementById('detail-panel');
  const shell = document.getElementById('site-shell');
  const closeButton = document.getElementById('panel-close');
  const lightbox = document.getElementById('image-lightbox');
  const lightboxImage = document.getElementById('image-lightbox-image');
  const lightboxClose = document.getElementById('image-lightbox-close');
  let previousFocus = null;
  let lightboxTrigger = null;
  let closeTimer = null;

  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const techText = item => item.tech.join(' · ');

  function visualMarkup(item) {
    if (item.image) return `<img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.imageAlt || item.title)}" loading="lazy">`;
    switch (item.visual) {
      case 'won': return `<div class="project-visual visual-won" aria-label="WON ATTACK 화면을 대신하는 구성 예시" role="img"><div class="won-window"><div class="won-side"><strong>✺ WON ATTACK</strong><i>◉ 분석하기</i><i>◉ 분석 결과</i><i>◉ 리포트</i></div><div class="won-main">분석 결과<div class="donut"></div></div></div></div>`;
      case 'chart': return `<div class="project-visual visual-chart" aria-label="데이터 차트 자리 표시 이미지" role="img"><div class="chart-window"><div class="chart-grid"></div><div class="chart-line"></div><div class="chart-bars">${[20,36,27,44,31,40,54,38,67,52,84,70].map(height => `<i style="--bar:${height}%"></i>`).join('')}</div></div></div>`;
      case 'packages': return `<div class="tech-visual" aria-label="계층 구조 다이어그램 자리 표시 이미지" role="img"><div class="package-list"><span>▾ as-service</span><span class="indent">controller</span><span class="indent">service</span><span class="indent">repository</span><span class="indent">domain</span></div></div>`;
      case 'infra': return `<div class="tech-visual" aria-label="배포 구조 다이어그램 자리 표시 이미지" role="img"><div class="infra-diagram"><div class="infra-alb">ALB</div><div class="infra-branches"><div>AZ-1<span>Nginx</span><span>App</span></div><div>AZ-2<span>Nginx</span><span>App</span></div></div></div></div>`;
      case 'erd': return `<div class="tech-visual" aria-label="ERD 자리 표시 이미지" role="img"><div class="erd-diagram"><div class="erd-table"><strong>ACCOUNT</strong><span>id (PK)</span><span>customer_id (FK)</span><span>balance</span></div><div class="erd-table"><strong>TRANSACTION</strong><span>id (PK)</span><span>account_id (FK)</span><span>amount</span></div></div></div>`;
      default: return `<div class="tech-visual" aria-label="시각 자료 자리 표시 이미지" role="img"></div>`;
    }
  }

  const icons = {
    backend: '<path d="m12 2 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 15l9 5 9-5"/>',
    infrastructure: '<path d="M7 19h11a4 4 0 0 0 .4-8 6.5 6.5 0 0 0-12.5-1.6A4.8 4.8 0 0 0 7 19Z"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>'
  };

  function renderProjects() {
    const grid = document.getElementById('project-grid');
    const featured = data.projects.length === 1;
    grid.classList.toggle('project-grid--featured', featured);
    grid.innerHTML = data.projects.map(item => featured ? `
      <article class="featured-project">
        <button class="featured-project-button" type="button" data-detail="${escapeHTML(item.id)}" aria-label="${escapeHTML(item.title)} 상세보기">
          <span class="featured-project-visual">${item.image ? `<img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.imageAlt || item.title)}" loading="eager" decoding="async">` : visualMarkup(item)}</span>
          <span class="featured-project-copy">
            <span class="featured-project-kicker">FEATURED PROJECT</span>
            <strong class="featured-project-title">${escapeHTML(item.title)}</strong>
            <span class="featured-project-type">${escapeHTML(item.type)}</span>
            <span class="featured-project-description">${escapeHTML(item.description)}</span>
            <span class="featured-project-summary">${escapeHTML(item.summary)}</span>
            <span class="featured-project-role"><b>MY ROLE</b>${escapeHTML(item.role)}</span>
            <span class="featured-project-tech"><b>TECH STACK</b>${escapeHTML(techText(item))}</span>
            <span class="featured-project-link">프로젝트 상세 보기 ↗</span>
          </span>
        </button>
      </article>` : `
      <article class="project-card ${escapeHTML(item.accent)}">
        <button class="card-button" type="button" data-detail="${escapeHTML(item.id)}" aria-label="${escapeHTML(item.title)} 상세보기">
          ${visualMarkup(item)}
          <div class="project-card-content">
            <span class="type-chip">${escapeHTML(item.type)}</span>
            <h3>${escapeHTML(item.title)}</h3>
            <p class="project-description">${escapeHTML(item.description)}</p>
            <p class="project-summary">${escapeHTML(item.summary)}</p>
            <div class="meta-list"><div class="meta-row"><span class="meta-label">My Role</span><span>${escapeHTML(item.role)}</span></div><div class="meta-row"><span class="meta-label">Tech</span><span>${escapeHTML(techText(item))}</span></div></div>
            <span class="detail-cue" aria-hidden="true">프로젝트 자세히 보기 ↗</span>
          </div>
        </button>
      </article>`).join('');
  }

  function renderTechnical() {
    document.getElementById('technical-grid').innerHTML = data.technicalExperiences.map(item => `
      <article class="technical-card">
        <button class="card-button" type="button" data-detail="${escapeHTML(item.id)}" aria-label="${escapeHTML(item.title)} 상세보기">
          <div class="technical-head"><span class="tech-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${icons[item.id] || icons.backend}</svg></span><div><span class="technical-number">${escapeHTML(item.number)}</span><h3>${escapeHTML(item.title)}</h3><p class="tech-stack">${escapeHTML(techText(item))}</p></div></div>
          <p class="technical-description">${escapeHTML(item.cardSummary || item.description)}</p>
          <div class="technical-lower">${visualMarkup(item)}<ul class="tech-points">${item.points.map(point => `<li>${escapeHTML(point)}</li>`).join('')}</ul></div>
          <span class="detail-cue" aria-hidden="true">구성 및 상세내용 보기 →</span>
        </button>
      </article>`).join('');
  }

  function renderProfileEntries(id, items) {
    document.getElementById(id).innerHTML = items.map(item => `<article class="profile-entry">
      <p class="profile-period">${escapeHTML(item.period)}</p>
      <div class="profile-entry-content">
        <h4>${escapeHTML(item.title)}</h4>
        <p class="profile-category">${escapeHTML(item.category)}</p>
        ${item.points ? `<ul class="profile-points">${item.points.map(point => `<li>${escapeHTML(point)}</li>`).join('')}</ul>` : ''}
        ${item.coursework ? `<div class="profile-coursework"><span>Relevant Coursework</span><p>${item.coursework.map(escapeHTML).join(' · ')}</p></div>` : ''}
      </div>
    </article>`).join('');
  }

  function renderSkills() {
    document.getElementById('skills-list').innerHTML = data.skills.map(skill => `<section class="skill-entry">
      <h3>${escapeHTML(skill.category)}</h3>
      <div><div class="skill-tags">${skill.tech.map(tech => `<span>${escapeHTML(tech)}</span>`).join('')}</div><p>${escapeHTML(skill.use)}</p></div>
    </section>`).join('');
  }

  function renderContact() {
    document.getElementById('year').textContent = new Date().getFullYear();
    const github = document.getElementById('github-link');
    const email = document.getElementById('email-link');
    if (data.profile.github) { github.href = data.profile.github; github.hidden = false; }
    if (data.profile.email) { email.href = `mailto:${data.profile.email}`; email.hidden = false; }
    document.getElementById('contact-placeholder').hidden = Boolean(data.profile.github || data.profile.email);
  }

  const sectionBody = (item, heading) => item.details.find(section => section.heading === heading)?.body || '';
  const techMarkup = item => `<div class="panel-tech">${item.tech.map(tech => `<span>${escapeHTML(tech)}</span>`).join('')}</div>`;
  const githubMarkup = item => item.github
    ? `<a class="panel-github" href="${escapeHTML(item.github)}" target="_blank" rel="noopener noreferrer">${data.projects.includes(item) ? '프로젝트 저장소' : '코드 보기'} ↗</a>`
    : `<p class="panel-pending">${escapeHTML(sectionBody(item, 'Code / GitHub') || '링크는 추후 추가할 예정입니다.')}</p>`;

  // Section media can be added independently of the cover image.
  function sectionMedia(section) {
    if (!section.media) return '';
    return `<figure class="case-media"><img src="${escapeHTML(section.media)}" alt="${escapeHTML(section.mediaAlt || section.heading)}" loading="lazy">${section.caption ? `<figcaption>${escapeHTML(section.caption)}</figcaption>` : ''}</figure>`;
  }

  function mediaSlot(label) {
    return `<div class="case-media-slot"><span>${escapeHTML(label)}</span><p>자료 준비 중</p></div>`;
  }

  function projectDetailMarkup(item) {
    if (item.id === 'won-attack' && item.caseStudy) return wonAttackDetailMarkup(item);
    const sections = [
      { heading: 'OVERVIEW', sources: ['Overview'] },
      { heading: 'BACKGROUND', sources: ['Background'] },
      { heading: 'MY ROLE', sources: ['Role', 'What I Built'], slot: '담당 화면 / 구현 내용' },
      { heading: 'IMPLEMENTATION', sources: ['Architecture / Process'], slot: 'Flow / Diagram / Screenshot' },
      { heading: 'PROBLEM & SOLUTION', sources: ['Problem & Solution'] },
      { heading: 'RESULT', sources: ['Result'] }
    ];
    return `<article class="project-study">
      <header class="study-header"><p class="study-type">${escapeHTML(item.type)}</p>
        <h2 class="panel-title" id="detail-title">${escapeHTML(item.title)}</h2>
        <p class="panel-lead">${escapeHTML(item.description)}</p>
        <dl class="study-metadata">${item.year ? `<div><dt>YEAR</dt><dd>${escapeHTML(item.year)}</dd></div>` : ''}<div><dt>MY ROLE</dt><dd>${escapeHTML(item.role)}</dd></div><div><dt>TECH</dt><dd>${escapeHTML(techText(item))}</dd></div></dl>
      </header>
      <figure class="study-cover"><div class="panel-visual">${visualMarkup(item)}</div>${!item.image ? '<figcaption>프로젝트 구성 예시 · 실제 화면은 추후 추가 예정</figcaption>' : ''}</figure>
      ${sections.map((section, index) => {
        const content = section.sources.map(heading => item.details.find(detail => detail.heading === heading)).filter(Boolean);
        const hasMedia = content.some(detail => detail.media);
        return `<section class="case-section"><h3><span>${String(index + 1).padStart(2, '0')}</span> ${section.heading}</h3>${content.map(detail => `<p>${escapeHTML(detail.body)}</p>${sectionMedia(detail)}`).join('')}${section.slot && !hasMedia ? mediaSlot(section.slot) : ''}</section>`;
      }).join('')}
      <section class="case-section case-resources"><h3>TECH STACK</h3>${techMarkup(item)}</section>
      <section class="case-section case-resources"><h3>GITHUB</h3>${githubMarkup(item)}</section>
    </article>`;
  }

  function wonAttackDetailMarkup(item) {
    const study = item.caseStudy;
    const asset = file => `./assets/images/won-attack/${escapeHTML(file)}`;
    const shot = image => `<figure class="won-shot ${image.featured ? 'won-shot--featured' : ''}">
      <h5>${escapeHTML(image.title)}</h5>
      <button class="won-image-link" type="button" data-lightbox-src="${asset(image.file)}" data-lightbox-alt="${escapeHTML(image.title)}" aria-label="${escapeHTML(image.title)} 이미지 확대 보기">
        <img src="${asset(image.file)}" alt="${escapeHTML(image.title)}" loading="lazy" decoding="async">
      </button>
      <figcaption>${escapeHTML(image.caption)} <a href="${asset(image.original)}" target="_blank" rel="noopener noreferrer">원본 보기 ↗</a></figcaption>
    </figure>`;
    const gallery = section => {
      if (section.layout === 'information') return `<div class="won-info-lead">${shot(section.images[0])}<div class="won-info-copy"><h5>구현 의도와 UI 설계</h5><p>${escapeHTML(section.body)}</p></div></div><div class="won-info-support">${section.images.slice(1).map(shot).join('')}</div>`;
      if (section.layout === 'demo') return `<div class="won-demo-small">${section.images.slice(0, 2).map(shot).join('')}</div><div class="won-demo-featured">${section.images.slice(2, 4).map(shot).join('')}</div><div class="won-demo-small">${section.images.slice(4).map(shot).join('')}</div>`;
      return section.images ? `<div class="won-gallery won-gallery--${escapeHTML(section.layout)}">${section.images.map(shot).join('')}</div>` : '';
    };
    return `<article class="project-study won-study">
      <section class="case-section won-overview"><h3><span>01</span> PROJECT OVERVIEW</h3>
        <p class="study-type">${escapeHTML(item.type)}</p><h2 class="panel-title" id="detail-title">${escapeHTML(item.title)}</h2>
        <p class="won-intro">${escapeHTML(study.overview)}</p>
        <p class="won-stack">${escapeHTML(study.tech.join(' · '))}</p><p class="won-role">역할: ${escapeHTML(study.role)}</p>
        <p class="won-overview-work">분석 결과 페이지의 UI 구성, 데이터 시각화, 인터랙션과 해커톤 시연 가이드를 구현했습니다.</p>
        <div class="won-overview-visual">${shot(study.cover)}</div>
      </section>
      ${study.sections.map((section, index) => `<section class="case-section won-section won-section--${escapeHTML(section.layout || 'text')}">
        <h3><span>${String(index + 2).padStart(2, '0')}</span> ${escapeHTML(section.heading)}</h3>
        ${section.title ? `<h4>${escapeHTML(section.title)}</h4>` : ''}
        ${section.body && section.layout !== 'information' ? `<p>${escapeHTML(section.body)}</p>` : ''}
        ${gallery(section)}
        ${section.implementation ? `<div class="won-implementation">${section.implementation.map(part => `<div><h5>${escapeHTML(part.title)}</h5><p>${escapeHTML(part.body)}</p></div>`).join('')}</div>` : ''}
        ${section.reflection ? `<div class="won-reflection"><h5>REFLECTION</h5><p>${escapeHTML(section.reflection)}</p></div>` : ''}
      </section>`).join('')}
    </article>`;
  }

  function technicalDetailMarkup(item) {
    const diagram = item.details.find(section => section.heading === 'Diagram');
    return `<article class="technical-detail">
      <header><h2 class="panel-title" id="detail-title">${escapeHTML(item.title)}</h2><p class="panel-lead">${escapeHTML(item.description)}</p></header>
      <section class="technical-facts"><h3>TECH STACK</h3>${techMarkup(item)}</section>
      <div class="technical-context"><section><h3>WHAT I USED</h3><p>${escapeHTML(sectionBody(item, 'What I Used'))}</p></section><section><h3>WHERE I USED IT</h3><p>${escapeHTML(sectionBody(item, 'Where I Used It'))}</p></section></div>
      <section class="evidence-section"><h3>IMPLEMENTATION</h3><p>${escapeHTML(sectionBody(item, 'Implementation'))}</p><ul class="implementation-list">${item.points.map(point => `<li>${escapeHTML(point)}</li>`).join('')}</ul></section>
      <section class="evidence-section"><h3>실습 / 구현 근거</h3>${(item.evidence || []).length ? item.evidence.map(evidence => `<section class="evidence-item"><h4>${escapeHTML(evidence.heading)}</h4><p>${escapeHTML(evidence.body)}</p>${sectionMedia(evidence)}</section>`).join('') : '<p class="panel-pending">실제 실습 화면과 구현 자료는 추후 추가할 예정입니다.</p>'}</section>
      <section class="evidence-section"><h3>ARCHITECTURE / DIAGRAM</h3>${diagram?.media ? sectionMedia(diagram) : `<div class="panel-visual">${visualMarkup({ ...item, image: '' })}</div><p class="diagram-note">구조 예시 · 실제 구현 근거 자료가 아닙니다.</p><p>${escapeHTML(diagram?.body || '')}</p>`}</section>
      <section class="evidence-section"><h3>CODE / GITHUB</h3>${githubMarkup(item)}</section>
    </article>`;
  }

  function detailMarkup(item) {
    return data.projects.includes(item) ? projectDetailMarkup(item) : technicalDetailMarkup(item);
  }

  function setDetailInUrl(id) {
    const url = new URL(window.location.href);
    if (id) url.searchParams.set('detail', id);
    else url.searchParams.delete('detail');
    history.pushState({ detail: id }, '', url);
  }

  let lockedScrollY = null;

  function lockPageScroll() {
    if (lockedScrollY !== null) return;
    lockedScrollY = window.scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${lockedScrollY}px`;
    document.body.style.width = '100%';
    document.body.classList.add('panel-open');
  }

  function unlockPageScroll() {
    if (lockedScrollY === null) return;
    const scrollY = lockedScrollY;
    lockedScrollY = null;
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    document.body.classList.remove('panel-open');
    const scrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, scrollY);
    document.documentElement.style.scrollBehavior = scrollBehavior;
  }

  function openLightbox(trigger) {
    lightboxTrigger = trigger;
    lightboxImage.src = trigger.dataset.lightboxSrc;
    lightboxImage.alt = trigger.dataset.lightboxAlt;
    lightbox.hidden = false;
    panel.inert = true;
    lightboxClose.focus({ preventScroll: true });
  }

  function closeLightbox(restoreFocus = true) {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    lightboxImage.removeAttribute('src');
    panel.inert = false;
    if (restoreFocus && lightboxTrigger?.isConnected) lightboxTrigger.focus({ preventScroll: true });
    lightboxTrigger = null;
  }

  function openPanel(id, updateUrl = true) {
    const item = byId.get(id);
    if (!item) return;
    closeLightbox(false);
    if (closeTimer) clearTimeout(closeTimer);
    if (layer.hidden) previousFocus = document.activeElement?.closest?.('[data-detail]') || document.activeElement;
    document.getElementById('detail-kicker').textContent = data.projects.includes(item) ? item.type : `Technical Experience / ${item.number}`;
    document.getElementById('detail-content').innerHTML = detailMarkup(item);
    layer.hidden = false;
    lockPageScroll();
    panel.scrollTop = 0;
    shell.inert = true;
    requestAnimationFrame(() => {
      if (layer.hidden) return;
      layer.classList.add('is-open');
      closeButton.focus({ preventScroll: true });
    });
    if (updateUrl && new URLSearchParams(location.search).get('detail') !== id) setDetailInUrl(id);
  }

  function closePanel(updateUrl = true) {
    if (layer.hidden) return;
    closeLightbox(false);
    layer.classList.remove('is-open');
    shell.inert = false;
    unlockPageScroll();
    if (updateUrl && new URLSearchParams(location.search).has('detail')) setDetailInUrl(null);
    if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    closeTimer = setTimeout(() => { if (!layer.classList.contains('is-open')) layer.hidden = true; }, 270);
  }

  function syncPanelWithUrl() {
    const id = new URLSearchParams(location.search).get('detail');
    if (id && byId.has(id)) openPanel(id, false);
    else closePanel(false);
  }

  function setupNavigation() {
    const links = [...document.querySelectorAll('[data-nav]')];
    const sections = links.map(link => ({ link, node: document.getElementById(link.dataset.nav) }));
    let scheduled = false;
    const update = () => {
      const probe = window.scrollY + (window.innerWidth <= 700 ? 145 : 115);
      let current = sections[0];
      for (const section of sections) if (section.node && section.node.getBoundingClientRect().top + window.scrollY <= probe) current = section;
      if (window.scrollY < 45) current = sections[0];
      for (const section of sections) {
        const active = section === current;
        section.link.classList.toggle('active', active);
        if (active) section.link.setAttribute('aria-current', 'page');
        else section.link.removeAttribute('aria-current');
      }
      scheduled = false;
    };
    window.addEventListener('scroll', () => { if (!scheduled) { scheduled = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  renderProjects();
  renderTechnical();
  renderProfileEntries('experience-list', data.experience);
  renderProfileEntries('education-list', data.education);
  renderSkills();
  renderContact();
  setupNavigation();

  document.addEventListener('click', event => {
    const lightboxButton = event.target.closest('[data-lightbox-src]');
    if (lightboxButton) { openLightbox(lightboxButton); return; }
    if (event.target === lightbox || event.target === lightboxClose) { closeLightbox(); return; }
    const trigger = event.target.closest('[data-detail]');
    if (trigger) openPanel(trigger.dataset.detail);
    if (event.target.closest('[data-close-panel]') || event.target === closeButton) closePanel();
  });
  document.addEventListener('keydown', event => {
    if (layer.hidden) return;
    if (!lightbox.hidden) {
      if (event.key === 'Escape') { event.preventDefault(); closeLightbox(); return; }
      if (event.key === 'Tab') { event.preventDefault(); lightboxClose.focus(); }
      return;
    }
    if (event.key === 'Escape') { event.preventDefault(); closePanel(); return; }
    if (event.key !== 'Tab') return;
    const focusable = [...panel.querySelectorAll('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])')]
      .filter(element => element.getClientRects().length && getComputedStyle(element).visibility !== 'hidden');
    const first = focusable[0], last = focusable.at(-1);
    if (!first) { event.preventDefault(); panel.focus(); return; }
    if (!panel.contains(document.activeElement)) { event.preventDefault(); (event.shiftKey ? last : first).focus(); return; }
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  window.addEventListener('popstate', syncPanelWithUrl);
  syncPanelWithUrl();
})();
