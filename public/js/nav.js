/**
 * Wisely Technologies - Header Navigation Component
 * Single source of truth for site navigation. Injects clean nav with no redirects.
 */
(function() {
  'use strict';

  var NAV_ITEMS = [
    { label: 'Home', href: '/', page: 'home' },
    { label: 'Services', href: '/services', page: 'services' },
    { label: 'Solutions', href: '/solutions', page: 'solutions' },
    { label: 'Products', href: '/products', page: 'products' },
    { label: 'Technologies', href: '/technologies', page: 'technologies' },
    { label: 'Industries', href: '/industries', page: 'industries' },
    { label: 'About Us', href: '/about', page: 'about' },
    { label: 'Careers', href: '/careers', page: 'careers' },
    { label: 'Resources', href: '/resources', page: 'resources' },
    { label: 'Contact', href: '/contact', page: 'contact' },
    { label: 'Talk to Sales', href: '/contact', page: 'contact', btn: true }
  ];

  function getCurrentPage() {
    var path = (window.location.pathname || '/').replace(/\/$/, '') || '/';
    var parts = path.split('/').filter(Boolean);
    if (parts.length === 0 || parts[0] === 'index') return 'home';
    if (parts[0] === 'technologies' && parts.length > 1) return 'technologies';
    if (parts[0] === 'products' && parts.length > 1) return 'products';
    return parts[0].replace(/\.html$/, '');
  }

  function buildNav() {
    var current = getCurrentPage();
    var links = NAV_ITEMS.filter(function(item) { return !item.btn; });
    var cta = NAV_ITEMS.find(function(item) { return item.btn; });
    var linkItems = links.map(function(item) {
      var active = item.page === current ? ' class="active"' : '';
      return '<li><a href="' + item.href + '"' + active + '>' + item.label + '</a></li>';
    }).join('');
    var ctaHtml = cta ? '<a href="' + cta.href + '" class="btn-nav">' + cta.label + '</a>' : '';
    return (
      '<nav class="nav container" role="navigation">' +
        '<a href="/" class="logo logo-wisely-ai"><img src="/images/wisely-ai-labs-logo-header.svg" alt="Wisely" class="logo-img"></a>' +
        '<div class="nav-center">' +
          '<ul class="nav-links">' + linkItems + '</ul>' +
          ctaHtml +
        '</div>' +
        '<button class="menu-toggle" aria-label="Toggle menu" type="button">' +
          '<span></span><span></span><span></span>' +
        '</button>' +
      '</nav>'
    );
  }

  function init() {
    var header = document.querySelector('.header');
    if (!header) return;
    header.innerHTML = buildNav();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
