const STORAGE_KEYS = {
  entries: 'weatherlog_entries_v1',
  checklist: 'weatherlog_checklist_v1',
  profile: 'weatherlog_profile_v1',
  calendar: 'weatherlog_calendar_v1',
  layout: 'weatherlog_dashboard_layout_v1',
  vuln: 'weatherlog_vulnerability_v1',
  diary: 'weatherlog_diary_v1',
  hazards: 'weatherlog_hazards_v1',
  community: 'weatherlog_community_v1',
  locker: 'weatherlog_locker_v1',
  actionPlans: 'weatherlog_action_plans_v1',
  contacts: 'weatherlog_contacts_v1',
  family: 'weatherlog_family_v1'
};

const DEFAULT_FAMILY_TASKS = [
  { id: 'ft-1', member: 'Primary Adult', task: 'Secure outdoor furniture & lock windows', done: true },
  { id: 'ft-2', member: 'Secondary Adult', task: 'Grab emergency kit, documents & medicines', done: false },
  { id: 'ft-3', member: 'Household Check', task: 'Charge phones, power banks & NOAA radio', done: true }
];

const DEFAULT_ACTION_PLANS = {
  thunderstorm: { shelter: 'Interior windowless room on lowest floor', steps: '1. Unplug sensitive electronics.\n2. Secure outdoor items.\n3. Keep NOAA radio and flashlights nearby.' },
  cyclone: { shelter: 'Reinforced interior room or designated public shelter', steps: '1. Board/protect exposed windows.\n2. Stock 3-day water & food.\n3. Follow local evacuation orders immediately.' },
  flood: { shelter: 'Upper floor or high-ground evacuation point', steps: '1. Move valuables to higher shelves.\n2. Shut off main power if water approaches.\n3. Never drive through flooded roads.' },
  heatwave: { shelter: 'Air-conditioned room or local cooling center', steps: '1. Hydrate frequently with water.\n2. Close blinds during peak sun.\n3. Check on elderly neighbors and pets.' },
  other: { shelter: 'Household rally point (to be specified)', steps: '1. Monitor official alerts.\n2. Charge backup batteries.\n3. Notify family rally contact.' }
};

const DEFAULT_LOCKER = [
  { id: 'ev-1', title: 'Garage Driveway Flooding Photo', type: 'photo', date: '2026-12-30', notes: 'Standing water depth approx. 4 inches near storm drain.' },
  { id: 'ev-2', title: 'Homeowner Policy PDF Reference', type: 'document', date: '2026-12-15', notes: 'Stored in waterproof emergency pouch & cloud drive.' },
  { id: 'ev-3', title: 'December Wind Event Log', type: 'record', date: '2026-12-28', notes: 'Summary of gusts, power flicker times, and inspection check.' }
];

const DEFAULT_COMMUNITY = [
  { id: 'cm-1', author: 'Aarav K.', area: 'Northside', text: 'Steady rainfall starting with brisk gusts around 30 mph. Street drains flowing well.', verified: true, time: '25 min ago' },
  { id: 'cm-2', author: 'Priya S.', area: 'River Valley', text: 'Minor pooling near the underpass; traffic moving slowly in left lane.', verified: true, time: '1 hr ago' },
  { id: 'cm-3', author: 'Dev M.', area: 'East Ridge', text: 'Brief power flicker lasting about 5 seconds near Elm Street.', verified: false, time: '10 min ago' }
];

const DEFAULT_HAZARDS = [
  { id: 'hz-1', type: 'flood', x: 28, y: 70, desc: 'Standing water covering right lane near River Valley bridge.' },
  { id: 'hz-2', type: 'tree', x: 68, y: 34, desc: 'Large oak limb blocking sidewalk on East Ridge Ave.' }
];

const DEFAULT_DIARY = {
  before: 'Partly cloudy, light breeze (8 mph). Gutters cleared and outdoor items secured.',
  during: 'Heavy downpour with gusts around 45 mph and brief flickering lights.',
  after: 'Skies clearing rapidly; minor branch debris on driveway, no structural damage.'
};

const VULN_QUESTIONS = [
  { id: 'v1', label: 'Home is in a low-lying area or near poor street drainage', checked: false },
  { id: 'v2', label: 'Large overhanging trees or weak limbs near roof/power lines', checked: false },
  { id: 'v3', label: 'No backup generator or high-capacity battery power', checked: true },
  { id: 'v4', label: 'No basement or reinforced interior storm shelter', checked: false },
  { id: 'v5', label: 'Large unprotected windows facing prevailing winds', checked: false },
  { id: 'v6', label: 'Medical equipment or mobility needs during power outages', checked: false }
];

const DEFAULT_LAYOUT = [
  { id: 'banner', label: 'Active Alert Banner', visible: true },
  { id: 'stats', label: 'Summary Metrics', visible: true },
  { id: 'risks', label: 'Current Weather Risks', visible: true },
  { id: 'journal-prep', label: 'Recent Journal & Quick Checklist', visible: true },
  { id: 'reminders', label: 'Important Safety Reminders', visible: true }
];

const DEFAULT_CALENDAR = [
  { id: 'cal-1', title: 'Spring Storm Season Prep Check', date: '2027-01-15', type: 'seasonal', notes: 'Test NOAA weather radio and replace flashlight batteries.' },
  { id: 'cal-2', title: 'Heavy Rain & Runoff Risk Window', date: '2027-01-22', type: 'risk', notes: 'Monitor creek levels and clear street drains.' },
  { id: 'cal-3', title: 'Refresh Emergency Water Supply', date: '2027-02-01', type: 'prep', notes: 'Rotate stored drinking water containers.' }
];

const DEFAULT_PROFILE = {
  location: 'Downtown District',
  units: 'C',
  householdSize: 2,
  accessibility: 'none',
  notifications: { emergency: true, warning: true, watch: true, advisory: false }
};

const DEFAULT_ENTRIES = [
  {
    id: 'wl-1',
    title: 'Severe Thunderstorm Warning',
    severity: 'warning',
    status: 'active',
    location: 'Northside & Downtown',
    notes: 'Gusts up to 60 mph reported. Patio furniture secured and backup power banks charged.',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString()
  },
  {
    id: 'wl-2',
    title: 'Flash Flood Watch',
    severity: 'watch',
    status: 'monitoring',
    location: 'River Valley Corridor',
    notes: 'Heavy rainfall expected overnight. Drainage grates cleared near garage entrance.',
    timestamp: new Date(Date.now() - 1000 * 60 * 240).toISOString()
  },
  {
    id: 'wl-3',
    title: 'High Wind Advisory',
    severity: 'advisory',
    status: 'resolved',
    location: 'East Ridge',
    notes: 'Sustained winds subsided below 25 mph. No roof or fence damage observed.',
    timestamp: new Date(Date.now() - 1000 * 60 * 1440).toISOString()
  }
];

const DEFAULT_CHECKLIST = [
  { id: 'c1', category: 'Emergency Kit', label: '3-day drinking water supply (1 gal/person/day)', done: true },
  { id: 'c2', category: 'Emergency Kit', label: 'Flashlights, headlamps & spare batteries', done: true },
  { id: 'c3', category: 'Emergency Kit', label: 'First aid kit & essential medications', done: true },
  { id: 'c4', category: 'Emergency Kit', label: 'Non-perishable food & manual can opener', done: false },
  { id: 'c5', category: 'Home & Shelter', label: 'NOAA weather radio tested', done: true },
  { id: 'c6', category: 'Home & Shelter', label: 'Safe interior shelter room designated', done: true },
  { id: 'c7', category: 'Home & Shelter', label: 'Shut-off valve locations labeled', done: false },
  { id: 'c8', category: 'Communications', label: 'Family emergency contacts printed', done: false },
  { id: 'c9', category: 'Communications', label: 'Portable phone power banks charged', done: true },
  { id: 'c10', category: 'Evacuation', label: 'Vehicle fuel tank at least half full', done: false },
  { id: 'c11', category: 'Evacuation', label: 'Important documents in waterproof pouch', done: false },
  { id: 'c12', category: 'Evacuation', label: 'Regional evacuation routes reviewed', done: false }
];

const WEATHER_RISKS = [
  { name: 'High Wind / Gusts', level: 'moderate', desc: 'Gusts up to 60 mph possible in exposed zones.' },
  { name: 'Flash Flooding', level: 'moderate', desc: 'Monitor low-lying roads and drainage channels.' },
  { name: 'Lightning Activity', level: 'high', desc: 'Remain indoors and avoid open fields until clear.' },
  { name: 'Extreme Heat', level: 'low', desc: 'Normal seasonal conditions; stay hydrated.' }
];

const SAFETY_REMINDERS = [
  { title: 'Charge Backup Power', desc: 'Keep phone power banks and NOAA radio topped up.', urgent: true },
  { title: 'Secure Outdoor Items', desc: 'Move loose patio furniture and bins before dusk.', urgent: true },
  { title: 'Review Shelter Room', desc: 'Confirm interior windowless room is clear and stocked.', urgent: false },
  { title: 'Check Family Contacts', desc: 'Verify out-of-area rally contact number is current.', urgent: false }
];

const EMERGENCY_CONTACTS = [
  { name: 'Emergency Services', role: 'Life-threatening emergencies', phone: '911' },
  { name: 'Local Emergency Management', role: 'Shelter & evacuation updates', phone: '(555) 014-2200' },
  { name: 'Power Utility Outage Line', role: 'Downed lines & outages', phone: '(555) 019-8840' },
  { name: 'Family Rally Contact', role: 'Out-of-area check-in', phone: '(555) 012-3498' }
];

const VIEW_META = {
  dashboard: { title: 'Dashboard', subtitle: 'Severe-weather overview & readiness status' },
  journal: { title: 'Alert Journal', subtitle: 'Chronological log of weather alerts and field notes' },
  preparedness: { title: 'Preparedness', subtitle: 'Interactive household safety checklist' },
  'safety-plan': { title: 'Safety Plan', subtitle: 'Emergency contacts & quick-reference protocols' },
  profile: { title: 'Weather Profile', subtitle: 'Location, units, household & alert preferences' },
  calendar: { title: 'Risk Calendar', subtitle: 'Upcoming weather risks, prep tasks & seasonal safety dates' },
  translator: { title: 'Threat Translator', subtitle: 'Plain-language explanations & recommended safety actions' },
  explorer: { title: 'Pattern Explorer', subtitle: 'Interactive 7-day trends for temperature, rain, wind & pressure' },
  mapper: { title: 'Impact Mapper', subtitle: 'Mark flooding, fallen trees, road damage & outages on the map' },
  community: { title: 'Community', subtitle: 'Moderated local weather observations & verified reports' },
  locker: { title: 'Evidence Locker', subtitle: 'Organize photos, videos, documents & incident records' },
  history: { title: 'Weather History', subtitle: 'Unified chronological timeline of incidents & prep activities' }
};

const PATTERN_DATA = {
  days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  tempC: [24, 26, 22, 19, 21, 25, 27],
  rain: [2, 8, 24, 15, 4, 0, 1],
  wind: [12, 18, 34, 28, 16, 10, 14],
  pressure: [1016, 1012, 1004, 1008, 1015, 1019, 1018]
};
let activeMetric = 'temp';

const THREAT_GUIDE = [
  {
    term: 'Tornado Emergency',
    level: 'emergency',
    simple: 'A confirmed, large, and life-threatening tornado is moving toward a populated area.',
    actions: 'Go to a basement or interior windowless room on the lowest floor immediately. Protect your head and neck.'
  },
  {
    term: 'Severe Thunderstorm Warning',
    level: 'warning',
    simple: 'A storm producing dangerous winds (58+ mph) or large hail is happening right now or is imminent.',
    actions: 'Stay indoors away from windows, unplug sensitive electronics if safe, and avoid driving through heavy rain.'
  },
  {
    term: 'Flash Flood Warning',
    level: 'warning',
    simple: 'Rapid, dangerous flooding is occurring or about to occur due to intense rainfall or dam release.',
    actions: 'Move to higher ground right away. Never walk or drive through floodwater—turn around, don’t drown.'
  },
  {
    term: 'Flash Flood Watch',
    level: 'watch',
    simple: 'Weather conditions are favorable for sudden flooding, though it is not guaranteed yet.',
    actions: 'Stay alert for upgrades to a warning, charge devices, and avoid parking in low-lying areas.'
  },
  {
    term: 'High Wind Advisory',
    level: 'advisory',
    simple: 'Strong gusts are expected that could blow around loose objects or knock down small tree limbs.',
    actions: 'Secure outdoor furniture and trash bins, and use extra caution when driving high-profile vehicles.'
  },
  {
    term: 'Heat Advisory',
    level: 'advisory',
    simple: 'Hot temperatures and humidity may cause heat-related illness during prolonged outdoor activity.',
    actions: 'Drink water regularly, take breaks in shade or AC, and check on elderly neighbors and pets.'
  }
];

function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveState(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

let entries = loadState(STORAGE_KEYS.entries, DEFAULT_ENTRIES);
let checklist = loadState(STORAGE_KEYS.checklist, DEFAULT_CHECKLIST);
let profile = loadState(STORAGE_KEYS.profile, DEFAULT_PROFILE);
let calendarEvents = loadState(STORAGE_KEYS.calendar, DEFAULT_CALENDAR);
let dashboardLayout = loadState(STORAGE_KEYS.layout, DEFAULT_LAYOUT);
let vulnItems = loadState(STORAGE_KEYS.vuln, VULN_QUESTIONS);
let diaryData = loadState(STORAGE_KEYS.diary, DEFAULT_DIARY);
let hazards = loadState(STORAGE_KEYS.hazards, DEFAULT_HAZARDS);
let communityReports = loadState(STORAGE_KEYS.community, DEFAULT_COMMUNITY);
let lockerItems = loadState(STORAGE_KEYS.locker, DEFAULT_LOCKER);
let actionPlans = loadState(STORAGE_KEYS.actionPlans, DEFAULT_ACTION_PLANS);
let contacts = loadState(STORAGE_KEYS.contacts, EMERGENCY_CONTACTS.map((c, i) => ({ id: `ct-${i}`, ...c })));
let familyTasks = loadState(STORAGE_KEYS.family, DEFAULT_FAMILY_TASKS);

function formatTime(iso) {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

function getReadiness() {
  const done = checklist.filter((i) => i.done).length;
  const total = checklist.length || 1;
  return { done, total, pct: Math.round((done / total) * 100) };
}

function switchView(viewName) {
  document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
  document.getElementById(`view-${viewName}`).classList.add('active');

  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });

  const meta = VIEW_META[viewName];
  document.getElementById('page-title').textContent = meta.title;
  document.getElementById('page-subtitle').textContent = meta.subtitle;
  document.getElementById('sidebar').classList.remove('open');
}

function renderEntryCard(entry, compact = false) {
  return `
    <article class="entry-card ${entry.severity}">
      <div class="entry-top">
        <span class="entry-title">${escapeHtml(entry.title)}</span>
        <div>
          <span class="sev-badge ${entry.severity}">${entry.severity}</span>
          <span class="status-tag ${entry.status}">${entry.status}</span>
        </div>
      </div>
      <div class="entry-meta">
        <span>${escapeHtml(entry.location)}</span>
        <span>${formatTime(entry.timestamp)}</span>
      </div>
      ${entry.notes ? `<p class="entry-notes">${escapeHtml(entry.notes)}</p>` : ''}
      ${entry.photo ? `<img src="${entry.photo}" alt="Incident photo" style="margin-top:8px;max-width:100%;max-height:180px;border-radius:8px;object-fit:cover;border:1px solid var(--border);" />` : ''}
      ${compact ? '' : `
        <div class="entry-actions">
          <button class="mini-btn" data-toggle-status="${entry.id}">
            ${entry.status === 'resolved' ? 'Reopen' : 'Mark Resolved'}
          </button>
          <button class="mini-btn danger" data-delete-entry="${entry.id}">Delete</button>
        </div>
      `}
    </article>
  `;
}

function renderDashboard() {
  const activeCount = entries.filter((e) => e.status === 'active').length;
  const resolvedCount = entries.filter((e) => e.status === 'resolved').length;
  const hasEmergency = entries.some((e) => e.status === 'active' && e.severity === 'emergency');
  const hasWarning = entries.some((e) => e.status === 'active' && (e.severity === 'warning' || e.severity === 'watch'));
  const readiness = getReadiness();

  document.getElementById('stat-active').textContent = activeCount;
  document.getElementById('stat-total').textContent = entries.length;
  document.getElementById('stat-resolved').textContent = resolvedCount;
  document.getElementById('stat-readiness').textContent = `${readiness.pct}%`;
  document.getElementById('stat-readiness-bar').style.width = `${readiness.pct}%`;
  document.getElementById('nav-alert-count').textContent = activeCount;

  const banner = document.getElementById('active-banner');
  const bannerTitle = document.getElementById('banner-title');
  const bannerDesc = document.getElementById('banner-desc');
  banner.classList.remove('has-warning', 'has-emergency');

  if (hasEmergency) {
    banner.classList.add('has-emergency');
    bannerTitle.textContent = 'Active Emergency Alert';
    bannerDesc.textContent = 'Take immediate shelter and follow official emergency management instructions.';
  } else if (hasWarning) {
    banner.classList.add('has-warning');
    bannerTitle.textContent = `${activeCount} Active Severe-Weather Alert${activeCount === 1 ? '' : 's'}`;
    bannerDesc.textContent = 'Monitor conditions closely and verify your emergency kit is accessible.';
  } else {
    bannerTitle.textContent = 'No Active Emergencies';
    bannerDesc.textContent = 'All monitored severe-weather alerts are currently resolved or under routine watch.';
  }

  const recentEl = document.getElementById('recent-entries');
  recentEl.innerHTML = entries.length
    ? entries.slice(0, 3).map((e) => renderEntryCard(e, true)).join('')
    : '<p class="empty-state">No weather alerts logged yet.</p>';

  const quickEl = document.getElementById('dashboard-checklist');
  quickEl.innerHTML = checklist.slice(0, 5).map((item) => `
    <label class="quick-item ${item.done ? 'done' : ''}">
      <input type="checkbox" data-check-id="${item.id}" ${item.done ? 'checked' : ''} />
      <span>${escapeHtml(item.label)}</span>
    </label>
  `).join('');

  const risksEl = document.getElementById('weather-risks');
  risksEl.innerHTML = WEATHER_RISKS.map((r) => `
    <div class="risk-card">
      <div class="risk-card-top">
        <span class="risk-name">${escapeHtml(r.name)}</span>
        <span class="risk-level ${r.level}">${r.level}</span>
      </div>
      <p class="risk-desc">${escapeHtml(r.desc)}</p>
    </div>
  `).join('');

  const remindersEl = document.getElementById('safety-reminders');
  remindersEl.innerHTML = SAFETY_REMINDERS.map((r) => `
    <div class="reminder-item">
      <span class="reminder-dot ${r.urgent ? 'urgent' : ''}" aria-hidden="true"></span>
      <div>
        <strong>${escapeHtml(r.title)}</strong>
        <span>${escapeHtml(r.desc)}</span>
      </div>
    </div>
  `).join('');
}

function renderJournal() {
  const query = document.getElementById('search-input').value.trim().toLowerCase();
  const severity = document.getElementById('filter-severity').value;
  const status = document.getElementById('filter-status').value;

  const filtered = entries.filter((e) => {
    const matchesQuery = !query ||
      e.title.toLowerCase().includes(query) ||
      e.location.toLowerCase().includes(query) ||
      e.notes.toLowerCase().includes(query);
    const matchesSeverity = severity === 'all' || e.severity === severity;
    const matchesStatus = status === 'all' || e.status === status;
    return matchesQuery && matchesSeverity && matchesStatus;
  });

  const listEl = document.getElementById('journal-list');
  listEl.innerHTML = filtered.length
    ? filtered.map((e) => renderEntryCard(e, false)).join('')
    : '<p class="empty-state">No matching journal entries found.</p>';
}

function renderPreparedness() {
  const readiness = getReadiness();
  document.getElementById('prep-percent').textContent = `${readiness.pct}%`;
  document.getElementById('prep-summary-text').textContent =
    `${readiness.done} of ${readiness.total} preparedness items completed.`;

  const categories = [...new Set(checklist.map((i) => i.category))];
  const grid = document.getElementById('checklist-categories');
  grid.innerHTML = categories.map((cat) => {
    const items = checklist.filter((i) => i.category === cat);
    return `
      <div class="panel">
        <div class="panel-header"><h2>${escapeHtml(cat)}</h2></div>
        <div>
          ${items.map((item) => `
            <label class="check-item ${item.done ? 'done' : ''}">
              <input type="checkbox" data-check-id="${item.id}" ${item.done ? 'checked' : ''} />
              <span>${escapeHtml(item.label)}</span>
            </label>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');
}

function renderContacts() {
  document.getElementById('contact-list').innerHTML = contacts.length
    ? contacts.map((c) => `
      <div class="contact-item">
        <div>
          <div class="contact-name">${escapeHtml(c.name)}</div>
          <div class="contact-role">${escapeHtml(c.role)}</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <span class="contact-phone">${escapeHtml(c.phone)}</span>
          <button type="button" class="mini-btn danger" data-delete-ct="${c.id}">Remove</button>
        </div>
      </div>
    `).join('')
    : '<p class="empty-state">No emergency contacts saved yet.</p>';
}

function renderProfile() {
  document.getElementById('prof-location').value = profile.location;
  document.getElementById('prof-units').value = profile.units;
  document.getElementById('prof-household').value = profile.householdSize;
  document.getElementById('prof-accessibility').value = profile.accessibility;
  document.getElementById('pref-emergency').checked = !!profile.notifications.emergency;
  document.getElementById('pref-warning').checked = !!profile.notifications.warning;
  document.getElementById('pref-watch').checked = !!profile.notifications.watch;
  document.getElementById('pref-advisory').checked = !!profile.notifications.advisory;
}

function renderCalendar() {
  const listEl = document.getElementById('calendar-list');
  const sorted = [...calendarEvents].sort((a, b) => a.date.localeCompare(b.date));
  const typeMeta = {
    risk: { label: 'Weather Risk', cls: 'warning' },
    prep: { label: 'Prep Activity', cls: 'advisory' },
    seasonal: { label: 'Seasonal Date', cls: 'watch' }
  };
  listEl.innerHTML = sorted.length
    ? sorted.map((ev) => {
        const meta = typeMeta[ev.type] || typeMeta.prep;
        return `
          <article class="entry-card ${meta.cls}">
            <div class="entry-top">
              <span class="entry-title">${escapeHtml(ev.title)}</span>
              <span class="sev-badge ${meta.cls}">${meta.label}</span>
            </div>
            <div class="entry-meta"><span>${escapeHtml(ev.date)}</span></div>
            ${ev.notes ? `<p class="entry-notes">${escapeHtml(ev.notes)}</p>` : ''}
            <div class="entry-actions">
              <button class="mini-btn danger" data-delete-cal="${ev.id}">Remove</button>
            </div>
          </article>
        `;
      }).join('')
    : '<p class="empty-state">No upcoming calendar events yet.</p>';
}

function applyDashboardLayout() {
  const container = document.getElementById('dashboard-widgets');
  dashboardLayout.forEach((w) => {
    const el = container.querySelector(`[data-widget="${w.id}"]`);
    if (el) {
      el.style.display = w.visible ? '' : 'none';
      container.appendChild(el);
    }
  });

  const listEl = document.getElementById('widget-order-list');
  listEl.innerHTML = dashboardLayout.map((w, idx) => `
    <div style="display:flex;align-items:center;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border);gap:8px;">
      <label class="quick-item" style="border:none;padding:0;">
        <input type="checkbox" data-widget-toggle="${w.id}" ${w.visible ? 'checked' : ''} />
        <span>${escapeHtml(w.label)}</span>
      </label>
      <div style="display:flex;gap:4px;">
        <button type="button" class="mini-btn" data-widget-move="${w.id}" data-dir="-1" ${idx === 0 ? 'disabled' : ''}>↑</button>
        <button type="button" class="mini-btn" data-widget-move="${w.id}" data-dir="1" ${idx === dashboardLayout.length - 1 ? 'disabled' : ''}>↓</button>
      </div>
    </div>
  `).join('');
}

function renderTranslator() {
  const q = document.getElementById('translator-search').value.trim().toLowerCase();
  const lvl = document.getElementById('translator-filter').value;
  const matches = THREAT_GUIDE.filter((item) => {
    const okQ = !q || item.term.toLowerCase().includes(q) || item.simple.toLowerCase().includes(q) || item.actions.toLowerCase().includes(q);
    const okL = lvl === 'all' || item.level === lvl;
    return okQ && okL;
  });
  const el = document.getElementById('translator-results');
  el.innerHTML = matches.length
    ? matches.map((item) => `
        <article class="entry-card ${item.level}">
          <div class="entry-top">
            <span class="entry-title">${escapeHtml(item.term)}</span>
            <span class="sev-badge ${item.level}">${item.level}</span>
          </div>
          <p class="entry-notes" style="margin-bottom:6px;"><strong>What it means:</strong> ${escapeHtml(item.simple)}</p>
          <p class="entry-notes"><strong>What to consider:</strong> ${escapeHtml(item.actions)}</p>
        </article>
      `).join('')
    : '<p class="empty-state">No matching weather warning terms found.</p>';
}

function renderExplorer() {
  const chartEl = document.getElementById('explorer-chart');
  const summaryEl = document.getElementById('explorer-summary');
  const isF = profile.units === 'F';
  const meta = {
    temp: {
      values: PATTERN_DATA.tempC.map((c) => (isF ? Math.round((c * 9) / 5 + 32) : c)),
      unit: isF ? '°F' : '°C',
      max: isF ? 95 : 35,
      cls: '',
      text: `Daily temperature trend displayed in ${isF ? 'Fahrenheit (°F)' : 'Celsius (°C)'} based on your Weather Profile.`
    },
    rain: {
      values: PATTERN_DATA.rain,
      unit: ' mm',
      max: 30,
      cls: 'rain',
      text: 'Peak rainfall mid-week (Wed–Thu) indicates elevated localized runoff and flash-flood watch potential.'
    },
    wind: {
      values: PATTERN_DATA.wind,
      unit: ' mph',
      max: 40,
      cls: 'wind',
      text: 'Strongest gusts peak on Wednesday at 34 mph; secure loose outdoor items ahead of mid-week.'
    },
    pressure: {
      values: PATTERN_DATA.pressure,
      unit: ' hPa',
      max: 1030,
      min: 995,
      cls: 'pressure',
      text: 'Notable barometric drop on Wednesday signals an approaching storm system followed by high-pressure recovery.'
    }
  }[activeMetric];

  summaryEl.textContent = meta.text;
  const minVal = meta.min ?? 0;
  chartEl.innerHTML = meta.values.map((v, i) => {
    const pct = Math.max(8, Math.round(((v - minVal) / (meta.max - minVal)) * 100));
    return `
      <div class="bar-col">
        <span class="bar-val">${v}${meta.unit}</span>
        <div class="bar-fill ${meta.cls}" style="height:${pct}%"></div>
        <span class="bar-label">${PATTERN_DATA.days[i]}</span>
      </div>
    `;
  }).join('');
}

function renderVulnerability() {
  const listEl = document.getElementById('vuln-questionnaire');
  listEl.innerHTML = vulnItems.map((v) => `
    <label class="check-item">
      <input type="checkbox" data-vuln-id="${v.id}" ${v.checked ? 'checked' : ''} />
      <span>${escapeHtml(v.label)}</span>
    </label>
  `).join('');

  const count = vulnItems.filter((v) => v.checked).length;
  const badge = document.getElementById('vuln-badge');
  const summary = document.getElementById('vuln-summary');
  if (count >= 4) {
    badge.className = 'sev-badge emergency';
    badge.textContent = 'Elevated Risk';
    summary.textContent = `${count} vulnerabilities identified — prioritize backup power, drainage checks, and shelter planning.`;
  } else if (count >= 2) {
    badge.className = 'sev-badge warning';
    badge.textContent = 'Moderate Risk';
    summary.textContent = `${count} vulnerabilities identified — schedule preventative maintenance before severe weather.`;
  } else {
    badge.className = 'sev-badge advisory';
    badge.textContent = 'Low Risk';
    summary.textContent = `${count} vulnerability identified — maintain routine preparedness checks.`;
  }
}

function renderDiary() {
  document.getElementById('diary-before').value = diaryData.before || '';
  document.getElementById('diary-during').value = diaryData.during || '';
  document.getElementById('diary-after').value = diaryData.after || '';
}

function renderHazards() {
  const pinsEl = document.getElementById('map-pins');
  const listEl = document.getElementById('hazard-list');
  const labels = {
    flood: { text: 'Flooding', cls: 'advisory' },
    tree: { text: 'Fallen Tree', cls: 'watch' },
    road: { text: 'Road Damage', cls: 'warning' },
    power: { text: 'Power Outage', cls: 'emergency' }
  };
  pinsEl.innerHTML = hazards.map((h) => `
    <div class="map-pin ${h.type}" style="left:${h.x}%;top:${h.y}%;" title="${escapeHtml(h.desc)}"></div>
  `).join('');
  listEl.innerHTML = hazards.length
    ? hazards.map((h) => {
        const m = labels[h.type] || labels.flood;
        return `
          <article class="entry-card ${m.cls}">
            <div class="entry-top">
              <span class="sev-badge ${m.cls}">${m.text}</span>
              <button class="mini-btn danger" data-delete-hazard="${h.id}">Remove</button>
            </div>
            <p class="entry-notes">${escapeHtml(h.desc)}</p>
          </article>
        `;
      }).join('')
    : '<p class="empty-state">Click anywhere on the map to record a hazard.</p>';
}

function renderCommunity() {
  const listEl = document.getElementById('community-list');
  listEl.innerHTML = communityReports.length
    ? communityReports.map((r) => `
        <article class="entry-card ${r.verified ? 'advisory' : 'watch'}">
          <div class="entry-top">
            <span class="entry-title">${escapeHtml(r.author)} &middot; ${escapeHtml(r.area)}</span>
            <span class="status-tag ${r.verified ? 'resolved' : ''}">${r.verified ? 'Verified' : 'Pending Review'}</span>
          </div>
          <p class="entry-notes">${escapeHtml(r.text)}</p>
          <div class="entry-actions">
            <span style="font-size:11px;color:var(--text-muted);margin-right:auto;">${escapeHtml(r.time)}</span>
            ${r.verified ? '' : `<button class="mini-btn" data-verify-comm="${r.id}">Verify</button>`}
            <button class="mini-btn danger" data-delete-comm="${r.id}">Remove</button>
          </div>
        </article>
      `).join('')
    : '<p class="empty-state">No community observations submitted yet.</p>';
}

function renderLocker() {
  const filter = document.getElementById('locker-filter').value;
  const listEl = document.getElementById('locker-list');
  const typeMeta = {
    photo: { label: 'Photograph', cls: 'advisory' },
    video: { label: 'Video', cls: 'warning' },
    document: { label: 'Document', cls: 'watch' },
    record: { label: 'Incident Record', cls: 'emergency' }
  };
  const items = lockerItems.filter((i) => filter === 'all' || i.type === filter);
  listEl.innerHTML = items.length
    ? items.map((i) => {
        const m = typeMeta[i.type] || typeMeta.record;
        return `
          <article class="entry-card ${m.cls}">
            <div class="entry-top">
              <span class="entry-title">${escapeHtml(i.title)}</span>
              <span class="sev-badge ${m.cls}">${m.label}</span>
            </div>
            <div class="entry-meta"><span>${escapeHtml(i.date)}</span></div>
            ${i.notes ? `<p class="entry-notes">${escapeHtml(i.notes)}</p>` : ''}
            <div class="entry-actions">
              <button class="mini-btn danger" data-delete-ev="${i.id}">Remove</button>
            </div>
          </article>
        `;
      }).join('')
    : '<p class="empty-state">No evidence records in this category.</p>';
}

function renderHistory() {
  const combined = [
    ...entries.map((e) => ({ date: e.timestamp.slice(0, 10), kind: 'Incident', cls: e.severity, title: e.title, detail: `${e.location} — ${e.notes || e.status}` })),
    ...calendarEvents.map((c) => ({ date: c.date, kind: 'Preparedness', cls: 'watch', title: c.title, detail: c.notes || c.type })),
    ...lockerItems.map((l) => ({ date: l.date, kind: 'Evidence', cls: 'advisory', title: l.title, detail: l.notes || l.type })),
    ...communityReports.map((r) => ({ date: new Date().toISOString().slice(0, 10), kind: 'Observation', cls: r.verified ? 'advisory' : 'warning', title: `${r.author} (${r.area})`, detail: r.text }))
  ].sort((a, b) => b.date.localeCompare(a.date));

  document.getElementById('history-count').textContent = `${combined.length} records`;
  document.getElementById('history-timeline').innerHTML = combined.length
    ? combined.map((item) => `
        <article class="entry-card ${item.cls}">
          <div class="entry-top">
            <span class="entry-title">${escapeHtml(item.title)}</span>
            <span class="sev-badge ${item.cls}">${item.kind}</span>
          </div>
          <div class="entry-meta"><span>${escapeHtml(item.date)}</span></div>
          <p class="entry-notes">${escapeHtml(item.detail)}</p>
        </article>
      `).join('')
    : '<p class="empty-state">No weather history records yet.</p>';
}

function renderActionPlan() {
  const key = document.getElementById('plan-event-select').value;
  const plan = actionPlans[key] || { shelter: '', steps: '' };
  document.getElementById('plan-shelter').value = plan.shelter;
  document.getElementById('plan-steps').value = plan.steps;
}

function renderFamilyTasks() {
  const el = document.getElementById('family-tasks');
  if (!el) return;
  el.innerHTML = familyTasks.length
    ? familyTasks.map((t) => `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border);gap:8px;">
        <label class="quick-item ${t.done ? 'done' : ''}" style="border:none;padding:0;flex:1;">
          <input type="checkbox" data-fam-toggle="${t.id}" ${t.done ? 'checked' : ''} />
          <span><strong>${escapeHtml(t.member)}:</strong> ${escapeHtml(t.task)}</span>
        </label>
        <button type="button" class="mini-btn danger" data-fam-del="${t.id}">Remove</button>
      </div>
    `).join('')
    : '<p class="empty-state">No family responsibilities assigned yet.</p>';
}

function renderAll() {
  renderDashboard();
  renderJournal();
  renderPreparedness();
  renderVulnerability();
  renderContacts();
  renderProfile();
  renderCalendar();
  renderTranslator();
  renderExplorer();
  renderDiary();
  renderHazards();
  renderCommunity();
  renderLocker();
  renderHistory();
  renderActionPlan();
  renderFamilyTasks();
  applyDashboardLayout();
}

function openModal() {
  const modal = document.getElementById('entry-modal');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.getElementById('entry-title').focus();
}

function closeModal() {
  const modal = document.getElementById('entry-modal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.getElementById('entry-form').reset();
}

// Event Listeners
document.getElementById('current-date').textContent = new Date().toLocaleDateString(undefined, {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
  year: 'numeric'
});

document.querySelectorAll('.nav-item').forEach((btn) => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

document.querySelectorAll('[data-jump]').forEach((btn) => {
  btn.addEventListener('click', () => switchView(btn.dataset.jump));
});

document.getElementById('menu-toggle').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});

document.getElementById('btn-new-entry').addEventListener('click', openModal);
document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-cancel').addEventListener('click', closeModal);

document.getElementById('entry-modal').addEventListener('click', (e) => {
  if (e.target.id === 'entry-modal') closeModal();
});

document.getElementById('entry-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const saveEntry = (photoData) => {
    const newEntry = {
      id: `wl-${Date.now()}`,
      title: document.getElementById('entry-title').value.trim(),
      severity: document.getElementById('entry-severity').value,
      status: document.getElementById('entry-status').value,
      location: document.getElementById('entry-location').value.trim(),
      notes: document.getElementById('entry-notes').value.trim(),
      photo: photoData || '',
      timestamp: new Date().toISOString()
    };
    entries.unshift(newEntry);
    saveState(STORAGE_KEYS.entries, entries);
    closeModal();
    document.getElementById('locker-form').addEventListener('submit', (e) => {
  e.preventDefault();
  lockerItems.unshift({
    id: `ev-${Date.now()}`,
    title: document.getElementById('ev-title').value.trim(),
    type: document.getElementById('ev-type').value,
    date: document.getElementById('ev-date').value,
    notes: document.getElementById('ev-notes').value.trim()
  });
  saveState(STORAGE_KEYS.locker, lockerItems);
  e.target.reset();
  renderLocker();
});

document.getElementById('locker-filter').addEventListener('change', renderLocker);

document.body.addEventListener('click', (e) => {
  const delEv = e.target.closest('[data-delete-ev]');
  if (delEv) {
    lockerItems = lockerItems.filter((i) => i.id !== delEv.dataset.deleteEv);
    saveState(STORAGE_KEYS.locker, lockerItems);
    renderLocker();
  }
});

document.getElementById('plan-event-select').addEventListener('change', renderActionPlan);
document.getElementById('save-plan-btn').addEventListener('click', () => {
  const key = document.getElementById('plan-event-select').value;
  actionPlans[key] = {
    shelter: document.getElementById('plan-shelter').value.trim(),
    steps: document.getElementById('plan-steps').value.trim()
  };
  saveState(STORAGE_KEYS.actionPlans, actionPlans);
  const badge = document.getElementById('plan-saved-badge');
  badge.style.display = 'inline-block';
  setTimeout(() => { badge.style.display = 'none'; }, 2500);
});

document.getElementById('prep-add-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const label = document.getElementById('prep-item-label').value.trim();
  const category = document.getElementById('prep-item-cat').value;
  if (!label) return;
  checklist.push({ id: `c-${Date.now()}`, category, label, done: false });
  saveState(STORAGE_KEYS.checklist, checklist);
  e.target.reset();
  renderDashboard();
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  contacts.unshift({
    id: `ct-${Date.now()}`,
    name: document.getElementById('ct-name').value.trim(),
    phone: document.getElementById('ct-phone').value.trim(),
    role: document.getElementById('ct-role').value
  });
  saveState(STORAGE_KEYS.contacts, contacts);
  e.target.reset();
  renderContacts();
});

document.body.addEventListener('click', (e) => {
  const delCt = e.target.closest('[data-delete-ct]');
  if (delCt) {
    contacts = contacts.filter((c) => c.id !== delCt.dataset.deleteCt);
    saveState(STORAGE_KEYS.contacts, contacts);
    renderContacts();
  }
});

renderAll();
    switchView('journal');
  };

  const fileInput = document.getElementById('entry-photo');
  const file = fileInput && fileInput.files ? fileInput.files[0] : null;
  if (file) {
    const reader = new FileReader();
    reader.onload = () => saveEntry(reader.result);
    reader.readAsDataURL(file);
  } else {
    saveEntry('');
  }
});

document.getElementById('search-input').addEventListener('input', renderJournal);
document.getElementById('filter-severity').addEventListener('change', renderJournal);
document.getElementById('filter-status').addEventListener('change', renderJournal);

document.body.addEventListener('change', (e) => {
  if (e.target.matches('[data-check-id]')) {
    const id = e.target.dataset.checkId;
    const item = checklist.find((i) => i.id === id);
    if (item) {
      item.done = e.target.checked;
      saveState(STORAGE_KEYS.checklist, checklist);
      renderDashboard();
      renderPreparedness();
    }
  }
});

document.body.addEventListener('click', (e) => {
  const toggleBtn = e.target.closest('[data-toggle-status]');
  if (toggleBtn) {
    const entry = entries.find((item) => item.id === toggleBtn.dataset.toggleStatus);
    if (entry) {
      entry.status = entry.status === 'resolved' ? 'active' : 'resolved';
      saveState(STORAGE_KEYS.entries, entries);
      document.getElementById('translator-search').addEventListener('input', renderTranslator);
document.getElementById('translator-filter').addEventListener('change', renderTranslator);

document.getElementById('explorer-tabs').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-metric]');
  if (!btn) return;
  activeMetric = btn.dataset.metric;
  document.querySelectorAll('#explorer-tabs .mini-btn').forEach((b) => b.classList.toggle('active', b === btn));
  renderExplorer();
});

document.getElementById('save-diary-btn').addEventListener('click', () => {
  diaryData = {
    before: document.getElementById('diary-before').value.trim(),
    during: document.getElementById('diary-during').value.trim(),
    after: document.getElementById('diary-after').value.trim()
  };
  saveState(STORAGE_KEYS.diary, diaryData);
document.getElementById('impact-map').addEventListener('click', (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
  const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
  const type = document.getElementById('pin-type').value;
  const descInput = document.getElementById('pin-desc');
  const desc = descInput.value.trim() || `Observed ${type} hazard at (${x}%, ${y}%).`;
  hazards.unshift({ id: `hz-${Date.now()}`, type, x, y, desc });
  saveState(STORAGE_KEYS.hazards, hazards);
  descInput.value = '';
  renderHazards();
});

document.body.addEventListener('click', (e) => {
  const delHz = e.target.closest('[data-delete-hazard]');
document.getElementById('community-form').addEventListener('submit', (e) => {
  e.preventDefault();
  communityReports.unshift({
    id: `cm-${Date.now()}`,
    author: document.getElementById('comm-author').value.trim(),
    area: document.getElementById('comm-area').value.trim(),
    text: document.getElementById('comm-obs').value.trim(),
    verified: false,
    time: 'Just now'
  });
  saveState(STORAGE_KEYS.community, communityReports);
  e.target.reset();
  renderCommunity();
});

document.body.addEventListener('click', (e) => {
  const verifyBtn = e.target.closest('[data-verify-comm]');
  if (verifyBtn) {
    const r = communityReports.find((item) => item.id === verifyBtn.dataset.verifyComm);
    if (r) {
      r.verified = true;
      saveState(STORAGE_KEYS.community, communityReports);
      renderCommunity();
    }
  }
  const delComm = e.target.closest('[data-delete-comm]');
  if (delComm) {
    communityReports = communityReports.filter((item) => item.id !== delComm.dataset.deleteComm);
    saveState(STORAGE_KEYS.community, communityReports);
    renderCommunity();
  }
});

// Voice-to-Journal (Web Speech API)
const voiceBtn = document.getElementById('btn-voice-note');
const voiceStatus = document.getElementById('voice-status');
const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let isRecording = false;

if (voiceBtn) {
  voiceBtn.addEventListener('click', () => {
    if (!SpeechRec) {
      voiceStatus.style.display = 'block';
      voiceStatus.textContent = 'Voice dictation is not supported in this browser. Please type your observation.';
      return;
    }
    if (!recognition) {
      recognition = new SpeechRec();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.onresult = (ev) => {
        const transcript = ev.results[0][0].transcript;
        const notesEl = document.getElementById('entry-notes');
        notesEl.value = notesEl.value ? `${notesEl.value} ${transcript}` : transcript;
      };
      recognition.onend = () => {
        isRecording = false;
        voiceBtn.textContent = 'Record Voice Note';
        voiceStatus.textContent = 'Voice note added to observations.';
      };
    }
    if (isRecording) {
      recognition.stop();
    } else {
      isRecording = true;
      voiceBtn.textContent = 'Stop Recording';
      voiceStatus.style.display = 'block';
      voiceStatus.textContent = 'Listening... speak your weather observation.';
      recognition.start();
    }
  });
}

document.getElementById('locker-form').addEventListener('submit', (e) => {
  e.preventDefault();
  lockerItems.unshift({
    id: `ev-${Date.now()}`,
    title: document.getElementById('ev-title').value.trim(),
    type: document.getElementById('ev-type').value,
    date: document.getElementById('ev-date').value,
    notes: document.getElementById('ev-notes').value.trim()
  });
  saveState(STORAGE_KEYS.locker, lockerItems);
  e.target.reset();
  renderLocker();
});

document.getElementById('locker-filter').addEventListener('change', renderLocker);

document.body.addEventListener('click', (e) => {
  const delEv = e.target.closest('[data-delete-ev]');
  if (delEv) {
    lockerItems = lockerItems.filter((i) => i.id !== delEv.dataset.deleteEv);
    saveState(STORAGE_KEYS.locker, lockerItems);
    renderLocker();
  }
});

document.getElementById('plan-event-select').addEventListener('change', renderActionPlan);
document.getElementById('save-plan-btn').addEventListener('click', () => {
  const key = document.getElementById('plan-event-select').value;
  actionPlans[key] = {
    shelter: document.getElementById('plan-shelter').value.trim(),
    steps: document.getElementById('plan-steps').value.trim()
  };
  saveState(STORAGE_KEYS.actionPlans, actionPlans);
  const badge = document.getElementById('plan-saved-badge');
  badge.style.display = 'inline-block';
  setTimeout(() => { badge.style.display = 'none'; }, 2500);
});

document.getElementById('prep-add-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const label = document.getElementById('prep-item-label').value.trim();
  const category = document.getElementById('prep-item-cat').value;
  if (!label) return;
  checklist.push({ id: `c-${Date.now()}`, category, label, done: false });
  saveState(STORAGE_KEYS.checklist, checklist);
  e.target.reset();
  renderDashboard();
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  contacts.unshift({
    id: `ct-${Date.now()}`,
    name: document.getElementById('ct-name').value.trim(),
    phone: document.getElementById('ct-phone').value.trim(),
    role: document.getElementById('ct-role').value
  });
  saveState(STORAGE_KEYS.contacts, contacts);
  e.target.reset();
  renderContacts();
});

document.body.addEventListener('click', (e) => {
  const delCt = e.target.closest('[data-delete-ct]');
  if (delCt) {
    contacts = contacts.filter((c) => c.id !== delCt.dataset.deleteCt);
    saveState(STORAGE_KEYS.contacts, contacts);
    renderContacts();
  }
});

renderAll();
    }
  }
  const delBtn = e.target.closest('[data-delete-entry]');
  if (delBtn) {
    entries = entries.filter((item) => item.id !== delBtn.dataset.deleteEntry);
    saveState(STORAGE_KEYS.entries, entries);
    document.getElementById('translator-search').addEventListener('input', renderTranslator);
document.getElementById('translator-filter').addEventListener('change', renderTranslator);

document.getElementById('explorer-tabs').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-metric]');
  if (!btn) return;
  activeMetric = btn.dataset.metric;
  document.querySelectorAll('#explorer-tabs .mini-btn').forEach((b) => b.classList.toggle('active', b === btn));
  renderExplorer();
});

document.getElementById('save-diary-btn').addEventListener('click', () => {
  diaryData = {
    before: document.getElementById('diary-before').value.trim(),
    during: document.getElementById('diary-during').value.trim(),
    after: document.getElementById('diary-after').value.trim()
  };
  saveState(STORAGE_KEYS.diary, diaryData);
document.getElementById('impact-map').addEventListener('click', (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
  const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
  const type = document.getElementById('pin-type').value;
  const descInput = document.getElementById('pin-desc');
  const desc = descInput.value.trim() || `Observed ${type} hazard at (${x}%, ${y}%).`;
  hazards.unshift({ id: `hz-${Date.now()}`, type, x, y, desc });
  saveState(STORAGE_KEYS.hazards, hazards);
  descInput.value = '';
  renderHazards();
});

document.body.addEventListener('click', (e) => {
  const delHz = e.target.closest('[data-delete-hazard]');
document.getElementById('community-form').addEventListener('submit', (e) => {
  e.preventDefault();
  communityReports.unshift({
    id: `cm-${Date.now()}`,
    author: document.getElementById('comm-author').value.trim(),
    area: document.getElementById('comm-area').value.trim(),
    text: document.getElementById('comm-obs').value.trim(),
    verified: false,
    time: 'Just now'
  });
  saveState(STORAGE_KEYS.community, communityReports);
  e.target.reset();
  renderCommunity();
});

document.body.addEventListener('click', (e) => {
  const verifyBtn = e.target.closest('[data-verify-comm]');
  if (verifyBtn) {
    const r = communityReports.find((item) => item.id === verifyBtn.dataset.verifyComm);
    if (r) {
      r.verified = true;
      saveState(STORAGE_KEYS.community, communityReports);
      renderCommunity();
    }
  }
  const delComm = e.target.closest('[data-delete-comm]');
  if (delComm) {
    communityReports = communityReports.filter((item) => item.id !== delComm.dataset.deleteComm);
    saveState(STORAGE_KEYS.community, communityReports);
    renderCommunity();
  }
});

// Voice-to-Journal (Web Speech API)
const voiceBtn = document.getElementById('btn-voice-note');
const voiceStatus = document.getElementById('voice-status');
const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let isRecording = false;

if (voiceBtn) {
  voiceBtn.addEventListener('click', () => {
    if (!SpeechRec) {
      voiceStatus.style.display = 'block';
      voiceStatus.textContent = 'Voice dictation is not supported in this browser. Please type your observation.';
      return;
    }
    if (!recognition) {
      recognition = new SpeechRec();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.onresult = (ev) => {
        const transcript = ev.results[0][0].transcript;
        const notesEl = document.getElementById('entry-notes');
        notesEl.value = notesEl.value ? `${notesEl.value} ${transcript}` : transcript;
      };
      recognition.onend = () => {
        isRecording = false;
        voiceBtn.textContent = 'Record Voice Note';
        voiceStatus.textContent = 'Voice note added to observations.';
      };
    }
    if (isRecording) {
      recognition.stop();
    } else {
      isRecording = true;
      voiceBtn.textContent = 'Stop Recording';
      voiceStatus.style.display = 'block';
      voiceStatus.textContent = 'Listening... speak your weather observation.';
      recognition.start();
    }
  });
}

document.getElementById('locker-form').addEventListener('submit', (e) => {
  e.preventDefault();
  lockerItems.unshift({
    id: `ev-${Date.now()}`,
    title: document.getElementById('ev-title').value.trim(),
    type: document.getElementById('ev-type').value,
    date: document.getElementById('ev-date').value,
    notes: document.getElementById('ev-notes').value.trim()
  });
  saveState(STORAGE_KEYS.locker, lockerItems);
  e.target.reset();
  renderLocker();
});

document.getElementById('locker-filter').addEventListener('change', renderLocker);

document.body.addEventListener('click', (e) => {
  const delEv = e.target.closest('[data-delete-ev]');
  if (delEv) {
    lockerItems = lockerItems.filter((i) => i.id !== delEv.dataset.deleteEv);
    saveState(STORAGE_KEYS.locker, lockerItems);
    renderLocker();
  }
});

document.getElementById('plan-event-select').addEventListener('change', renderActionPlan);
document.getElementById('save-plan-btn').addEventListener('click', () => {
  const key = document.getElementById('plan-event-select').value;
  actionPlans[key] = {
    shelter: document.getElementById('plan-shelter').value.trim(),
    steps: document.getElementById('plan-steps').value.trim()
  };
  saveState(STORAGE_KEYS.actionPlans, actionPlans);
  const badge = document.getElementById('plan-saved-badge');
  badge.style.display = 'inline-block';
  setTimeout(() => { badge.style.display = 'none'; }, 2500);
});

document.getElementById('prep-add-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const label = document.getElementById('prep-item-label').value.trim();
  const category = document.getElementById('prep-item-cat').value;
  if (!label) return;
  checklist.push({ id: `c-${Date.now()}`, category, label, done: false });
  saveState(STORAGE_KEYS.checklist, checklist);
  e.target.reset();
  renderDashboard();
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  contacts.unshift({
    id: `ct-${Date.now()}`,
    name: document.getElementById('ct-name').value.trim(),
    phone: document.getElementById('ct-phone').value.trim(),
    role: document.getElementById('ct-role').value
  });
  saveState(STORAGE_KEYS.contacts, contacts);
  e.target.reset();
  renderContacts();
});

document.body.addEventListener('click', (e) => {
  const delCt = e.target.closest('[data-delete-ct]');
  if (delCt) {
    contacts = contacts.filter((c) => c.id !== delCt.dataset.deleteCt);
    saveState(STORAGE_KEYS.contacts, contacts);
    renderContacts();
  }
});

renderAll();
  }
});

document.getElementById('profile-form').addEventListener('submit', (e) => {
  e.preventDefault();
  profile = {
    location: document.getElementById('prof-location').value.trim(),
    units: document.getElementById('prof-units').value,
    householdSize: Number(document.getElementById('prof-household').value) || 1,
    accessibility: document.getElementById('prof-accessibility').value,
    notifications: {
      emergency: document.getElementById('pref-emergency').checked,
      warning: document.getElementById('pref-warning').checked,
      watch: document.getElementById('pref-watch').checked,
      advisory: document.getElementById('pref-advisory').checked
    }
  };
  saveState(STORAGE_KEYS.profile, profile);
  const badge = document.getElementById('profile-saved-badge');
  badge.style.display = 'inline-block';
  setTimeout(() => { badge.style.display = 'none'; }, 2500);
});

document.getElementById('calendar-form').addEventListener('submit', (e) => {
  e.preventDefault();
  calendarEvents.push({
    id: `cal-${Date.now()}`,
    title: document.getElementById('cal-title').value.trim(),
    date: document.getElementById('cal-date').value,
    type: document.getElementById('cal-type').value,
    notes: document.getElementById('cal-notes').value.trim()
  });
  saveState(STORAGE_KEYS.calendar, calendarEvents);
  e.target.reset();
  renderCalendar();
});

document.body.addEventListener('click', (e) => {
  const delCal = e.target.closest('[data-delete-cal]');
  if (delCal) {
    calendarEvents = calendarEvents.filter((ev) => ev.id !== delCal.dataset.deleteCal);
    saveState(STORAGE_KEYS.calendar, calendarEvents);
    renderCalendar();
  }
});

document.getElementById('toggle-customize').addEventListener('click', () => {
  const panel = document.getElementById('customize-panel');
  panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
});

document.body.addEventListener('change', (e) => {
  if (e.target.matches('[data-widget-toggle]')) {
    const item = dashboardLayout.find((w) => w.id === e.target.dataset.widgetToggle);
    if (item) {
      item.visible = e.target.checked;
      saveState(STORAGE_KEYS.layout, dashboardLayout);
      applyDashboardLayout();
    }
  }
});

document.body.addEventListener('click', (e) => {
  const moveBtn = e.target.closest('[data-widget-move]');
  if (moveBtn) {
    const idx = dashboardLayout.findIndex((w) => w.id === moveBtn.dataset.widgetMove);
    const next = idx + Number(moveBtn.dataset.dir);
    if (idx >= 0 && next >= 0 && next < dashboardLayout.length) {
      const [moved] = dashboardLayout.splice(idx, 1);
      dashboardLayout.splice(next, 0, moved);
      saveState(STORAGE_KEYS.layout, dashboardLayout);
      applyDashboardLayout();
    }
  }
});

document.getElementById('translator-search').addEventListener('input', renderTranslator);
document.getElementById('translator-filter').addEventListener('change', renderTranslator);

document.getElementById('explorer-tabs').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-metric]');
  if (!btn) return;
  activeMetric = btn.dataset.metric;
  document.querySelectorAll('#explorer-tabs .mini-btn').forEach((b) => b.classList.toggle('active', b === btn));
  renderExplorer();
});

document.getElementById('save-diary-btn').addEventListener('click', () => {
  diaryData = {
    before: document.getElementById('diary-before').value.trim(),
    during: document.getElementById('diary-during').value.trim(),
    after: document.getElementById('diary-after').value.trim()
  };
  saveState(STORAGE_KEYS.diary, diaryData);
document.getElementById('impact-map').addEventListener('click', (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
  const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
  const type = document.getElementById('pin-type').value;
  const descInput = document.getElementById('pin-desc');
  const desc = descInput.value.trim() || `Observed ${type} hazard at (${x}%, ${y}%).`;
  hazards.unshift({ id: `hz-${Date.now()}`, type, x, y, desc });
  saveState(STORAGE_KEYS.hazards, hazards);
  descInput.value = '';
  renderHazards();
});

document.body.addEventListener('click', (e) => {
  const delHz = e.target.closest('[data-delete-hazard]');
document.getElementById('community-form').addEventListener('submit', (e) => {
  e.preventDefault();
  communityReports.unshift({
    id: `cm-${Date.now()}`,
    author: document.getElementById('comm-author').value.trim(),
    area: document.getElementById('comm-area').value.trim(),
    text: document.getElementById('comm-obs').value.trim(),
    verified: false,
    time: 'Just now'
  });
  saveState(STORAGE_KEYS.community, communityReports);
  e.target.reset();
  renderCommunity();
});

document.body.addEventListener('click', (e) => {
  const verifyBtn = e.target.closest('[data-verify-comm]');
  if (verifyBtn) {
    const r = communityReports.find((item) => item.id === verifyBtn.dataset.verifyComm);
    if (r) {
      r.verified = true;
      saveState(STORAGE_KEYS.community, communityReports);
      renderCommunity();
    }
  }
  const delComm = e.target.closest('[data-delete-comm]');
  if (delComm) {
    communityReports = communityReports.filter((item) => item.id !== delComm.dataset.deleteComm);
    saveState(STORAGE_KEYS.community, communityReports);
    renderCommunity();
  }
});

// Voice-to-Journal (Web Speech API)
const voiceBtn = document.getElementById('btn-voice-note');
const voiceStatus = document.getElementById('voice-status');
const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let isRecording = false;

if (voiceBtn) {
  voiceBtn.addEventListener('click', () => {
    if (!SpeechRec) {
      voiceStatus.style.display = 'block';
      voiceStatus.textContent = 'Voice dictation is not supported in this browser. Please type your observation.';
      return;
    }
    if (!recognition) {
      recognition = new SpeechRec();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.onresult = (ev) => {
        const transcript = ev.results[0][0].transcript;
        const notesEl = document.getElementById('entry-notes');
        notesEl.value = notesEl.value ? `${notesEl.value} ${transcript}` : transcript;
      };
      recognition.onend = () => {
        isRecording = false;
        voiceBtn.textContent = 'Record Voice Note';
        voiceStatus.textContent = 'Voice note added to observations.';
      };
    }
    if (isRecording) {
      recognition.stop();
    } else {
      isRecording = true;
      voiceBtn.textContent = 'Stop Recording';
      voiceStatus.style.display = 'block';
      voiceStatus.textContent = 'Listening... speak your weather observation.';
      recognition.start();
    }
  });
}

document.getElementById('locker-form').addEventListener('submit', (e) => {
  e.preventDefault();
  lockerItems.unshift({
    id: `ev-${Date.now()}`,
    title: document.getElementById('ev-title').value.trim(),
    type: document.getElementById('ev-type').value,
    date: document.getElementById('ev-date').value,
    notes: document.getElementById('ev-notes').value.trim()
  });
  saveState(STORAGE_KEYS.locker, lockerItems);
  e.target.reset();
  renderLocker();
});

document.getElementById('locker-filter').addEventListener('change', renderLocker);

document.body.addEventListener('click', (e) => {
  const delEv = e.target.closest('[data-delete-ev]');
  if (delEv) {
    lockerItems = lockerItems.filter((i) => i.id !== delEv.dataset.deleteEv);
    saveState(STORAGE_KEYS.locker, lockerItems);
    renderLocker();
  }
});

document.getElementById('plan-event-select').addEventListener('change', renderActionPlan);
document.getElementById('save-plan-btn').addEventListener('click', () => {
  const key = document.getElementById('plan-event-select').value;
  actionPlans[key] = {
    shelter: document.getElementById('plan-shelter').value.trim(),
    steps: document.getElementById('plan-steps').value.trim()
  };
  saveState(STORAGE_KEYS.actionPlans, actionPlans);
  const badge = document.getElementById('plan-saved-badge');
  badge.style.display = 'inline-block';
  setTimeout(() => { badge.style.display = 'none'; }, 2500);
});

document.getElementById('prep-add-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const label = document.getElementById('prep-item-label').value.trim();
  const category = document.getElementById('prep-item-cat').value;
  if (!label) return;
  checklist.push({ id: `c-${Date.now()}`, category, label, done: false });
  saveState(STORAGE_KEYS.checklist, checklist);
  e.target.reset();
  renderDashboard();
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  contacts.unshift({
    id: `ct-${Date.now()}`,
    name: document.getElementById('ct-name').value.trim(),
    phone: document.getElementById('ct-phone').value.trim(),
    role: document.getElementById('ct-role').value
  });
  saveState(STORAGE_KEYS.contacts, contacts);
  e.target.reset();
  renderContacts();
});

document.body.addEventListener('click', (e) => {
  const delCt = e.target.closest('[data-delete-ct]');
  if (delCt) {
    contacts = contacts.filter((c) => c.id !== delCt.dataset.deleteCt);
    saveState(STORAGE_KEYS.contacts, contacts);
    renderContacts();
  }
});

renderAll();

// Family Safety Coordination listeners
const familyForm = document.getElementById('family-form');
if (familyForm) {
  familyForm.addEventListener('submit', (e) => {
    e.preventDefault();
    familyTasks.push({
      id: `ft-${Date.now()}`,
      member: document.getElementById('fam-member').value.trim(),
      task: document.getElementById('fam-task').value.trim(),
      done: false
    });
    saveState(STORAGE_KEYS.family, familyTasks);
    e.target.reset();
    renderFamilyTasks();
  });
}

document.body.addEventListener('change', (e) => {
  if (e.target.matches('[data-fam-toggle]')) {
    const t = familyTasks.find((i) => i.id === e.target.dataset.famToggle);
    if (t) {
      t.done = e.target.checked;
      saveState(STORAGE_KEYS.family, familyTasks);
      renderFamilyTasks();
    }
  }
});

document.body.addEventListener('click', (e) => {
  const del = e.target.closest('[data-fam-del]');
  if (del) {
    familyTasks = familyTasks.filter((i) => i.id !== del.dataset.famDel);
    saveState(STORAGE_KEYS.family, familyTasks);
    renderFamilyTasks();
  }
});

// Emergency Meeting Point Planner
const MP_KEY = 'weatherlog_meeting_points_v1';
const defaultMP = {
  primary: 'Front sidewalk mailbox across the street',
  neighborhood: 'West Park Community Center (high ground)',
  regional: 'Out-of-area family rally contact residence'
};
const mpForm = document.getElementById('meeting-form');
if (mpForm) {
  const savedMP = loadState(MP_KEY, defaultMP);
  document.getElementById('mp-primary').value = savedMP.primary || '';
  document.getElementById('mp-neighborhood').value = savedMP.neighborhood || '';
  document.getElementById('mp-regional').value = savedMP.regional || '';
  mpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    saveState(MP_KEY, {
      primary: document.getElementById('mp-primary').value.trim(),
      neighborhood: document.getElementById('mp-neighborhood').value.trim(),
      regional: document.getElementById('mp-regional').value.trim()
    });
    const badge = document.getElementById('mp-saved-badge');
    badge.style.display = 'inline-block';
    setTimeout(() => { badge.style.display = 'none'; }, 2500);
  });
}

// Evacuation Readiness Assistant
const EVAC_KEY = 'weatherlog_evac_v1';
const defaultEvac = [
  { id: 'evac-1', label: 'Essential Belongings: 3 days of clothes, toiletries, blankets & snacks packed', done: false },
  { id: 'evac-2', label: 'Important Documents: IDs, insurance policies, deeds & medical lists in waterproof pouch', done: false },
  { id: 'evac-3', label: 'Transportation: Fuel tank ≥ half full (or EV charged) & spare tire checked', done: false },
  { id: 'evac-4', label: 'Route & Destination: Primary and backup evacuation routes mapped offline', done: false },
  { id: 'evac-5', label: 'Home Shutdown: Utilities turned off & doors/windows locked before departure', done: false },
  { id: 'evac-6', label: 'Check-In: Family rally contact notified of departure time and route', done: false }
];
let evacItems = loadState(EVAC_KEY, defaultEvac);
function renderEvac() {
  const el = document.getElementById('evac-checklist');
  if (!el) return;
  el.innerHTML = evacItems.map((i) => `
    <label class="check-item ${i.done ? 'done' : ''}">
      <input type="checkbox" data-evac-id="${i.id}" ${i.done ? 'checked' : ''} />
      <span>${escapeHtml(i.label)}</span>
    </label>
  `).join('');
  const done = evacItems.filter((i) => i.done).length;
  const pct = Math.round((done / evacItems.length) * 100);
  const badge = document.getElementById('evac-progress-badge');
  if (badge) {
    badge.textContent = `${pct}% Ready`;
    badge.className = `sev-badge ${pct === 100 ? 'advisory' : pct >= 50 ? 'watch' : 'warning'}`;
  }
}
document.body.addEventListener('change', (e) => {
  if (e.target.matches('[data-evac-id]')) {
    const item = evacItems.find((i) => i.id === e.target.dataset.evacId);
    if (item) {
      item.done = e.target.checked;
      saveState(EVAC_KEY, evacItems);
      renderEvac();
    }
  }
});
renderEvac();

// Printable Emergency Communications Card
function renderCommCard() {
  const el = document.getElementById('comm-card-preview');
  if (!el) return;
  const mp = loadState(MP_KEY, defaultMP);
  const topContacts = contacts.slice(0, 4).map((c) => `<li><strong>${escapeHtml(c.name)}</strong> (${escapeHtml(c.role)}): ${escapeHtml(c.phone)}</li>`).join('');
  el.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;">
      <div>
        <strong style="font-size:12px;text-transform:uppercase;color:var(--text-muted);">Household Profile</strong>
        <p style="font-size:13px;margin-top:4px;">Location: ${escapeHtml(profile.location)}<br/>Household Size: ${escapeHtml(profile.householdSize)}<br/>Medical/Access Note: ${escapeHtml(profile.accessibility)}</p>
      </div>
      <div>
        <strong style="font-size:12px;text-transform:uppercase;color:var(--text-muted);">Meeting Points</strong>
        <p style="font-size:13px;margin-top:4px;">Primary: ${escapeHtml(mp.primary)}<br/>Backup: ${escapeHtml(mp.neighborhood)}<br/>Regional: ${escapeHtml(mp.regional)}</p>
      </div>
      <div>
        <strong style="font-size:12px;text-transform:uppercase;color:var(--text-muted);">Key Contacts</strong>
        <ul style="font-size:13px;margin-top:4px;padding-left:16px;">${topContacts}</ul>
      </div>
    </div>
  `;
}
const printCardBtn = document.getElementById('print-comm-card');
if (printCardBtn) {
  printCardBtn.addEventListener('click', () => {
    renderCommCard();
    window.print();
  });
}
renderCommCard();

// Weather Emergency Simulator
const SIM_SCENARIOS = [
  {
    prompt: 'Flash Flood Warning: You are driving home and see water covering a low bridge ahead. You cannot see the road surface.',
    choices: [
      { text: 'Drive slowly through the water in a higher gear.', safe: false, result: 'Unsafe: Just 12 inches of rushing water can stall or sweep away most vehicles.' },
      { text: 'Turn around immediately and take a higher-elevation route.', safe: true, result: 'Safe decision: Turning around avoids hidden washouts and trapped-vehicle danger.' }
    ]
  },
  {
    prompt: 'Tornado Warning: Sirens sound while you are at home. High winds begin rattling the windows.',
    choices: [
      { text: 'Open several windows to equalize indoor air pressure.', safe: false, result: 'Unsafe: Opening windows wastes shelter time and allows flying debris indoors.' },
      { text: 'Move immediately to a basement or interior windowless room.', safe: true, result: 'Safe decision: Putting multiple walls between you and the storm maximizes protection.' }
    ]
  },
  {
    prompt: 'Power Outage (Heatwave): The power goes out in 37°C / 98°F heat and may stay off for 12+ hours.',
    choices: [
      { text: 'Open the refrigerator repeatedly to check if food is still cold.', safe: false, result: 'Unsafe: Opening the door lets cold air escape rapidly, spoiling food much faster.' },
      { text: 'Keep fridge closed, hydrate often, and move to the coolest shaded room.', safe: true, result: 'Safe decision: A closed fridge keeps food cold ~4 hrs and reduces heat stress.' }
    ]
  }
];
let simIndex = 0;
function renderSimulator() {
  const promptEl = document.getElementById('sim-prompt');
  const choicesEl = document.getElementById('sim-choices');
  const feedbackEl = document.getElementById('sim-feedback');
  const labelEl = document.getElementById('sim-step-label');
  if (!promptEl || !choicesEl) return;
  const sc = SIM_SCENARIOS[simIndex];
  labelEl.textContent = `Scenario ${simIndex + 1} / ${SIM_SCENARIOS.length}`;
  promptEl.textContent = sc.prompt;
  feedbackEl.style.display = 'none';
  choicesEl.innerHTML = sc.choices.map((c, idx) => `
    <button type="button" class="btn btn-secondary" style="justify-content:flex-start;text-align:left;" data-sim-choice="${idx}">
      ${escapeHtml(c.text)}
    </button>
  `).join('');
}
document.body.addEventListener('click', (e) => {
  const choiceBtn = e.target.closest('[data-sim-choice]');
  if (choiceBtn) {
    const c = SIM_SCENARIOS[simIndex].choices[Number(choiceBtn.dataset.simChoice)];
    const fb = document.getElementById('sim-feedback');
    fb.style.display = 'block';
    fb.style.borderColor = c.safe ? 'var(--safe)' : 'var(--emergency)';
    fb.style.background = c.safe ? 'var(--safe-bg)' : 'var(--emergency-bg)';
    fb.innerHTML = `<strong>${c.safe ? 'Recommended' : 'Risky Decision'}:</strong> ${escapeHtml(c.result)}`;
  }
  if (e.target.id === 'sim-next-btn') {
    simIndex = (simIndex + 1) % SIM_SCENARIOS.length;
    renderSimulator();
  }
});
renderSimulator();

// Decision-Making Challenge
const QUIZ_ITEMS = [
  {
    q: 'You hear thunder while outdoors at a park, even though it is not raining yet.',
    opts: ['Finish your walk because the storm is still far away.', 'Move indoors to a sturdy building or hard-top vehicle right away.', 'Stand under a tall isolated tree to stay dry.'],
    ans: 1,
    exp: 'If you can hear thunder, lightning is close enough to strike you. Never shelter under tall isolated trees.'
  },
  {
    q: 'A Severe Thunderstorm Watch is issued for your county for the next 4 hours.',
    opts: ['Ignore it until a Warning is issued.', 'Review your shelter room, charge devices, and monitor updates.', 'Drive to the nearest river bridge to watch the storm.'],
    ans: 1,
    exp: 'A Watch means conditions are favorable to develop. Prepare calmly so you can act fast if upgraded to a Warning.'
  },
  {
    q: 'After a heavy windstorm, you notice a downed power line resting across the sidewalk.',
    opts: ['Carefully step over it or move it with a wooden stick.', 'Stay far back (at least 35 ft) and call your utility outage line / 911.', 'Drive slowly over it since rubber tires insulate the car.'],
    ans: 1,
    exp: 'Always assume downed power lines are live and energized. Keep a wide perimeter and report immediately.'
  }
];
let quizIdx = 0;
let quizScore = 0;
let quizAnswered = false;
function renderQuiz() {
  const qEl = document.getElementById('quiz-question');
  const oEl = document.getElementById('quiz-options');
  const eEl = document.getElementById('quiz-explanation');
  const sEl = document.getElementById('quiz-score');
  if (!qEl || !oEl) return;
  const item = QUIZ_ITEMS[quizIdx];
  quizAnswered = false;
  sEl.textContent = `Score: ${quizScore} / ${QUIZ_ITEMS.length}`;
  qEl.textContent = `${quizIdx + 1}. ${item.q}`;
  eEl.style.display = 'none';
  oEl.innerHTML = item.opts.map((opt, idx) => `
    <button type="button" class="btn btn-secondary" style="justify-content:flex-start;text-align:left;" data-quiz-opt="${idx}">
      ${escapeHtml(opt)}
    </button>
  `).join('');
}
document.body.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-quiz-opt]');
  if (btn && !quizAnswered) {
    quizAnswered = true;
    const chosen = Number(btn.dataset.quizOpt);
    const item = QUIZ_ITEMS[quizIdx];
    const ok = chosen === item.ans;
    if (ok) quizScore++;
    document.getElementById('quiz-score').textContent = `Score: ${quizScore} / ${QUIZ_ITEMS.length}`;
    const eEl = document.getElementById('quiz-explanation');
    eEl.style.display = 'block';
    eEl.innerHTML = `<strong>${ok ? 'Correct!' : 'Not quite:'}</strong> ${escapeHtml(item.exp)}`;
  }
  if (e.target.id === 'quiz-next-btn') {
    quizIdx = (quizIdx + 1) % QUIZ_ITEMS.length;
    if (quizIdx === 0) quizScore = 0;
    renderQuiz();
  }
});
renderQuiz();

// Weather Knowledge Championship
const CHAMP_BANK = {
  beginner: { q: 'Which alert means dangerous weather is happening right now or imminent?', opts: ['Advisory', 'Watch', 'Warning'], ans: 2, pts: 10, exp: 'A Warning means the hazardous weather is occurring or about to occur—take immediate action.' },
  intermediate: { q: 'How many inches of fast-moving water can carry away most passenger vehicles?', opts: ['12 inches', '36 inches', '60 inches'], ans: 0, pts: 20, exp: 'Just 12 inches (30 cm) of rushing water is enough to sweep away most cars and SUVs.' },
  expert: { q: 'A rapid drop in barometric pressure generally signals what?', opts: ['Clear high-pressure weather', 'An approaching storm or low-pressure system', 'Immediate drought'], ans: 1, pts: 30, exp: 'Falling barometric pressure indicates a low-pressure system moving in, often bringing wind, rain, or storms.' }
};
let champPoints = 0;
function renderChamp() {
  const diff = document.getElementById('champ-difficulty').value;
  const item = CHAMP_BANK[diff];
  document.getElementById('champ-question').textContent = `[${diff.toUpperCase()}] ${item.q}`;
  document.getElementById('champ-exp').style.display = 'none';
  document.getElementById('champ-options').innerHTML = item.opts.map((o, i) => `
    <button type="button" class="btn btn-secondary" style="justify-content:flex-start;text-align:left;" data-champ-opt="${i}">${escapeHtml(o)}</button>
  `).join('');
  document.getElementById('champ-score').textContent = `Points: ${champPoints}`;
  const ach = champPoints >= 60 ? 'Weather Champion' : champPoints >= 30 ? 'Safety Strategist' : 'Storm Rookie';
  document.getElementById('champ-badge').textContent = `Achievement: ${ach}`;
}
const champDiffEl = document.getElementById('champ-difficulty');
if (champDiffEl) {
  champDiffEl.addEventListener('change', renderChamp);
  document.getElementById('champ-next-btn').addEventListener('click', () => {
    const order = ['beginner', 'intermediate', 'expert'];
    champDiffEl.value = order[(order.indexOf(champDiffEl.value) + 1) % order.length];
    renderChamp();
  });
  document.body.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-champ-opt]');
    if (!btn) return;
    const item = CHAMP_BANK[champDiffEl.value];
    const ok = Number(btn.dataset.champOpt) === item.ans;
    if (ok) champPoints += item.pts;
    document.getElementById('champ-score').textContent = `Points: ${champPoints}`;
    const ach = champPoints >= 60 ? 'Weather Champion' : champPoints >= 30 ? 'Safety Strategist' : 'Storm Rookie';
    document.getElementById('champ-badge').textContent = `Achievement: ${ach}`;
    const expEl = document.getElementById('champ-exp');
    expEl.style.display = 'block';
    expEl.innerHTML = `<strong>${ok ? `+${item.pts} pts!` : 'Try again:'}</strong> ${escapeHtml(item.exp)}`;
  });
  renderChamp();
}

// Weather Safety Flashcards
const FLASHCARDS = [
  { front: 'Watch vs. Warning', back: 'Watch = conditions are favorable to develop. Warning = hazard is happening now or imminent.' },
  { front: 'Minimum Emergency Water Supply', back: '1 gallon (≈4 L) of drinking water per person per day for at least 3 days.' },
  { front: 'Safe Shelter During a Tornado', back: 'Basement or lowest-floor interior windowless room, covering head and neck.' },
  { front: 'Rule for Flooded Roadways', back: 'Turn around, don’t drown — just 12 inches of rushing water can move a vehicle.' }
];
let fcIdx = 0;
let fcFlipped = false;
function renderFlashcard() {
  const txt = document.getElementById('fc-text');
  const hint = document.getElementById('fc-hint');
  const cnt = document.getElementById('fc-counter');
  if (!txt) return;
  cnt.textContent = `Card ${fcIdx + 1} / ${FLASHCARDS.length}`;
  txt.textContent = fcFlipped ? FLASHCARDS[fcIdx].back : FLASHCARDS[fcIdx].front;
  hint.textContent = fcFlipped ? 'Answer — click to see term' : 'Click card to flip';
}
const fcCard = document.getElementById('fc-card');
if (fcCard) {
  fcCard.addEventListener('click', () => { fcFlipped = !fcFlipped; renderFlashcard(); });
  document.getElementById('fc-prev').addEventListener('click', () => {
    fcIdx = (fcIdx - 1 + FLASHCARDS.length) % FLASHCARDS.length;
    fcFlipped = false;
    renderFlashcard();
  });
  document.getElementById('fc-next').addEventListener('click', () => {
    fcIdx = (fcIdx + 1) % FLASHCARDS.length;
    fcFlipped = false;
    renderFlashcard();
  });
  renderFlashcard();
}

// Post-Disaster Recovery Journal
const REC_KEY = 'weatherlog_recovery_v1';
let recoveryItems = loadState(REC_KEY, [
  { id: 'rec-1', task: 'Clear fallen branch debris from driveway', cost: 0, status: 'completed' },
  { id: 'rec-2', task: 'Inspect gutter brackets & downspout', cost: 85, status: 'pending' }
]);
function renderRecovery() {
  const list = document.getElementById('recovery-list');
  const totalEl = document.getElementById('rec-total-expense');
  if (!list || !totalEl) return;
  const total = recoveryItems.reduce((sum, i) => sum + (Number(i.cost) || 0), 0);
  totalEl.textContent = `Total: $${total.toFixed(2)}`;
  list.innerHTML = recoveryItems.length
    ? recoveryItems.map((i) => `
      <article class="entry-card ${i.status === 'completed' ? 'advisory' : 'watch'}">
        <div class="entry-top">
          <span class="entry-title">${escapeHtml(i.task)}</span>
          <span class="status-tag ${i.status === 'completed' ? 'resolved' : ''}">${i.status}</span>
        </div>
        <div class="entry-meta"><span>Expense: $${(Number(i.cost) || 0).toFixed(2)}</span></div>
        <div class="entry-actions">
          <button type="button" class="mini-btn danger" data-del-rec="${i.id}">Remove</button>
        </div>
      </article>
    `).join('')
    : '<p class="empty-state">No recovery tasks logged yet.</p>';
}
const recForm = document.getElementById('recovery-form');
if (recForm) {
  recForm.addEventListener('submit', (e) => {
    e.preventDefault();
    recoveryItems.unshift({
      id: `rec-${Date.now()}`,
      task: document.getElementById('rec-task').value.trim(),
      cost: Number(document.getElementById('rec-cost').value) || 0,
      status: document.getElementById('rec-status').value
    });
    saveState(REC_KEY, recoveryItems);
    e.target.reset();
    renderRecovery();
  });
  document.body.addEventListener('click', (e) => {
    const del = e.target.closest('[data-del-rec]');
    if (del) {
      recoveryItems = recoveryItems.filter((i) => i.id !== del.dataset.delRec);
      saveState(REC_KEY, recoveryItems);
      renderRecovery();
    }
  });
  renderRecovery();
}

// Damage Documentation Assistant
const DMG_KEY = 'weatherlog_damage_v1';
let damageRecords = loadState(DMG_KEY, [
  { id: 'dm-1', area: 'Side Fence', item: 'Wooden panels (2 sections)', desc: 'Leaning after high wind gusts; braced temporarily.' }
]);
function renderDamage() {
  const el = document.getElementById('damage-list');
  if (!el) return;
  el.innerHTML = damageRecords.length
    ? damageRecords.map((d) => `
      <article class="entry-card warning">
        <div class="entry-top">
          <span class="entry-title">${escapeHtml(d.area)} — ${escapeHtml(d.item)}</span>
          <button type="button" class="mini-btn danger" data-del-dmg="${d.id}">Remove</button>
        </div>
        <p class="entry-notes">${escapeHtml(d.desc)}</p>
      </article>
    `).join('')
    : '<p class="empty-state">No property damage records documented yet.</p>';
}
const dmgForm = document.getElementById('damage-form');
if (dmgForm) {
  dmgForm.addEventListener('submit', (e) => {
    e.preventDefault();
    damageRecords.unshift({
      id: `dm-${Date.now()}`,
      area: document.getElementById('dmg-area').value.trim(),
      item: document.getElementById('dmg-item').value.trim(),
      desc: document.getElementById('dmg-desc').value.trim()
    });
    saveState(DMG_KEY, damageRecords);
    e.target.reset();
    renderDamage();
  });
  document.body.addEventListener('click', (e) => {
    const del = e.target.closest('[data-del-dmg]');
    if (del) {
      damageRecords = damageRecords.filter((d) => d.id !== del.dataset.delDmg);
      saveState(DMG_KEY, damageRecords);
      renderDamage();
    }
  });
  renderDamage();
}

// Community Assistance Board
const AS_KEY = 'weatherlog_assist_v1';
let assistPosts = loadState(AS_KEY, [
  { id: 'as-1', type: 'offer', area: 'Northside', desc: 'Spare phone charging station available on porch until 9 PM.', approved: true },
  { id: 'as-2', type: 'request', area: 'River Valley', desc: 'Need help moving fallen tree limb off driveway entrance.', approved: false }
]);
function renderAssist() {
  const el = document.getElementById('assist-list');
  if (!el) return;
  el.innerHTML = assistPosts.length
    ? assistPosts.map((p) => `
      <article class="entry-card ${p.type === 'offer' ? 'advisory' : 'warning'}">
        <div class="entry-top">
          <span class="sev-badge ${p.type === 'offer' ? 'advisory' : 'warning'}">${p.type === 'offer' ? 'Resource Offered' : 'Assistance Needed'}</span>
          <span class="status-tag ${p.approved ? 'resolved' : ''}">${p.approved ? 'Approved' : 'Pending Review'}</span>
        </div>
        <div class="entry-meta"><span>${escapeHtml(p.area)}</span></div>
        <p class="entry-notes">${escapeHtml(p.desc)}</p>
        <div class="entry-actions">
          ${p.approved ? '' : `<button type="button" class="mini-btn" data-approve-as="${p.id}">Approve</button>`}
          <button type="button" class="mini-btn danger" data-del-as="${p.id}">Remove</button>
        </div>
      </article>
    `).join('')
    : '<p class="empty-state">No assistance posts yet.</p>';
}
const assistForm = document.getElementById('assist-form');
if (assistForm) {
  assistForm.addEventListener('submit', (e) => {
    e.preventDefault();
    assistPosts.unshift({
      id: `as-${Date.now()}`,
      type: document.getElementById('as-type').value,
      area: document.getElementById('as-area').value.trim(),
      desc: document.getElementById('as-desc').value.trim(),
      approved: false
    });
    saveState(AS_KEY, assistPosts);
    e.target.reset();
    renderAssist();
  });
  document.body.addEventListener('click', (e) => {
    const appBtn = e.target.closest('[data-approve-as]');
    if (appBtn) {
      const p = assistPosts.find((i) => i.id === appBtn.dataset.approveAs);
      if (p) { p.approved = true; saveState(AS_KEY, assistPosts); renderAssist(); }
    }
    const delBtn = e.target.closest('[data-del-as]');
    if (delBtn) {
      assistPosts = assistPosts.filter((i) => i.id !== delBtn.dataset.delAs);
      saveState(AS_KEY, assistPosts);
      renderAssist();
    }
  });
  renderAssist();
}

// Holistic Weather Readiness Score
function updateHolisticReadiness() {
  const prepPct = (checklist.filter((i) => i.done).length / Math.max(1, checklist.length)) * 40;
  const contactPct = Math.min(1, contacts.length / 3) * 20;
  const planPct = Math.min(1, Object.keys(actionPlans || {}).length / 3) * 20;
  const evacDone = (typeof evacItems !== 'undefined' ? evacItems.filter((i) => i.done).length : 0);
  const actPct = Math.min(1, (evacDone + calendarEvents.length) / 3) * 20;
  const total = Math.round(prepPct + contactPct + planPct + actPct);

  const statEl = document.getElementById('stat-readiness');
  const barEl = document.getElementById('stat-readiness-bar');
  const prepEl = document.getElementById('prep-percent');
  const sumEl = document.getElementById('prep-summary-text');
  if (statEl) statEl.textContent = `${total}%`;
  if (barEl) barEl.style.width = `${total}%`;
  if (prepEl) prepEl.textContent = `${total}%`;
  if (sumEl) {
    sumEl.textContent = `Holistic Score: Checklists ${Math.round(prepPct)}/40 • Contacts ${Math.round(contactPct)}/20 • Plans ${Math.round(planPct)}/20 • Activities ${Math.round(actPct)}/20`;
  }
}
updateHolisticReadiness();
document.body.addEventListener('change', () => setTimeout(updateHolisticReadiness, 50));

// WeatherLog AI Safety Companion
const AI_KB = [
  { k: ['flood', 'water', 'rain'], r: 'Flash Flood Safety: Move to higher ground immediately and never drive or walk through floodwater. Check your Impact Mapper to avoid reported flooded roads.' },
  { k: ['tornado', 'wind', 'cyclone', 'storm'], r: 'High Wind / Tornado Safety: Shelter in a basement or lowest-floor interior windowless room. Cover your head and neck, and keep your Emergency Action Plan ready.' },
  { k: ['power', 'outage', 'blackout', 'battery'], r: 'Power Outage Safety: Use LED flashlights instead of candles, keep the fridge closed (~4 hrs cold), and conserve phone battery. Review the Power Outage Survival Planner in Preparedness.' },
  { k: ['heat', 'hot', 'heatwave'], r: 'Heatwave Safety: Hydrate regularly, avoid peak sun hours, and check on vulnerable neighbors and pets.' },
  { k: ['kit', 'supply', 'supplies', 'checklist', 'medicine'], r: 'Emergency Kit: Store 3 days of water (1 gal/person/day), non-perishable food, flashlights, first-aid supplies, medications, and copies of important documents in your Readiness Tracker.' },
  { k: ['watch', 'warning', 'advisory'], r: 'Alert Terms: Watch = conditions are favorable to develop. Warning = hazard is occurring or imminent—take action! Visit Threat Translator for plain-language details.' }
];
const aiForm = document.getElementById('ai-chat-form');
if (aiForm) {
  aiForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('ai-chat-input');
    const q = input.value.trim();
    if (!q) return;
    const ql = q.toLowerCase();
    const match = AI_KB.find((item) => item.k.some((kw) => ql.includes(kw)));
    const answer = match
      ? match.r
      : 'For general preparedness, review your Household Readiness checklist, verify your Emergency Contact Vault, and monitor official local weather alerts.';
    const log = document.getElementById('ai-chat-log');
    log.innerHTML += `<div class="risk-card" style="background:var(--surface);"><strong>You:</strong> ${escapeHtml(q)}</div>`;
    log.innerHTML += `<div class="risk-card" style="background:var(--advisory-bg);border-color:#bfdbfe;"><strong>Companion:</strong> ${escapeHtml(answer)}</div>`;
    log.scrollTop = log.scrollHeight;
    input.value = '';
  });
}

// Keyboard shortcut: Escape closes alert modal
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

// Network status indicator
function updateNetworkStatus() {
  const el = document.getElementById('sidebar-status-text');
  if (el) el.textContent = navigator.onLine ? 'Monitoring Active' : 'Offline Mode (Local)';
}
window.addEventListener('online', updateNetworkStatus);
window.addEventListener('offline', updateNetworkStatus);

// Export WeatherLog data as JSON
window.exportWeatherLogData = function() {
  const payload = {};
  Object.values(STORAGE_KEYS).forEach((k) => { payload[k] = loadState(k, null); });
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'weatherlog-backup.json';
  a.click();
};

// Quick safety reference
const QUICK_SAFETY_TIPS = [
  'Check your NOAA weather radio batteries each season.',
  'Never walk or drive through flooded roadways.',
  'Keep at least 3 days of drinking water per household member.'
];
