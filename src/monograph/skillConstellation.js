// =====================================================================
// Phase 3: Interactive Skill Constellation (SVG + HTML)
// Monochrome editorial node map · Clickable verified project links
// Opens the existing Case-Study Drawer cleanly via custom event
// =====================================================================

import { WORKS } from './data.js';
import { SKILL_CONSTELLATION } from './skillConstellationData.js';

export function initInteractiveSkillConstellation() {
  const stage = document.getElementById('constellationStage');
  const linesSvg = document.getElementById('constellationLines');
  const panel = document.getElementById('skillPanel');
  if (!stage || !linesSvg || !panel) return;

  let selectedId = null;

  // Build unique undirected edges
  const edges = [];
  const seen = new Set();
  SKILL_CONSTELLATION.forEach((node) => {
    node.connections.forEach((targetId) => {
      const key = [node.id, targetId].sort().join('--');
      if (!seen.has(key)) {
        seen.add(key);
        const target = SKILL_CONSTELLATION.find((n) => n.id === targetId);
        if (target) edges.push({ a: node, b: target });
      }
    });
  });

  function render() {
    const selected = selectedId
      ? SKILL_CONSTELLATION.find((n) => n.id === selectedId) || null
      : null;

    // Render SVG connecting hairlines
    linesSvg.innerHTML = edges
      .map((e) => {
        const isLinked = selected
          ? e.a.id === selected.id || e.b.id === selected.id
          : false;
        const cls = selected
          ? isLinked
            ? 'is-linked'
            : 'is-dimmed'
          : '';
        return `<line x1="${e.a.x}%" y1="${e.a.y}%" x2="${e.b.x}%" y2="${e.b.y}%" class="${cls}" />`;
      })
      .join('');

    // Render accessible HTML node buttons
    stage.querySelectorAll('.skill-node-btn').forEach((el) => el.remove());
    SKILL_CONSTELLATION.forEach((node) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isSelected = selected?.id === node.id;
      const isLinked = selected ? selected.connections.includes(node.id) : false;
      const isDimmed = selected && !isSelected && !isLinked;

      btn.className = [
        'skill-node-btn mono',
        isSelected ? 'is-selected' : '',
        isLinked ? 'is-linked' : '',
        isDimmed ? 'is-dimmed' : '',
      ]
        .filter(Boolean)
        .join(' ');
      btn.style.left = `${node.x}%`;
      btn.style.top = `${node.y}%`;
      btn.textContent = node.label;
      btn.setAttribute('aria-pressed', String(Boolean(isSelected)));
      btn.setAttribute('title', `${node.category} — ${node.label}`);

      btn.addEventListener('click', () => {
        selectedId = selectedId === node.id ? null : node.id;
        render();
      });
      stage.appendChild(btn);
    });

    // Render detail panel
    if (!selected) {
      panel.innerHTML = `
        <div>
          <p class="mono chapter-label" style="margin-bottom:0.5rem;">CONSTELLATION INDEX</p>
          <h3>Select a skill node</h3>
          <p>Explore how ${SKILL_CONSTELLATION.length} verified skills connect across my shipped projects. Click any node to highlight relationships and jump directly into its case studies.</p>
        </div>
        <div class="skill-meta-block">
          <h4 class="mono">CATEGORIES</h4>
          <ul class="skill-chips mono">
            <li>Programming</li>
            <li>Frontend</li>
            <li>Backend</li>
            <li>AI &amp; ML</li>
            <li>Other</li>
          </ul>
        </div>
      `;
      return;
    }

    const linkedProjects = selected.projects
      .map((pid) => WORKS.find((w) => w.id === pid))
      .filter(Boolean);

    const projectLinksHtml = linkedProjects.length
      ? linkedProjects
          .map(
            (p) => `
              <li>
                <button type="button" class="skill-project-btn mono" data-open-case="${p.id}">
                  ${p.index} · ${p.title} →
                </button>
              </li>
            `
          )
          .join('')
      : '<li class="skill-empty mono">Verified via coursework &amp; certifications</li>';

    panel.innerHTML = `
      <div>
        <div class="skill-panel-top">
          <p class="mono chapter-label" style="margin:0;">${selected.category.toUpperCase()}</p>
          <button type="button" class="nav-tool-btn mono" id="skillResetBtn">Clear selection</button>
        </div>
        <h3 style="margin-top:0.55rem;">${selected.label}</h3>
        <p>${selected.description}</p>
      </div>
      <div class="skill-meta-block">
        <h4 class="mono">VERIFIED PROJECTS</h4>
        <ul class="skill-project-list">${projectLinksHtml}</ul>
      </div>
    `;

    panel.querySelector('#skillResetBtn')?.addEventListener('click', () => {
      selectedId = null;
      render();
    });

    panel.querySelectorAll('[data-open-case]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-open-case');
        window.dispatchEvent(new CustomEvent('open-case-study', { detail: { id } }));
      });
    });
  }

  stage.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && selectedId !== null) {
      selectedId = null;
      render();
    }
  });

  render();
}
