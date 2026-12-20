// Adds a show / hide button to a password field.
// The input is wrapped so the eye icon can sit inside the box on the right.

export function addPasswordToggle(input) {
  const wrap = document.createElement('div');
  wrap.className = 'password-field';
  input.replaceWith(wrap);
  wrap.append(input);

  const button = document.createElement('button');
  button.type = 'button'; // so it never submits the form
  button.className = 'toggle-pass';
  button.setAttribute('aria-label', 'Show password');
  button.setAttribute('aria-pressed', 'false');

  const icon = document.createElement('i');
  icon.className = 'fa-solid fa-eye';
  icon.setAttribute('aria-hidden', 'true');
  button.append(icon);

  button.addEventListener('click', () => {
    const showing = input.type === 'password'; // are we about to reveal it?
    input.type = showing ? 'text' : 'password';
    icon.className = showing ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
    button.setAttribute('aria-label', showing ? 'Hide password' : 'Show password');
    button.setAttribute('aria-pressed', String(showing));
    input.focus();
  });

  wrap.append(button);
}