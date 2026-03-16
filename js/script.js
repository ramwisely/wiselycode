/**
 * Wisely Technologies - Dark Premium Homepage
 */

document.addEventListener('DOMContentLoaded', function() {
  initHeader();
  initMobileMenu();
  initScrollAnimations();
  initVisibleOnLoad();
  initFooterYear();
  initMarqueeDrag();
  initTechSlider();
});

function initTechSlider() {
  var hashToIndex = { sap: 0, netsuite: 1, aws: 2, azure: 3, google: 4, salesforce: 5, servicenow: 6 };
  var tabs = document.querySelectorAll('.tech-tab');
  var slides = document.querySelectorAll('.tech-slide');
  var prevBtn = document.querySelector('.tech-prev');
  var nextBtn = document.querySelector('.tech-next');
  if (!tabs.length || !slides.length) return;

  var currentIndex = 0;
  var total = tabs.length;

  function showSlide(index) {
    currentIndex = (index + total) % total;
    tabs.forEach(function(t, i) {
      t.classList.toggle('active', i === currentIndex);
      t.setAttribute('aria-selected', i === currentIndex);
    });
    slides.forEach(function(s, i) {
      s.classList.toggle('active', i === currentIndex);
    });
  }

  function activateFromHash() {
    var hash = window.location.hash.slice(1).toLowerCase();
    if (hash && hashToIndex.hasOwnProperty(hash)) {
      showSlide(hashToIndex[hash]);
      var el = document.getElementById(hash);
      if (el) {
        requestAnimationFrame(function() {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      }
    }
  }

  window.addEventListener('hashchange', activateFromHash);
  if (window.location.hash) activateFromHash();

  tabs.forEach(function(tab, i) {
    tab.addEventListener('click', function() { showSlide(i); });
  });
  if (prevBtn) prevBtn.addEventListener('click', function() { showSlide(currentIndex - 1); });
  if (nextBtn) nextBtn.addEventListener('click', function() { showSlide(currentIndex + 1); });
}

function initMarqueeDrag() {
  var mask = document.querySelector('.platform-marquee-mask');
  var track = document.querySelector('.platform-marquee-track');
  if (!mask || !track) return;

  var isDragging = false;
  var startX = 0;
  var scrollLeft = 0;

  function getTranslateX() {
    var style = window.getComputedStyle(track);
    var transform = style.transform;
    if (transform && transform !== 'none') {
      var match = transform.match(/matrix\(([^)]+)\)/);
      if (match) {
        var values = match[1].split(', ');
        return parseFloat(values[4]) || 0;
      }
    }
    return 0;
  }

  mask.addEventListener('mousedown', function(e) {
    isDragging = true;
    mask.classList.add('dragging');
    startX = e.pageX - mask.offsetLeft;
    scrollLeft = getTranslateX();
  });

  document.addEventListener('mousemove', function(e) {
    if (!isDragging) return;
    e.preventDefault();
    var x = e.pageX - mask.getBoundingClientRect().left;
    var walk = (x - startX) * 1.2;
    var newTranslate = scrollLeft + walk;
    var trackWidth = track.offsetWidth / 2;
    newTranslate = Math.min(0, Math.max(-trackWidth, newTranslate));
    track.style.transform = 'translateX(' + newTranslate + 'px)';
    track.style.animation = 'none';
    scrollLeft = newTranslate;
    startX = x;
  });

  document.addEventListener('mouseup', function() {
    if (isDragging) {
      isDragging = false;
      mask.classList.remove('dragging');
      track.style.animation = '';
      track.style.transform = '';
    }
  });
}

function initFooterYear() {
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

function initVisibleOnLoad() {
  var fadeElements = document.querySelectorAll('.fade-in');
  fadeElements.forEach(function(el) {
    var rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add('visible');
    }
  });
}

function initHeader() {
  const header = document.querySelector('.header');
  if (!header) return;

  function updateHeader() {
    header.classList.toggle('scrolled', window.scrollY > 20);
  }

  window.addEventListener('scroll', updateHeader);
  updateHeader();
}

function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const navCenter = document.querySelector('.nav-center');

  if (!toggle || !navCenter) return;

  toggle.addEventListener('click', function() {
    navCenter.classList.toggle('active');
    toggle.classList.toggle('active');
  });

  navCenter.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      navCenter.classList.remove('active');
      toggle.classList.remove('active');
    });
  });
}

function initScrollAnimations() {
  const elements = document.querySelectorAll(
    '.section-header, .section-header-centered, .service-card, .industry-card, .why-card, .solution-card, .card, .contact-info, .contact-form, .tech-card, .platform-marquee-header, .platform-marquee-mask, .cta-banner, .trusted-tech-section, .approach-step, .insight-card, .product-card, .product-overview-card, .product-feature-list, .careers-area-item, .careers-talent-network, .metrics-card, .mission-content, .about-content, .page-header, .sap-service-card, .tech-category-block'
  );

  if (elements.length === 0) return;

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(function(el) {
    el.classList.add('fade-in');
    observer.observe(el);
  });
}
