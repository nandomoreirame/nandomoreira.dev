// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { bindStageStepper } from '../../src/lib/sales/stage-stepper';

const mount = (): Element => {
  const buttons = [0, 1, 2]
    .map(i => `<button type="button" data-stage-button aria-expanded="${i === 0}" aria-controls="p${i}">S${i}</button>`)
    .join('');
  const panels = [0, 1, 2].map(i => `<div id="p${i}" data-stage-panel ${i ? 'hidden' : ''}>P${i}</div>`).join('');
  document.body.innerHTML = `<div data-stage-stepper>${buttons}${panels}</div>`;
  const root = document.querySelector('[data-stage-stepper]')!;
  bindStageStepper(root);
  return root;
};

describe('stage stepper', () => {
  it('shows one panel and sets aria-expanded on activation', () => {
    const root = mount();
    const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-stage-button]')];
    const panels = [...root.querySelectorAll<HTMLElement>('[data-stage-panel]')];
    buttons[2].click();
    expect(buttons.map(button => button.getAttribute('aria-expanded'))).toEqual(['false', 'false', 'true']);
    expect(panels.map(panel => panel.hidden)).toEqual([true, true, false]);
    buttons[2].click();
    expect(panels[2].hidden).toBe(false);
    buttons[0].click();
    expect(panels.map(panel => panel.hidden)).toEqual([false, true, true]);
  });
});
