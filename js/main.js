const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

// Hero bar: show the course name under the pointer or keyboard focus
const label = $('#record-label');
$$('.bar a').forEach((a) => {
  const show = () => (label.textContent = a.dataset.title);
  const reset = () => (label.textContent = label.dataset.default);
  a.addEventListener('pointerenter', show);
  a.addEventListener('focus', show);
  a.addEventListener('pointerleave', reset);
  a.addEventListener('blur', reset);
});

// Certificate filters
function filter(group) {
  $$('.filters button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.filter === group));
  $$('.cert').forEach((c) => (c.hidden = group !== 'all' && c.dataset.group !== group));
}
$$('.filters button').forEach((b) => b.addEventListener('click', () => filter(b.dataset.filter)));
$$('[data-jump]').forEach((b) =>
  b.addEventListener('click', () => {
    filter(b.dataset.jump);
    $('#certificates').scrollIntoView();
  })
);

// Certificate viewer
const viewer = $('#viewer');
$$('[data-open]').forEach((a) =>
  a.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || !viewer.showModal) return;
    e.preventDefault();
    const base = `assets/certificates/${a.dataset.open}`;
    $('#viewer-title').textContent = a.dataset.title;
    $('#viewer-img').src = `${base}.jpg`;
    $('#viewer-img').alt = `Certificate of completion for ${a.dataset.title}`;
    $('#viewer-pdf').href = `${base}.pdf`;
    viewer.showModal();
  })
);
$('#close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', (e) => e.target === viewer && viewer.close());

// Copy email
const copy = $('#copy');
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('yourmohit2004@gmail.com');
    copy.textContent = 'Copied';
  } catch {
    copy.textContent = 'Copy failed, select the address above';
  }
  setTimeout(() => (copy.textContent = 'Copy address'), 2500);
});

$('#year').textContent = new Date().getFullYear();
