/* ==========================================================================
   PROJECTS MODULE — Categorized Renderer (WEBSITE / PACKAGE / PROJECT)
   Merender daftar arsip yang dikelompokkan berdasarkan kategori dengan
   pemisah editorial modern. Setiap kartu mendukung 2 link independen:
   - Jika `websiteUrl` & `githubUrl` ada: badan → Website, bar bawah → GitHub
   - Jika hanya `githubUrl`: badan & bar bawah → GitHub
   - Jika hanya `websiteUrl`: badan & bar bawah → Website (ikon globe)
   ========================================================================== */

(function initProjectsRenderer(global) {
  'use strict';

  const Mixudev = global.Mixudev;
  const { createElement, sanitizeUrl, formatDisplayUrl, getIcon } = Mixudev.core;
  Mixudev.modules.projects = Mixudev.modules.projects || {};

  let hasRenderedOnce = false;

  function formatCount(num) {
    return String(num).padStart(2, '0');
  }

  function buildLinkAttrs(safeUrl, label, title) {
    const isExternal =
      safeUrl.startsWith('http://') || safeUrl.startsWith('https://');
    const attrs = {
      href: safeUrl,
      'aria-label': label,
      title,
    };

    if (isExternal) {
      attrs.target = '_blank';
      attrs.rel = 'noopener noreferrer';
    }

    return attrs;
  }

  /**
   * Zone 1: Badan kartu.
   * Membuka website bila ada; jika repo-only, membuka GitHub agar kartu tetap responsif.
   */
  function createSiteZone(project) {
    const safeWebsite = sanitizeUrl(project.websiteUrl);
    const safeGithub = sanitizeUrl(project.githubUrl);
    const hasWebsite = safeWebsite !== '#';
    const hasGithub = safeGithub !== '#';

    const targetUrl = hasWebsite ? safeWebsite : hasGithub ? safeGithub : '#';
    const isWebsiteTarget = hasWebsite;

    const siteEl =
      targetUrl !== '#'
        ? createElement('a', {
            className: 'project-card__site',
            attrs: buildLinkAttrs(
              targetUrl,
              isWebsiteTarget
                ? `Kunjungi website ${project.title}`
                : `Buka repository ${project.title}`,
              isWebsiteTarget
                ? `Kunjungi website: ${project.websiteUrl}`
                : `Buka repository GitHub: ${project.githubUrl}`
            ),
          })
        : createElement('div', {
            className: 'project-card__site project-card__site--static',
          });

    const head = createElement('div', { className: 'project-card__head' });
    head.appendChild(
      createElement('h3', {
        className: 'project-card__title',
        text: project.title,
      })
    );

    if (targetUrl !== '#') {
      const extBox = createElement('span', {
        className: 'project-card__ext',
        attrs: { 'aria-hidden': 'true' },
      });
      extBox.innerHTML = getIcon('externalLink');
      head.appendChild(extBox);
    }

    const description = createElement('p', {
      className: 'project-card__description',
      text: project.description,
    });

    siteEl.appendChild(head);
    siteEl.appendChild(description);

    return siteEl;
  }

  /**
   * Zone 2: Bar footer bawah.
   * Prioritaskan tautan GitHub jika tersedia; jika hanya website (tanpa repo),
   * tampilkan domain website dengan ikon globe agar tetap rapi dan fungsional.
   */
  function createFooterBar(project) {
    const safeGithub = sanitizeUrl(project.githubUrl);
    const safeWebsite = sanitizeUrl(project.websiteUrl);
    const hasGithub = safeGithub !== '#';
    const hasWebsite = safeWebsite !== '#';

    const barUrl = hasGithub ? safeGithub : hasWebsite ? safeWebsite : '#';
    const iconName = hasGithub ? 'github' : 'globe';
    const labelText = hasGithub
      ? formatDisplayUrl(project.githubUrl, project.displayRepo)
      : hasWebsite
        ? formatDisplayUrl(project.websiteUrl, project.displayRepo)
        : 'Tautan tidak tersedia';

    const barEl =
      barUrl !== '#'
        ? createElement('a', {
            className: 'project-card__repo',
            attrs: buildLinkAttrs(
              barUrl,
              hasGithub
                ? `Lihat repository GitHub ${project.title}`
                : `Kunjungi website ${project.title}`,
              hasGithub
                ? `Buka repo GitHub: ${project.githubUrl}`
                : `Kunjungi website: ${project.websiteUrl}`
            ),
          })
        : createElement('div', {
            className: 'project-card__repo project-card__repo--static',
          });

    const icon = createElement('span', {
      className: 'project-card__repo-icon',
      attrs: { 'aria-hidden': 'true' },
    });
    icon.innerHTML = getIcon(iconName);

    const text = createElement('span', {
      className: 'project-card__repo-text',
      text: labelText,
    });

    barEl.appendChild(icon);
    barEl.appendChild(text);

    if (barUrl !== '#') {
      const arrow = createElement('span', {
        className: 'project-card__repo-arrow',
        attrs: { 'aria-hidden': 'true' },
      });
      arrow.innerHTML = getIcon('externalLink');
      barEl.appendChild(arrow);
    }

    return barEl;
  }

  function createProjectCard(project, index, animate) {
    const card = createElement('article', {
      className: animate
        ? 'project-card project-card--animated'
        : 'project-card',
      attrs: { 'data-project-id': project.id },
    });

    if (animate) {
      card.style.animationDelay = `${Math.min(index * 40, 360)}ms`;
    }

    card.appendChild(createSiteZone(project));
    card.appendChild(createFooterBar(project));

    return card;
  }

  /**
   * Bangun pemisah kategori modern:
   * [▮] NAMA KATEGORI  ────────────────────────  [03]
   */
  function createSectionDivider(category, count) {
    const header = createElement('header', { className: 'section-divider' });

    const titleWrap = createElement('div', { className: 'section-divider__title-wrap' });
    titleWrap.appendChild(
      createElement('span', {
        className: 'section-divider__marker',
        attrs: { 'aria-hidden': 'true' },
      })
    );
    titleWrap.appendChild(
      createElement('h2', {
        className: 'section-divider__title',
        text: category.label,
        attrs: { id: `section-title-${category.id}` },
      })
    );

    const line = createElement('span', {
      className: 'section-divider__line',
      attrs: { 'aria-hidden': 'true' },
    });

    const badge = createElement('span', {
      className: 'section-divider__count',
      text: `${formatCount(count)} ITEM`,
    });

    header.appendChild(titleWrap);
    header.appendChild(line);
    header.appendChild(badge);

    return header;
  }

  function createEmptyState() {
    const empty = createElement('div', {
      className: 'projects-empty',
      attrs: { role: 'status' },
    });

    empty.appendChild(
      createElement('p', {
        className: 'projects-empty__title',
        text: 'Belum ada item yang ditampilkan',
      })
    );

    const hint = createElement('p', { className: 'projects-empty__hint' });
    hint.append('Tambahkan data baru di file ');
    hint.appendChild(
      createElement('code', {
        text: 'src/js/modules/projects/projects.data.js',
      })
    );
    hint.append(' lalu muat ulang halaman.');

    empty.appendChild(hint);
    return empty;
  }

  function updateProjectCount(count) {
    const counterEl = document.getElementById('project-count');
    if (!counterEl) return;
    counterEl.textContent = `${formatCount(count)} ARSIP`;
  }

  /**
   * Kelompokkan daftar project mengikuti urutan `categories`.
   * Item dengan kategori baru yang belum terdaftar tetap ditampilkan rapi di akhir.
   */
  function groupByCategory(list) {
    const configured = Array.isArray(Mixudev.modules.projects.categories)
      ? Mixudev.modules.projects.categories
      : [];

    const groups = [];
    const seenIds = new Set();

    configured.forEach((cat) => {
      seenIds.add(cat.id);
      const items = list.filter((p) => (p.category || 'project') === cat.id);
      if (items.length > 0) {
        groups.push({ category: cat, items });
      }
    });

    const extraMap = new Map();
    list.forEach((p) => {
      const catId = p.category || 'project';
      if (!seenIds.has(catId)) {
        if (!extraMap.has(catId)) {
          extraMap.set(catId, []);
        }
        extraMap.get(catId).push(p);
      }
    });

    extraMap.forEach((items, catId) => {
      groups.push({
        category: { id: catId, label: catId },
        items,
      });
    });

    return groups;
  }

  Mixudev.modules.projects.render = function renderProjects(
    projects,
    containerId = 'projects-grid'
  ) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const list = Array.isArray(projects) ? projects : [];
    const fragment = document.createDocumentFragment();
    const shouldAnimate = !hasRenderedOnce;

    if (list.length === 0) {
      fragment.appendChild(createEmptyState());
    } else {
      const groups = groupByCategory(list);
      let globalIndex = 0;

      groups.forEach(({ category, items }) => {
        const section = createElement('section', {
          className: 'archive-section',
          attrs: {
            id: `section-${category.id}`,
            'aria-labelledby': `section-title-${category.id}`,
          },
        });

        section.appendChild(createSectionDivider(category, items.length));

        const grid = createElement('div', { className: 'projects-grid' });
        items.forEach((project) => {
          grid.appendChild(
            createProjectCard(project, globalIndex++, shouldAnimate)
          );
        });

        section.appendChild(grid);
        fragment.appendChild(section);
      });
    }

    container.replaceChildren(fragment);
    updateProjectCount(list.length);
    hasRenderedOnce = true;
  };
})(window);
