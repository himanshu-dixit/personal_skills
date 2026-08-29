function loadQaMeta() {
  var el = document.getElementById('qa-scenarios-json');
  if (!el) return { slug: 'qa', scenarios: [] };
  try {
    return JSON.parse(el.textContent || '{}');
  } catch (err) {
    console.error('Failed to parse QA JSON payload', err);
    return { slug: 'qa', scenarios: [] };
  }
}

function storageKey(suffix) {
  var meta = loadQaMeta();
  return 'qa-canvas:' + (meta.slug || 'qa') + ':' + suffix;
}

function toggleScenario(hdr) {
  var card = hdr.closest('.scenario-card');
  if (card && card.getAttribute('data-keep-open') === 'true') return;
  var body = hdr.nextElementSibling;
  var chev = hdr.querySelector('.chev');
  if (!body) return;
  body.classList.toggle('open');
  if (chev) chev.classList.toggle('open');
}

function openScenarioCard(card) {
  if (!card) return;
  var body = card.querySelector('.scenario-body');
  var chev = card.querySelector('.scenario-hdr .chev');
  if (body) body.classList.add('open');
  if (chev) chev.classList.add('open');
}

function initEvidenceCards() {
  document.querySelectorAll('.scenario-card').forEach(function(card) {
    var hasVideo = card.querySelector('.evidence-block video[src]');
    var hasEvidence = card.getAttribute('data-has-evidence') === 'true' || !!hasVideo;
    if (!hasEvidence) return;
    card.setAttribute('data-has-evidence', 'true');
    card.setAttribute('data-keep-open', 'true');
    openScenarioCard(card);
  });
}

function getScenarioCard(id) {
  return document.querySelector('.scenario-card[data-scenario-id="' + id + '"]');
}

function setScenarioStatus(id, status) {
  var card = getScenarioCard(id);
  if (!card) return;
  card.setAttribute('data-status', status);
  var statuses = JSON.parse(localStorage.getItem(storageKey('statuses')) || '{}');
  statuses[id] = status;
  localStorage.setItem(storageKey('statuses'), JSON.stringify(statuses));
  updateProgress();
  applyActiveFilter();
}

function restoreStatuses() {
  var statuses = JSON.parse(localStorage.getItem(storageKey('statuses')) || '{}');
  Object.keys(statuses).forEach(function(id) {
    var card = getScenarioCard(id);
    if (!card) return;
    var status = statuses[id];
    card.setAttribute('data-status', status);
    var radio = card.querySelector('input[type="radio"][value="' + status + '"]');
    if (radio) radio.checked = true;
  });
}

function saveNotes() {
  var notes = {};
  document.querySelectorAll('textarea[data-notes-for]').forEach(function(el) {
    notes[el.getAttribute('data-notes-for')] = el.value;
  });
  localStorage.setItem(storageKey('notes'), JSON.stringify(notes));
}

function restoreNotes() {
  var notes = JSON.parse(localStorage.getItem(storageKey('notes')) || '{}');
  document.querySelectorAll('textarea[data-notes-for]').forEach(function(el) {
    var id = el.getAttribute('data-notes-for');
    if (notes[id]) el.value = notes[id];
    el.addEventListener('input', saveNotes);
  });
}

var activeFilter = 'all';

function applyFilter(status) {
  activeFilter = status;
  document.querySelectorAll('.filter-btn').forEach(function(btn) {
    btn.classList.toggle('active', btn.getAttribute('data-filter') === status);
  });
  applyActiveFilter();
}

function applyActiveFilter() {
  document.querySelectorAll('.scenario-card').forEach(function(card) {
    var cardStatus = card.getAttribute('data-status') || 'not-tested';
    var show = activeFilter === 'all' || cardStatus === activeFilter;
    card.classList.toggle('hidden', !show);
  });
}

function updateProgress() {
  var cards = document.querySelectorAll('.scenario-card');
  var counts = { pass: 0, fail: 0, blocked: 0, pending: 0 };
  cards.forEach(function(card) {
    var s = card.getAttribute('data-status') || 'not-tested';
    if (s === 'pass') counts.pass++;
    else if (s === 'fail') counts.fail++;
    else if (s === 'blocked') counts.blocked++;
    else counts.pending++;
  });
  var strip = document.getElementById('qa-progress');
  if (!strip) return;
  strip.innerHTML =
    '<span>Total <strong>' + cards.length + '</strong></span>' +
    '<span class="count pass">Pass ' + counts.pass + '</span>' +
    '<span class="count fail">Fail ' + counts.fail + '</span>' +
    '<span class="count blocked">Blocked ' + counts.blocked + '</span>' +
    '<span class="count pending">Not tested ' + counts.pending + '</span>';
}

function expandAll() {
  document.querySelectorAll('.scenario-body').forEach(function(b) { b.classList.add('open'); });
  document.querySelectorAll('.scenario-hdr .chev').forEach(function(c) { c.classList.add('open'); });
}

function collapseAll() {
  document.querySelectorAll('.scenario-card').forEach(function(card) {
    if (card.getAttribute('data-keep-open') === 'true') return;
    var body = card.querySelector('.scenario-body');
    var chev = card.querySelector('.scenario-hdr .chev');
    if (body) body.classList.remove('open');
    if (chev) chev.classList.remove('open');
  });
}

document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.scenario-card').forEach(function(card) {
    if (!card.getAttribute('data-status')) card.setAttribute('data-status', 'not-tested');
  });
  initEvidenceCards();
  restoreStatuses();
  restoreNotes();
  updateProgress();
  applyActiveFilter();
});
