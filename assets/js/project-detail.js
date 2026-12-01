/**
 * Shared interactions for project case-study pages:
 * - Demo tabs switching
 * - Screenshot carousel + dots + keyboard/Escape fullscreen modal
 */
document.addEventListener('DOMContentLoaded', function () {
  // ── Tabs ──
  document.querySelectorAll('.demo-tab-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const wrap = btn.closest('.demo-tabs-wrap') || document;
      wrap.querySelectorAll('.demo-tab-btn').forEach(function (b) {
        b.classList.remove('active');
      });
      wrap.querySelectorAll('.demo-tab-pane').forEach(function (p) {
        p.classList.remove('active');
      });
      btn.classList.add('active');
      const pane = document.getElementById('tab-' + btn.dataset.tab);
      if (pane) pane.classList.add('active');
    });
  });

  // ── Carousel & Fullscreen Modal ──
  const slidesTrack = document.getElementById('carousel-slides');
  if (!slidesTrack) return;

  const slideEls = slidesTrack.querySelectorAll('.carousel-slide');
  const total = slideEls.length;
  const curEl = document.getElementById('slide-cur');
  const totEl = document.getElementById('slide-tot');
  const prevBtn = document.getElementById('car-prev');
  const nextBtn = document.getElementById('car-next');
  const dotsWrap = document.getElementById('car-dots');
  const fsBtn = document.getElementById('fs-btn');

  const modal = document.getElementById('carousel-modal');
  const modalImg = document.getElementById('modal-img');
  const modalCur = document.getElementById('modal-cur');
  const modalTot = document.getElementById('modal-tot');
  const modalClose = document.getElementById('modal-close');
  const modalPrev = document.getElementById('modal-prev');
  const modalNext = document.getElementById('modal-next');

  let index = 0;

  if (totEl) totEl.textContent = String(total);
  if (modalTot) modalTot.textContent = String(total);

  slidesTrack.classList.remove('count-1', 'count-2', 'count-3', 'count-4', 'count-5', 'count-6');
  slidesTrack.classList.add('count-' + Math.min(Math.max(total, 1), 6));

  if (total <= 1) {
    if (prevBtn) prevBtn.style.display = 'none';
    if (nextBtn) nextBtn.style.display = 'none';
    if (dotsWrap) dotsWrap.style.display = 'none';
    if (modalPrev) modalPrev.style.display = 'none';
    if (modalNext) modalNext.style.display = 'none';
  } else if (dotsWrap) {
    dotsWrap.innerHTML = '';
    slideEls.forEach(function (_, idx) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel-dot' + (idx === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Slide ' + (idx + 1));
      dot.addEventListener('click', function () {
        index = idx;
        updateCarousel();
      });
      dotsWrap.appendChild(dot);
    });
  }

  function getSlideImg(idx) {
    const slide = slideEls[idx];
    return slide ? slide.querySelector('img') : null;
  }

  function updateModal() {
    const img = getSlideImg(index);
    if (modalImg && img) {
      modalImg.src = img.src;
      modalImg.alt = img.alt || '';
    }
    if (modalCur) modalCur.textContent = String(index + 1);
  }

  function updateCarousel() {
    slidesTrack.style.transform = 'translateX(-' + index * (100 / total) + '%)';
    if (curEl) curEl.textContent = String(index + 1);
    if (dotsWrap) {
      dotsWrap.querySelectorAll('.carousel-dot').forEach(function (dot, i) {
        dot.classList.toggle('active', i === index);
      });
    }
    if (modal && modal.classList.contains('active')) {
      updateModal();
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      index = (index - 1 + total) % total;
      updateCarousel();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      index = (index + 1) % total;
      updateCarousel();
    });
  }

  if (fsBtn && modal) {
    fsBtn.addEventListener('click', function () {
      if (!getSlideImg(index)) return;
      updateModal();
      modal.classList.add('active');
    });
  }

  if (modalClose && modal) {
    modalClose.addEventListener('click', function () {
      modal.classList.remove('active');
    });
  }

  if (modalPrev) {
    modalPrev.addEventListener('click', function () {
      index = (index - 1 + total) % total;
      updateCarousel();
    });
  }

  if (modalNext) {
    modalNext.addEventListener('click', function () {
      index = (index + 1) % total;
      updateCarousel();
    });
  }

  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) modal.classList.remove('active');
    });
    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('active')) return;
      if (e.key === 'Escape') modal.classList.remove('active');
      if (e.key === 'ArrowLeft' && total > 1) {
        index = (index - 1 + total) % total;
        updateCarousel();
      }
      if (e.key === 'ArrowRight' && total > 1) {
        index = (index + 1) % total;
        updateCarousel();
      }
    });
  }

  updateCarousel();
});
