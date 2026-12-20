// A small switch that shows a page's cards either as cards or as a list.
// It adds or removes the "as-list" class on the container and remembers the
// choice in the browser, one choice per page.

const VIEWS = [
  ['cards', 'fa-table-cells-large', 'Card view'],
  ['list', 'fa-list', 'List view'],
];

function savedView(key) {
  try {
    return localStorage.getItem(key) === 'list' ? 'list' : 'cards';
  } catch {
    return 'cards'; // storage can be blocked, so fall back to cards
  }
}

export function addViewToggle(container, key) {
  const bar = document.createElement('div');
  bar.className = 'view-toggle';
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-label', 'Choose layout');

  // One button per view
  const buttons = VIEWS.map(([view, iconName, label]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'view-btn';
    button.title = label;
    button.setAttribute('aria-label', label);

    const icon = document.createElement('i');
    icon.className = `fa-solid ${iconName}`;
    icon.setAttribute('aria-hidden', 'true');
    button.append(icon);

    button.onclick = () => show(view);
    return [view, button];
  });
  bar.append(...buttons.map(([, button]) => button));

  function show(view) {
    container.classList.toggle('as-list', view === 'list');
    buttons.forEach(([name, button]) => {
      button.classList.toggle('on', name === view); // the active one is filled in
      button.setAttribute('aria-pressed', String(name === view));
    });
    try {
      localStorage.setItem(key, view);
    } catch {
      // not remembered this time, which is fine
    }
  }

  container.before(bar);
  show(savedView(key));
}