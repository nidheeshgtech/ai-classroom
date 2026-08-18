/**
 * Generic, declarative interaction behaviors shared across pages. Nothing
 * here is page-specific — each page's HTML opts in via data-attributes, so a
 * future SwiftUI port only needs to look at *state* (selected/unselected,
 * active tab, slider value), not at how a particular page wired its JS.
 */

// -----------------------------------------------------------------------------
// CHIP / SEGMENTED GROUPS
// <div data-chip-group data-chip-mode="single|multi" data-chip-style="solid|outline">
//   <button data-chip aria-pressed="true|false">Label</button>
// </div>
// -----------------------------------------------------------------------------
function initChipGroups(root = document) {
  root.querySelectorAll('[data-chip-group]').forEach((group) => {
    const mode = group.dataset.chipMode || 'single';
    const style = group.dataset.chipStyle || 'solid';
    const selectedClass = style === 'outline' ? 'chip--selected-outline' : 'chip--selected-solid';

    group.querySelectorAll('[data-chip]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const willSelect = chip.getAttribute('aria-pressed') !== 'true';

        if (mode === 'single') {
          group.querySelectorAll('[data-chip]').forEach((other) => {
            other.setAttribute('aria-pressed', 'false');
            other.classList.remove(selectedClass, 'chip--selected-solid', 'chip--selected-outline');
          });
        }

        chip.setAttribute('aria-pressed', mode === 'single' ? 'true' : String(willSelect));
        chip.classList.toggle(selectedClass, mode === 'single' ? true : willSelect);

        group.dispatchEvent(new CustomEvent('chipchange', { detail: { chip, mode } }));
      });
    });
  });
}

// -----------------------------------------------------------------------------
// SEGMENTED TOGGLE (Format: Lecture / Activity) — visually distinct from
// chips (filled-blue vs outline) but the same single-select behavior.
// <div data-segmented>
//   <button data-segment aria-pressed="true">Lecture</button>
// </div>
// -----------------------------------------------------------------------------
function initSegmented(root = document) {
  root.querySelectorAll('[data-segmented]').forEach((group) => {
    group.querySelectorAll('[data-segment]').forEach((btn) => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('[data-segment]').forEach((other) => {
          other.setAttribute('aria-pressed', 'false');
          other.classList.remove('btn--segmented-selected');
          other.classList.add('btn--secondary');
        });
        btn.setAttribute('aria-pressed', 'true');
        btn.classList.remove('btn--secondary');
        btn.classList.add('btn--segmented-selected');
      });
    });
  });
}

// -----------------------------------------------------------------------------
// TABS
// <div data-tabs>
//   <button data-tab data-tab-target="outline" aria-selected="true">Outline</button>
//   ...
// </div>
// <div data-tab-panel="outline">...</div>
// -----------------------------------------------------------------------------
function initTabs(root = document) {
  root.querySelectorAll('[data-tabs]').forEach((group) => {
    const tabs = [...group.querySelectorAll('[data-tab]')];
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tabTarget;
        tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));

        document.querySelectorAll(`[data-tab-panel]`).forEach((panel) => {
          const belongsToGroup = tabs.some((t) => t.dataset.tabTarget === panel.dataset.tabPanel);
          if (belongsToGroup) {
            panel.hidden = panel.dataset.tabPanel !== target;
          }
        });
      });
    });
  });
}

// -----------------------------------------------------------------------------
// LIVE SLIDER OUTPUT
// Numeric readout: <input type="range" data-slider data-slider-output="#duration-value" data-slider-suffix="m">
// Labeled readout (e.g. "Low/Balanced/High"): add data-slider-labels="Low,Balanced,High"
// — the value's position within [min,max] picks the nearest third.
// -----------------------------------------------------------------------------
function initSliders(root = document) {
  root.querySelectorAll('[data-slider]').forEach((slider) => {
    const outputSelector = slider.dataset.sliderOutput;
    const suffix = slider.dataset.sliderSuffix || '';
    const labels = slider.dataset.sliderLabels
      ? slider.dataset.sliderLabels.split(',').map((s) => s.trim())
      : null;
    const output = outputSelector ? document.querySelector(outputSelector) : null;

    const update = () => {
      if (!output) return;
      if (labels && labels.length) {
        const min = Number(slider.min) || 0;
        const max = Number(slider.max) || 100;
        const pct = (Number(slider.value) - min) / (max - min || 1);
        const idx = Math.min(labels.length - 1, Math.floor(pct * labels.length));
        output.textContent = labels[idx];
      } else {
        output.textContent = `${slider.value}${suffix}`;
      }
    };

    slider.addEventListener('input', update);
    update();
  });
}

// -----------------------------------------------------------------------------
// NOTIFICATIONS — mark a single card read, or mark every unread card in a
// section read at once.
// <button data-mark-read>Review Changes</button>                (inside .notif-card)
// <button data-mark-all-read>Mark all as read</button>          (inside .notif-section)
// -----------------------------------------------------------------------------
function initNotifications(root = document) {
  root.querySelectorAll('[data-mark-read]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.notif-card');
      if (card) {
        card.classList.remove('notif-card--unread');
        card.classList.add('notif-card--read');
      }
      const label = btn.querySelector('.btn__label');
      if (label) label.textContent = 'Reviewed';
      btn.disabled = true;
      btn.setAttribute('aria-disabled', 'true');
    });
  });

  root.querySelectorAll('[data-mark-all-read]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const section = btn.closest('.notif-section');
      if (!section) return;
      section.querySelectorAll('.notif-card--unread').forEach((card) => {
        card.classList.remove('notif-card--unread');
        card.classList.add('notif-card--read');
        const action = card.querySelector('[data-mark-read]');
        if (action) {
          const label = action.querySelector('.btn__label');
          if (label) label.textContent = 'Reviewed';
          action.disabled = true;
          action.setAttribute('aria-disabled', 'true');
        }
      });
    });
  });
}

export function initInteractions(root = document) {
  initChipGroups(root);
  initSegmented(root);
  initTabs(root);
  initSliders(root);
  initNotifications(root);
}
