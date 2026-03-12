import Sortable from 'sortablejs';
import './style.css';

// ============================================================
// SSC CGL Post Data (Excluding C36, C37, D58)
// ============================================================
const ALL_POSTS = [
  { sno: 16, code: "B16", dept: "DoPT (ASO in CSS)", post: "Assistant Section Officer (ASO)", level: "Level-7" },
  { sno: 9, code: "B09", dept: "Ministry of External Affairs (MEA)", post: "Assistant/ASO (GP 4600)", level: "Level-7" },
  { sno: 17, code: "B17", dept: "AFHQ, Ministry of Defence", post: "Assistant Section Officer", level: "Level-7" },
  { sno: 12, code: "B12", dept: "Intelligence Bureau (IB), MHA", post: "Assistant/ASO (GP 4600)", level: "Level-7" },
  { sno: 10, code: "B10", dept: "Election Commission of India", post: "Assistant/ASO (GP 4600)", level: "Level-7" },
  { sno: 7, code: "B07", dept: "Central Administrative Tribunal (CAT)", post: "Assistant/ASO (GP 4600)", level: "Level-7" },
  { sno: 14, code: "B14", dept: "Ministry of Railways", post: "Assistant/ASO (GP 4600)", level: "Level-7" },
  { sno: 6, code: "B06", dept: "NIC, Ministry of Electronics & IT", post: "Assistant/ASO (GP 4600)", level: "Level-7" },
  { sno: 11, code: "B11", dept: "Ministry of Electronics & IT", post: "Assistant/ASO (GP 4600)", level: "Level-7" },
  { sno: 18, code: "B18", dept: "Ministry of Tourism", post: "Assistant", level: "Level-7" },
  { sno: 5, code: "B05", dept: "Enforcement Directorate, MoF", post: "Assistant Enforcement Officer", level: "Level-7" },
  { sno: 13, code: "B13", dept: "CBI, Ministry of Personnel", post: "Sub Inspector (CBI)", level: "Level-7" },
  { sno: 15, code: "B15", dept: "CBDT, Ministry of Finance", post: "Inspector of Income Tax", level: "Level-7" },
  { sno: 3, code: "B03", dept: "EPFO, Ministry of Labour & Employment", post: "Assistant/ASO (GP 4600)", level: "Level-7" },
  { sno: 4, code: "B04", dept: "CBIC, Ministry of Finance", post: "Inspector (Central Excise)", level: "Level-7" },
  { sno: 2, code: "B02", dept: "CBIC, Ministry of Finance", post: "Inspector (Preventive Officer)", level: "Level-7" },
  { sno: 1, code: "B01", dept: "CBIC, Ministry of Finance", post: "Inspector (Examiner)", level: "Level-7" },
  { sno: 8, code: "B08", dept: "Central Bureau of Narcotics, MoF", post: "Inspector", level: "Level-7" },
  { sno: 19, code: "B19", dept: "Dept of Posts, Ministry of Communications", post: "Inspector of Posts", level: "Level-7" },

  { sno: 33, code: "B33", dept: "CBDT, Ministry of Finance", post: "Office Superintendent", level: "Level-6" },
  { sno: 34, code: "B34", dept: "DGFT, Ministry of Commerce & Industry", post: "Section Head", level: "Level-6" },
  { sno: 21, code: "B21", dept: "Enforcement Directorate, MoF", post: "Assistant (GP 4200)", level: "Level-6" },
  { sno: 23, code: "B23", dept: "Dept of Official Language, MHA", post: "Assistant (GP 4200)", level: "Level-6" },
  { sno: 24, code: "B24", dept: "Ministry of Corporate Affairs", post: "Assistant (GP 4200)", level: "Level-6" },
  { sno: 32, code: "B32", dept: "Ministry of Statistics & PI", post: "Assistant (GP 4200)", level: "Level-6" },
  { sno: 26, code: "B26", dept: "Ministry of Textiles", post: "Assistant (GP 4200)", level: "Level-6" },
  { sno: 35, code: "B35", dept: "Dept of Commerce, Ministry of Commerce", post: "Assistant", level: "Level-6" },
  { sno: 25, code: "B25", dept: "Ministry of Mines", post: "Assistant (GP 4200)", level: "Level-6" },
  { sno: 20, code: "B20", dept: "CBIC, Ministry of Finance", post: "Executive Assistant", level: "Level-6" },
  { sno: 30, code: "B30", dept: "Narcotics Control Bureau, MHA", post: "Sub-Inspector/JIO (NCB)", level: "Level-6" },
  { sno: 31, code: "B31", dept: "NIA, Ministry of Home Affairs", post: "Sub Inspector (NIA)", level: "Level-6" },
  { sno: 29, code: "B29", dept: "Narcotics Control Bureau, MHA", post: "Assistant/ASO (GP 4600)", level: "Level-6" },
  { sno: 22, code: "B22", dept: "TRAI, Ministry of Communications", post: "Assistant (GP 4200)", level: "Level-6" },
  { sno: 27, code: "B27", dept: "Dept of Indian Coast Guard, MoD", post: "Assistant (GP 4200)", level: "Level-6" },
  { sno: 28, code: "B28", dept: "DFSS, MHA", post: "Assistant (GP 4200)", level: "Level-6" },

  { sno: 39, code: "D39", dept: "CGDA, Ministry of Defence", post: "Auditor", level: "Level-5" },
  { sno: 38, code: "D38", dept: "C&AG", post: "Accountant/Junior Accountant", level: "Level-5" },
  { sno: 40, code: "D40", dept: "Dept of Posts, Ministry of Communications", post: "Accountant/Junior Accountant", level: "Level-5" },
  { sno: 41, code: "D41", dept: "CGCA, Ministry of Communications", post: "Accountant/Junior Accountant", level: "Level-5" },

  { sno: 55, code: "D55", dept: "CBDT, Ministry of Finance", post: "Tax Assistant", level: "Level-4" },
  { sno: 43, code: "D43", dept: "CBIC, Ministry of Finance", post: "Tax Assistant", level: "Level-4" },
  { sno: 46, code: "D46", dept: "Central Bureau of Narcotics, MoF", post: "Sub-Inspector (Narcotics) - 2400", level: "Level-4" },
  { sno: 44, code: "D44", dept: "Dept of Science & Technology", post: "UDC/SSA", level: "Level-4" },
  { sno: 42, code: "D42", dept: "Office of Dev Commissioner, MSME", post: "UDC/SSA", level: "Level-4" },
  { sno: 56, code: "D56", dept: "Dept of Consumer Affairs", post: "UDC", level: "Level-4" },
  { sno: 49, code: "D49", dept: "Ministry of Electronics & IT", post: "UDC/SSA", level: "Level-4" },
  { sno: 54, code: "D54", dept: "DGHS, MoH & Family Welfare", post: "UDC/SSA", level: "Level-4" },
  { sno: 51, code: "D51", dept: "Dept of Water Resources, RD & GR", post: "UDC/SSA", level: "Level-4" },
  { sno: 53, code: "D53", dept: "Dept of Agriculture & Farmers Welfare", post: "UDC/SSA", level: "Level-4" },
  { sno: 50, code: "D50", dept: "Ministry of Textiles", post: "UDC/SSA", level: "Level-4" },
  { sno: 47, code: "D47", dept: "Ministry of Mines", post: "UDC/SSA", level: "Level-4" },
  { sno: 45, code: "D45", dept: "Central Bureau of Narcotics, MoF", post: "UDC/SSA", level: "Level-4" },
  { sno: 48, code: "D48", dept: "DGDE, Ministry of Defence", post: "UDC/SSA", level: "Level-4" },
  { sno: 52, code: "D52", dept: "BRO, Ministry of Defence (Male Only)", post: "UDC/SSA", level: "Level-4" },
  { sno: 57, code: "D57", dept: "Narcotics Control Bureau, MHA", post: "UDC", level: "Level-4" },
];

// ============================================================
// State
// ============================================================
const STORAGE_KEY = 'ssc-cgl-v4';
let priorityCodes = [];
let currentFilter = 'all';
let searchQuery = '';
let sortablePriority = null;

// ============================================================
// Helpers
// ============================================================
function getPostByCode(code) {
  return ALL_POSTS.find(p => p.code === code);
}

function getAvailablePosts() {
  const set = new Set(priorityCodes);
  return ALL_POSTS.filter(p => !set.has(p.code));
}

function getFilteredAvailable() {
  return getAvailablePosts().filter(p => {
    const levelOk = currentFilter === 'all' || p.level === currentFilter;
    const q = searchQuery.toLowerCase();
    const searchOk = !q ||
      p.dept.toLowerCase().includes(q) ||
      p.post.toLowerCase().includes(q) ||
      p.code.toLowerCase().includes(q);
    return levelOk && searchOk;
  });
}

function lc(level) {
  return level.toLowerCase();
}

// ============================================================
// Save / Load
// ============================================================
function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(priorityCodes));
}

function load() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const codes = JSON.parse(saved);
      const valid = new Set(ALL_POSTS.map(p => p.code));
      priorityCodes = codes.filter(c => valid.has(c));
    }
  } catch {
    priorityCodes = [];
  }
}

// ============================================================
// Cards
// ============================================================
function createAvailableCard(post) {
  const card = document.createElement('div');
  card.className = `post-card ${lc(post.level)}`;
  card.setAttribute('data-code', post.code);

  card.innerHTML = `
    <div class="card-info">
      <div class="card-dept">${post.dept}</div>
      <div class="card-post">${post.post}</div>
    </div>
    <span class="card-code">${post.code}</span>
    <span class="card-level ${lc(post.level)}">${post.level}</span>
    <span class="card-add-hint">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
    </span>
  `;

  card.addEventListener('click', () => addToPriority(post.code));
  return card;
}

function createPriorityCard(post, index) {
  const card = document.createElement('div');
  card.className = `post-card ${lc(post.level)}`;
  card.setAttribute('data-code', post.code);

  card.innerHTML = `
    <span class="card-rank">${index + 1}</span>
    <div class="card-info">
      <div class="card-dept">${post.dept}</div>
      <div class="card-post">${post.post}</div>
    </div>
    <span class="card-code">${post.code}</span>
    <span class="card-level ${lc(post.level)}">${post.level}</span>
    <button class="card-remove" title="Remove">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>
  `;

  card.querySelector('.card-remove').addEventListener('click', (e) => {
    e.stopPropagation();
    removeFromPriority(post.code);
  });

  return card;
}

// ============================================================
// Actions
// ============================================================
function addToPriority(code) {
  if (priorityCodes.includes(code)) return;
  priorityCodes.push(code);
  save();
  renderBoth();
  const post = getPostByCode(code);
  showToast(`Added ${post ? post.dept : code}`);
}

function removeFromPriority(code) {
  priorityCodes = priorityCodes.filter(c => c !== code);
  save();
  renderBoth();
  showToast(`Removed from list`);
}

function addAllToPriority() {
  const available = getAvailablePosts();
  if (available.length === 0) { showToast('All posts already added!'); return; }
  available.forEach(p => {
    if (!priorityCodes.includes(p.code)) priorityCodes.push(p.code);
  });
  save();
  renderBoth();
  showToast(`Added ${available.length} posts`);
}

function resetAll() {
  if (!confirm('Clear your entire priority list?')) return;
  priorityCodes = [];
  currentFilter = 'all';
  searchQuery = '';
  document.getElementById('search-available').value = '';
  document.querySelectorAll('#level-filters .chip').forEach(c => c.classList.remove('active'));
  document.querySelector('#level-filters .chip[data-level="all"]').classList.add('active');
  save();
  renderBoth();
  showToast('Priority list cleared');
}

// ============================================================
// Render
// ============================================================
function renderAvailable() {
  const listEl = document.getElementById('available-list');
  const emptyEl = document.getElementById('available-empty');
  const filtered = getFilteredAvailable();
  const allAvailable = getAvailablePosts();

  listEl.innerHTML = '';

  if (allAvailable.length === 0) {
    emptyEl.classList.remove('hidden');
    listEl.classList.add('hidden');
  } else if (filtered.length === 0) {
    emptyEl.classList.add('hidden');
    listEl.classList.remove('hidden');
    listEl.innerHTML = `<div class="empty-state"><p>No matches found</p></div>`;
  } else {
    emptyEl.classList.add('hidden');
    listEl.classList.remove('hidden');
    filtered.forEach(p => listEl.appendChild(createAvailableCard(p)));
  }

  document.getElementById('available-count').textContent = allAvailable.length;
}

function renderPriority() {
  const listEl = document.getElementById('priority-list');
  const emptyEl = document.getElementById('priority-empty');
  const hintEl = document.getElementById('priority-hint');

  // Destroy old sortable before re-rendering
  if (sortablePriority) {
    sortablePriority.destroy();
    sortablePriority = null;
  }

  listEl.innerHTML = '';

  if (priorityCodes.length === 0) {
    emptyEl.classList.remove('hidden');
    hintEl.textContent = 'Click posts on the left to add them here';
  } else {
    emptyEl.classList.add('hidden');
    hintEl.textContent = `Drag to reorder • Hover for ✕ to remove`;

    priorityCodes.forEach((code, i) => {
      const post = getPostByCode(code);
      if (post) listEl.appendChild(createPriorityCard(post, i));
    });

    // Setup SortableJS ONLY for reordering within the priority list
    sortablePriority = Sortable.create(listEl, {
      animation: 200,
      easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
      ghostClass: 'sortable-ghost',
      chosenClass: 'sortable-chosen',
      dragClass: 'sortable-drag',
      handle: '.post-card',
      delay: 80,
      delayOnTouchOnly: true,
      filter: '.card-remove',        // don't initiate drag when clicking remove
      preventOnFilter: false,        // allow remove button to fire
      onUpdate() {
        syncPriorityFromDOM();
      }
    });
  }

  document.getElementById('priority-count').textContent = priorityCodes.length;
}

function syncPriorityFromDOM() {
  const listEl = document.getElementById('priority-list');
  const cards = listEl.querySelectorAll('.post-card');
  const newOrder = [];
  cards.forEach(card => {
    const code = card.getAttribute('data-code');
    if (code) newOrder.push(code);
  });
  priorityCodes = newOrder;
  save();

  // Update rank numbers with animation
  cards.forEach((card, i) => {
    const rankEl = card.querySelector('.card-rank');
    if (rankEl) {
      const newRank = String(i + 1);
      if (rankEl.textContent !== newRank) {
        rankEl.textContent = newRank;
        rankEl.classList.remove('rank-pop');
        void rankEl.offsetWidth;
        rankEl.classList.add('rank-pop');
      }
    }
  });

  document.getElementById('priority-count').textContent = priorityCodes.length;
}

function renderBoth() {
  renderAvailable();
  renderPriority();
}

// ============================================================
// Export
// ============================================================
function exportList() {
  if (priorityCodes.length === 0) {
    showToast('Add posts to your priority list first!');
    return;
  }

  const lines = ['My SSC CGL Post Priority List', '═'.repeat(90), ''];
  const header = `${'#'.padStart(4)}  ${'Code'.padEnd(6)}  ${'Department'.padEnd(42)}  ${'Post'.padEnd(34)}  Level`;
  lines.push(header);
  lines.push('─'.repeat(90));

  priorityCodes.forEach((code, i) => {
    const p = getPostByCode(code);
    if (p) {
      lines.push(`${String(i + 1).padStart(4)}  ${p.code.padEnd(6)}  ${p.dept.padEnd(42)}  ${p.post.padEnd(34)}  ${p.level}`);
    }
  });

  lines.push('', `Total: ${priorityCodes.length} / ${ALL_POSTS.length}`);
  lines.push(`Generated: ${new Date().toLocaleString()}`);

  const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'ssc-cgl-my-priority-list.txt';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Priority list exported!');
}

// ============================================================
// Toast
// ============================================================
let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  el.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove('visible');
    el.classList.add('hidden');
  }, 1800);
}

// ============================================================
// Events
// ============================================================
function setupEvents() {
  document.getElementById('level-filters').addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    currentFilter = chip.dataset.level;
    document.querySelectorAll('#level-filters .chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    renderAvailable();
  });

  document.getElementById('search-available').addEventListener('input', e => {
    searchQuery = e.target.value.trim();
    renderAvailable();
  });

  document.getElementById('btn-add-all').addEventListener('click', addAllToPriority);
  document.getElementById('btn-reset').addEventListener('click', resetAll);
  document.getElementById('btn-export').addEventListener('click', exportList);
}

// ============================================================
// Init
// ============================================================
function init() {
  load();
  setupEvents();
  renderBoth();
}

document.addEventListener('DOMContentLoaded', init);
