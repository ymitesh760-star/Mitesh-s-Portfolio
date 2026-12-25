// =====================================================================
// Phase 5: Living Build Journal UI Renderer
// Filterable monochrome index · Expandable entries · Chronological timeline
// =====================================================================

import { JOURNAL_FILTERS, JOURNAL_ENTRIES, JOURNAL_TIMELINE } from './buildJournalData.js';

export function initLivingBuildJournal() {
  const filtersEl = document.getElementById('journalFilters');
  const listEl = document.getElementById('buildJournalList');
  const timelineEl = document.getElementById('journalTimeline');
  if (!listEl) return;

  let activeFilter = 'all';
  const expandedIds = new Set();

  function renderFilters() {
    if (!filtersEl) return;
    filtersEl.innerHTML = JOURNAL_FILTERS.map(
      (f) => `
        <button
          type="button"
          class="journal-filter mono ${f.id === activeFilter ? 'is-active' : ''}"
          data-filter="${f.id}"
          aria-pressed="${f.id === activeFilter}"
        >
          ${f.label}
        </button>
      `
    ).join('');
  }

  function renderEntries() {
    const visible =
      activeFilter === 'all'
        ? JOURNAL_ENTRIES
        : JOURNAL_ENTRIES.filter((entry) => entry.filter === activeFilter);

    listEl.innerHTML = visible
      .map((entry) => {
        const isOpen = expandedIds.has(entry.id);
        const panelId = `journal-panel-${entry.id}`;
        const linksHtml = [
          entry.liveUrl
            ? `<a href="${entry.liveUrl}" target="_blank" rel="noopener noreferrer" class="journal-ext-link mono">${entry.liveLabel || 'Live ↗'}</a>`
            : '',
          entry.githubUrl
            ? `<a href="${entry.githubUrl}" target="_blank" rel="noopener noreferrer" class="journal-ext-link mono">GitHub ↗</a>`
            : '',
        ]
          .filter(Boolean)
          .join('');

        return `
          <li class="journal-item">
            <button
              type="button"
              class="journal-toggle"
              data-entry="${entry.id}"
              aria-expanded="${isOpen}"
              aria-controls="${panelId}"
            >
              <span class="journal-group mono">${entry.group}</span>
              <span class="journal-title-wrap">
                <span class="journal-title">${entry.title}</span>
                <span class="journal-summary">${entry.summary}</span>
              </span>
              <span class="journal-right mono">
                <span class="journal-status">${entry.status}</span>
                <span class="journal-arrow" aria-hidden="true">${isOpen ? '−' : '+'}</span>
              </span>
            </button>
            <div id="${panelId}" class="journal-detail" ${isOpen ? '' : 'hidden'}>
              <p class="journal-notes">${entry.notes}</p>
              <div class="journal-detail-meta">
                <ul class="skill-chips mono">
                  ${entry.stack.map((s) => `<li>${s}</li>`).join('')}
                </ul>
                <div class="journal-links">
                  <span class="mono journal-updated">UPDATED · ${entry.updated}</span>
                  ${linksHtml}
                </div>
              </div>
            </div>
          </li>
        `;
      })
      .join('');
  }

  function renderTimeline() {
    if (!timelineEl) return;
    timelineEl.innerHTML = JOURNAL_TIMELINE.map(
      (item) => `
        <li class="tl-row">
          <span class="tl-date mono">${item.date}</span>
          <div class="tl-content">
            <div class="tl-head">
              <h4 class="tl-title">${item.activity}</h4>
              <span class="tl-status mono">${item.status}</span>
            </div>
            <p class="tl-area mono">${item.area}</p>
            <p class="tl-desc">${item.description}</p>
          </div>
        </li>
      `
    ).join('');
  }

  filtersEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    activeFilter = btn.getAttribute('data-filter');
    renderFilters();
    renderEntries();
  });

  listEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-entry]');
    if (!btn) return;
    const id = btn.getAttribute('data-entry');
    if (expandedIds.has(id)) expandedIds.delete(id);
    else expandedIds.add(id);
    renderEntries();
  });

  renderFilters();
  renderEntries();
  renderTimeline();
}
