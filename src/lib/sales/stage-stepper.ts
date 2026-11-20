/** Toggle stage panels from the StageStepper buttons (services-pages REQ-025). */
export const bindStageStepper = (root: Element): void => {
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-stage-button]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[data-stage-panel]')];

  const show = (active: HTMLButtonElement): void => {
    const controls = active.getAttribute('aria-controls');
    for (const button of buttons) {
      button.setAttribute('aria-expanded', button === active ? 'true' : 'false');
    }
    for (const panel of panels) {
      panel.hidden = panel.id !== controls;
    }
  };

  for (const button of buttons) {
    button.addEventListener('click', () => {
      show(button);
    });
  }
};
