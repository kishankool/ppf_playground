import Sortable from 'sortablejs';

// ============================================================
// SSC CGL Post Data (Excluding C36, C37, D58)
// ============================================================
const DEFAULT_POSTS = [
  { rank: 1, sno: 16, code: "B16", dept: "DoPT (ASO in CSS)", post: "Assistant Section Officer (ASO)", level: "Level-7" },
  { rank: 2, sno: 9, code: "B09", dept: "Ministry of External Affairs (MEA)", post: "Assistant/ASO (GP 4600)", level: "Level-7" },
  { rank: 3, sno: 17, code: "B17", dept: "AFHQ, Ministry of Defence", post: "Assistant Section Officer", level: "Level-7" },
  { rank: 4, sno: 12, code: "B12", dept: "Intelligence Bureau (IB), MHA", post: "Assistant/ASO (GP 4600)", level: "Level-7" },
  { rank: 5, sno: 10, code: "B10", dept: "Election Commission of India", post: "Assistant/ASO (GP 4600)", level: "Level-7" },
  { rank: 6, sno: 7, code: "B07", dept: "Central Administrative Tribunal (CAT)", post: "Assistant/ASO (GP 4600)", level: "Level-7" },
  { rank: 7, sno: 14, code: "B14", dept: "Ministry of Railways", post: "Assistant/ASO (GP 4600)", level: "Level-7" },
  { rank: 8, sno: 6, code: "B06", dept: "NIC, Ministry of Electronics & IT", post: "Assistant/ASO (GP 4600)", level: "Level-7" },
  { rank: 9, sno: 11, code: "B11", dept: "Ministry of Electronics & IT", post: "Assistant/ASO (GP 4600)", level: "Level-7" },
  { rank: 10, sno: 18, code: "B18", dept: "Ministry of Tourism", post: "Assistant", level: "Level-7" },
  { rank: 11, sno: 5, code: "B05", dept: "Enforcement Directorate, MoF", post: "Assistant Enforcement Officer", level: "Level-7" },
  { rank: 12, sno: 13, code: "B13", dept: "CBI, Ministry of Personnel", post: "Sub Inspector (CBI)", level: "Level-7" },
  { rank: 13, sno: 15, code: "B15", dept: "CBDT, Ministry of Finance", post: "Inspector of Income Tax", level: "Level-7" },
  { rank: 14, sno: 3, code: "B03", dept: "EPFO, Ministry of Labour & Employment", post: "Assistant/ASO (GP 4600)", level: "Level-7" },
  { rank: 15, sno: 4, code: "B04", dept: "CBIC, Ministry of Finance", post: "Inspector (Central Excise)", level: "Level-7" },
  { rank: 16, sno: 2, code: "B02", dept: "CBIC, Ministry of Finance", post: "Inspector (Preventive Officer)", level: "Level-7" },
  { rank: 17, sno: 1, code: "B01", dept: "CBIC, Ministry of Finance", post: "Inspector (Examiner)", level: "Level-7" },
  { rank: 18, sno: 8, code: "B08", dept: "Central Bureau of Narcotics, MoF", post: "Inspector", level: "Level-7" },
  { rank: 19, sno: 19, code: "B19", dept: "Dept of Posts, Ministry of Communications", post: "Inspector of Posts", level: "Level-7" },

  { rank: 20, sno: 33, code: "B33", dept: "CBDT, Ministry of Finance", post: "Office Superintendent", level: "Level-6" },
  { rank: 21, sno: 34, code: "B34", dept: "DGFT, Ministry of Commerce & Industry", post: "Section Head", level: "Level-6" },
  { rank: 22, sno: 21, code: "B21", dept: "Enforcement Directorate, MoF", post: "Assistant (GP 4200)", level: "Level-6" },
  { rank: 23, sno: 23, code: "B23", dept: "Dept of Official Language, MHA", post: "Assistant (GP 4200)", level: "Level-6" },
  { rank: 24, sno: 24, code: "B24", dept: "Ministry of Corporate Affairs", post: "Assistant (GP 4200)", level: "Level-6" },
  { rank: 25, sno: 32, code: "B32", dept: "Ministry of Statistics & PI", post: "Assistant (GP 4200)", level: "Level-6" },
  { rank: 26, sno: 26, code: "B26", dept: "Ministry of Textiles", post: "Assistant (GP 4200)", level: "Level-6" },
  { rank: 27, sno: 35, code: "B35", dept: "Dept of Commerce, Ministry of Commerce", post: "Assistant", level: "Level-6" },
  { rank: 28, sno: 25, code: "B25", dept: "Ministry of Mines", post: "Assistant (GP 4200)", level: "Level-6" },
  { rank: 29, sno: 20, code: "B20", dept: "CBIC, Ministry of Finance", post: "Executive Assistant", level: "Level-6" },
  { rank: 30, sno: 30, code: "B30", dept: "Narcotics Control Bureau, MHA", post: "Sub-Inspector/JIO (NCB)", level: "Level-6" },
  { rank: 31, sno: 31, code: "B31", dept: "NIA, Ministry of Home Affairs", post: "Sub Inspector (NIA)", level: "Level-6" },
  { rank: 32, sno: 29, code: "B29", dept: "Narcotics Control Bureau, MHA", post: "Assistant/ASO (GP 4600)", level: "Level-6" },
  { rank: 33, sno: 22, code: "B22", dept: "TRAI, Ministry of Communications", post: "Assistant (GP 4200)", level: "Level-6" },
  { rank: 34, sno: 27, code: "B27", dept: "Dept of Indian Coast Guard, MoD", post: "Assistant (GP 4200)", level: "Level-6" },
  { rank: 35, sno: 28, code: "B28", dept: "DFSS, MHA", post: "Assistant (GP 4200)", level: "Level-6" },

  { rank: 36, sno: 39, code: "D39", dept: "CGDA, Ministry of Defence", post: "Auditor", level: "Level-5" },
  { rank: 37, sno: 38, code: "D38", dept: "C&AG", post: "Accountant/Junior Accountant", level: "Level-5" },
  { rank: 38, sno: 40, code: "D40", dept: "Dept of Posts, Ministry of Communications", post: "Accountant/Junior Accountant", level: "Level-5" },
  { rank: 39, sno: 41, code: "D41", dept: "CGCA, Ministry of Communications", post: "Accountant/Junior Accountant", level: "Level-5" },

  { rank: 40, sno: 55, code: "D55", dept: "CBDT, Ministry of Finance", post: "Tax Assistant", level: "Level-4" },
  { rank: 41, sno: 43, code: "D43", dept: "CBIC, Ministry of Finance", post: "Tax Assistant", level: "Level-4" },
  { rank: 42, sno: 46, code: "D46", dept: "Central Bureau of Narcotics, MoF", post: "Sub-Inspector (Narcotics) - 2400", level: "Level-4" },
  { rank: 43, sno: 44, code: "D44", dept: "Dept of Science & Technology", post: "UDC/SSA", level: "Level-4" },
  { rank: 44, sno: 42, code: "D42", dept: "Office of Dev Commissioner, MSME", post: "UDC/SSA", level: "Level-4" },
  { rank: 45, sno: 56, code: "D56", dept: "Dept of Consumer Affairs", post: "UDC", level: "Level-4" },
  { rank: 46, sno: 49, code: "D49", dept: "Ministry of Electronics & IT", post: "UDC/SSA", level: "Level-4" },
  { rank: 47, sno: 54, code: "D54", dept: "DGHS, MoH & Family Welfare", post: "UDC/SSA", level: "Level-4" },
  { rank: 48, sno: 51, code: "D51", dept: "Dept of Water Resources, RD & GR", post: "UDC/SSA", level: "Level-4" },
  { rank: 49, sno: 53, code: "D53", dept: "Dept of Agriculture & Farmers Welfare", post: "UDC/SSA", level: "Level-4" },
  { rank: 50, sno: 50, code: "D50", dept: "Ministry of Textiles", post: "UDC/SSA", level: "Level-4" },
  { rank: 51, sno: 47, code: "D47", dept: "Ministry of Mines", post: "UDC/SSA", level: "Level-4" },
  { rank: 52, sno: 45, code: "D45", dept: "Central Bureau of Narcotics, MoF", post: "UDC/SSA", level: "Level-4" },
  { rank: 53, sno: 48, code: "D48", dept: "DGDE, Ministry of Defence", post: "UDC/SSA", level: "Level-4" },
  { rank: 54, sno: 52, code: "D52", dept: "BRO, Ministry of Defence (Male Only)", post: "UDC/SSA", level: "Level-4" },
  { rank: 55, sno: 57, code: "D57", dept: "Narcotics Control Bureau, MHA", post: "UDC", level: "Level-4" },
];

// ============================================================
// State
// ============================================================
const STORAGE_KEY = 'ssc-cgl-priority-order';
let posts = [];
let currentFilter = 'all';
let searchQuery = '';
let sortable = null;

// ============================================================
// Load / Save
// ============================================================
function loadOrder() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const savedCodes = JSON.parse(saved);
      // Reconstruct from saved order
      const codeMap = {};
      DEFAULT_POSTS.forEach(p => codeMap[p.code] = { ...p });
      const ordered = [];
      savedCodes.forEach(code => {
        if (codeMap[code]) {
          ordered.push(codeMap[code]);
          delete codeMap[code];
        }
      });
      // Add any remaining posts not in saved order (new posts)
      Object.values(codeMap).forEach(p => ordered.push(p));
      posts = ordered;
    } else {
      posts = DEFAULT_POSTS.map(p => ({ ...p }));
    }
  } catch {
    posts = DEFAULT_POSTS.map(p => ({ ...p }));
  }
  updateRanks();
}

function saveOrder() {
  const codes = posts.map(p => p.code);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(codes));
}

function updateRanks() {
  posts.forEach((p, i) => p.rank = i + 1);
}

// ============================================================
// Render
// ============================================================
function getFilteredPosts() {
  return posts.filter(p => {
    const matchesLevel = currentFilter === 'all' || p.level === currentFilter;
    const q = searchQuery.toLowerCase();
    const matchesSearch = !q ||
      p.dept.toLowerCase().includes(q) ||
      p.post.toLowerCase().includes(q) ||
      p.code.toLowerCase().includes(q);
    return matchesLevel && matchesSearch;
  });
}

function getLevelClass(level) {
  return level.toLowerCase().replace('-', '-');
}

function createPostCard(post, index) {
  const card = document.createElement('div');
  const levelClass = getLevelClass(post.level);
  card.className = `post-card ${levelClass}`;
  card.setAttribute('data-code', post.code);
  card.style.animationDelay = `${Math.min(index * 20, 400)}ms`;

  card.innerHTML = `
    <span class="rank-num">${post.rank}</span>
    <span class="post-code">${post.code}</span>
    <span class="post-dept">${post.dept}</span>
    <span class="post-name">${post.post}</span>
    <span class="level-badge ${levelClass}">${post.level}</span>
  `;
  return card;
}

function render() {
  const listEl = document.getElementById('post-list');
  const filtered = getFilteredPosts();

  // Destroy existing sortable if filter is active
  if (sortable) {
    sortable.destroy();
    sortable = null;
  }

  listEl.innerHTML = '';

  if (filtered.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <p>No posts match your search or filter.</p>
      </div>
    `;
    return;
  }

  filtered.forEach((post, i) => {
    listEl.appendChild(createPostCard(post, i));
  });

  // Only enable drag when viewing all (no filter/search)
  const isDragEnabled = currentFilter === 'all' && !searchQuery;

  if (isDragEnabled) {
    sortable = Sortable.create(listEl, {
      animation: 200,
      easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
      ghostClass: 'sortable-ghost',
      chosenClass: 'sortable-chosen',
      dragClass: 'sortable-drag',
      handle: '.post-card',
      delay: 50,
      delayOnTouchOnly: true,
      touchStartThreshold: 3,
      onEnd(evt) {
        const { oldIndex, newIndex } = evt;
        if (oldIndex === newIndex) return;

        // Reorder the master array
        const [moved] = posts.splice(oldIndex, 1);
        posts.splice(newIndex, 0, moved);
        updateRanks();
        saveOrder();

        // Update rank numbers in DOM
        const cards = listEl.querySelectorAll('.post-card');
        cards.forEach((card, i) => {
          const rankEl = card.querySelector('.rank-num');
          const newRank = i + 1;
          if (rankEl.textContent !== String(newRank)) {
            rankEl.textContent = newRank;
            rankEl.classList.remove('rank-updated');
            void rankEl.offsetWidth; // force reflow
            rankEl.classList.add('rank-updated');
          }
        });

        showToast(`Moved "${moved.code}" to position #${newIndex + 1}`);
      }
    });
  }

  // Update stats
  document.getElementById('stat-total').textContent = `${filtered.length} of ${posts.length} posts`;
}

// ============================================================
// Toast
// ============================================================
let toastTimeout;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  toast.classList.add('visible');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('visible');
    toast.classList.add('hidden');
  }, 2200);
}

// ============================================================
// Export
// ============================================================
function exportList() {
  const lines = ['My SSC CGL Post Priority List', '═'.repeat(50), ''];
  const headers = `${'#'.padStart(4)}  ${'Code'.padEnd(6)}  ${'Department'.padEnd(42)}  ${'Post'.padEnd(32)}  Level`;
  lines.push(headers);
  lines.push('─'.repeat(100));

  posts.forEach(p => {
    const line = `${String(p.rank).padStart(4)}  ${p.code.padEnd(6)}  ${p.dept.padEnd(42)}  ${p.post.padEnd(32)}  ${p.level}`;
    lines.push(line);
  });

  lines.push('', `Generated on: ${new Date().toLocaleString()}`);

  const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'ssc-cgl-priority-list.txt';
  a.click();
  URL.revokeObjectURL(url);

  showToast('Priority list exported!');
}

// ============================================================
// Event Handlers
// ============================================================
function setupEventListeners() {
  // Level filter chips
  document.getElementById('level-filters').addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    currentFilter = chip.dataset.level;

    document.querySelectorAll('#level-filters .chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');

    render();
  });

  // Search
  document.getElementById('search-input').addEventListener('input', e => {
    searchQuery = e.target.value.trim();
    render();
  });

  // Reset
  document.getElementById('btn-reset').addEventListener('click', () => {
    if (confirm('Reset to the default ranking order?')) {
      localStorage.removeItem(STORAGE_KEY);
      posts = DEFAULT_POSTS.map(p => ({ ...p }));
      updateRanks();
      currentFilter = 'all';
      searchQuery = '';
      document.getElementById('search-input').value = '';
      document.querySelectorAll('#level-filters .chip').forEach(c => c.classList.remove('active'));
      document.querySelector('#level-filters .chip[data-level="all"]').classList.add('active');
      render();
      showToast('Order reset to default');
    }
  });

  // Export
  document.getElementById('btn-export').addEventListener('click', exportList);
}

// ============================================================
// Init
// ============================================================
function init() {
  loadOrder();
  setupEventListeners();
  render();
}

document.addEventListener('DOMContentLoaded', init);
