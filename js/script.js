/* ============================================================
   RISHABH AGARWAL PORTFOLIO — Main Script
   ============================================================ */

// ── Nav: glassmorphism on scroll ─────────────────────────────
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav?.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

// ── Hamburger Menu ───────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger?.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  navLinks.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close on nav link click (mobile)
navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ── Custom Cursor ─────────────────────────────────────────────
const cursorDot  = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');

let mx = -100, my = -100, rx = -100, ry = -100;
let cursorVisible = false;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  if (!cursorVisible) {
    cursorDot.style.opacity = '1';
    cursorRing.style.opacity = '1';
    cursorVisible = true;
  }
  cursorDot.style.transform = `translate(${mx}px, ${my}px)`;
});

document.addEventListener('mouseleave', () => {
  cursorDot.style.opacity = '0';
  cursorRing.style.opacity = '0';
  cursorVisible = false;
});

(function animateCursor() {
  rx += (mx - rx) * 0.1;
  ry += (my - ry) * 0.1;
  cursorRing.style.transform = `translate(${rx}px, ${ry}px)`;
  requestAnimationFrame(animateCursor);
})();

function bindCursorHover(selector, scale = '52px', color = 'rgba(91,143,255,0.7)') {
  document.querySelectorAll(selector).forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorRing.style.width  = scale;
      cursorRing.style.height = scale;
      cursorRing.style.borderColor = color;
      cursorDot.style.opacity = '0';
    });
    el.addEventListener('mouseleave', () => {
      cursorRing.style.width  = '28px';
      cursorRing.style.height = '28px';
      cursorRing.style.borderColor = 'rgba(255,255,255,0.45)';
      cursorDot.style.opacity = '1';
    });
  });
}

// ── Brand colour palette ──────────────────────────────────────
const BRAND_COLORS = {
  'Tata Copper+':  { g: 'linear-gradient(145deg,#021424 0%,#062644 50%,#0a3060 100%)', a: '60,150,255'  },
  'Mahavat':       { g: 'linear-gradient(145deg,#1a0e00 0%,#2e1800 50%,#3e2200 100%)', a: '210,150,30'  },
  'Zip Zap':       { g: 'linear-gradient(145deg,#1a0004 0%,#2e000a 50%,#400010 100%)', a: '240,40,60'   },
  'Firebolt':      { g: 'linear-gradient(145deg,#180300 0%,#2c0800 50%,#400f00 100%)', a: '255,70,20'   },
  'Hindware':      { g: 'linear-gradient(145deg,#120e0a 0%,#221810 50%,#302210 100%)', a: '255,140,50'  },
  "Kiehl's":       { g: 'linear-gradient(145deg,#080e08 0%,#101e10 50%,#162818 100%)', a: '50,200,80'   },
  'Indigo':        { g: 'linear-gradient(145deg,#04020e 0%,#0c0822 50%,#140f34 100%)', a: '110,90,255'  },
  'McCain':        { g: 'linear-gradient(145deg,#140a00 0%,#261600 50%,#341e00 100%)', a: '255,165,0'   },
  'Lectrix':       { g: 'linear-gradient(145deg,#000810 0%,#001428 50%,#001e3c 100%)', a: '0,210,255'   },
  'Jovees':        { g: 'linear-gradient(145deg,#040d05 0%,#0e1e0f 50%,#142814 100%)', a: '70,210,90'   },
  'Real Juice':    { g: 'linear-gradient(145deg,#120400 0%,#230e00 50%,#321600 100%)', a: '255,110,20'  },
};
function brandColor(name) {
  return BRAND_COLORS[name] || { g: 'linear-gradient(145deg,#0a0c14 0%,#13162a 100%)', a: '91,143,255' };
}

// ── URL normaliser: always use /p/SHORTCODE/embed/ ────────────
// Instagram's /p/ embed is universally reliable; /reels/ embed is not.
function toEmbedUrl(url) {
  const m = url.match(/instagram\.com\/(?:p|reels?|tv)\/([A-Za-z0-9_\-]+)/);
  return m
    ? `https://www.instagram.com/p/${m[1]}/embed/`
    : (url.endsWith('/') ? url : url + '/') + 'embed/';
}

// ── Instagram postMessage detector ────────────────────────────
// Valid embeds report height >= 560px.
// Instagram's "link broken" error page reports ~430px — we immediately
// treat that as a failure and show the branded fallback card.
window.addEventListener('message', e => {
  if (!e.origin || !e.origin.includes('instagram.com')) return;
  let data;
  try { data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch { return; }

  const h = data?.details?.height || data?.height || 0;
  if (h < 1) return;

  document.querySelectorAll('.ig-frame').forEach(iframe => {
    try {
      if (iframe.contentWindow !== e.source) return;
      const card = iframe.closest('.video-card');
      if (!card || card.classList.contains('ig-ok') || card.classList.contains('ig-fail')) return;

      const sk = card.querySelector('.video-skeleton');
      if (h >= 200) {
        // Genuine embed loaded — keep iframe, remove skeleton
        card.classList.add('ig-ok');
        if (sk) { sk.style.opacity = '0'; setTimeout(() => sk.remove(), 400); }
      } else {
        // Error page (broken / private post) — immediately show branded fallback
        card.classList.add('ig-fail');
        if (sk) sk.remove();
      }
    } catch {}
  });
});

// ── DOMContentLoaded ─────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

  // 1. VIDEO CARDS
  const videoGrid = document.getElementById('videoGrid');
  if (videoGrid && portfolioData.videos) {
    portfolioData.videos.forEach(video => {
      const igUrl    = video.url.endsWith('/') ? video.url : video.url + '/';
      const embed    = toEmbedUrl(video.url);
      const { g, a } = brandColor(video.brand);
      const isForced = !!video.forceCard;

      const card = document.createElement('div');
      card.className = 'video-card fade-in';
      card.innerHTML = `
        <div class="video-wrapper">
          ${!isForced ? `
          <!-- Loading skeleton -->
          <div class="video-skeleton"><div class="sk-pulse"></div></div>

          <!-- Instagram iframe (works for public posts) -->
          <iframe class="ig-frame"
            src="${embed}"
            frameborder="0" scrolling="no"
            allowtransparency="true"
            allow="encrypted-media; autoplay"
            loading="lazy">
          </iframe>
          ` : ''}

          <!-- Fallback poster (shown if post is private / broken) -->
          <div class="vp-fallback" style="--vpg:${g};--vpa:rgba(${a},0.6);--vpaf:rgba(${a},1);"
               onclick="window.open('${igUrl}','_blank')">
            <div class="vp-grid"></div>
            <div class="vp-glow"></div>
            <div class="vp-play">
              <span class="vp-ring"></span>
              <span class="vp-ring d2"></span>
              <span class="vp-ring d3"></span>
              <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22" class="vp-icon">
                <path d="M8 5.14v14l11-7-11-7z"/>
              </svg>
            </div>
            <div class="vp-text">
              <div class="vp-name">${video.brand}</div>
              <div class="vp-desc">${video.subtitle}</div>
            </div>
            <div class="vp-cta">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".5" fill="currentColor"/></svg>
              Watch on Instagram
            </div>
          </div>
        </div>

        <div class="video-info">
          <div class="video-brand">${video.brand}</div>
          <div class="video-sub">${video.subtitle}</div>
        </div>
      `;

      if (isForced) {
        // Known private post — skip iframe, show branded card immediately
        card.classList.add('ig-fail');
      } else {
        // Timeout: if no valid postMessage in 3.5s → show fallback
        // (Covers posts where Instagram sends no message at all — e.g. deleted posts)
        setTimeout(() => {
          if (!card.classList.contains('ig-ok') && !card.classList.contains('ig-fail')) {
            card.classList.add('ig-fail');
            const sk = card.querySelector('.video-skeleton');
            if (sk) sk.remove();
          }
        }, 3500);
      }

      videoGrid.appendChild(card);
    });
  }

  // 1.5 LOCAL VIDEOS — native MP4 players
  const localVideoGrid = document.getElementById('localVideoGrid');
  if (localVideoGrid && portfolioData.localVideos) {
    portfolioData.localVideos.forEach(v => {
      const card = document.createElement('div');
      card.className = 'lv-card fade-in';
      card.innerHTML = `
        <div class="lv-video-wrap">
          <video class="lv-video" src="${v.file}" muted loop playsinline preload="metadata"></video>
          <div class="lv-play-overlay">
            <div class="lv-play-btn">
              <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
                <path d="M8 5.14v14l11-7-11-7z"/>
              </svg>
            </div>
          </div>
        </div>
        <div class="lv-info">
          <div class="lv-brand">${v.brand}</div>
          <div class="lv-title">${v.title}</div>
        </div>
      `;

      const video = card.querySelector('.lv-video');
      const wrap  = card.querySelector('.lv-video-wrap');

      wrap.addEventListener('mouseenter', () => { video.play(); card.classList.add('playing'); });
      wrap.addEventListener('mouseleave', () => { video.pause(); card.classList.remove('playing'); });
      wrap.addEventListener('click', () => {
        if (video.paused) { video.play(); card.classList.add('playing'); }
        else              { video.pause(); card.classList.remove('playing'); }
      });

      localVideoGrid.appendChild(card);
    });
  }

  // 2. STATICS — grouped by brand
  const staticsContainer = document.getElementById('staticsContainer');
  if (staticsContainer && portfolioData.statics) {
    const grouped = {};
    portfolioData.statics.forEach(s => {
      if (!grouped[s.brand]) grouped[s.brand] = [];
      grouped[s.brand].push(s);
    });
    for (const [brand, items] of Object.entries(grouped)) {
      const sec = document.createElement('div');
      sec.className = 'brand-section fade-in';
      sec.innerHTML = `
        <h3 class="brand-section-title">${brand}</h3>
        <div class="statics-masonry">
          ${items.map(s => `
            <div class="static-item" onclick="openLightbox('${s.file}')">
              <img src="${s.file}" alt="${brand}" loading="lazy">
              <div class="static-overlay">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              </div>
            </div>`).join('')}
        </div>`;
      staticsContainer.appendChild(sec);
    }
  }

  // 3. GUIDELINES
  const guidelinesGrid      = document.getElementById('guidelinesGrid');
  const guidelinesContainer = document.getElementById('guidelinesContainer');
  if (guidelinesGrid && portfolioData.guidelines?.length) {
    guidelinesContainer.style.display = 'block';
    portfolioData.guidelines.forEach(g => {
      const el = document.createElement('a');
      el.className = 'guide-card fade-in';
      el.href = g.file; el.target = '_blank';
      el.innerHTML = `
        <div class="guide-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </div>
        <span class="guide-name">${g.name.replace(/\.pdf(\s*\(\d+\))?\.pdf$/i, '').replace(/\.pdf$/i, '')}</span>
        <span class="guide-action">Open PDF →</span>`;
      guidelinesGrid.appendChild(el);
    });
  }

  // 4. Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href !== '#') {
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // 5. Scroll-triggered fade-in
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // 6. Bind cursor hover effects (after elements exist)
  setTimeout(() => {
    bindCursorHover('a, button, .video-card, .lv-card, .static-item, .guide-card, .bio-stat-card, .vp-fallback');
  }, 100);
});

// ── Lightbox ──────────────────────────────────────────────────
const lightbox    = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');

window.openLightbox = src => {
  lightboxImg.src = src;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
};
window.closeLightbox = () => {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
  setTimeout(() => { lightboxImg.src = ''; }, 300);
};

document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && lightbox?.classList.contains('active')) closeLightbox();
});
