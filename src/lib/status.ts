// Footer status line: "all systems online", or the names of the outside services that failed to load.
const down = new Set<string>();

export function report(system: string, ok: boolean) {
  if (ok) down.delete(system);
  else down.add(system);
  const el = document.querySelector<HTMLElement>('[data-status]');
  if (!el) return;
  el.textContent = down.size ? `${[...down].join(', ')} offline` : 'all systems online';
  el.classList.toggle('down', down.size > 0);
}
