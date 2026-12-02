let amsIndex = 0;
let keyboardTarget = null;
let keyboardShift = false;

const rememberLabel = document.createElement('label');
rememberLabel.className = 'remember-option';
rememberLabel.innerHTML = '<input id="remember-session" type="checkbox"><span>Remember this session on this device<br><small>Stores your cloud token unencrypted, accessible to this OS user.</small></span>';
document.querySelector('.privacy-note').replaceWith(rememberLabel);

function showPage(name) {
  document.querySelectorAll('.page').forEach(page => {
    const active = page.id === `page-${name}`;
    page.hidden = !active;
    page.classList.toggle('active', active);
  });
  document.querySelectorAll('.nav-button').forEach(button => {
    const active = button.dataset.page === name;
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  if (name === 'filament') showAms();
}
function showAms() {
  const units = [...document.querySelectorAll('#ams-units .ams-unit')];
  amsIndex = Math.max(0, Math.min(amsIndex, units.length - 1));
  units.forEach((unit, index) => unit.classList.toggle('active-unit', index === amsIndex));
  document.getElementById('ams-position').textContent = units.length ? `${amsIndex + 1} / ${units.length}` : '0 / 0';
  document.getElementById('ams-prev').disabled = amsIndex <= 0;
  document.getElementById('ams-next').disabled = amsIndex >= units.length - 1;
}
document.querySelectorAll('.nav-button').forEach(button => button.addEventListener('click', () => showPage(button.dataset.page)));
document.getElementById('next-printer').addEventListener('click', () => {
  const selector = document.getElementById('quick-printer-select');
  selector.selectedIndex = (selector.selectedIndex + 1) % selector.options.length;
  selector.dispatchEvent(new Event('change', { bubbles: true }));
});
document.getElementById('ams-prev').addEventListener('click', () => { amsIndex--; showAms(); });
document.getElementById('ams-next').addEventListener('click', () => { amsIndex++; showAms(); });
const amsUnits = document.getElementById('ams-units');
let amsSwipe = null;
amsUnits.addEventListener('pointerdown', event => {
  if (!document.getElementById('page-filament').classList.contains('active')) return;
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  amsSwipe = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY };
});
amsUnits.addEventListener('pointerup', event => {
  if (!amsSwipe || event.pointerId !== amsSwipe.pointerId) return;
  const distanceX = event.clientX - amsSwipe.startX;
  const distanceY = event.clientY - amsSwipe.startY;
  if (Math.abs(distanceX) > 48 && Math.abs(distanceX) > Math.abs(distanceY) * 1.25) {
    amsIndex += distanceX < 0 ? 1 : -1;
    showAms();
  }
  amsSwipe = null;
});
amsUnits.addEventListener('pointercancel', () => { amsSwipe = null; });
new MutationObserver(showAms).observe(document.getElementById('ams-units'), { childList: true });
showAms();

let dragScroll = null;
let suppressDragClick = false;
document.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'mouse' || event.button !== 0 || event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
  let element = event.target.closest('.page, .dialog-scroll, .ams-slots, .select-menu');
  while (element && element.scrollHeight <= element.clientHeight) {
    element = element.parentElement?.closest('.page, .dialog-scroll, .ams-slots, .select-menu');
  }
  if (element) dragScroll = { element, pointerId: event.pointerId, startY: event.clientY, scrollTop: element.scrollTop, dragging: false };
});
document.addEventListener('pointermove', event => {
  if (!dragScroll || event.pointerId !== dragScroll.pointerId) return;
  const distance = event.clientY - dragScroll.startY;
  if (!dragScroll.dragging && Math.abs(distance) > 6) {
    dragScroll.dragging = true;
    dragScroll.element.setPointerCapture(event.pointerId);
  }
  if (dragScroll.dragging) {
    event.preventDefault();
    dragScroll.element.scrollTop = dragScroll.scrollTop - distance;
  }
});
function finishDragScroll(event) {
  if (!dragScroll || event.pointerId !== dragScroll.pointerId) return;
  if (dragScroll.dragging) {
    suppressDragClick = true;
    setTimeout(() => { suppressDragClick = false; }, 0);
  }
  dragScroll = null;
}
document.addEventListener('pointerup', finishDragScroll);
document.addEventListener('pointercancel', finishDragScroll);
document.addEventListener('click', event => {
  if (suppressDragClick) {
    event.preventDefault();
    event.stopImmediatePropagation();
    suppressDragClick = false;
  }
}, true);

function renderKeyboard() {
  const keyboard = document.getElementById('touch-keyboard');
  keyboard.replaceChildren();
  const rows = keyboardTarget?.id === 'code' ? [['1','2','3'],['4','5','6'],['7','8','9'],['⌫','0','Done']] : [['1','2','3','4','5','6','7','8','9','0'],['q','w','e','r','t','y','u','i','o','p'],['a','s','d','f','g','h','j','k','l'],['Shift','z','x','c','v','b','n','m','⌫'],['@','.','-','_','+','Space','/','Done']];
  for (const keys of rows) {
    const row = document.createElement('div');
    row.className = 'keyboard-row';
    for (const key of keys) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = keyboardShift && key.length === 1 ? key.toUpperCase() : key;
      if (key === 'Space') button.className = 'space';
      if (key === 'Shift' || key === 'Done') button.className = 'wide';
      button.addEventListener('pointerdown', event => event.preventDefault());
      button.addEventListener('click', () => {
        if (key === 'Done') { keyboard.hidden = true; keyboardTarget.blur(); return; }
        if (key === 'Shift') { keyboardShift = !keyboardShift; renderKeyboard(); return; }
        const start = keyboardTarget.selectionStart ?? keyboardTarget.value.length;
        const end = keyboardTarget.selectionEnd ?? start;
        const value = key === '⌫' ? '' : key === 'Space' ? ' ' : keyboardShift ? key.toUpperCase() : key;
        keyboardTarget.setRangeText(value, key === '⌫' && start === end ? Math.max(0, start - 1) : start, end, 'end');
        keyboardTarget.dispatchEvent(new Event('input', { bubbles: true }));
        keyboardTarget.focus();
      });
      row.append(button);
    }
    keyboard.append(row);
  }
}
document.querySelectorAll('#connect-dialog input[type="text"], #connect-dialog input[type="password"]').forEach(input => input.addEventListener('focus', () => {
  keyboardTarget = input;
  renderKeyboard();
  document.getElementById('touch-keyboard').hidden = false;
}));
document.getElementById('close-dialog').addEventListener('click', () => { document.getElementById('touch-keyboard').hidden = true; });
document.getElementById('connect-dialog').addEventListener('close', () => { document.getElementById('touch-keyboard').hidden = true; });