/* ==========================================================================
   Main App — Scroll Choreography, Frosted Rail, Sticky Horizontal Gallery,
   Case-Study Modals & Contact Modal
   ========================================================================== */

(function () {
  const DATA = window.PORTFOLIO;
  if (!DATA) return;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  // Toast
  let toastTimer = null;
  const toastEl = $('#toast');
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2400);
  }

  async function copyText(val, label) {
    try {
      await navigator.clipboard.writeText(val);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = val;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(`Copied ${label || val}`);
  }

  // ==================== Mini Cover / Diagram SVGs ====================
  function getSVG(type) {
    if (type === 'careeriq') {
      return `<svg viewBox="0 0 360 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="68" width="66" height="54" rx="8" fill="#18202c" stroke="rgba(244,241,234,0.22)"/>
        <text x="47" y="92" text-anchor="middle" fill="#ffd9b3" font-family="monospace" font-size="9">QUERY</text>
        <text x="47" y="106" text-anchor="middle" fill="#f4f1ea" font-family="sans-serif" font-size="10">Rewrite</text>
        <path d="M80 95 H108 V54 H130 M108 95 V136 H130" stroke="#ffd9b3" stroke-width="1.5"/>
        <rect x="130" y="28" width="90" height="52" rx="8" fill="rgba(255,217,179,0.12)" stroke="rgba(255,217,179,0.45)"/>
        <text x="175" y="52" text-anchor="middle" fill="#ffd9b3" font-family="monospace" font-size="10" font-weight="700">FAISS</text>
        <text x="175" y="66" text-anchor="middle" fill="#f4f1ea" font-family="monospace" font-size="8.5">BGE-small</text>
        <rect x="130" y="110" width="90" height="52" rx="8" fill="#18202c" stroke="rgba(130,212,224,0.45)"/>
        <text x="175" y="134" text-anchor="middle" fill="#82d4e0" font-family="monospace" font-size="9.5" font-weight="700">PostgreSQL</text>
        <text x="175" y="148" text-anchor="middle" fill="#f4f1ea" font-family="monospace" font-size="8.5">10+ tables</text>
        <path d="M220 54 H244 V95 H264 M220 136 H244 V95" stroke="#82d4e0" stroke-width="1.5"/>
        <rect x="264" y="62" width="80" height="66" rx="8" fill="#18202c" stroke="rgba(255,217,179,0.55)"/>
        <text x="304" y="88" text-anchor="middle" fill="#ffd9b3" font-family="monospace" font-size="9" font-weight="700">JUDGE</text>
        <text x="304" y="103" text-anchor="middle" fill="#f4f1ea" font-family="monospace" font-size="8.5">≥ 0.60</text>
        <text x="304" y="116" text-anchor="middle" fill="rgba(244,241,234,0.6)" font-family="monospace" font-size="7.5">2 retries</text>
      </svg>`;
    }
    if (type === 'vectordb') {
      return `<svg viewBox="0 0 360 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="72,48 250,24 306,54 128,78" fill="rgba(255,217,179,0.12)" stroke="rgba(255,217,179,0.45)"/>
        <circle cx="136" cy="54" r="4" fill="#ffd9b3"/><circle cx="240" cy="40" r="4" fill="#ffd9b3"/>
        <line x1="136" y1="54" x2="240" y2="40" stroke="#ffd9b3" stroke-width="1.6"/>
        <line x1="240" y1="40" x2="240" y2="88" stroke="#ffd9b3" stroke-dasharray="3 3"/>
        <polygon points="72,96 250,72 306,102 128,126" fill="rgba(130,212,224,0.1)" stroke="rgba(130,212,224,0.42)"/>
        <circle cx="122" cy="102" r="3.5" fill="#82d4e0"/><circle cx="182" cy="94" r="3.5" fill="#82d4e0"/><circle cx="240" cy="88" r="4" fill="#ffd9b3"/>
        <path d="M122 102 L182 94 L240 88" stroke="#82d4e0" stroke-width="1.3"/>
        <line x1="182" y1="94" x2="182" y2="142" stroke="#82d4e0" stroke-dasharray="3 3"/>
        <polygon points="72,144 250,120 306,150 128,174" fill="rgba(244,241,234,0.05)" stroke="rgba(244,241,234,0.2)"/>
        <circle cx="140" cy="148" r="3" fill="rgba(244,241,234,0.5)"/><circle cx="182" cy="142" r="4.5" fill="#ffd9b3"/><circle cx="218" cy="134" r="3" fill="#82d4e0"/><circle cx="260" cy="146" r="3" fill="rgba(244,241,234,0.4)"/>
        <text x="36" y="54" fill="#ffd9b3" font-family="monospace" font-size="9">L2</text>
        <text x="36" y="102" fill="#82d4e0" font-family="monospace" font-size="9">L1</text>
        <text x="36" y="150" fill="rgba(244,241,234,0.55)" font-family="monospace" font-size="9">L0</text>
      </svg>`;
    }
    if (type === 'mango') {
      return `<svg viewBox="0 0 360 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="18" width="320" height="154" rx="10" fill="#151c26" stroke="rgba(244,241,234,0.2)"/>
        <line x1="20" y1="44" x2="340" y2="44" stroke="rgba(244,241,234,0.1)"/>
        <circle cx="38" cy="31" r="3.5" fill="#ff7c6e"/><circle cx="51" cy="31" r="3.5" fill="#ffd9b3"/><circle cx="64" cy="31" r="3.5" fill="#82d4e0"/>
        <rect x="34" y="58" width="66" height="98" rx="6" fill="rgba(244,241,234,0.04)"/>
        <rect x="42" y="68" width="50" height="18" rx="4" fill="rgba(255,217,179,0.16)" stroke="rgba(255,217,179,0.4)"/>
        <rect x="42" y="96" width="42" height="6" rx="3" fill="rgba(244,241,234,0.22)"/>
        <rect x="42" y="110" width="36" height="6" rx="3" fill="rgba(244,241,234,0.14)"/>
        <rect x="114" y="58" width="96" height="98" rx="6" fill="rgba(244,241,234,0.04)"/>
        <rect x="122" y="68" width="80" height="24" rx="4" fill="#1d2532" stroke="rgba(255,217,179,0.35)"/>
        <rect x="122" y="100" width="80" height="24" rx="4" fill="#1d2532" stroke="rgba(244,241,234,0.12)"/>
        <rect x="222" y="58" width="104" height="98" rx="6" fill="rgba(244,241,234,0.04)"/>
        <rect x="236" y="122" width="14" height="22" rx="2" fill="rgba(244,241,234,0.2)"/>
        <rect x="258" y="104" width="14" height="40" rx="2" fill="#82d4e0"/>
        <rect x="280" y="88" width="14" height="56" rx="2" fill="#ffd9b3"/>
        <rect x="302" y="76" width="14" height="68" rx="2" fill="#ffd9b3"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 360 190" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="180" y="86" text-anchor="middle" fill="#ffd9b3" font-family="Georgia,serif" font-size="60" font-weight="600">Top 1%</text>
      <text x="180" y="120" text-anchor="middle" fill="rgba(244,241,234,0.68)" font-family="monospace" font-size="11" letter-spacing="3">500 TEAMS · IIIT DELHI</text>
      <line x1="88" y1="140" x2="272" y2="140" stroke="rgba(255,217,179,0.35)"/>
      <text x="180" y="160" text-anchor="middle" fill="rgba(244,241,234,0.5)" font-family="monospace" font-size="9.5">3× HACKATHONS · ISTE ’25</text>
    </svg>`;
  }

  // ==================== Render Timeline ====================
  function renderTimeline() {
    const el = $('#timeline');
    if (!el) return;
    el.innerHTML = DATA.timeline.map((t) => {
      const creds = t.credentials
        ? `<div class="tl-group">
            ${t.credentials.map((c) => `
              <div class="tl-cred-row">
                <span class="tl-cred-chip">${esc(c.code)}</span>
                <div>
                  <div class="tl-cred-title">${esc(c.title)}</div>
                  <div class="tl-cred-sub">${esc(c.sub)}</div>
                </div>
              </div>`).join('')}
          </div>`
        : '';

      const socials = t.showSocials
        ? `<div class="tl-logos">
            <button type="button" class="tl-social-circle" data-social="github" aria-label="GitHub" title="GitHub">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
            </button>
            <button type="button" class="tl-social-circle" data-social="linkedin" aria-label="LinkedIn" title="LinkedIn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05c.53-.98 1.82-2.02 3.75-2.02 4.01 0 4.75 2.64 4.75 6.07V21h-4v-5.59c0-1.33-.03-3.05-1.86-3.05-1.86 0-2.14 1.45-2.14 2.95V21h-4V9Z"/></svg>
            </button>
            <button type="button" class="tl-social-circle" data-copy="${esc(DATA.profile.email)}" data-label="email" aria-label="Copy Email" title="${esc(DATA.profile.email)}">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
            </button>
            <button type="button" class="tl-social-circle" data-copy="${esc(DATA.profile.phone)}" data-label="phone" aria-label="Copy Phone" title="${esc(DATA.profile.phone)}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>
            </button>
          </div>`
        : '';

      return `
        <article class="tl-entry">
          <span class="tl-dot" aria-hidden="true"></span>
          <div class="tl-body">
            <div class="tl-period">${esc(t.period)}</div>
            <div class="tl-head">
              <span class="tl-logo-chip">${esc(t.chip)}</span>
              <h3 class="tl-place">${esc(t.place)}</h3>
            </div>
            <div class="tl-role">${esc(t.role)}</div>
            ${t.points.length ? `<ul class="tl-points">${t.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
            ${creds}
            ${socials}
          </div>
        </article>`;
    }).join('');
  }

  // ==================== Render Works Panels ====================
  function renderWorks() {
    const track = $('#wkTrack');
    if (!track) return;
    track.innerHTML = DATA.worksPanels.map((panel) => `
      <article class="wk-card">
        <div class="wk-card-top">
          <div class="wk-card-head">
            <div class="wk-index">${esc(panel.index)}</div>
            <h3 class="wk-card-title">${esc(panel.title)}</h3>
            <p class="wk-card-tag">${esc(panel.tag)}</p>
          </div>
          <div class="wk-card-cover" aria-hidden="true">${getSVG(panel.coverType)}</div>
        </div>
        <div class="wk-card-body">
          <div class="wk-list">
            ${panel.items.map((item) => `
              <button type="button" class="wk-line-btn" data-detail="${esc(item.id)}">
                <span class="wk-line-name">${esc(item.name)}</span>
                <span class="wk-line-meta">
                  <span class="wk-line-num">${esc(item.num)}</span>
                  <span class="wk-line-tag">· ${esc(item.tag)}</span>
                </span>
              </button>`).join('')}
          </div>
        </div>
        <div class="wk-foot">
          <span class="wk-foot-label">${esc(panel.footLabel)}</span>
          <span class="wk-foot-val">${esc(panel.footVal)}</span>
        </div>
      </article>
    `).join('');

    $$('.wk-line-btn', track).forEach((btn) => {
      btn.addEventListener('click', () => openDetail(btn.dataset.detail));
    });
  }

  // ==================== Modals ====================
  const modalBackdrop = $('#modalBackdrop');
  const modalDialog = $('#modalDialog');
  const modalContent = $('#modalContent');
  const modalClose = $('#modalClose');

  function showModal(html) {
    modalContent.innerHTML = html;
    modalBackdrop.hidden = false;
    modalDialog.hidden = false;
    modalDialog.scrollTop = 0;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    modalDialog.hidden = true;
    document.body.style.overflow = '';
  }

  modalClose?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', closeModal);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modalDialog.hidden) closeModal();
  });

  function openDetail(id) {
    const d = DATA.details[id];
    if (!d) return;

    const badgesHtml = d.badges
      ? `<div class="wk-badges">${d.badges.map((b) => `<span class="wk-badge">${esc(b)}</span>`).join('')}</div>`
      : '';

    let bodyHtml = '';
    if (d.isLab) {
      bodyHtml = `<div id="modalLabHost"></div>`;
    } else if (d.isSkillsSheet) {
      bodyHtml = `<div class="wk-md">${DATA.skills.map((g) => `
        <div class="skills-sheet-group">
          <h5>${esc(g.group)}</h5>
          <div class="wk-badges" style="margin-bottom:0">${g.items.map((i) => `<span class="wk-badge">${esc(i)}</span>`).join('')}</div>
        </div>`).join('')}</div>`;
    } else {
      const metricsHtml = d.metrics
        ? `<div class="wk-metrics-grid">${d.metrics.map((m) => `
            <div class="wk-metric-box"><strong>${esc(m.value)}</strong><span>${esc(m.label)}</span></div>`).join('')}</div>`
        : '';
      const diagHtml = d.diagram
        ? `<div class="wk-diagram-box">${getSVG(d.diagram)}</div>`
        : '';
      const quoteHtml = d.quote ? `<blockquote>${esc(d.quote)}</blockquote>` : '';
      const bulletsHtml = d.bullets
        ? `<h4>Highlights</h4><ul>${d.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>`
        : '';
      const ctaHtml = d.ctaAction
        ? `<button type="button" class="wk-detail-link" data-modal-act="${esc(d.ctaAction)}">${esc(d.ctaLabel)}</button>`
        : d.repoKey && DATA.profile.links[d.repoKey]
        ? `<a class="wk-detail-link" href="${esc(DATA.profile.links[d.repoKey])}" target="_blank" rel="noopener noreferrer">${esc(d.ctaLabel)}</a>`
        : d.ctaLabel
        ? `<button type="button" class="wk-detail-link" id="modalRepoNote">${esc(d.ctaLabel)}</button>`
        : '';

      bodyHtml = `<div class="wk-md">${metricsHtml}${diagHtml}${quoteHtml}${bulletsHtml}${ctaHtml}</div>`;
    }

    showModal(`
      <div class="wk-detail-banner">
        <div class="wk-banner-kicker">${esc(d.kicker)}</div>
        <h3 class="wk-banner-title" id="modalTitle">${esc(d.title)}</h3>
        <p class="wk-banner-sub">${esc(d.sub)}</p>
      </div>
      <div class="wk-detail-article">
        ${badgesHtml}
        ${bodyHtml}
      </div>
    `);

    if (d.isLab && window.initVectorLab) {
      window.initVectorLab($('#modalLabHost', modalContent));
    }
    const actBtn = $('[data-modal-act]', modalContent);
    if (actBtn) {
      actBtn.addEventListener('click', () => openDetail(actBtn.dataset.modalAct));
    }
    const repoBtn = $('#modalRepoNote', modalContent);
    if (repoBtn) {
      repoBtn.addEventListener('click', () => showToast('Set profile.links.mangoRepo inside js/data.js'));
    }
  }

  function openContactModal() {
    showModal(`
      <div class="wk-detail-banner">
        <div class="wk-banner-kicker">Let’s Connect</div>
        <h3 class="wk-banner-title" id="modalTitle">Get in touch</h3>
        <p class="wk-banner-sub">Open to SWE, backend, full-stack, and AI/RAG engineering roles and collaborations.</p>
      </div>
      <div class="wk-detail-article">
        <div class="contact-grid">
          <button type="button" class="contact-row" data-mcopy="${esc(DATA.profile.email)}" data-mlabel="email">
            <span class="cr-label">Email</span>
            <span class="cr-val">${esc(DATA.profile.email)}</span>
            <span class="cr-action">Copy</span>
          </button>
          <button type="button" class="contact-row" data-mcopy="${esc(DATA.profile.phone)}" data-mlabel="phone">
            <span class="cr-label">Phone</span>
            <span class="cr-val">${esc(DATA.profile.phone)}</span>
            <span class="cr-action">Copy</span>
          </button>
          <div class="contact-row">
            <span class="cr-label">Location</span>
            <span class="cr-val">${esc(DATA.profile.location)}</span>
            <span class="cr-action">IST</span>
          </div>
        </div>
        <form class="c-form" id="modalContactForm">
          <input type="text" id="mcName" placeholder="Your name" required />
          <input type="email" id="mcEmail" placeholder="Your email" required />
          <textarea id="mcMsg" rows="4" placeholder="Tell me about the role, project, or idea..." required></textarea>
          <button type="submit" class="wk-detail-link" style="justify-content:center;width:100%;">Draft Email to Hrithik →</button>
        </form>
      </div>
    `);

    $$('[data-mcopy]', modalContent).forEach((b) => {
      b.addEventListener('click', () => copyText(b.dataset.mcopy, b.dataset.mlabel));
    });
    $('#modalContactForm', modalContent)?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#mcName').value.trim();
      const email = $('#mcEmail').value.trim();
      const msg = $('#mcMsg').value.trim();
      if (!name || !email || !msg) { showToast('Please fill in all fields'); return; }
      window.location.href = `mailto:${DATA.profile.email}?subject=${encodeURIComponent('Portfolio Inquiry from ' + name)}&body=${encodeURIComponent(msg + '\n\n— ' + name + ' (' + email + ')')}`;
      showToast('Opening email draft...');
    });
  }

  // ==================== Scroll Choreography & Mouse Parallax ====================
  const bustStage = $('#bustStage');
  const bustImg = $('#bustImg');
  const scrim = $('#scrim');
  const heroGradient = $('#heroGradient');
  const glassRail = $('#glassRail');
  const stageFog = $('#stageFog');
  const heroChrome = $('#heroChrome');
  const heroSection = $('#hero');
  const resumeSection = $('#resume');
  const wkGallery = $('#wkGallery');
  const wkTrack = $('#wkTrack');
  const wkTitle = $('#wkGalleryTitle');
  const wkProgress = $('#wkProgress');
  const wkProgressFill = $('#wkProgressFill');
  const wkHint = $('#wkHint');

  let pointerX = 0, pointerY = 0;
  let targetX = 0, targetY = 0;
  let isMobile = window.innerWidth <= 640;

  window.addEventListener('pointermove', (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  window.addEventListener('resize', () => {
    isMobile = window.innerWidth <= 640;
    updateScroll();
  });

  function updateScroll() {
    const sy = window.scrollY;
    const vh = window.innerHeight;
    const vw = window.innerWidth;

    // 1. Hero fade out
    const heroFade = clamp(1 - sy / (vh * 0.65), 0, 1);
    heroSection.style.opacity = String(heroFade);
    heroGradient.style.opacity = String(heroFade);
    heroChrome.style.opacity = String(clamp(1 - sy / (vh * 0.42), 0, 1));

    // 2. Resume window progress
    const resTop = resumeSection.offsetTop;
    const resEnd = resTop + resumeSection.offsetHeight;
    const resEnter = clamp((sy - (resTop - vh * 0.7)) / (vh * 0.75), 0, 1);
    const resLeave = clamp((sy - (resEnd - vh * 0.9)) / (vh * 0.75), 0, 1);
    const resActive = resEnter * (1 - resLeave);

    // 3. Works sticky horizontal progress
    const wkRect = wkGallery.getBoundingClientRect();
    const wkScrollable = Math.max(1, wkGallery.offsetHeight - vh);
    const wkProg = clamp(-wkRect.top / wkScrollable, 0, 1);
    const inWorks = wkRect.top < vh * 0.25 && wkRect.bottom > vh * 0.35;

    // Atmospheric layers
    if (!isMobile) {
      glassRail.style.opacity = String(resActive);
      scrim.style.opacity = String(clamp(resActive * 0.92 + (inWorks ? 0.35 : 0), 0, 0.96));
    }
    const fogAlpha = clamp(resLeave * 0.54, 0, 0.56);
    stageFog.style.backgroundColor = `rgba(8, 11, 18, ${fogAlpha.toFixed(3)})`;

    // Bust camera choreography (Hero centered -> Resume left zoomed -> Works moody subtle center)
    const tx = isMobile ? 0 : lerp(0, -18, resActive) + lerp(0, 6, resLeave);
    const ty = isMobile ? 0 : lerp(0, -3, resActive) + lerp(0, 2, resLeave);
    const sc = isMobile ? 1 : lerp(1.02, 1.24, resActive) - lerp(0, 0.14, resLeave);
    bustStage.style.transform = `translate3d(${tx}vw, ${ty}vh, 0) scale(${sc})`;
    bustStage.style.filter = `blur(${(resLeave * 2.5).toFixed(2)}px) brightness(${lerp(1, 0.76, resLeave).toFixed(3)})`;

    // Horizontal track translation on desktop
    if (!isMobile && wkTrack) {
      const totalTravel = Math.max(0, wkTrack.scrollWidth - vw);
      wkTrack.style.transform = `translate3d(${(-wkProg * totalTravel).toFixed(1)}px, 0, 0)`;
      wkProgressFill.style.transform = `scaleX(${wkProg.toFixed(4)})`;
      const showWorksChrome = wkRect.top < vh * 0.15 && wkRect.bottom > vh * 0.5;
      wkTitle.classList.toggle('is-visible', showWorksChrome);
      wkProgress.classList.toggle('is-visible', showWorksChrome);
      wkHint.classList.toggle('is-visible', showWorksChrome && wkProg < 0.94);
    } else if (wkTrack) {
      wkTrack.style.transform = 'none';
    }
  }

  function animatePointer() {
    pointerX = lerp(pointerX, targetX, 0.06);
    pointerY = lerp(pointerY, targetY, 0.06);
    if (bustImg) {
      const px = -pointerX * 14;
      const py = -pointerY * 10;
      bustImg.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) scale(1.05)`;
    }
    requestAnimationFrame(animatePointer);
  }

  window.addEventListener('scroll', updateScroll, { passive: true });

  // ==================== Global Social & Copy Wiring ====================
  function openSocial(key) {
    const url = DATA.profile.links[key];
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      showToast(`Add your ${key} URL in js/data.js`);
    }
  }

  $('#githubBtn')?.addEventListener('click', () => openSocial('github'));
  $('#linkedinBtn')?.addEventListener('click', () => openSocial('linkedin'));
  $('#contactBtn')?.addEventListener('click', openContactModal);

  document.addEventListener('click', (e) => {
    const socBtn = e.target.closest('[data-social]');
    if (socBtn) { openSocial(socBtn.dataset.social); return; }
    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) { copyText(copyBtn.dataset.copy, copyBtn.dataset.label); }
  });

  // ==================== Init ====================
  renderTimeline();
  renderWorks();
  updateScroll();
  animatePointer();

  // Hide preloader smoothly
  const loader = $('#loadingScreen');
  function dismissLoader() {
    loader?.classList.add('is-done');
  }
  const bust = $('#bustImg');
  if (bust && !bust.complete) {
    bust.addEventListener('load', () => setTimeout(dismissLoader, 240));
    bust.addEventListener('error', dismissLoader);
    setTimeout(dismissLoader, 1600);
  } else {
    setTimeout(dismissLoader, 420);
  }
})();
