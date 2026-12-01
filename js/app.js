/**
 * PALMERS GROUP - Application Logic with Admin Desk & Interactive Tools
 */

document.addEventListener('DOMContentLoaded', () => {
  // State
  let currentCategory = 'all';
  let searchQuery = '';
  let rfqCart = JSON.parse(localStorage.getItem('palmers_rfq_cart') || '[]');

  // DOM Elements
  const catalogGrid = document.getElementById('catalog-grid');
  const filterTabs = document.querySelectorAll('.filter-btn-custom');
  const searchInput = document.getElementById('catalog-search-input');
  const rfqBadge = document.getElementById('rfq-counter');
  const rfqDrawerOverlay = document.getElementById('rfq-drawer-overlay');
  const rfqDrawerClose = document.getElementById('rfq-close-btn');
  const openRfqBtns = document.querySelectorAll('.btn-open-rfq');
  const rfqItemsContainer = document.getElementById('rfq-items-container');
  const rfqEmptyMessage = document.getElementById('rfq-empty-message');
  const rfqQuoteNoteEl = document.getElementById('rfq-quote-note');
  const rfqItemCountEl = document.getElementById('rfq-item-count');
  const checkoutRfqBtn = document.getElementById('btn-checkout-rfq');
  
  // Modals & Toasts
  const quickViewModal = document.getElementById('quick-view-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const toastNotice = document.getElementById('toast-notice');
  const toastMessage = document.getElementById('toast-message');

  // Initialize Dynamic Sections
  initAdminHomePanel();
  initHomeShowcase();
  initServices();
  initLeadershipTeam();
  initTestimonials();
  initFaqs();
  renderCatalog();
  updateRfqUI();
  initQuickCalculator();

  // Filter Tabs Listener
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCategory = tab.getAttribute('data-category');
      renderCatalog();
    });
  });

  // Search Input Listener
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderCatalog();
    });
  }

  // Open / Close RFQ Drawer
  openRfqBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openRfqDrawer();
    });
  });

  if (rfqDrawerClose) {
    rfqDrawerClose.addEventListener('click', closeRfqDrawer);
  }

  if (rfqDrawerOverlay) {
    rfqDrawerOverlay.addEventListener('click', (e) => {
      if (e.target === rfqDrawerOverlay) {
        closeRfqDrawer();
      }
    });
  }

  // Modal Close
  if (modalCloseBtn && quickViewModal) {
    modalCloseBtn.addEventListener('click', () => {
      quickViewModal.classList.remove('active');
    });

    quickViewModal.addEventListener('click', (e) => {
      if (e.target === quickViewModal) {
        quickViewModal.classList.remove('active');
      }
    });
  }

  // Checkout RFQ Button
  if (checkoutRfqBtn) {
    checkoutRfqBtn.addEventListener('click', () => {
      if (rfqCart.length === 0) {
        showToast('Your quote list is currently empty.');
        return;
      }
      closeRfqDrawer();
      
      const inquiryMessageField = document.getElementById('contact-message');
      const inquirySelectField = document.getElementById('contact-service');
      
      if (inquirySelectField) {
        inquirySelectField.value = 'Combined Print & Stationery Package';
      }

      if (inquiryMessageField) {
        let summaryText = "REQUEST FOR QUOTATION ITEMS & SERVICES:\n";
        rfqCart.forEach((item, index) => {
          summaryText += `${index + 1}. ${item.name} - Qty: ${item.quantity} (Price to be confirmed in UGX)\n`;
        });
        summaryText += `\nPlease provide formal company quotation with lead times and delivery schedules.`;
        inquiryMessageField.value = summaryText;
      }

      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }

      showToast('Items transferred into the Email Quote Form below!');
    });
  }

  // ==========================================
  // INITIALIZE HOME IMAGE SHOWCASE
  // ==========================================
  function initHomeShowcase() {
    const showcase = document.querySelector('[data-home-showcase]');
    if (!showcase) return;

    const slides = Array.from(showcase.querySelectorAll('[data-showcase-slide]'));
    const dots = Array.from(showcase.querySelectorAll('[data-showcase-goto]'));
    const previousButton = showcase.querySelector('[data-showcase-previous]');
    const nextButton = showcase.querySelector('[data-showcase-next]');
    const toggleButton = showcase.querySelector('[data-showcase-toggle]');
    const status = showcase.querySelector('[data-showcase-status]');
    if (!slides.length || slides.length !== dots.length || !previousButton || !nextButton || !toggleButton || !status) return;

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let activeIndex = 0;
    let timerId = null;
    let userPaused = Boolean(prefersReducedMotion);
    let pointerInside = false;
    let focusInside = false;

    function stopTimer() {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
    }

    function updateToggle() {
      const icon = toggleButton.querySelector('i');
      const label = toggleButton.querySelector('span');
      toggleButton.setAttribute('aria-pressed', String(userPaused));
      toggleButton.setAttribute('aria-label', `${userPaused ? 'Play' : 'Pause'} slideshow`);
      if (icon) icon.className = `bi ${userPaused ? 'bi-play-fill' : 'bi-pause-fill'}`;
      if (label) label.textContent = userPaused ? 'Play' : 'Pause';
    }

    function showSlide(index) {
      activeIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        const isActive = slideIndex === activeIndex;
        slide.classList.toggle('is-active', isActive);
        slide.setAttribute('aria-hidden', String(!isActive));
        dots[slideIndex].classList.toggle('is-active', isActive);
        if (isActive) {
          dots[slideIndex].setAttribute('aria-current', 'true');
          status.textContent = `Slide ${slide.getAttribute('aria-label')}`;
        } else {
          dots[slideIndex].removeAttribute('aria-current');
        }
      });
    }

    function scheduleTimer() {
      stopTimer();
      if (!userPaused && !pointerInside && !focusInside && !document.hidden) {
        timerId = window.setInterval(() => showSlide(activeIndex + 1), 6500);
      }
    }

    previousButton.addEventListener('click', () => {
      showSlide(activeIndex - 1);
      scheduleTimer();
    });
    nextButton.addEventListener('click', () => {
      showSlide(activeIndex + 1);
      scheduleTimer();
    });
    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        showSlide(Number(dot.getAttribute('data-showcase-goto')));
        scheduleTimer();
      });
    });
    toggleButton.addEventListener('click', () => {
      userPaused = !userPaused;
      updateToggle();
      scheduleTimer();
    });

    showcase.addEventListener('mouseenter', () => {
      pointerInside = true;
      scheduleTimer();
    });
    showcase.addEventListener('mouseleave', () => {
      pointerInside = false;
      scheduleTimer();
    });
    showcase.addEventListener('focusin', () => {
      focusInside = true;
      scheduleTimer();
    });
    showcase.addEventListener('focusout', (event) => {
      focusInside = showcase.contains(event.relatedTarget);
      scheduleTimer();
    });
    document.addEventListener('visibilitychange', scheduleTimer);

    showSlide(0);
    updateToggle();
    scheduleTimer();
  }

  // ==========================================
  // INITIALIZE ADMIN HOME INFORMATION PANEL
  // ==========================================
  function initAdminHomePanel() {
    const adminPanel = document.getElementById('admin-home-panel');
    if (!adminPanel) return;

    adminPanel.innerHTML = `
      <div class="admin-home-card animate-float">
        <div class="admin-card-header">
          <div class="admin-desk-title">
            <i class="bi bi-shield-check text-info fs-4"></i>
            <div>
              <span>Executive Administration Desk</span>
              <div style="font-size: 0.725rem; font-weight: normal; color: #94a3b8;">Official Command & Operations Management</div>
            </div>
          </div>
          <div class="admin-live-badge">
            <span class="live-indicator"></span>
            ${adminInfo.adminDeskStatus}
          </div>
        </div>

        <!-- Admin Info Grid -->
        <div class="admin-info-grid">
          <div class="admin-info-item">
            <div class="admin-item-label"><i class="bi bi-clock-history me-1 text-info"></i> Operating Hours</div>
            <div class="admin-item-val" style="font-size: 0.825rem;">${adminInfo.officeHours}</div>
          </div>

          <div class="admin-info-item">
            <div class="admin-item-label"><i class="bi bi-geo-alt me-1 text-info"></i> Admin Headquarters</div>
            <div class="admin-item-val" style="font-size: 0.825rem;">${adminInfo.adminRoom}</div>
          </div>

          <div class="admin-info-item">
            <div class="admin-item-label"><i class="bi bi-telephone-fill me-1 text-info"></i> Admin Hotline</div>
            <div class="admin-item-val">
              <a href="tel:${adminInfo.adminHotline.replace(/[^0-9+]/g, '')}">${adminInfo.adminHotline}</a>
            </div>
          </div>

          <div class="admin-info-item">
            <div class="admin-item-label"><i class="bi bi-envelope-check me-1 text-info"></i> Direct Admin Email</div>
            <div class="admin-item-val">
              <a href="mailto:${adminInfo.adminEmail}">${adminInfo.adminEmail}</a>
            </div>
          </div>
        </div>

        <!-- Leadership Avatars & Responsibilities -->
        <div class="admin-leadership-quickrow">
          <div class="admin-avatar-group">
            <img src="${leadershipTeam[0].image}" alt="${leadershipTeam[0].name}" class="admin-avatar-mini" title="${leadershipTeam[0].name} (${leadershipTeam[0].role})">
            <img src="${leadershipTeam[1].image}" alt="${leadershipTeam[1].name}" class="admin-avatar-mini" title="${leadershipTeam[1].name} (${leadershipTeam[1].role})">
            <img src="${leadershipTeam[2].image}" alt="${leadershipTeam[2].name}" class="admin-avatar-mini" title="${leadershipTeam[2].name} (${leadershipTeam[2].role})">
          </div>
          <div class="admin-team-desc">
            <strong>Leadership Team:</strong> <em>Eliaman Mghweno</em> (Executive Head), <em>Rashid Abdul</em> (Operations Admin), and <em>Cythia Kichwa</em> (Company Treasurer).
          </div>
        </div>

        <!-- Quick Action Buttons -->
        <div class="d-flex flex-wrap gap-2">
          <a href="#contact" class="btn-palmers btn-palmers-primary flex-grow-1" onclick="selectAdminInquiry('Executive Administration & CEO')">
            <i class="bi bi-send-fill"></i> Message Admin Directly
          </a>
          <a href="#leadership" class="btn-palmers btn-palmers-outline flex-grow-1">
            <i class="bi bi-person-badge"></i> View All Management Bios
          </a>
        </div>
      </div>
    `;
  }

  window.selectAdminInquiry = function(targetRole) {
    const serviceSelect = document.getElementById('contact-service');
    const msg = document.getElementById('contact-message');
    if (serviceSelect) {
      serviceSelect.value = 'Direct Inquiry for CEO / Treasurer';
    }
    if (msg) {
      msg.value = `ATTN: ${targetRole}\nPALMERS GROUP Administration,\n\nI am contacting your office regarding: `;
    }
  };

  // ==========================================
  // INITIALIZE SERVICES SECTION WITH IMAGES
  // ==========================================
  function initServices() {
    const servicesGrid = document.getElementById('services-grid');
    if (!servicesGrid) return;

    servicesGrid.innerHTML = fullServicesList.map(srv => {
      return `
        <div class="col-lg-3 col-md-6 mb-4">
          <div class="service-card-modern" id="${srv.id}">
            <div class="service-img-wrap">
              <img src="${srv.image}" alt="${srv.title}" loading="lazy">
              ${srv.badge ? `<span class="service-badge-pill">${srv.badge}</span>` : ''}
            </div>
            <div class="service-content-body">
              <div class="service-icon-circle">
                <i class="bi ${srv.icon}"></i>
              </div>
              <h3 class="service-title-text">${srv.title}</h3>
              <div class="service-subtitle-text">${srv.subtitle}</div>
              <p class="service-desc-text">${srv.description}</p>
              
              <ul class="service-features-list">
                ${srv.features.map(f => `
                  <li>
                    <i class="bi bi-check-circle-fill"></i>
                    <span>${f}</span>
                  </li>
                `).join('')}
              </ul>

              <div class="service-pricing-banner">${srv.pricing}</div>

              <button class="btn-palmers btn-palmers-primary w-100 mt-auto" onclick="bookService('${srv.title}')">
                <i class="bi bi-arrow-right-circle"></i> Request Service Quote
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // Book Service Helper
  window.bookService = function(serviceTitle) {
    const serviceSelect = document.getElementById('contact-service');
    const messageField = document.getElementById('contact-message');
    const contactSection = document.getElementById('contact');

    if (serviceSelect) {
      let found = false;
      for (let option of serviceSelect.options) {
        if (serviceTitle.toLowerCase().includes(option.value.toLowerCase()) || option.value.toLowerCase().includes(serviceTitle.toLowerCase())) {
          serviceSelect.value = option.value;
          found = true;
          break;
        }
      }
      if (!found) serviceSelect.value = 'General Service Quote';
    }

    if (messageField) {
      messageField.value = `Hello Palmers Group, I would like to request an estimate and turnaround schedule for: ${serviceTitle}.\nScope / Pages / Quantity: `;
    }

    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }

    showToast(`Selected "${serviceTitle}". Fill in details below to email Palmers Group.`);
  };

  // ==========================================
  // INITIALIZE LEADERSHIP TEAM (CEO, MANAGERS, TREASURER)
  // ==========================================
  function initLeadershipTeam() {
    const teamGrid = document.getElementById('team-grid');
    if (!teamGrid) return;

    teamGrid.innerHTML = leadershipTeam.map(member => {
      const isExecutiveHead = member.category === "Executive";
      return `
        <div class="col-lg-4 col-md-6 mb-4">
          <div class="team-card-modern ${isExecutiveHead ? 'is-ceo' : ''}">
            <div class="team-img-header">
              <img src="${member.image}" alt="${member.name} - ${member.role}" loading="lazy" />
              <span class="team-role-floating-badge">${member.role}</span>
            </div>
            <div class="team-body-wrap">
              <div class="d-flex justify-content-between align-items-center mb-1">
                <h3 class="team-name-title mb-0">${member.name}</h3>
                <span class="badge bg-primary-subtle text-primary border">${member.badge}</span>
              </div>
              <div class="team-spec-pill">${member.specialty}</div>
              <p class="team-bio-text">${member.bio}</p>

              <div class="admin-duty-box">
                <strong>Executive Role:</strong> ${member.adminResponsibilities}
              </div>

              <div class="team-direct-links">
                <a href="mailto:${member.email}" class="team-link-row" title="Direct Email">
                  <i class="bi bi-envelope-fill"></i>
                  <span>${member.email}</span>
                </a>
                ${member.phone ? `
                  <a href="tel:${member.phone.replace(/[^0-9+]/g, '')}" class="team-link-row" title="Direct Phone Line">
                    <i class="bi bi-telephone-fill"></i>
                    <span>${member.phone}</span>
                  </a>
                ` : ''}
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // ==========================================
  // QUICK CALCULATOR
  // ==========================================
  function initQuickCalculator() {
    const calcBtn = document.getElementById('btn-calc-estimate');
    const serviceSelect = document.getElementById('calc-service-type');
    const priceGrid = document.getElementById('service-prices-grid');
    const quantityInput = document.getElementById('calc-pages');
    const resultDisplay = document.getElementById('calc-result-display');
    if (!calcBtn || !serviceSelect || !quantityInput || !resultDisplay) return;

    const formatUGX = amount => `UGX ${new Intl.NumberFormat('en-UG').format(amount)}`;

    serviceRates.forEach(rate => {
      const option = document.createElement('option');
      option.value = rate.id;
      option.textContent = `${rate.name} (UGX ${new Intl.NumberFormat('en-UG').format(rate.price)} / ${rate.unit})`;
      serviceSelect.appendChild(option);
    });

    if (priceGrid) {
      priceGrid.innerHTML = serviceRates.map(rate => `
        <div class="col-sm-6 col-lg-4">
          <article class="price-list-card">
            <div class="price-list-name">${rate.name}</div>
            <div class="price-list-amount">${formatUGX(rate.price)} <span class="fs-6 fw-semibold text-muted">/ ${rate.unit}</span></div>
          </article>
        </div>
      `).join('');
    }

    function calculateEstimate() {
      const rate = serviceRates.find(item => item.id === serviceSelect.value);
      const quantity = Math.max(1, Number.parseInt(quantityInput.value, 10) || 1);
      if (!rate) return;

      const estimated = rate.price * quantity;
      resultDisplay.innerHTML = `
        <span class="fs-5 fw-bold text-success">Estimate: ${formatUGX(estimated)}</span>
        <span class="text-muted small">(${quantity} ${rate.quantityLabel})</span>
      `;
    }

    calcBtn.addEventListener('click', calculateEstimate);
    serviceSelect.addEventListener('change', calculateEstimate);
    quantityInput.addEventListener('input', calculateEstimate);
    calculateEstimate();
  }

  // ==========================================
  // RENDER CATALOG
  // ==========================================
  function renderCatalog() {
    if (!catalogGrid) return;

    let filtered = stationeryProducts.filter(item => {
      const matchesCategory = currentCategory === 'all' || item.category === currentCategory;
      const matchesSearch = !searchQuery || 
        item.name.toLowerCase().includes(searchQuery) ||
        item.description.toLowerCase().includes(searchQuery) ||
        item.categoryLabel.toLowerCase().includes(searchQuery);
      return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
      catalogGrid.innerHTML = `
        <div class="col-12 text-center py-5 text-muted">
          <i class="bi bi-search fs-1 mb-3 text-secondary"></i>
          <h4>No items match your query</h4>
          <p>Try searching for keywords like "thesis", "printing", "paper", or "binding".</p>
        </div>
      `;
      return;
    }

    catalogGrid.innerHTML = filtered.map(item => {
      let badgeClass = '';
      if (item.category.includes('eco')) badgeClass = 'eco';
      else if (item.badge.toLowerCase().includes('best') || item.badge.toLowerCase().includes('popular')) badgeClass = 'popular';

      return `
        <div class="col-lg-3 col-md-6 mb-4">
          <div class="product-card-modern" data-id="${item.id}">
            <div class="product-thumb">
              ${item.badge ? `<span class="product-pill-badge ${badgeClass}">${item.badge}</span>` : ''}
              <img src="${item.image}" alt="${item.name}" loading="lazy" />
            </div>
            <div class="p-3 d-flex flex-column flex-grow-1">
              <span class="text-primary text-uppercase fw-bold small mb-1">${item.categoryLabel}</span>
              <h4 class="fs-6 fw-bold text-dark mb-2">${item.name}</h4>
              <p class="text-muted small mb-3 flex-grow-1">${item.description}</p>
              
              <div class="pt-2 border-top border-dashed mb-3">
                <div class="fw-bolder fs-6 text-dark">Price on request</div>
                <div class="text-muted small">Final price confirmed in a UGX quote.</div>
              </div>

              <div class="d-flex gap-2">
                <button class="btn btn-sm btn-outline-primary flex-grow-1 fw-bold" onclick="addToQuote('${item.id}')">
                  <i class="bi bi-cart-plus me-1"></i> Add to RFQ
                </button>
                <button class="btn btn-sm btn-light border" onclick="openQuickView('${item.id}')" title="Quick View">
                  <i class="bi bi-eye"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // ==========================================
  // RFQ CART MANAGEMENT
  // ==========================================
  window.addToQuote = function(productId, qty = 1) {
    const product = stationeryProducts.find(p => p.id === productId);
    if (!product) return;

    const existingIndex = rfqCart.findIndex(item => item.id === productId);
    if (existingIndex > -1) {
      rfqCart[existingIndex].quantity += qty;
    } else {
      rfqCart.push({
        id: product.id,
        name: product.name,
        image: product.image,
        quantity: qty
      });
    }

    saveRfqCart();
    updateRfqUI();
    showToast(`Added "${product.name}" to your quote list.`);
  };

  window.updateItemQty = function(productId, delta) {
    const item = rfqCart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
      rfqCart = rfqCart.filter(i => i.id !== productId);
    }

    saveRfqCart();
    updateRfqUI();
  };

  window.setItemQty = function(productId, val) {
    const qty = parseInt(val, 10);
    const item = rfqCart.find(i => i.id === productId);
    if (!item) return;

    if (isNaN(qty) || qty <= 0) {
      rfqCart = rfqCart.filter(i => i.id !== productId);
    } else {
      item.quantity = qty;
    }

    saveRfqCart();
    updateRfqUI();
  };

  window.removeQuoteItem = function(productId) {
    rfqCart = rfqCart.filter(item => item.id !== productId);
    saveRfqCart();
    updateRfqUI();
    showToast('Item removed from quote list.');
  };

  function saveRfqCart() {
    localStorage.setItem('palmers_rfq_cart', JSON.stringify(rfqCart));
  }

  function updateRfqUI() {
    const totalCount = rfqCart.reduce((sum, item) => sum + item.quantity, 0);
    if (rfqBadge) {
      rfqBadge.textContent = totalCount;
      rfqBadge.style.display = totalCount > 0 ? 'inline-block' : 'none';
    }
    if (rfqItemCountEl) {
      rfqItemCountEl.textContent = `${rfqCart.length} item${rfqCart.length === 1 ? '' : 's'}`;
    }

    if (!rfqItemsContainer) return;

    if (rfqCart.length === 0) {
      if (rfqEmptyMessage) rfqEmptyMessage.style.display = 'block';
      rfqItemsContainer.innerHTML = '';
      if (rfqQuoteNoteEl) rfqQuoteNoteEl.textContent = 'Confirmed in your quote';
      return;
    }

    if (rfqEmptyMessage) rfqEmptyMessage.style.display = 'none';

    rfqItemsContainer.innerHTML = rfqCart.map(item => {
      return `
        <div class="rfq-item">
          <img src="${item.image}" alt="${item.name}" />
          <div>
            <h6 class="mb-1 text-dark fw-bold small">${item.name}</h6>
            <div class="small text-muted">Qty: ${item.quantity} · Price confirmed in UGX quote</div>
          </div>
          <div class="text-end">
            <div class="btn-group btn-group-sm mb-1">
              <button class="btn btn-outline-secondary py-0" onclick="updateItemQty('${item.id}', -1)">&minus;</button>
              <button class="btn btn-outline-secondary py-0 px-2 disabled fw-bold text-dark">${item.quantity}</button>
              <button class="btn btn-outline-secondary py-0" onclick="updateItemQty('${item.id}', 1)">&plus;</button>
            </div>
            <div>
              <a href="javascript:void(0)" class="text-danger small" onclick="removeQuoteItem('${item.id}')">Remove</a>
            </div>
          </div>
        </div>
      `;
    }).join('');

    if (rfqQuoteNoteEl) rfqQuoteNoteEl.textContent = 'Confirmed in your quote';
  }

  function openRfqDrawer() {
    if (rfqDrawerOverlay) {
      rfqDrawerOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeRfqDrawer() {
    if (rfqDrawerOverlay) {
      rfqDrawerOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  // ==========================================
  // QUICK VIEW MODAL
  // ==========================================
  window.openQuickView = function(productId) {
    const product = stationeryProducts.find(p => p.id === productId);
    if (!product || !quickViewModal) return;

    const modalBody = document.getElementById('modal-body-content');
    if (!modalBody) return;

    modalBody.innerHTML = `
      <div class="row g-0">
        <div class="col-md-6">
          <img src="${product.image}" alt="${product.name}" class="w-100 h-100 object-fit-cover" style="min-height: 340px;" />
        </div>
        <div class="col-md-6 p-4">
          <span class="text-primary text-uppercase fw-bold small">${product.categoryLabel}</span>
          <h3 class="fw-bold text-dark my-2">${product.name}</h3>
          <p class="text-muted small mb-3">${product.description}</p>
          
          <div class="p-3 bg-light rounded border mb-3">
            <div class="fs-5 fw-bold text-dark">Price on request</div>
            <div class="text-muted small mt-1">Final price confirmed in a UGX quote.</div>
          </div>

          <h6 class="text-uppercase small fw-bold text-dark mb-2">Specifications:</h6>
          <ul class="list-unstyled small text-secondary mb-4">
            ${product.specs.map(spec => `
              <li class="mb-1"><i class="bi bi-check2 text-primary me-2"></i>${spec}</li>
            `).join('')}
          </ul>

          <button class="btn btn-primary w-100 fw-bold" onclick="addToQuote('${product.id}', 1); const bsModal = bootstrap.Modal.getInstance(document.getElementById('quick-view-modal')); if(bsModal) bsModal.hide();">
            <i class="bi bi-cart-plus me-1"></i> Add to Quote Request
          </button>
        </div>
      </div>
    `;

    if (window.bootstrap && bootstrap.Modal) {
      const modalInstance = bootstrap.Modal.getOrCreateInstance(quickViewModal);
      modalInstance.show();
    } else {
      quickViewModal.classList.add('show');
      quickViewModal.style.display = 'block';
    }
  };

  // ==========================================
  // INITIALIZE TESTIMONIALS & FAQS
  // ==========================================
  function initTestimonials() {
    const testGrid = document.getElementById('testimonials-grid');
    if (!testGrid) return;

    testGrid.innerHTML = companyTestimonials.map(t => {
      return `
        <div class="col-md-4 mb-4">
          <div class="card h-100 border p-4 shadow-sm">
            <div class="text-warning mb-3 fs-5">
              <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
            </div>
            <p class="fst-italic text-secondary mb-4">"${t.quote}"</p>
            <div class="d-flex align-items-center gap-3 mt-auto">
              <img src="${t.avatar}" alt="${t.name}" class="rounded-circle border border-primary border-2" width="48" height="48" />
              <div>
                <h6 class="mb-0 fw-bold text-dark">${t.name}</h6>
                <small class="text-muted">${t.role}, ${t.organization}</small>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function initFaqs() {
    const faqContainer = document.getElementById('faq-accordion-container');
    if (!faqContainer) return;

    faqContainer.innerHTML = faqsData.map((faq, index) => {
      return `
        <div class="accordion-item mb-2 border rounded">
          <h2 class="accordion-header" id="heading-${index}">
            <button class="accordion-button ${index === 0 ? '' : 'collapsed'} fw-bold text-dark" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-${index}">
              ${faq.q}
            </button>
          </h2>
          <div id="collapse-${index}" class="accordion-collapse collapse ${index === 0 ? 'show' : ''}" data-bs-parent="#faq-accordion-container">
            <div class="accordion-body text-secondary">
              ${faq.a}
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // ==========================================
  // EMAIL FORM SUBMISSION
  // ==========================================
  const contactForm = document.getElementById('corporate-quote-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const senderName = document.getElementById('contact-name').value;
      const senderService = document.getElementById('contact-service').value;

      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span> Dispatching to Admin Desk...';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="bi bi-check-circle-fill me-2"></i> Inquiry Dispatched to Admin!';
        submitBtn.classList.remove('btn-palmers-primary');
        submitBtn.classList.add('btn-palmers-emerald');

        showToast(`Thank you ${senderName}! Your inquiry for "${senderService}" was dispatched to Palmers Group Admin.`);

        rfqCart = [];
        saveRfqCart();
        updateRfqUI();
        contactForm.reset();

        setTimeout(() => {
          submitBtn.innerHTML = originalBtnText;
          submitBtn.classList.remove('btn-palmers-emerald');
          submitBtn.classList.add('btn-palmers-primary');
        }, 5000);
      }, 1200);
    });
  }

  // Toast Helper
  function showToast(msg) {
    if (!toastNotice || !toastMessage) return;
    toastMessage.textContent = msg;
    toastNotice.classList.add('show');
    setTimeout(() => {
      toastNotice.classList.remove('show');
    }, 3500);
  }
});
