// ==========================================
// 1. ÜRÜN FİLTRELEME
// ==========================================
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('#productGrid .card');

// WhatsApp numarasını ülke koduyla, boşluksuz biçimde buradan güncelleyin.
const WHATSAPP_NUMBER = '905010421616';

// Kaynak: Kullanıcının kataloğu. Kumaş metrajı iki adet içindir.
const PRODUCT_GALLERIES = {
  "juliet": {
    "title": "JULIET",
    "original": "images/catalog/juliet.webp",
    "views": ["original"]
  },
  "mathilda": {
    "title": "MATHILDA",
    "original": "images/catalog/mathilda.webp",
    "views": ["original"]
  },
  "vegas": {
    "title": "VEGAS",
    "original": "images/catalog/vegas.webp",
    "views": ["original"]
  },
  "snake": {
    "title": "SNAKE",
    "original": "images/catalog/snake.webp",
    "views": ["original"]
  },
  "verso": {
    "title": "VERSO",
    "original": "images/catalog/verso.webp",
    "views": ["original"]
  },
  "angel": {
    "title": "Angel",
    "original": "images/catalog/angel.webp",
    "views": [
      "original"
    ]
  },
  "tesla": {
    "title": "Tesla",
    "original": "images/catalog/tesla.webp",
    "views": [
      "original"
    ]
  },
  "beny": {
    "title": "Beny",
    "original": "images/catalog/beny.webp",
    "views": [
      "original"
    ]
  },
  "nova-plus": {
    "title": "Nova Plus",
    "original": "images/catalog/nova-plus.webp",
    "views": [
      "original"
    ]
  },
  "lead": {
    "title": "Lead",
    "original": "images/catalog/lead.webp",
    "views": [
      "original"
    ]
  },
  "nova": {
    "title": "Nova",
    "original": "images/catalog/nova.webp",
    "views": [
      "original"
    ]
  },
  "icon": {
    "title": "Icon",
    "original": "images/catalog/icon.webp",
    "views": [
      "original"
    ]
  },
  "arte": {
    "title": "Arte",
    "original": "images/catalog/arte.webp",
    "views": [
      "original"
    ]
  }
};
const PRODUCTS = {
  "juliet": {
    "title": "JULIET",
    "description": "Çubuk sırtlı, ahşap gövdeli ve döşemeli sandalye.",
    "seatHeight": 45,
    "backHeight": 85
  },
  "mathilda": {
    "title": "MATHILDA",
    "description": "Ahşap kolçaklı, sırtı ve oturumu döşemeli sandalye."
  },
  "vegas": {
    "title": "VEGAS",
    "description": "Kavisli döşemeli sırtı ve ahşap kolçakları olan sandalye."
  },
  "snake": {
    "title": "SNAKE",
    "description": "Kavisli sırtı ve kolçakları olan ahşap gövdeli, döşemeli sandalye.",
    "seatHeight": 46,
    "seatBackHeight": 34,
    "backHeightLabel": "Sırt yüksekliği",
    "totalHeight": 76,
    "seatWidth": 46,
    "seatDepth": 48
  },
  "verso": {
    "title": "VERSO",
    "description": "Ahşap gövdeli, kolçaklı ve döşemeli sandalye.",
    "seatHeight": 42,
    "seatBackHeight": 40,
    "totalHeight": 82,
    "seatWidth": 45,
    "seatDepth": 40
  },
  "angel": {
    "title": "Angel",
    "description": "Angel, ahşap gövde ve döşemeli oturumuyla ahşap rengi ve kumaşı seçilebilir sandalye modeli.",
    "backHeight": 88,
    "depth": 48,
    "seatHeight": 48,
    "fabricMeters": "1,60"
  },
  "tesla": {
    "title": "Tesla",
    "description": "Modern çizgileri ve sade gövde formuyla restoran, kafe ve yaşam alanlarına uyarlanabilen ahşap sandalye.",
    "backHeight": 88,
    "depth": 48,
    "seatHeight": 48,
    "fabricMeters": "1,60"
  },
  "beny": {
    "title": "Beny",
    "description": "Beny, ahşap gövde ve döşemeli oturumuyla ahşap rengi ve kumaşı seçilebilir sandalye modeli.",
    "backHeight": 85,
    "depth": 50,
    "seatHeight": 48,
    "fabricMeters": "2,50"
  },
  "nova-plus": {
    "title": "Nova Plus",
    "description": "Daha belirgin sırt formu ve güçlü duruşuyla konforu öne çıkaran, ahşap rengi ve kumaşı özelleştirilebilir model.",
    "backHeight": 85,
    "depth": 48,
    "seatHeight": 48,
    "fabricMeters": "3,40"
  },
  "lead": {
    "title": "Lead",
    "description": "Kompakt formu, dengeli oturumu ve ahşap detaylarıyla farklı masa gruplarına kolayca eşlik eden model.",
    "backHeight": 85,
    "depth": 46,
    "seatHeight": 48,
    "fabricMeters": "1,80"
  },
  "nova": {
    "title": "Nova",
    "description": "Yumuşak formu ve sade çizgileriyle yemek alanları, kafe ve restoran projelerinde rahatlıkla kullanılabilen ahşap sandalye.",
    "backHeight": 85,
    "depth": 45,
    "seatHeight": 48,
    "fabricMeters": "2,50"
  },
  "icon": {
    "title": "Icon",
    "description": "Icon, ahşap gövde ve döşemeli oturumuyla ahşap rengi ve kumaşı seçilebilir sandalye modeli.",
    "backHeight": 85,
    "depth": 46,
    "seatHeight": 48,
    "fabricMeters": "1,60"
  },
  "arte": {
    "title": "Arte",
    "description": "Yuvarlatılmış hatları ve yalın görünümüyle çağdaş mekanlara uyum sağlayan, kumaş ve ahşap tonu seçilebilir sandalye.",
    "backHeight": 85,
    "depth": 46,
    "seatHeight": 48,
    "fabricMeters": "1,60"
  }
};

function productPhoto(slug) {
  return `images/cards/${slug}.webp`;
}

const GALLERY_VIEWS = [
  { key: 'original', label: 'Ana görünüm' },
  { key: 'front', label: 'Önden' },
  { key: 'back', label: 'Arkadan' },
  { key: 'right', label: 'Sağdan' },
  { key: 'left', label: 'Soldan' },
  { key: 'detail', label: 'Detay' }
];

function galleryItems(slug) {
  const gallery = PRODUCT_GALLERIES[slug];
  return GALLERY_VIEWS.filter(view => (gallery.views || ['original']).includes(view.key)).map(view => ({
    key: view.key,
    label: view.label,
    src: view.key === 'original' ? productPhoto(slug) : (gallery.images?.[view.key] || `images/gallery/${slug}-${view.key}.webp`)
  }));
}

function openWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
  return url;
}

document.querySelectorAll('.product-whatsapp').forEach(container => {
  const product = container.dataset.product;
  const message = `Merhaba, ${product} sandalye modeli hakkında ahşap rengi, kumaş seçenekleri, ölçü, güncel fiyat ve sipariş bilgisi almak istiyorum.`;
  const link = document.createElement('a');
  link.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', product + ' modeli için WhatsApp’tan iletişime geçiniz');
  link.textContent = 'WhatsApp’tan iletişime geçiniz';
  container.replaceChildren(link);
});

document.querySelectorAll('.whatsapp-link').forEach(link => {
  link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(link.dataset.message || 'Merhaba, ürünleriniz hakkında bilgi almak istiyorum.')}`;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
});

const galleryModal = document.getElementById('galleryModal');
if (galleryModal) {
  const galleryImage = document.getElementById('galleryImage');
  const galleryTitle = document.getElementById('galleryTitle');
  const galleryThumbs = document.getElementById('galleryThumbs');
  const galleryDetail = document.getElementById('galleryDetailLink');
  let activeGallery = null;
  let activeIndex = 0;
  let lastFocused = null;


  function renderGallery() {
    const gallery = PRODUCT_GALLERIES[activeGallery];
    const items = galleryItems(activeGallery);
    const item = items[activeIndex];
    galleryTitle.textContent = `${gallery.title} Fotoğrafları`;
    galleryImage.src = item.src;
    galleryDetail.href = 'urun-detay.html?model=' + encodeURIComponent(activeGallery);
    galleryImage.alt = `${gallery.title} sandalye — ${item.label}`;

    const prevButton = galleryModal.querySelector('.gallery-prev');
    const nextButton = galleryModal.querySelector('.gallery-next');
    const hasMultipleImages = items.length > 1;
    prevButton.style.display = hasMultipleImages ? '' : 'none';
    nextButton.style.display = hasMultipleImages ? '' : 'none';
    galleryThumbs.style.display = hasMultipleImages ? '' : 'none';

    galleryThumbs.innerHTML = items.map((thumb, index) =>
      `<button type="button" class="gallery-thumb${index === activeIndex ? ' active' : ''}" data-index="${index}" aria-pressed="${index === activeIndex}" aria-label="${thumb.label} görünümünü aç"><img src="${thumb.src}" alt="" loading="lazy"><span>${thumb.label}</span></button>`
    ).join('');
  }

  function openGallery(slug, trigger) {
    activeGallery = slug;
    activeIndex = 0;
    lastFocused = trigger;
    renderGallery();
    galleryModal.classList.add('open');
    galleryModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    galleryModal.querySelector('.gallery-close').focus();
  }

  function closeGallery() {
    galleryModal.classList.remove('open');
    galleryModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    lastFocused?.focus();
  }

  function stepGallery(direction) {
    const total = galleryItems(activeGallery).length;
    activeIndex = (activeIndex + direction + total) % total;
    renderGallery();
  }

  document.querySelectorAll('button[data-gallery]').forEach(button => {
    button.addEventListener('click', () => openGallery(button.dataset.gallery, button));
  });
  galleryModal.querySelector('.gallery-close').addEventListener('click', closeGallery);
  galleryModal.querySelector('.gallery-prev').addEventListener('click', () => stepGallery(-1));
  galleryModal.querySelector('.gallery-next').addEventListener('click', () => stepGallery(1));
  galleryThumbs.addEventListener('click', event => {
    const button = event.target.closest('.gallery-thumb');
    if (!button) return;
    activeIndex = Number(button.dataset.index);
    renderGallery();
  });
  galleryModal.addEventListener('click', event => {
    if (event.target === galleryModal) closeGallery();
  });
  document.addEventListener('keydown', event => {
    if (!galleryModal.classList.contains('open')) return;
    if (event.key === 'Escape') closeGallery();
    if (event.key === 'ArrowLeft') stepGallery(-1);
    if (event.key === 'ArrowRight') stepGallery(1);
  });
}

if (filterBtns.length > 0 && cards.length > 0) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      cards.forEach(card => {
        card.classList.toggle(
          'hidden',
          filter !== 'all' && card.dataset.cat !== filter
        );
      });
    });
  });
}


// ==========================================
// ÜRÜN DETAYI VE ÖZELLEŞTİRME
// ==========================================
const productDetailPage = document.getElementById('productDetailPage');
if (productDetailPage) {
  const requestedSlug = new URLSearchParams(window.location.search).get('model');
  const slug = Object.hasOwn(PRODUCTS, requestedSlug) ? requestedSlug : null;
  if (!slug) {
    document.title = 'Model bulunamadı — Flamingo Sandalye';
    document.querySelector('meta[name="description"]').content = 'Aradığınız sandalye modeli bulunamadı. Flamingo Sandalye modellerini inceleyebilirsiniz.';
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex, follow';
    document.head.append(robots);
    productDetailPage.querySelector('.wrap').innerHTML = '<section class="detail-panel"><h1>Model bulunamadı</h1><p class="detail-description">Bu bağlantıya ait bir model bulunamadı. Tüm sandalye modellerimizi inceleyebilirsiniz.</p><a class="detail-back-button" href="urunler.html">Modellere dön →</a></section>';
  } else {
  const product = PRODUCTS[slug];
  const gallery = PRODUCT_GALLERIES[slug];
  document.title = 'Flamingo Sandalye - ' + product.title;
  document.querySelector('meta[name="description"]').content = product.description;
  document.querySelector('meta[property="og:title"]').content = document.title;
  document.querySelector('meta[property="og:description"]').content = product.description;
  const canonical = 'https://flamingosandalye.com/urun-detay.html?model=' + encodeURIComponent(slug);
  document.querySelector('link[rel="canonical"]').href = canonical;
  document.querySelector('meta[property="og:url"]').content = canonical;
  for (const selector of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
    document.querySelector(selector).content = 'https://flamingosandalye.com/' + gallery.original;
  }
  document.querySelector('meta[property="og:image:alt"]').content = product.title + ' ahşap sandalye';
  document.querySelector('meta[name="twitter:title"]').content = document.title;
  document.querySelector('meta[name="twitter:description"]').content = product.description;
  document.getElementById('detailTitle').textContent = product.title;
  document.getElementById('detailBreadcrumb').textContent = product.title;
  document.getElementById('detailDescription').textContent = product.description;
  const image = document.getElementById('detailMainImage');
  image.src = productPhoto(slug);
  image.alt = product.title + ' sandalye - katalog';
  const otherModelsTrack = document.getElementById('featuredTrack');
  if (otherModelsTrack) {
    otherModelsTrack.innerHTML = Object.entries(PRODUCTS)
      .filter(([modelSlug]) => modelSlug !== slug)
      .map(([modelSlug, model]) => `
        <article class="featured-card">
          <a class="featured-image" href="urun-detay.html?model=${modelSlug}"><img src="${productPhoto(modelSlug)}" alt="${model.title} sandalye" loading="lazy" width="800" height="960"/></a>
          <div class="featured-copy">
            <div><h3>${model.title}</h3><p>Ahşap gövde · Döşemeli</p></div>
            <a href="urun-detay.html?model=${modelSlug}">Detayları İncele <span aria-hidden="true">→</span></a>
          </div>
        </article>`).join('');
  }
  const dimensions = {
    detailSeatHeight: product.seatHeight,
    detailBackHeight: product.seatBackHeight ?? product.backHeight,
    detailTotalHeight: product.totalHeight,
    detailSeatWidth: product.seatWidth,
    detailDepth: product.seatDepth ?? product.depth
  };
  for (const [id, value] of Object.entries(dimensions)) {
    document.getElementById(id).textContent = value == null ? '—' : value + ' cm';
  }
  document.getElementById('detailBackHeightLabel').textContent = product.backHeightLabel ??
    (product.seatBackHeight == null ? 'Sırt yüksekliği' : 'Sırt yüksekliği (oturma yerinden)');
  document.getElementById('detailDepthLabel').textContent = product.seatDepth == null ? 'Derinlik' : 'Oturma derinliği';
  document.getElementById('detailFabricMeters').textContent = product.fabricMeters == null ? '—' : product.fabricMeters + ' m / 2 adet';
  const contact = document.getElementById('detailWhatsApp');
  contact.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent('Merhaba, ' + product.title + ' sandalye modeli ve siparişe özel kumaş / ahşap rengi seçenekleri hakkında bilgi almak istiyorum.');
  }
}

// ==========================================
// 2. MENÜ AKTİFLİK VE NAVİGASYON YÖNETİMİ
// ==========================================
document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll(".nav-links a");
  const pageName = path => path.replace(/\/+$/, "").split("/").pop().replace(/\.html$/, "") || "index";

  function updateActiveMenu() {
    let currentPage = pageName(window.location.pathname);
    // Ürün detay sayfasında menüde "Ürünler" bağlantısını aktif tut.
    if (currentPage === "urun-detay") {
      currentPage = "urunler";
    }
    
    const currentHash = window.location.hash;

    // Tüm menü linklerinden aria-current temizle
    navLinks.forEach((link) => link.removeAttribute("aria-current"));

    // Ana sayfada hash yoksa Ana Sayfa bağlantısını aktif tut.
    if (currentPage === "index" && !currentHash) {
      const homeLink = Array.from(navLinks).find(link => link.getAttribute("href") === "#anasayfa");
      if (homeLink) {
        homeLink.setAttribute("aria-current", "page");
        return;
      }
    }

    // Ana sayfadaki bölüm bağlantılarında aktif menüyü hash üzerinden belirle.
    if (currentPage === "index" && currentHash) {
      const sectionLink = Array.from(navLinks).find(link => {
        const href = link.getAttribute("href") || "";
        return href === currentHash || href.endsWith(currentHash);
      });
      if (sectionLink) {
        sectionLink.setAttribute("aria-current", "page");
        return;
      }
    }

    // Normal sayfa eşleşmesi (urunler.html, index.html vb.)
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      
      if (href && !href.includes("#") && pageName(href) === currentPage) {
        link.setAttribute("aria-current", "page");
      }
    });
  }

  // Sayfa yüklendiğinde çalıştır
  updateActiveMenu();

  // Tıklama olaylarını dinle
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      setTimeout(updateActiveMenu, 60);
    });
  });

  // URL hash değiştiğinde çalıştır
  window.addEventListener("hashchange", updateActiveMenu);

  // Ana sayfada kaydırdıkça aktif menü öğesini güncelle.
  const homeSectionIds = ["anasayfa", "modeller", "hakkimizda", "iletisim"];
  const homeSections = homeSectionIds.map(id => document.getElementById(id)).filter(Boolean);
  if (homeSections.length > 1 && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navLinks.forEach(link => link.removeAttribute("aria-current"));
      const activeLink = Array.from(navLinks).find(link => link.getAttribute("href") === `#${visible.target.id}`);
      activeLink?.setAttribute("aria-current", "page");
    }, { rootMargin: "-28% 0px -56% 0px", threshold: [0, .15, .35] });
    homeSections.forEach(section => sectionObserver.observe(section));
  }

  // ==========================================
  // 3. İLETİŞİM FORMUNDAN WHATSAPP MESAJI OLUŞTURMA
  // ==========================================
  const contactForm = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault(); // Sayfanın yenilenmesini engeller

      const nameField = contactForm.querySelector('#name');
      const messageField = contactForm.querySelector('#message');
      const name = nameField.value.trim();
      const subject = contactForm.querySelector('#subject').value;
      const message = messageField.value.trim();
      if (!name || !message) {
        if (!name) nameField.value = '';
        if (!message) messageField.value = '';
        contactForm.reportValidity();
        return;
      }
      const url = openWhatsApp(`Merhaba, ben ${name}.\nTalep konusu: ${subject}\n\n${message}`);

      // noopener can return null even when a new tab opens successfully.
      // Use neutral wording and always provide a safe, clickable alternative.
      if (formNote) {
        formNote.textContent = 'WhatsApp açılmadıysa ';
        const fallback = document.createElement('a');
        fallback.href = url;
        fallback.target = '_blank';
        fallback.rel = 'noopener noreferrer';
        fallback.textContent = 'mesajınızı açmak için buraya tıklayın';
        formNote.append(fallback, '. Göndermeden önce WhatsApp ekranından kontrol edin.');
      }
    });
  }
});

// ==========================================
// V7 — ANA SAYFA ÜRETİM VİDEOSU
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const video = document.getElementById('productionVideo');
  const button = document.getElementById('productionVideoButton');
  if (!video || !button) return;

  const text = button.querySelector('.video-btn-text');
  let videoAvailable = true;

  function syncButton() {
    if (!videoAvailable) {
      button.dataset.videoState = 'unavailable';
      button.setAttribute('aria-label', 'Üretim aşamalarını gör');
      text.textContent = 'Üretim Aşamalarını Gör';
      return;
    }
    button.dataset.videoState = video.paused ? 'paused' : 'playing';
    button.setAttribute('aria-label', video.paused ? 'Üretim videosunu oynat' : 'Üretim videosunu duraklat');
    text.textContent = video.paused ? 'Üretim Sürecimizi İzle' : 'Videoyu Duraklat';
  }

  video.addEventListener('playing', syncButton);
  video.addEventListener('pause', syncButton);
  video.addEventListener('error', () => {
    videoAvailable = false;
    video.style.display = 'none';
    syncButton();
  }, { capture:true, once:true });

  button.addEventListener('click', async () => {
    if (!videoAvailable) {
      document.querySelector('.production-process')?.scrollIntoView({ behavior:'smooth', block:'start' });
      return;
    }
    if (video.paused) {
      try { await video.play(); } catch (_) {}
    } else {
      video.pause();
    }
    syncButton();
  });

  // Autoplay engellenirse poster görünür ve butondan başlatılabilir.
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (window.matchMedia('(min-width: 981px)').matches && !prefersReducedMotion.matches && !navigator.connection?.saveData) {
    video.play().catch(() => syncButton());
  }
  syncButton();
});
