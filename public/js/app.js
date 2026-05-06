/* global Chart */

const state = {
  users: [
    { name: 'Dhia Al  Mahdi', email: 'admin@company.com', dept: 'IT', role: 'Admin', status: 'Active' },
    { name: 'Sarah Manager', email: 'sarah@company.com', dept: 'Operations', role: 'Manager', status: 'Active' },
    { name: 'Mike Tech', email: 'mike@company.com', dept: 'Maintenance', role: 'Technician', status: 'Active' },
    { name: 'John Doe', email: 'john@company.com', dept: 'Finance', role: 'Employee', status: 'Active' },
    { name: 'Audit Team', email: 'audit@deloitte.com', dept: 'External', role: 'Auditor', status: 'Active' }
  ],
  assets: [
    { assetId:'AST-001', name:'Dell Server R740', category:'IT Equipment', location:'Data Center', purchaseDate:'2024-01-12', value:85000, status:'Active', assignedTo:'Dhia Al  Mahdi' },
    { assetId:'AST-002', name:'Toyota Hilux', category:'Vehicles', location:'Fleet Yard', purchaseDate:'2022-05-20', value:450000, status:'Assigned', assignedTo:'Sarah Manager' },
    { assetId:'AST-003', name:'Ergonomic Chair', category:'Furniture', location:'HQ - Floor 2', purchaseDate:'2023-11-05', value:1500, status:'In Stock', assignedTo:'' },
    { assetId:'AST-004', name:'Industrial Drill', category:'Machinery', location:'Workshop B', purchaseDate:'2021-03-10', value:25000, status:'In Repair', assignedTo:'' }
  ],
  requests: [
    { reqId:'REQ-101', employee:'John Doe', category:'IT Equipment', reason:'Need a laptop for remote work', date:'2026-05-01', status:'Pending' },
    { reqId:'REQ-102', employee:'Sarah Manager', category:'Vehicles', reason:'Additional fleet vehicle for site visits', date:'2026-04-28', status:'Approved' }
  ],
  tickets: [
    { tId:'TCK-001', assetId:'AST-004', issue:'Motor failure', priority:'High', tech:'Mike Tech', status:'In Progress', cost:0, notes:'' },
    { tId:'TCK-002', assetId:'AST-001', issue:'Routine fan cleaning', priority:'Low', tech:'Mike Tech', status:'Closed', cost:500, notes:'Cleaned all front chassis fans.' }
  ],
  disposals: [
    { assetId:'AST-000', name:'Old Copier', method:'Recycled', reason:'End of life, broken drum', bookValue:0, auth:'Sarah Manager', date:'2026-02-15' }
  ],
  auditLogs: [],
  categories: ['IT Equipment','Office Equipment','Furniture','Vehicles','Machinery','Software Licenses'],
  currentUser: 'Dhia Al  Mahdi',
  editId: null
};

function logAudit(action, entity, details) {
  state.auditLogs.unshift({ time: new Date().toLocaleString(), user: state.currentUser, action, entity, details });
  renderAudit();
}

function fmtCur(n) { return '₹ ' + Number(n).toLocaleString('en-IN'); }

function badge(s) {
  if (['Active', 'Assigned', 'Approved', 'Closed', 'In Stock'].includes(s)) return 'ok';
  if (['Pending', 'In Progress', 'In Repair', 'Medium'].includes(s)) return 'warn';
  if (['Rejected', 'High', 'Destroyed'].includes(s)) return 'bad';
  return 'neutral';
}

function renderAssets() {
  const catFilter = document.getElementById('filterCategory').value;
  const stFilter = document.getElementById('filterStatus').value;
  let filtered = state.assets;
  if (catFilter !== 'all') filtered = filtered.filter(a => a.category === catFilter);
  if (stFilter !== 'all') filtered = filtered.filter(a => a.status === stFilter);

  document.getElementById('assetTableBody').innerHTML = filtered.map(a => `
      <tr>
        <td>${a.assetId}</td><td>${a.name}</td><td>${a.category}</td><td>${a.location}</td>
        <td>${a.purchaseDate}</td><td>${fmtCur(a.value)}</td>
        <td><span class="status ${badge(a.status)}">${a.status}</span></td><td>${a.assignedTo || '<span class="muted">—</span>'}</td>
        <td>
          <div class="action-row">
            <button class="link-btn edit" onclick="editAsset('${a.assetId}')">Edit</button>
            <button class="link-btn del" onclick="initDispose('${a.assetId}', '${a.name}', ${a.value})">Dispose</button>
          </div>
        </td>
      </tr>
    `).join('') || `<tr><td colspan="9" class="empty">No assets found</td></tr>`;

  document.getElementById('kpiTotalAssets').textContent = state.assets.length;
  document.getElementById('kpiTotalValue').textContent = fmtCur(state.assets.reduce((sum, a) => sum + Number(a.value), 0));
}

function renderRequests() {
  document.getElementById('requestTableBody').innerHTML = state.requests.map(r => `
      <tr>
        <td>${r.reqId}</td><td>${r.employee}</td><td>${r.category}</td><td>${r.reason}</td><td>${r.date}</td>
        <td><span class="status ${badge(r.status)}">${r.status}</span></td>
        <td>
          ${r.status === 'Pending' ? `<button class="link-btn neutral" onclick="openApproveModal('${r.reqId}')">Review</button>` : '<span class="muted">—</span>'}
        </td>
      </tr>
    `).join('');
  document.getElementById('kpiPendingRequests').textContent = state.requests.filter(r => r.status === 'Pending').length;
}

let dashboardTrend;
let accuracyGauge;
let ticketChart;

function renderMaintenance() {
  document.getElementById('ticketTableBody').innerHTML = state.tickets.map(t => `
      <tr>
        <td>${t.tId}</td><td>${t.assetId}</td><td>${t.issue}</td>
        <td><span class="status ${badge(t.priority)}">${t.priority}</span></td><td>${t.tech}</td>
        <td><span class="status ${badge(t.status)}">${t.status}</span></td>
        <td><button class="link-btn edit" onclick="editTicket('${t.tId}')">Update</button></td>
      </tr>
    `).join('');
  document.getElementById('kpiOpenTickets').textContent = state.tickets.filter(t => t.status !== 'Closed').length;

  if (ticketChart) {
    ticketChart.data.datasets[0].data = [
      state.tickets.filter(t => t.status === 'Open').length,
      state.tickets.filter(t => t.status === 'In Progress').length,
      state.tickets.filter(t => t.status === 'Closed').length
    ];
    ticketChart.update();
  }
}

function renderDisposals() {
  document.getElementById('disposalTableBody').innerHTML = state.disposals.map(d => `
      <tr><td>${d.assetId}</td><td>${d.name}</td><td><span class="status neutral">${d.method}</span></td><td>${d.reason}</td><td>${fmtCur(d.bookValue)}</td><td>${d.auth}</td><td>${d.date}</td></tr>
    `).join('');
}

function renderUsers() {
  document.getElementById('userTableBody').innerHTML = state.users.map(u => `
      <tr><td>${u.name}</td><td>${u.email}</td><td>${u.dept}</td><td><strong>${u.role}</strong></td><td><span class="status ok">${u.status}</span></td></tr>
    `).join('');
}

function renderAudit() {
  document.getElementById('auditTableBody').innerHTML = state.auditLogs.map(l => `
      <tr><td class="muted">${l.time}</td><td>${l.user}</td><td><strong>${l.action}</strong></td><td>${l.entity}</td><td>${l.details}</td></tr>
    `).join('');
}

function renderDepreciation() {
  document.getElementById('depreciationTable').innerHTML = state.assets.map(a => {
    const dep = a.value * 0.2;
    return `<tr><td>${a.assetId}</td><td>${a.name}</td><td>${fmtCur(a.value)}</td><td>5 Years</td><td>Straight Line</td><td>${fmtCur(dep)}</td><td>${fmtCur(a.value - dep)}</td></tr>`;
  }).join('');
}

function openModal(id) { document.getElementById(id).classList.add('show'); }
function closeModal(id) { document.getElementById(id).classList.remove('show'); }

function openAddModal() {
  state.editId = null;
  document.getElementById('assetForm').reset();
  document.getElementById('fAssetId').value = 'AST-' + String(Math.floor(Math.random() * 1000)).padStart(3, '0');
  document.getElementById('modalTitle').textContent = 'Register Asset';
  openModal('modalBackdrop');
}

function editAsset(id) {
  state.editId = id;
  const a = state.assets.find(x => x.assetId === id);
  document.getElementById('fAssetId').value = a.assetId;
  document.getElementById('fName').value = a.name;
  document.getElementById('fCategory').value = a.category;
  document.getElementById('fLocation').value = a.location;
  document.getElementById('fPurchaseDate').value = a.purchaseDate;
  document.getElementById('fValue').value = a.value;
  document.getElementById('fStatus').value = a.status;
  document.getElementById('fAssignedTo').value = a.assignedTo;
  document.getElementById('modalTitle').textContent = 'Edit Asset';
  openModal('modalBackdrop');
}

function initDispose(id, name, val) {
  document.getElementById('disposeForm').reset();
  document.getElementById('dAssetId').value = id;
  document.getElementById('disposeModal').dataset.name = name;
  document.getElementById('disposeModal').dataset.val = val;
  openModal('disposeModal');
}

function openRequestModal() { document.getElementById('requestForm').reset(); openModal('requestModal'); }

function openApproveModal(id) {
  document.getElementById('approveForm').reset();
  document.getElementById('apReqId').value = id;
  openModal('approveModal');
}

function openTicketModal() {
  state.editId = null;
  document.getElementById('ticketForm').reset();
  document.getElementById('tId').value = 'TCK-' + Math.floor(Math.random() * 1000);
  toggleTicketCloseFields();
  openModal('ticketModal');
}

function editTicket(id) {
  state.editId = id;
  const t = state.tickets.find(x => x.tId === id);
  document.getElementById('tId').value = t.tId;
  document.getElementById('tAsset').value = t.assetId;
  document.getElementById('tIssue').value = t.issue;
  document.getElementById('tPriority').value = t.priority;
  document.getElementById('tTech').value = t.tech;
  document.getElementById('tStatus').value = t.status;
  document.getElementById('tNotes').value = t.notes || '';
  document.getElementById('tCost').value = t.cost || 0;
  toggleTicketCloseFields();
  openModal('ticketModal');
}

function toggleTicketCloseFields() {
  const st = document.getElementById('tStatus').value;
  document.querySelectorAll('.close-field').forEach(f => f.style.display = st === 'Closed' ? 'flex' : 'none');
}

function setupDropdowns() {
  const employees = state.users.map(u => `<option value="${u.name}">${u.name} (${u.role})</option>`).join('');
  const cats = state.categories.map(c => `<option value="${c}">${c}</option>`).join('');
  document.getElementById('fCategory').innerHTML = cats;
  document.getElementById('filterCategory').innerHTML = '<option value="all">All Categories</option>' + cats;
  document.getElementById('fAssignedTo').innerHTML = '<option value="">-- None --</option>' + employees;
  document.getElementById('rEmployee').innerHTML = employees;
  document.getElementById('rCategory').innerHTML = cats;
  document.getElementById('tTech').innerHTML = state.users.filter(u => u.role === 'Technician').map(u => `<option value="${u.name}">${u.name}</option>`).join('');
}

function initCharts() {
  dashboardTrend = new Chart(document.getElementById('dashboardTrend'), {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [
        { label: 'Purchase Value', data: [45, 52, 50, 58, 66, 74], borderColor: '#2f8e70', backgroundColor: 'rgba(47,142,112,.12)', tension: .4, fill: true },
        { label: 'Net Book Value', data: [38, 44, 41, 49, 53, 57], borderColor: '#4e7f92', backgroundColor: 'rgba(78,127,146,.12)', tension: .4, fill: true }
      ]
    },
    options: { responsive: true, maintainAspectRatio: false }
  });

  accuracyGauge = new Chart(document.getElementById('accuracyGauge'), {
    type: 'doughnut',
    data: { datasets: [{ data: [78, 22], backgroundColor: ['#2f8e70', '#d9e7ef'], borderWidth: 0 }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
  });

  ticketChart = new Chart(document.getElementById('ticketChart'), {
    type: 'doughnut',
    data: { labels: ['Open', 'In Progress', 'Closed'], datasets: [{ data: [0, 0, 0], backgroundColor: ['#c05c47', '#c07a3a', '#2f8e70'] }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
  });
}

function renderAll() {
  setupDropdowns();
  document.getElementById('tAsset').innerHTML = state.assets.map(a => `<option value="${a.assetId}">${a.assetId} - ${a.name}</option>`).join('');
  renderAssets();
  renderRequests();
  renderMaintenance();
  renderDisposals();
  renderUsers();
  renderAudit();
  renderDepreciation();
}

function bindFormListeners() {
  const assetForm = document.getElementById('assetForm');
  if (assetForm) {
    assetForm.addEventListener('submit', e => {
      e.preventDefault();
      const asset = {
        assetId: document.getElementById('fAssetId').value,
        name: document.getElementById('fName').value,
        category: document.getElementById('fCategory').value,
        location: document.getElementById('fLocation').value,
        purchaseDate: document.getElementById('fPurchaseDate').value,
        value: document.getElementById('fValue').value,
        status: document.getElementById('fStatus').value,
        assignedTo: document.getElementById('fAssignedTo').value
      };
      if (state.editId) {
        const idx = state.assets.findIndex(x => x.assetId === state.editId);
        state.assets[idx] = asset;
        logAudit('Update Asset', asset.assetId, 'Modified asset details');
      } else {
        state.assets.unshift(asset);
        logAudit('Create Asset', asset.assetId, 'Registered new asset in system');
      }
      closeModal('modalBackdrop');
      renderAll();
    });
  }

  const disposeForm = document.getElementById('disposeForm');
  if (disposeForm) {
    disposeForm.addEventListener('submit', e => {
      e.preventDefault();
      const id = document.getElementById('dAssetId').value;
      const disposal = {
        assetId: id,
        name: document.getElementById('disposeModal').dataset.name,
        method: document.getElementById('dMethod').value,
        auth: document.getElementById('dAuth').value,
        reason: document.getElementById('dReason').value,
        bookValue: document.getElementById('disposeModal').dataset.val,
        date: new Date().toISOString().slice(0, 10)
      };
      state.disposals.unshift(disposal);
      state.assets = state.assets.filter(a => a.assetId !== id);
      logAudit('Dispose Asset', id, `Asset disposed via ${disposal.method}. Reason: ${disposal.reason}`);
      closeModal('disposeModal');
      renderAll();
    });
  }

  const requestForm = document.getElementById('requestForm');
  if (requestForm) {
    requestForm.addEventListener('submit', e => {
      e.preventDefault();
      const req = {
        reqId: 'REQ-' + Math.floor(Math.random() * 1000),
        employee: document.getElementById('rEmployee').value,
        category: document.getElementById('rCategory').value,
        reason: document.getElementById('rReason').value,
        date: new Date().toISOString().slice(0, 10),
        status: 'Pending'
      };
      state.requests.unshift(req);
      logAudit('Submit Request', req.reqId, `Asset request for ${req.category}`);
      closeModal('requestModal');
      renderRequests();
    });
  }

  const approveForm = document.getElementById('approveForm');
  if (approveForm) {
    approveForm.addEventListener('submit', e => {
      e.preventDefault();
      const id = document.getElementById('apReqId').value;
      const decision = document.getElementById('apDecision').value;
      const reason = document.getElementById('apReason').value;
      const req = state.requests.find(r => r.reqId === id);
      req.status = decision;
      logAudit('Process Request', id, `Manager marked as ${decision}. Notes: ${reason}`);
      closeModal('approveModal');
      renderRequests();
    });
  }

  const ticketForm = document.getElementById('ticketForm');
  if (ticketForm) {
    ticketForm.addEventListener('submit', e => {
      e.preventDefault();
      const t = {
        tId: document.getElementById('tId').value,
        assetId: document.getElementById('tAsset').value,
        issue: document.getElementById('tIssue').value,
        priority: document.getElementById('tPriority').value,
        tech: document.getElementById('tTech').value,
        status: document.getElementById('tStatus').value,
        notes: document.getElementById('tStatus').value === 'Closed' ? document.getElementById('tNotes').value : '',
        cost: document.getElementById('tStatus').value === 'Closed' ? document.getElementById('tCost').value : 0
      };
      if (state.editId) {
        const idx = state.tickets.findIndex(x => x.tId === state.editId);
        state.tickets[idx] = t;
        logAudit('Update Ticket', t.tId, `Status changed to ${t.status}`);
      } else {
        state.tickets.unshift(t);
        logAudit('Create Ticket', t.tId, `New issue on ${t.assetId}`);
      }
      closeModal('ticketModal');
      renderMaintenance();
    });
  }
}

function bindGlobalFunctions() {
  Object.assign(window, {
    openAddModal,
    closeModal,
    renderAssets,
    openRequestModal,
    openApproveModal,
    openTicketModal,
    editAsset,
    initDispose,
    editTicket,
    toggleTicketCloseFields
  });
}

document.addEventListener('DOMContentLoaded', () => {
  bindGlobalFunctions();

  const navList = document.getElementById('navList');
  if (navList) {
    navList.addEventListener('click', (e) => {
      const li = e.target.closest('li[data-page]');
      if (!li) return;
      document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
      document.querySelectorAll('.nav li').forEach(l => l.classList.remove('active'));
      document.getElementById(li.dataset.page).classList.add('active');
      li.classList.add('active');

      const titles = {
        dashboard: ['Dashboard', 'Overview of assets, value, maintenance, and analytics'],
        assets: ['Enterprise Asset List', 'Manage physical and digital assets across all departments'],
        requests: ['Asset Requests', 'Employees request assets; Managers approve or reject.'],
        maintenance: ['Maintenance Tickets', 'Create, update, and close service tickets with cost tracking.'],
        depreciation: ['Depreciation', 'Track book value.'],
        disposals: ['Disposal Records', 'Assets permanently retired from active inventory.'],
        users: ['User Management', 'Manage employees, technicians, managers, and system auditors.'],
        audit: ['Audit Logs', 'Immutable record of critical user actions.']
      };
      document.getElementById('pageTitle').textContent = titles[li.dataset.page][0];
      document.getElementById('pageSubtitle').textContent = titles[li.dataset.page][1];
    });
  }

  bindFormListeners();
  initCharts();
  renderAll();
  logAudit('System Boot', 'System', 'System initialized securely.');
});
