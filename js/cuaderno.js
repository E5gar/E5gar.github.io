(function () {
  'use strict';

  const viewer = document.querySelector('#cuadernoViewer');
  const viewerImageBox = viewer ? viewer.querySelector('.cuaderno-viewer-image') : null;
  const viewerImg = viewerImageBox ? viewerImageBox.querySelector('img') : null;
  const viewerPdfBox = viewer ? viewer.querySelector('.cuaderno-viewer-pdf') : null;
  const viewerPdfFrame = viewer ? viewer.querySelector('.cuaderno-viewer-pdf-frame') : null;
  const viewerPdfTitle = viewer ? viewer.querySelector('.cuaderno-viewer-pdf-title') : null;
  const viewerPdfDownload = viewer ? viewer.querySelector('.cuaderno-viewer-pdf-download') : null;
  const viewerPdfNewTab = viewer ? viewer.querySelector('.cuaderno-viewer-pdf-newtab') : null;
  const viewerCloseBtn = viewer ? viewer.querySelector('.cuaderno-viewer-pdf-close') : null;
  const leftContainer = document.querySelector('#pageContentLeft');
  const rightContainer = document.querySelector('#pageContentRight');
  const totalWeeks = 16;
  let currentWeek = 1;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const UNIT_SELECTOR = '.entry-week, .entry-image-wrap, .entry-pdf-wrap, .entry-table-wrap';
  const WP_STEP = 0.022;
  const WP_BUDGET = 1;
  let renderToken = 0;
  let firstRender = true;

  function openImageViewer(src, alt) {
    if (!viewer || !viewerImg || !viewerImageBox || !viewerPdfBox) return;
    viewerImg.src = src;
    viewerImg.alt = alt || '';
    viewerImageBox.style.display = 'flex';
    viewerPdfBox.style.display = 'none';
    viewer.classList.add('active');
  }

  function openPdfViewer(src, title) {
    if (!viewer || !viewerPdfFrame || !viewerImageBox || !viewerPdfBox) return;
    const label = title || 'Documento PDF';
    viewerPdfFrame.src = src;
    viewerPdfFrame.title = label;
    if (viewerPdfTitle) viewerPdfTitle.textContent = label;
    if (viewerPdfDownload) viewerPdfDownload.setAttribute('href', src);
    if (viewerPdfNewTab) viewerPdfNewTab.setAttribute('href', src);
    viewerImageBox.style.display = 'none';
    viewerPdfBox.style.display = 'flex';
    viewer.classList.add('active');
  }

  function closeViewer() {
    if (!viewer) return;
    viewer.classList.remove('active');
    if (viewerImg) viewerImg.src = '';
    if (viewerPdfFrame) viewerPdfFrame.src = '';
  }

  function bindEntryImages(container) {
    container.querySelectorAll('.entry-image').forEach((img) => {
      img.addEventListener('click', () => {
        openImageViewer(img.getAttribute('src'), img.getAttribute('alt'));
      });
    });
  }

  function bindEntryPdfs(container) {
    container.querySelectorAll('.entry-pdf').forEach((btn) => {
      btn.addEventListener('click', () => {
        openPdfViewer(btn.dataset.src, btn.dataset.title);
      });
    });
  }

  function buildEntryHTML(data) {
    if (!data) return '';

    const weekHTML = data.chip ? `<span class="entry-week">${data.chip}</span>` : '';
    const titleHTML = data.title ? `<h2 class="entry-title">${data.title}</h2>` : '';
    const subtitleHTML = data.subtitle ? `<h3 class="entry-subtitle">${data.subtitle}</h3>` : '';

    const paragraphs = Array.isArray(data.text) ? data.text : data.text ? [data.text] : [];
    const textHTML = paragraphs.map((p) => `<p class="entry-text">${p}</p>`).join('');

    const body = data.image
      ? `<div class="entry-body">
         <span class="entry-image-wrap entry-image-${data.image.side}" style="--tilt: ${data.image.tilt || 0}deg">
           <img class="entry-image" src="${data.image.src}" alt="${data.image.alt || ''}" data-tilt="${data.image.tilt || 0}">
         </span>
         ${textHTML}
       </div>`
      : textHTML;

    const pdfHTML = buildPdfHTML(data.pdf);
    const tableHTML = buildTableHTML(data.table);

    return `
    <article class="entry">
      ${weekHTML}
      ${titleHTML}
      ${subtitleHTML}
      ${body}
      ${pdfHTML}
      ${tableHTML}
    </article>`;
  }

  function buildPdfHTML(pdf) {
    if (!pdf || !pdf.src) return '';
    const title = pdf.title || 'Documento PDF';
    return `
    <div class="entry-pdf-wrap">
      <button type="button" class="entry-pdf" data-src="${pdf.src}" data-title="${title}">
        <i class="ri-file-pdf-2-line entry-pdf-icon"></i>
        <span class="entry-pdf-info">
          <span class="entry-pdf-title">${title}</span>
          <span class="entry-pdf-action">Ver documento</span>
        </span>
      </button>
      <a class="entry-pdf-download" href="${pdf.src}" download aria-label="Descargar PDF">
        <i class="ri-download-2-line"></i>
      </a>
    </div>`;
  }

  function buildTableHTML(table) {
    if (!table || !Array.isArray(table.rows)) return '';
    const headHTML =
      Array.isArray(table.headers) && table.headers.length
        ? `<thead><tr>${table.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>`
        : '';
    const bodyHTML = `<tbody>${table.rows
      .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`)
      .join('')}</tbody>`;
    const captionHTML = table.caption
      ? `<figcaption class="entry-table-caption">${table.caption}</figcaption>`
      : '';
    return `
    <figure class="entry-table-wrap">
      <table class="entry-table">${headHTML}${bodyHTML}</table>
      ${captionHTML}
    </figure>`;
  }

  function buildPageHTML(entries) {
    const list = Array.isArray(entries) ? entries : entries ? [entries] : [];
    return list.map(buildEntryHTML).join('');
  }

  function isHeaderEntry(el) {
    return (
      el &&
      !el.querySelector('.entry-text, .entry-table-wrap, .entry-pdf-wrap, .entry-image-wrap')
    );
  }

  function getPageUsedHeight(page, content) {
    if (!page || !content || !content.lastElementChild) return 0;
    return content.lastElementChild.getBoundingClientRect().bottom - page.getBoundingClientRect().top;
  }

  function resetBalancedEntries() {
    rightContainer.querySelectorAll('[data-moved-from-left="1"]').forEach((el) => {
      el.removeAttribute('data-moved-from-left');
      leftContainer.appendChild(el);
    });
    rightContainer.querySelectorAll('.entry-right-start').forEach((el) => {
      el.classList.remove('entry-right-start');
    });
  }

  function balanceNotebookPages() {
    if (!leftContainer || !rightContainer) return;
    const leftPage = leftContainer.closest('.notebook-page-left');
    const rightPage = rightContainer.closest('.notebook-page-right');
    if (!leftPage || !rightPage) return;

    resetBalancedEntries();

    if (window.innerWidth <= 900) return;
    if (leftContainer.children.length <= 3 || !rightContainer.children.length) return;

    const firstRightOriginal = rightContainer.firstElementChild;

    while (leftContainer.children.length > 3) {
      const leftH = getPageUsedHeight(leftPage, leftContainer);
      const rightH = getPageUsedHeight(rightPage, rightContainer);
      const diffBefore = leftH - rightH;
      if (diffBefore <= 0) break;

      const batch = [];
      const last = leftContainer.lastElementChild;
      batch.push(last);
      if (isHeaderEntry(last.previousElementSibling) && leftContainer.children.length - 1 > 3) {
        batch.push(last.previousElementSibling);
      }

      batch.forEach((el) => {
        el.setAttribute('data-moved-from-left', '1');
        rightContainer.insertBefore(el, rightContainer.firstElementChild);
      });

      const newDiff =
        getPageUsedHeight(leftPage, leftContainer) - getPageUsedHeight(rightPage, rightContainer);

      if (Math.abs(newDiff) >= Math.abs(diffBefore)) {
        for (let i = batch.length - 1; i >= 0; i--) {
          batch[i].removeAttribute('data-moved-from-left');
          leftContainer.appendChild(batch[i]);
        }
        break;
      }
    }

    if (rightContainer.querySelector('[data-moved-from-left="1"]') && firstRightOriginal) {
      firstRightOriginal.classList.add('entry-right-start');
    }
  }

  function prepareReveal(root) {
    const items = [];
    (function walk(node) {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          if (!child.nodeValue.trim()) return;
          const frag = document.createDocumentFragment();
          child.nodeValue.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
              return;
            }
            const span = document.createElement('span');
            span.className = 'wp-word';
            span.textContent = part;
            frag.appendChild(span);
            items.push({ el: span, weight: 1 });
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          if (child.matches(UNIT_SELECTOR)) {
            child.classList.add('wp-unit');
            items.push({ el: child, weight: child.matches('.entry-week') ? 4 : 8 });
          } else if (child.tagName !== 'BR') {
            walk(child);
          }
        }
      });
    })(root);
    return items;
  }

  function applyReveal(containers, startDelay) {
    containers.forEach((container, index) => {
      let cursor = startDelay + index * 0.15;
      const items = prepareReveal(container);
      const total = items.reduce((sum, item) => sum + item.weight, 0);
      const step = total ? Math.min(WP_STEP, WP_BUDGET / total) : 0;
      items.forEach((item) => {
        item.el.style.setProperty('--wp-delay', cursor.toFixed(3) + 's');
        cursor += item.weight * step;
      });
    });
  }

  function renderNotebookWeek(weekNumber) {
    const data = cuadernoWeeksData && cuadernoWeeksData[weekNumber];
    if (!data || !leftContainer || !rightContainer) return;
    const isFirst = firstRender;
    firstRender = false;
    const token = ++renderToken;
    if (!isFirst) {
      [leftContainer, rightContainer].forEach((el) => el.classList.add('is-loading'));
    }
    setTimeout(
      () => {
        if (token !== renderToken) return;
        leftContainer.innerHTML = buildPageHTML(data.left);
        rightContainer.innerHTML = buildPageHTML(data.right);
        bindEntryImages(leftContainer);
        bindEntryImages(rightContainer);
        bindEntryPdfs(leftContainer);
        bindEntryPdfs(rightContainer);
        [leftContainer, rightContainer].forEach((el) => el.classList.remove('is-loading'));
        balanceNotebookPages();
        [leftContainer, rightContainer].forEach((container) => {
          container.querySelectorAll('img').forEach((img) => {
            if (!img.complete) {
              img.addEventListener(
                'load',
                () => {
                  if (token === renderToken) balanceNotebookPages();
                },
                { once: true }
              );
            }
          });
        });
        if (!reduceMotion) applyReveal([leftContainer, rightContainer], isFirst ? 0.6 : 0.05);
      },
      isFirst ? 0 : 250
    );
  }

  if (viewer) {
    viewer.addEventListener('click', (e) => {
      if (e.target === viewer) closeViewer();
    });
  }
  if (viewerImageBox) viewerImageBox.addEventListener('click', closeViewer);
  if (viewerCloseBtn) viewerCloseBtn.addEventListener('click', closeViewer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeViewer();
  });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(balanceNotebookPages, 150);
  });

  const weekLabel = document.querySelector('#weekLabel');
  const weekDropdown = document.querySelector('#weekDropdown');
  const prevBtn = document.querySelector('.week-prev');
  const nextBtn = document.querySelector('.week-next');
  if (!weekLabel || !weekDropdown || !prevBtn || !nextBtn) return;

  const excludedWeeks = [8, 16];
  const availableWeeks = Array.from({ length: totalWeeks }, (_, idx) => idx + 1).filter(
    (w) => !excludedWeeks.includes(w)
  );
  if (!availableWeeks.includes(currentWeek)) currentWeek = availableWeeks[0];

  availableWeeks.forEach((week) => {
    const option = document.createElement('div');
    option.className = 'week-option';
    option.textContent = 'Semana ' + String(week).padStart(2, '0');
    option.dataset.week = week;
    weekDropdown.appendChild(option);
  });

  function renderWeek() {
    const idx = availableWeeks.indexOf(currentWeek);
    weekLabel.textContent = 'Semana ' + String(currentWeek).padStart(2, '0');
    prevBtn.disabled = idx <= 0;
    nextBtn.disabled = idx === -1 || idx >= availableWeeks.length - 1;
    weekDropdown.querySelectorAll('.week-option').forEach((opt) => {
      opt.classList.toggle('selected', Number(opt.dataset.week) === currentWeek);
    });
    renderNotebookWeek(currentWeek);
  }

  prevBtn.addEventListener('click', () => {
    const idx = availableWeeks.indexOf(currentWeek);
    if (idx > 0) {
      currentWeek = availableWeeks[idx - 1];
      renderWeek();
    }
  });
  nextBtn.addEventListener('click', () => {
    const idx = availableWeeks.indexOf(currentWeek);
    if (idx !== -1 && idx < availableWeeks.length - 1) {
      currentWeek = availableWeeks[idx + 1];
      renderWeek();
    }
  });
  weekLabel.addEventListener('click', (e) => {
    e.stopPropagation();
    weekDropdown.classList.toggle('active');
  });
  weekDropdown.addEventListener('click', (e) => {
    const option = e.target.closest('.week-option');
    if (!option) return;
    currentWeek = Number(option.dataset.week);
    weekDropdown.classList.remove('active');
    renderWeek();
  });
  document.addEventListener('click', () => weekDropdown.classList.remove('active'));

  renderWeek();
})();