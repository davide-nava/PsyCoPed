/** Shared safe DOM helpers for client-side form scripts (no innerHTML). */

export function makeEl<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  text = '',
  className = '',
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  return el;
}

export function makeLink(href: string, text: string, className = ''): HTMLAnchorElement {
  const a = makeEl('a', text, className);
  a.href = href;
  return a;
}

export function clearFormErrors(form: HTMLFormElement): void {
  form.querySelectorAll<HTMLElement>('.field-error').forEach((el) => {
    el.hidden = true;
    el.textContent = '';
  });
  form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
}

export function applyFieldErrors(
  form: HTMLFormElement,
  errors: Record<string, string | undefined>,
  idMap: Record<string, string>,
): string[] {
  const keys = Object.keys(errors).filter((k) => Boolean(errors[k]));
  for (const k of keys) {
    const err = document.getElementById(`${idMap[k]}-err`);
    if (err) {
      err.textContent = errors[k]!;
      err.hidden = false;
    }
    form.querySelector(`[name="${k}"]`)?.setAttribute('aria-invalid', 'true');
  }
  return keys;
}

export function createCopyButton(
  label: string,
  copiedText: string,
  textToCopy: string,
  statusClass = 'text-sm',
  onFallback?: () => void,
): { button: HTMLButtonElement; status: HTMLSpanElement } {
  const button = makeEl('button', label, 'btn btn-secondary');
  button.type = 'button';
  const status = makeEl('span', '', statusClass);
  status.setAttribute('role', 'status');
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      status.textContent = copiedText;
    } catch {
      onFallback?.();
    }
  });
  return { button, status };
}

export function appendContactLink(list: HTMLUListElement, label: string, anchor: HTMLAnchorElement): void {
  const li = makeEl('li', `${label}: `);
  li.append(anchor);
  list.append(li);
}
