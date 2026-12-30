// A small stand-in for the list in the post: "before" behaves as it did, "after" as the fix does.
(() => {
  const root = document.querySelector('[data-kb-demo]');
  if (!root) return;
  const $ = (name) => root.querySelector('[data-' + name + ']');
  const panel = $('panel'), rows = $('rows'), bar = $('bar'), where = $('where');
  const open = $('open'), add = $('add');
  const coach = $('coach');
  let fixed = false;
  let said = 'start';
  const ENGLISH = {"focus": "Focus is on:", "nothing": "nothing", "start": "Start with task 1. Use the keyboard.", "escOk": "Esc closed the panel, and the focus is back on “Paste or import”.", "escNo": "Nothing happened. The panel ignores Esc, so you have to Tab to Close.", "closeOk": "The focus is back on “Paste or import”: you carry on from where you were.", "closeNo": "The panel closed and took the focus with it. Which control are you on now? None.", "addOk": "The new row has the focus: just type the name.", "addNo": "A new row appeared, but you are still on the button. Now go and find it.", "cancelOk": "Cancelled. The focus is on “Add row”.", "cancelNo": "Cancelled, and the focus is gone again.", "modeAfter": "Now the version that gets it right. Do the same three tasks.", "modeBefore": "The version that gets it wrong. Start with task 1."};
  const text = (key) => {
    const pack = window.POST_TEXT && window.POST_TEXT[document.querySelector('main').lang];
    return (pack && pack.demo[key]) || ENGLISH[key];
  };
  const tell = (task, key) => {
    said = key;
    coach.textContent = text(key);
    if (task) root.querySelector('[data-task="' + task + '"]').classList.add('done');
  };

  const report = () => {
    const el = document.activeElement;
    const inside = el && root.contains(el);
    where.textContent = text('focus') + ' ' + (inside ? el.getAttribute('aria-label') || el.textContent.trim() : text('nothing'));
    where.classList.toggle('lost', !inside);
  };
  const later = () => setTimeout(report, 0);
  const drop = () => { document.activeElement.blur(); later(); };

  const close = () => {
    panel.hidden = true;
    if (fixed) {
      open.focus();
      tell('', 'closeOk');
    } else {
      drop();
      tell('', 'closeNo');
    }
    later();
  };
  const reset = () => {
    panel.hidden = true;
    bar.hidden = true;
    rows.querySelectorAll('[data-new]').forEach((row) => row.remove());
  };

  root.querySelectorAll('[data-mode]').forEach((button) => button.addEventListener('click', () => {
    fixed = button.dataset.mode === 'after';
    root.querySelectorAll('[data-mode]').forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
    reset();
    root.querySelectorAll('.done').forEach((task) => task.classList.remove('done'));
    tell('', fixed ? 'modeAfter' : 'modeBefore');
    later();
  }));
  open.addEventListener('click', () => { panel.hidden = false; $('paste').focus(); });
  $('close').addEventListener('click', () => { close(); tell('close', said); });
  panel.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (fixed) {
      event.preventDefault();
      event.stopPropagation();
      close();
      tell('esc', 'escOk');
    } else {
      tell('esc', 'escNo');
    }
  });
  add.addEventListener('click', () => {
    const row = document.createElement('li');
    row.dataset.new = '';
    const input = document.createElement('input');
    input.setAttribute('aria-label', 'New contact name');
    input.placeholder = 'New contact';
    row.append(input);
    rows.prepend(row);
    bar.hidden = false;
    bar.querySelector('span').textContent = rows.querySelectorAll('[data-new]').length + ' added';
    if (fixed) input.focus();
    tell('add', fixed ? 'addOk' : 'addNo');
    later();
  });
  $('cancel').addEventListener('click', () => {
    reset();
    if (fixed) add.focus(); else drop();
    tell('', fixed ? 'cancelOk' : 'cancelNo');
    later();
  });
  document.addEventListener('postlang', () => { coach.textContent = text(said); report(); });
  root.addEventListener('focusin', report);
  root.addEventListener('focusout', later);
})();
