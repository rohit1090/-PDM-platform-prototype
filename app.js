const roles = [
  {
    id: "foreman",
    label: "General Foreman",
    short: "GF",
    user: "Maya Torres",
    organization: "Evergreen Line Services",
    purpose: "Create, draft, and submit police detail slips after field work."
  },
  {
    id: "arborist",
    label: "NG Arborist",
    short: "NA",
    user: "Eli Grant",
    organization: "NorthGrid Utility",
    purpose: "Verify operational legitimacy, billability, and field context."
  },
  {
    id: "billing",
    label: "Vendor Billing",
    short: "VB",
    user: "Priya Shah",
    organization: "Evergreen Line Services",
    purpose: "Create invoices from confirmed billable slips."
  },
  {
    id: "admin",
    label: "NG Detail Admin",
    short: "DA",
    user: "Jordan Reed",
    organization: "NorthGrid Utility",
    purpose: "Reconcile invoices, control payment, and archive completed work."
  },
  {
    id: "super",
    label: "Super Admin",
    short: "SA",
    user: "Avery Chen",
    organization: "Platform Governance",
    purpose: "Govern users, roles, organizations, audit trails, and settings."
  }
];

const slipStatuses = ["Draft", "Submitted", "Billable", "Confirmed", "Rejected", "Non-Billable", "Archived"];
const invoiceStatuses = ["Draft", "Submitted", "Not Reconciled", "Partially Reconciled", "Reconciled", "Paid", "Archived"];

const state = {
  role: null,
  view: "dashboard",
  dark: localStorage.getItem("pdm-dark") === "true",
  query: "",
  statusFilter: "All",
  selectedSlipIds: [],
  toast: "",
  slips: [
    {
      id: "PDS-1048",
      project: "PRJ-44291",
      workOrder: "WO-88512",
      location: "Feeder 17B",
      address: "1480 Harbor Road, Quincy MA",
      zone: "Metro East",
      department: "Quincy Police Department",
      officer: "Officer D. Nolan",
      date: "2026-06-22",
      start: "07:00",
      end: "12:30",
      hours: 5.5,
      crew: "Crew A12, 4 line clearance techs",
      description: "Traffic control for emergency tree removal near primary distribution.",
      attachments: 2,
      notes: "Officer badge and cruiser detail confirmed on site.",
      billability: "Billable",
      status: "Submitted",
      owner: "Maya Torres",
      reviewer: "",
      comments: "",
      rate: 92,
      createdAt: "2026-06-22 13:04",
      updatedAt: "2026-06-22 13:04"
    },
    {
      id: "PDS-1047",
      project: "PRJ-44103",
      workOrder: "WO-88149",
      location: "Substation Tap 4",
      address: "22 Line Street, Waltham MA",
      zone: "North Central",
      department: "Waltham Police Department",
      officer: "Officer A. Marino",
      date: "2026-06-21",
      start: "08:15",
      end: "15:45",
      hours: 7.5,
      crew: "Crew C07, aerial lift",
      description: "Planned vegetation clearance with lane closure at substation access.",
      attachments: 4,
      notes: "Signed detail slip attached.",
      billability: "Billable",
      status: "Confirmed",
      owner: "Maya Torres",
      reviewer: "Eli Grant",
      comments: "Work order and police presence verified.",
      rate: 94,
      createdAt: "2026-06-21 16:18",
      updatedAt: "2026-06-22 09:11"
    },
    {
      id: "PDS-1046",
      project: "PRJ-43980",
      workOrder: "WO-87990",
      location: "Cedar Ave Circuit",
      address: "310 Cedar Ave, Newton MA",
      zone: "West Metro",
      department: "Newton Police Department",
      officer: "Officer S. Patel",
      date: "2026-06-20",
      start: "09:00",
      end: "11:00",
      hours: 2,
      crew: "Crew B02",
      description: "Standby support requested but road setup was cancelled by utility.",
      attachments: 1,
      notes: "No lane closure performed.",
      billability: "Non-Billable",
      status: "Non-Billable",
      owner: "Maya Torres",
      reviewer: "Eli Grant",
      comments: "Utility cancelled the operational activity before traffic control.",
      rate: 90,
      createdAt: "2026-06-20 12:16",
      updatedAt: "2026-06-20 14:20"
    },
    {
      id: "PDS-1045",
      project: "PRJ-43875",
      workOrder: "WO-87844",
      location: "Route 9 Crossing",
      address: "800 Worcester Road, Framingham MA",
      zone: "Central",
      department: "Framingham Police Department",
      officer: "Officer L. Beck",
      date: "2026-06-19",
      start: "06:30",
      end: "14:30",
      hours: 8,
      crew: "Crew F19",
      description: "Roadside pruning around high-voltage distribution crossing.",
      attachments: 3,
      notes: "All paperwork complete.",
      billability: "Billable",
      status: "Billable",
      owner: "Maya Torres",
      reviewer: "Eli Grant",
      comments: "Billable, pending invoice selection.",
      rate: 96,
      createdAt: "2026-06-19 15:01",
      updatedAt: "2026-06-20 08:15"
    },
    {
      id: "PDS-1044",
      project: "PRJ-43875",
      workOrder: "WO-87844",
      location: "Route 9 Crossing",
      address: "800 Worcester Road, Framingham MA",
      zone: "Central",
      department: "Framingham Police Department",
      officer: "Officer K. Moss",
      date: "2026-06-18",
      start: "06:30",
      end: "14:00",
      hours: 7.5,
      crew: "Crew F19",
      description: "Traffic detail for prior phase of Route 9 work.",
      attachments: 3,
      notes: "Ready for billing.",
      billability: "Billable",
      status: "Confirmed",
      owner: "Maya Torres",
      reviewer: "Eli Grant",
      comments: "Confirmed with approved outage window.",
      rate: 96,
      createdAt: "2026-06-18 15:08",
      updatedAt: "2026-06-19 08:44"
    },
    {
      id: "PDS-1043",
      project: "PRJ-43720",
      workOrder: "WO-87290",
      location: "Oak Street",
      address: "19 Oak Street, Brookline MA",
      zone: "Metro South",
      department: "Brookline Police Department",
      officer: "Officer M. Fields",
      date: "2026-06-17",
      start: "10:00",
      end: "13:00",
      hours: 3,
      crew: "Crew D21",
      description: "Police slip missing officer signature.",
      attachments: 1,
      notes: "Awaiting corrected attachment.",
      billability: "Billable",
      status: "Rejected",
      owner: "Maya Torres",
      reviewer: "Eli Grant",
      comments: "Officer signature required before financial processing.",
      rate: 91,
      createdAt: "2026-06-17 14:01",
      updatedAt: "2026-06-17 16:32"
    }
  ],
  invoices: [
    {
      id: "INV-2206",
      vendor: "Evergreen Line Services",
      date: "2026-06-23",
      slipIds: ["PDS-1047", "PDS-1044"],
      status: "Submitted",
      taxRate: 0.0625,
      documents: 2,
      paymentRef: "",
      paymentDate: "",
      comments: "Monthly police detail batch."
    },
    {
      id: "INV-2205",
      vendor: "Evergreen Line Services",
      date: "2026-06-16",
      slipIds: [],
      status: "Partially Reconciled",
      manualHours: 11.5,
      manualAmount: 1420,
      approvedHours: 10,
      approvedAmount: 1180,
      taxRate: 0.0625,
      documents: 3,
      paymentRef: "",
      paymentDate: "",
      comments: "One attached slip was not confirmed."
    },
    {
      id: "INV-2204",
      vendor: "Evergreen Line Services",
      date: "2026-06-10",
      slipIds: [],
      status: "Paid",
      manualHours: 18,
      manualAmount: 1728,
      approvedHours: 18,
      approvedAmount: 1728,
      taxRate: 0.0625,
      documents: 4,
      paymentRef: "PAY-91372",
      paymentDate: "2026-06-18",
      comments: "Closed and archived for payment records."
    }
  ],
  notifications: [
    { id: "N-819", event: "Slip Submitted", role: "NG Arborist", message: "PDS-1048 is waiting for operational verification.", time: "2026-06-22 13:04", read: false },
    { id: "N-818", event: "Invoice Submitted", role: "NG Detail Admin", message: "INV-2206 is ready for reconciliation.", time: "2026-06-23 10:22", read: false },
    { id: "N-817", event: "Invoice Paid", role: "Vendor Billing", message: "INV-2204 was marked paid with reference PAY-91372.", time: "2026-06-18 15:40", read: true }
  ],
  audit: [
    { id: "AUD-9100", user: "Jordan Reed", role: "NG Detail Admin", date: "2026-06-18", time: "15:40", ip: "10.44.12.8", action: "Marked invoice paid", before: "Reconciled", after: "Paid", comments: "PAY-91372" },
    { id: "AUD-9099", user: "Priya Shah", role: "Vendor Billing", date: "2026-06-23", time: "10:22", ip: "10.19.4.33", action: "Submitted invoice", before: "Draft", after: "Submitted", comments: "INV-2206" },
    { id: "AUD-9098", user: "Eli Grant", role: "NG Arborist", date: "2026-06-22", time: "09:11", ip: "10.31.8.14", action: "Approved slip", before: "Submitted", after: "Confirmed", comments: "PDS-1047" },
    { id: "AUD-9097", user: "Maya Torres", role: "General Foreman", date: "2026-06-22", time: "13:04", ip: "10.2.6.91", action: "Submitted slip", before: "Draft", after: "Submitted", comments: "PDS-1048" }
  ],
  users: [
    { name: "Maya Torres", role: "General Foreman", org: "Evergreen Line Services", status: "Active" },
    { name: "Eli Grant", role: "NG Arborist", org: "NorthGrid Utility", status: "Active" },
    { name: "Priya Shah", role: "Vendor Billing", org: "Evergreen Line Services", status: "Active" },
    { name: "Jordan Reed", role: "NG Detail Admin", org: "NorthGrid Utility", status: "Active" },
    { name: "Avery Chen", role: "Super Admin", org: "Platform Governance", status: "Active" }
  ]
};

const app = document.querySelector("#app");

function nowParts() {
  const d = new Date();
  const pad = (value) => String(value).padStart(2, "0");
  return {
    stamp: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`,
    date: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
    time: `${pad(d.getHours())}:${pad(d.getMinutes())}`
  };
}

function formatMoney(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value || 0);
}

function statusClass(status) {
  return status.toLowerCase().replace(/\s+/g, "-");
}

function calcSlipAmount(slip) {
  return slip.hours * slip.rate;
}

function calcInvoice(invoice) {
  const attached = invoice.slipIds.map((id) => state.slips.find((slip) => slip.id === id)).filter(Boolean);
  const hours = invoice.manualHours ?? attached.reduce((sum, slip) => sum + slip.hours, 0);
  const subtotal = invoice.manualAmount ?? attached.reduce((sum, slip) => sum + calcSlipAmount(slip), 0);
  const tax = subtotal * invoice.taxRate;
  return {
    attached,
    hours,
    subtotal,
    tax,
    total: subtotal + tax,
    approvedHours: invoice.approvedHours ?? attached.reduce((sum, slip) => sum + slip.hours, 0),
    approvedAmount: invoice.approvedAmount ?? attached.reduce((sum, slip) => sum + calcSlipAmount(slip), 0)
  };
}

function currentRole() {
  return roles.find((role) => role.id === state.role);
}

function addAudit(action, before, after, comments = "") {
  const role = currentRole() || roles[4];
  const time = nowParts();
  state.audit.unshift({
    id: `AUD-${9100 + state.audit.length + 1}`,
    user: role.user,
    role: role.label,
    date: time.date,
    time: time.time,
    ip: `10.${Math.floor(Math.random() * 80) + 10}.${Math.floor(Math.random() * 20) + 1}.${Math.floor(Math.random() * 180) + 20}`,
    action,
    before,
    after,
    comments
  });
}

function addNotification(event, role, message) {
  state.notifications.unshift({
    id: `N-${820 + state.notifications.length}`,
    event,
    role,
    message,
    time: nowParts().stamp,
    read: false
  });
}

function toast(message) {
  state.toast = message;
  render();
  setTimeout(() => {
    state.toast = "";
    render();
  }, 2200);
}

function roleCounts() {
  const invoicesTotal = state.invoices.reduce((sum, invoice) => sum + calcInvoice(invoice).total, 0);
  const paid = state.invoices.filter((invoice) => invoice.status === "Paid").reduce((sum, invoice) => sum + calcInvoice(invoice).total, 0);
  return {
    slips: state.slips.length,
    billable: state.slips.filter((slip) => ["Billable", "Confirmed"].includes(slip.status)).length,
    nonBillable: state.slips.filter((slip) => slip.status === "Non-Billable").length,
    invoices: state.invoices.length,
    reconciled: state.invoices.filter((invoice) => invoice.status === "Reconciled").reduce((sum, invoice) => sum + calcInvoice(invoice).total, 0),
    paid,
    outstanding: invoicesTotal - paid,
    avgTime: "1.8d"
  };
}

function renderEntry() {
  document.body.classList.toggle("dark", false);
  app.innerHTML = `
    <main class="entry">
      <section class="entry-brand">
        <div class="logo"><span class="logo-mark">PD</span><span>Police Detail Management</span></div>
        <div>
          <h1>Operational control for police detail work.</h1>
          <p>Track every slip, review, invoice, reconciliation, payment, and governance action with role-based ownership and immutable audit history.</p>
        </div>
        <div class="entry-stats">
          <div class="entry-stat"><strong>${state.slips.length}</strong><span>Tracked slips</span></div>
          <div class="entry-stat"><strong>${state.invoices.length}</strong><span>Invoice records</span></div>
          <div class="entry-stat"><strong>${state.audit.length}</strong><span>Audit events</span></div>
        </div>
      </section>
      <section class="role-panel">
        <h2>Select role</h2>
        <p>Each role opens a tailored dashboard with accountable actions and workflow ownership.</p>
        <div class="role-grid">
          ${roles.map((role) => `
            <button class="role-card" onclick="login('${role.id}')">
              <span class="role-icon">${role.short}</span>
              <span><strong>${role.label}</strong><span>${role.purpose}</span></span>
              <small>Enter</small>
            </button>
          `).join("")}
        </div>
      </section>
    </main>
  `;
}

function login(roleId) {
  state.role = roleId;
  state.view = "dashboard";
  render();
}

function logout() {
  state.role = null;
  state.view = "dashboard";
  render();
}

function setView(view) {
  state.view = view;
  render();
}

function toggleDark() {
  state.dark = !state.dark;
  localStorage.setItem("pdm-dark", String(state.dark));
  render();
}

function navItems() {
  const base = [{ id: "dashboard", label: "Dashboard", icon: "DB" }];
  const byRole = {
    foreman: [
      { id: "slips", label: "Police Detail Slips", icon: "SL" },
      { id: "create-slip", label: "Create Slip", icon: "+" },
      { id: "notifications", label: "Notifications", icon: "NT" }
    ],
    arborist: [
      { id: "review", label: "Review Queue", icon: "RV" },
      { id: "slips", label: "Slip History", icon: "SL" },
      { id: "notifications", label: "Notifications", icon: "NT" }
    ],
    billing: [
      { id: "confirmed", label: "Confirmed Slips", icon: "CF" },
      { id: "invoices", label: "Invoices", icon: "IN" },
      { id: "notifications", label: "Notifications", icon: "NT" }
    ],
    admin: [
      { id: "invoice-review", label: "Invoice Review", icon: "IR" },
      { id: "payments", label: "Payments", icon: "$" },
      { id: "notifications", label: "Notifications", icon: "NT" }
    ],
    super: [
      { id: "governance", label: "Governance", icon: "GV" },
      { id: "audit", label: "Audit Logs", icon: "AL" },
      { id: "reports", label: "Reports", icon: "RP" }
    ]
  };
  return base.concat(byRole[state.role] || []);
}

function renderShell() {
  const role = currentRole();
  document.body.classList.toggle("dark", state.dark);
  app.innerHTML = `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="logo"><span class="logo-mark">PD</span><span>PDM Platform</span></div>
        <div class="role-chip">
          <span>Signed in as</span>
          <strong>${role.user}</strong>
          <span>${role.label} · ${role.organization}</span>
        </div>
        <nav class="nav">
          ${navItems().map((item) => `
            <button class="${state.view === item.id ? "active" : ""}" onclick="setView('${item.id}')">
              <span class="nav-icon">${item.icon}</span>
              <span>${item.label}</span>
            </button>
          `).join("")}
        </nav>
        <div class="sidebar-actions">
          <button class="btn" onclick="toggleDark()">${state.dark ? "Light" : "Dark"} mode</button>
          <button class="btn" onclick="logout()">Switch role</button>
        </div>
      </aside>
      <main class="main">
        <header class="topbar">
          <div>
            <h1>${pageTitle()}</h1>
            <p>${role.purpose}</p>
          </div>
          <div class="top-actions">
            <button class="btn" onclick="setView('audit')">Audit trail</button>
            ${state.role === "foreman" ? `<button class="btn primary" onclick="setView('create-slip')">Create New Slip</button>` : ""}
            ${state.role === "billing" ? `<button class="btn primary" onclick="createInvoiceFromSelection()">Create Invoice</button>` : ""}
          </div>
        </header>
        <section class="content">${renderContent()}</section>
      </main>
    </div>
    ${state.toast ? `<div class="toast">${state.toast}</div>` : ""}
  `;
}

function pageTitle() {
  const titles = {
    dashboard: "Workflow Dashboard",
    slips: "Police Detail Slips",
    "create-slip": "Create Police Detail Slip",
    review: "Arborist Review Queue",
    confirmed: "Confirmed Slip Billing Queue",
    invoices: "Invoice Workspace",
    "invoice-review": "Invoice Reconciliation",
    payments: "Payment Control",
    governance: "System Governance",
    audit: "Immutable Audit Logs",
    reports: "Reporting Module",
    notifications: "Notification Center"
  };
  return titles[state.view] || "Police Detail Management";
}

function renderContent() {
  if (state.view === "dashboard") return renderDashboard();
  if (state.view === "create-slip") return renderSlipForm();
  if (state.view === "review") return renderReviewQueue();
  if (state.view === "confirmed") return renderConfirmedQueue();
  if (state.view === "invoices") return renderInvoices("billing");
  if (state.view === "invoice-review") return renderInvoices("admin");
  if (state.view === "payments") return renderPayments();
  if (state.view === "governance") return renderGovernance();
  if (state.view === "audit") return renderAudit();
  if (state.view === "reports") return renderReports();
  if (state.view === "notifications") return renderNotifications();
  return renderSlips();
}

function renderDashboard() {
  const counts = roleCounts();
  const metricSet = [
    ["Total Slips", counts.slips, "Across all workflow states"],
    ["Billable / Confirmed", counts.billable, "Available for billing control"],
    ["Outstanding Amount", formatMoney(counts.outstanding), "Submitted, partial, or reconciled"],
    ["Average Processing", counts.avgTime, "Submission to financial action"]
  ];
  return `
    <div class="grid metrics">
      ${metricSet.map(([label, value, help]) => `<div class="metric"><span>${label}</span><strong>${value}</strong><small>${help}</small></div>`).join("")}
    </div>
    <div class="grid two-col">
      <section class="panel">
        <div class="panel-header">
          <div><h2>Lifecycle Control Board</h2><p>Every card represents an owned workflow state.</p></div>
        </div>
        ${renderKanban()}
      </section>
      <section class="panel">
        <div class="panel-header">
          <div><h2>Recent Accountable Actions</h2><p>Immutable events with before and after state.</p></div>
        </div>
        ${renderTimeline(state.audit.slice(0, 6).map((item) => ({
          title: `${item.action}: ${item.after}`,
          meta: `${item.user} · ${item.role} · ${item.date} ${item.time}`,
          text: `${item.before} → ${item.after}. ${item.comments}`
        })))}
      </section>
    </div>
    <div class="grid three-col">
      <section class="panel"><div class="panel-header"><div><h2>Notifications</h2><p>Email and in-app trigger queue.</p></div></div>${renderNotificationCards(3)}</section>
      <section class="panel"><div class="panel-header"><div><h2>Invoice Exposure</h2><p>Financial status snapshot.</p></div></div>${renderInvoiceSummary()}</section>
      <section class="panel"><div class="panel-header"><div><h2>Status Engine</h2><p>Configured platform states.</p></div></div>${renderStatusEngine()}</section>
    </div>
  `;
}

function renderKanban() {
  const lanes = ["Draft", "Submitted", "Confirmed", "Non-Billable"];
  return `<div class="kanban">
    ${lanes.map((lane) => `
      <div class="lane">
        <h3>${lane}</h3>
        ${state.slips.filter((slip) => slip.status === lane).slice(0, 3).map((slip) => `
          <div class="card">
            <strong>${slip.id} · ${slip.project}</strong>
            <p>${slip.location} · ${slip.hours} hrs · ${slip.department}</p>
            <div class="card-footer"><span class="status ${statusClass(slip.status)}">${slip.status}</span><small>${slip.owner}</small></div>
          </div>
        `).join("") || `<div class="empty">No records</div>`}
      </div>
    `).join("")}
  </div>`;
}

function renderStatusEngine() {
  return `
    <p class="notice">Status transitions write timestamp, user, role, action, comments, before state, and after state.</p>
    <div class="toolbar" style="margin-top:12px">${slipStatuses.map((status) => `<span class="status ${statusClass(status)}">${status}</span>`).join("")}</div>
    <div class="toolbar" style="margin-top:10px">${invoiceStatuses.map((status) => `<span class="status ${statusClass(status)}">${status}</span>`).join("")}</div>
  `;
}

function renderInvoiceSummary() {
  const rows = ["Draft", "Submitted", "Partially Reconciled", "Reconciled", "Paid"].map((status) => {
    const items = state.invoices.filter((invoice) => invoice.status === status);
    const total = items.reduce((sum, invoice) => sum + calcInvoice(invoice).total, 0);
    return `<tr><td><span class="status ${statusClass(status)}">${status}</span></td><td>${items.length}</td><td class="money">${formatMoney(total)}</td></tr>`;
  }).join("");
  return `<div class="table-wrap"><table><thead><tr><th>Status</th><th>Count</th><th>Amount</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

function renderSlips() {
  return `
    ${renderFilters(slipStatuses)}
    ${renderSlipTable(filteredSlips())}
  `;
}

function renderFilters(statuses) {
  return `
    <section class="panel">
      <div class="toolbar">
        <div class="search" style="flex:1; min-width:220px"><input placeholder="Search project, work order, location, officer, vendor..." value="${state.query}" oninput="setQuery(this.value)" /></div>
        <select style="max-width:220px" onchange="setStatusFilter(this.value)">
          ${["All"].concat(statuses).map((status) => `<option ${state.statusFilter === status ? "selected" : ""}>${status}</option>`).join("")}
        </select>
        <button class="btn" onclick="state.query=''; state.statusFilter='All'; render()">Clear filters</button>
      </div>
    </section>
  `;
}

function setQuery(value) {
  state.query = value;
  render();
}

function setStatusFilter(value) {
  state.statusFilter = value;
  render();
}

function filteredSlips() {
  const q = state.query.toLowerCase();
  return state.slips.filter((slip) => {
    const matchesStatus = state.statusFilter === "All" || slip.status === state.statusFilter;
    const text = `${slip.id} ${slip.project} ${slip.workOrder} ${slip.location} ${slip.officer} ${slip.department}`.toLowerCase();
    return matchesStatus && text.includes(q);
  });
}

function renderSlipTable(slips) {
  if (!slips.length) return `<div class="empty">No slips match the current filters.</div>`;
  return `
    <div class="table-wrap">
      <table>
        <thead><tr><th>Slip</th><th>Project / WO</th><th>Location</th><th>Hours</th><th>Billability</th><th>Status</th><th>Owner</th><th>Actions</th></tr></thead>
        <tbody>
          ${slips.map((slip) => `
            <tr>
              <td><strong>${slip.id}</strong><br><small>${slip.date}</small></td>
              <td>${slip.project}<br><small>${slip.workOrder}</small></td>
              <td>${slip.location}<br><small>${slip.department}</small></td>
              <td>${slip.hours}</td>
              <td>${slip.billability}</td>
              <td><span class="status ${statusClass(slip.status)}">${slip.status}</span></td>
              <td>${slip.owner}</td>
              <td><div class="row-actions"><button class="mini-btn" onclick="openSlip('${slip.id}')">Details</button>${slip.status === "Draft" && state.role === "foreman" ? `<button class="mini-btn" onclick="submitSlip('${slip.id}')">Submit</button>` : ""}</div></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderSlipForm() {
  return `
    <section class="panel">
      <div class="panel-header">
        <div><h2>Police Detail Slip Creation</h2><p>Hours are calculated from start and end time. Billability is required before submission.</p></div>
      </div>
      <form id="slipForm" onsubmit="handleSlipSubmit(event, 'Submitted')">
        <div class="form-grid">
          ${field("Project Number", "project", "PRJ-44510")}
          ${field("Work Order Number", "workOrder", "WO-88920")}
          ${field("Location", "location", "Circuit 22 roadside span")}
          ${field("Address", "address", "45 Main Street, Somerville MA")}
          ${field("Utility Zone", "zone", "Metro North")}
          ${field("Police Department", "department", "Somerville Police Department")}
          ${field("Police Officer Name", "officer", "Officer R. Santos")}
          ${field("Date", "date", nowParts().date, "date")}
          ${field("Start Time", "start", "07:00", "time")}
          ${field("End Time", "end", "13:30", "time")}
          ${field("Crew Information", "crew", "Crew M08, bucket truck")}
          ${field("Attachments", "attachments", "2", "number")}
          <div class="field wide"><label>Billability</label><div class="segmented"><button type="button" id="billableBtn" class="active" onclick="setBillability('Billable')">Billable</button><button type="button" id="nonBillableBtn" onclick="setBillability('Non-Billable')">Non-Billable</button></div><input type="hidden" name="billability" value="Billable" /></div>
          <div class="field wide"><label>Description of Work</label><textarea name="description">Traffic control for vegetation management and distribution reliability work.</textarea></div>
          <div class="field wide"><label>Notes</label><textarea name="notes">Officer arrival, work window, and attachment evidence confirmed.</textarea></div>
        </div>
        <div class="toolbar" style="margin-top:16px">
          <button class="btn" type="button" onclick="saveDraft()">Save Draft</button>
          <button class="btn primary" type="submit">Submit</button>
        </div>
      </form>
    </section>
  `;
}

function field(label, name, value, type = "text") {
  return `<div class="field"><label>${label}</label><input type="${type}" name="${name}" value="${value}" required /></div>`;
}

function setBillability(value) {
  const form = document.querySelector("#slipForm");
  if (!form) return;
  form.billability.value = value;
  document.querySelector("#billableBtn").classList.toggle("active", value === "Billable");
  document.querySelector("#nonBillableBtn").classList.toggle("active", value === "Non-Billable");
}

function saveDraft() {
  const form = document.querySelector("#slipForm");
  handleSlipForm(form, "Draft");
}

function handleSlipSubmit(event, status) {
  event.preventDefault();
  handleSlipForm(event.target, status);
}

function handleSlipForm(form, status) {
  const data = new FormData(form);
  const start = data.get("start");
  const end = data.get("end");
  const hours = Math.max(0, (new Date(`2000-01-01T${end}`) - new Date(`2000-01-01T${start}`)) / 3600000);
  const id = `PDS-${1049 + state.slips.length}`;
  const billability = data.get("billability");
  const slip = {
    id,
    project: data.get("project"),
    workOrder: data.get("workOrder"),
    location: data.get("location"),
    address: data.get("address"),
    zone: data.get("zone"),
    department: data.get("department"),
    officer: data.get("officer"),
    date: data.get("date"),
    start,
    end,
    hours,
    crew: data.get("crew"),
    description: data.get("description"),
    attachments: Number(data.get("attachments")),
    notes: data.get("notes"),
    billability,
    status,
    owner: currentRole().user,
    reviewer: "",
    comments: "",
    rate: 94,
    createdAt: nowParts().stamp,
    updatedAt: nowParts().stamp
  };
  state.slips.unshift(slip);
  addAudit(status === "Draft" ? "Saved slip draft" : "Submitted slip", "New", status, id);
  if (status === "Submitted") addNotification("Slip Submitted", "NG Arborist", `${id} is ready for operational review.`);
  state.view = "slips";
  toast(`${id} ${status === "Draft" ? "saved as draft" : "submitted to NG Arborist"}.`);
}

function submitSlip(id) {
  const slip = state.slips.find((item) => item.id === id);
  if (!slip) return;
  const before = slip.status;
  slip.status = "Submitted";
  slip.updatedAt = nowParts().stamp;
  addAudit("Submitted slip", before, "Submitted", id);
  addNotification("Slip Submitted", "NG Arborist", `${id} is ready for operational review.`);
  toast(`${id} submitted.`);
}

function renderReviewQueue() {
  const pending = state.slips.filter((slip) => slip.status === "Submitted");
  return `
    <section class="panel"><div class="panel-header"><div><h2>Pending Reviews</h2><p>Approve, reject, mark non-billable, or request field changes.</p></div></div>${renderSlipTable(pending)}</section>
    <section class="panel"><div class="panel-header"><div><h2>Approved, Rejected, and Non-Billable</h2><p>Review outcomes preserve reviewer, timestamp, and comments.</p></div></div>${renderSlipTable(state.slips.filter((slip) => ["Confirmed", "Rejected", "Non-Billable", "Billable"].includes(slip.status)))}</section>
  `;
}

function openSlip(id) {
  const slip = state.slips.find((item) => item.id === id);
  if (!slip) return;
  const canReview = state.role === "arborist" && slip.status === "Submitted";
  app.insertAdjacentHTML("beforeend", `
    <div class="modal-backdrop" onclick="closeModal(event)">
      <section class="modal" onclick="event.stopPropagation()">
        <div class="modal-head"><h2>${slip.id} · ${slip.location}</h2><button class="btn icon" onclick="closeModal()">×</button></div>
        <div class="modal-body">
          <div class="grid two-col">
            <section class="panel">
              <div class="panel-header"><div><h2>Slip Details</h2><p>${slip.project} · ${slip.workOrder}</p></div><span class="status ${statusClass(slip.status)}">${slip.status}</span></div>
              <div class="form-grid">
                ${detail("Address", slip.address)}
                ${detail("Utility Zone", slip.zone)}
                ${detail("Police Department", slip.department)}
                ${detail("Officer", slip.officer)}
                ${detail("Date", slip.date)}
                ${detail("Hours", `${slip.hours} (${slip.start} - ${slip.end})`)}
                ${detail("Crew", slip.crew, true)}
                ${detail("Description", slip.description, true)}
                ${detail("Attachments", `${slip.attachments} files`)}
                ${detail("Billability", slip.billability)}
                ${detail("Reviewer", slip.reviewer || "Unassigned")}
                ${detail("Comments", slip.comments || "No comments recorded", true)}
              </div>
              ${canReview ? `<div class="toolbar" style="margin-top:16px">
                <button class="btn success" onclick="reviewSlip('${slip.id}', 'Confirmed')">Approve</button>
                <button class="btn warning" onclick="reviewSlip('${slip.id}', 'Non-Billable')">Mark Non-Billable</button>
                <button class="btn" onclick="reviewSlip('${slip.id}', 'Submitted', 'Changes requested')">Request Changes</button>
                <button class="btn danger" onclick="reviewSlip('${slip.id}', 'Rejected')">Reject</button>
              </div>` : ""}
            </section>
            <section class="panel">
              <div class="panel-header"><div><h2>History Timeline</h2><p>Derived from immutable audit entries.</p></div></div>
              ${renderTimeline(state.audit.filter((item) => item.comments.includes(slip.id)).map((item) => ({ title: item.action, meta: `${item.user} · ${item.date} ${item.time}`, text: `${item.before} → ${item.after}` })))}
            </section>
          </div>
        </div>
      </section>
    </div>
  `);
}

function closeModal(event) {
  if (event && event.target.className !== "modal-backdrop") return;
  document.querySelector(".modal-backdrop")?.remove();
}

function detail(label, value, wide = false) {
  return `<div class="field ${wide ? "wide" : ""}"><label>${label}</label><div>${value}</div></div>`;
}

function reviewSlip(id, outcome, overrideComment) {
  const slip = state.slips.find((item) => item.id === id);
  if (!slip) return;
  const before = slip.status;
  const comment = overrideComment || prompt("Reviewer comments", outcome === "Confirmed" ? "Work order, officer detail, hours, and location verified." : "") || "";
  if (outcome !== "Submitted") slip.status = outcome;
  slip.reviewer = currentRole().user;
  slip.comments = comment;
  slip.updatedAt = nowParts().stamp;
  addAudit(outcome === "Confirmed" ? "Approved slip" : outcome === "Rejected" ? "Rejected slip" : outcome === "Non-Billable" ? "Marked slip non-billable" : "Requested slip changes", before, slip.status, `${id} · ${comment}`);
  if (outcome === "Confirmed") addNotification("Slip Approved", "Vendor Billing", `${id} is confirmed and available for invoicing.`);
  if (outcome === "Rejected") addNotification("Slip Rejected", "General Foreman", `${id} was rejected by NG Arborist.`);
  if (outcome === "Non-Billable") addNotification("Slip Non-Billable", "General Foreman", `${id} was marked non-billable.`);
  closeModal();
  toast(`${id} updated to ${slip.status}.`);
}

function renderConfirmedQueue() {
  const confirmed = state.slips.filter((slip) => ["Confirmed", "Billable"].includes(slip.status));
  return `
    <section class="panel">
      <div class="panel-header">
        <div><h2>Uninvoiced Confirmed Slips</h2><p>Select multiple slips to generate an invoice with calculated hours, charges, tax, and grand total.</p></div>
        <button class="btn primary" onclick="createInvoiceFromSelection()">Create Invoice</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Select</th><th>Slip</th><th>Project</th><th>Hours</th><th>Rate</th><th>Charge</th><th>Status</th></tr></thead>
          <tbody>
            ${confirmed.map((slip) => `
              <tr>
                <td><input type="checkbox" ${state.selectedSlipIds.includes(slip.id) ? "checked" : ""} onchange="toggleSlipSelection('${slip.id}')" /></td>
                <td><strong>${slip.id}</strong><br><small>${slip.date}</small></td>
                <td>${slip.project}<br><small>${slip.location}</small></td>
                <td>${slip.hours}</td>
                <td>${formatMoney(slip.rate)}</td>
                <td class="money">${formatMoney(calcSlipAmount(slip))}</td>
                <td><span class="status ${statusClass(slip.status)}">${slip.status}</span></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function toggleSlipSelection(id) {
  state.selectedSlipIds = state.selectedSlipIds.includes(id)
    ? state.selectedSlipIds.filter((item) => item !== id)
    : state.selectedSlipIds.concat(id);
  render();
}

function createInvoiceFromSelection() {
  if (!state.selectedSlipIds.length) {
    toast("Select at least one confirmed slip first.");
    return;
  }
  const id = `INV-${2207 + state.invoices.length}`;
  const invoice = {
    id,
    vendor: "Evergreen Line Services",
    date: nowParts().date,
    slipIds: [...state.selectedSlipIds],
    status: "Draft",
    taxRate: 0.0625,
    documents: 0,
    paymentRef: "",
    paymentDate: "",
    comments: "Generated from confirmed police detail slips."
  };
  state.invoices.unshift(invoice);
  addAudit("Created invoice", "New", "Draft", id);
  addNotification("Invoice Created", "Vendor Billing", `${id} was created from ${invoice.slipIds.length} confirmed slips.`);
  state.selectedSlipIds = [];
  state.view = "invoices";
  toast(`${id} created.`);
}

function renderInvoices(mode) {
  const statuses = mode === "admin" ? ["Submitted", "Not Reconciled", "Partially Reconciled", "Reconciled"] : invoiceStatuses;
  const invoices = state.invoices.filter((invoice) => mode !== "admin" || statuses.includes(invoice.status));
  return `
    ${renderFilters(invoiceStatuses)}
    <section class="panel">
      <div class="panel-header"><div><h2>${mode === "admin" ? "Pending Financial Validation" : "Invoices"}</h2><p>Invoice records keep attached slips, amount summary, documents, reconciliation state, and payment data.</p></div></div>
      ${renderInvoiceTable(invoices, mode)}
    </section>
  `;
}

function renderInvoiceTable(invoices, mode) {
  const filtered = invoices.filter((invoice) => state.statusFilter === "All" || invoice.status === state.statusFilter);
  if (!filtered.length) return `<div class="empty">No invoices match the current filters.</div>`;
  return `
    <div class="table-wrap">
      <table>
        <thead><tr><th>Invoice</th><th>Vendor</th><th>Attached Slips</th><th>Hours</th><th>Grand Total</th><th>Status</th><th>Payment</th><th>Actions</th></tr></thead>
        <tbody>
          ${filtered.map((invoice) => {
            const calc = calcInvoice(invoice);
            return `<tr>
              <td><strong>${invoice.id}</strong><br><small>${invoice.date}</small></td>
              <td>${invoice.vendor}</td>
              <td>${invoice.slipIds.length || "Manual batch"}</td>
              <td>${calc.hours}</td>
              <td class="money">${formatMoney(calc.total)}</td>
              <td><span class="status ${statusClass(invoice.status)}">${invoice.status}</span></td>
              <td>${invoice.paymentRef || "Pending"}</td>
              <td><div class="row-actions">
                <button class="mini-btn" onclick="openInvoice('${invoice.id}', '${mode}')">Details</button>
                ${state.role === "billing" && invoice.status === "Draft" ? `<button class="mini-btn" onclick="submitInvoice('${invoice.id}')">Submit</button>` : ""}
                ${state.role === "admin" && invoice.status === "Reconciled" ? `<button class="mini-btn" onclick="markPaid('${invoice.id}')">Mark Paid</button>` : ""}
              </div></td>
            </tr>`;
          }).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function submitInvoice(id) {
  const invoice = state.invoices.find((item) => item.id === id);
  if (!invoice) return;
  const before = invoice.status;
  invoice.status = "Submitted";
  addAudit("Submitted invoice", before, "Submitted", id);
  addNotification("Invoice Submitted", "NG Detail Admin", `${id} is ready for reconciliation.`);
  toast(`${id} submitted to NG Detail Admin.`);
}

function openInvoice(id, mode) {
  const invoice = state.invoices.find((item) => item.id === id);
  if (!invoice) return;
  const calc = calcInvoice(invoice);
  const mismatch = Math.abs(calc.subtotal - calc.approvedAmount) > 0.01 || Math.abs(calc.hours - calc.approvedHours) > 0.01;
  app.insertAdjacentHTML("beforeend", `
    <div class="modal-backdrop" onclick="closeModal(event)">
      <section class="modal" onclick="event.stopPropagation()">
        <div class="modal-head"><h2>${invoice.id} · ${invoice.vendor}</h2><button class="btn icon" onclick="closeModal()">×</button></div>
        <div class="modal-body">
          <div class="grid two-col">
            <section class="panel">
              <div class="panel-header"><div><h2>Invoice Information</h2><p>${invoice.date} · ${invoice.documents} documents attached</p></div><span class="status ${statusClass(invoice.status)}">${invoice.status}</span></div>
              <div class="form-grid">
                ${detail("Invoice Hours", calc.hours)}
                ${detail("Approved Hours", calc.approvedHours)}
                ${detail("Invoice Amount", formatMoney(calc.subtotal))}
                ${detail("Approved Slip Amount", formatMoney(calc.approvedAmount))}
                ${detail("Taxes", formatMoney(calc.tax))}
                ${detail("Grand Total", formatMoney(calc.total))}
                ${detail("Invoice Count", invoice.slipIds.length || "Manual imported batch")}
                ${detail("Payment Reference", invoice.paymentRef || "Not paid")}
                ${detail("Comments", invoice.comments, true)}
              </div>
              ${mode === "admin" ? `<div class="toolbar" style="margin-top:16px">
                <button class="btn success" onclick="reconcileInvoice('${invoice.id}', '${mismatch ? "Partially Reconciled" : "Reconciled"}')">Run Reconciliation</button>
                <button class="btn warning" onclick="reconcileInvoice('${invoice.id}', 'Partially Reconciled')">Mark Partial</button>
                <button class="btn danger" onclick="reconcileInvoice('${invoice.id}', 'Not Reconciled')">Reject</button>
                ${invoice.status === "Reconciled" ? `<button class="btn primary" onclick="markPaid('${invoice.id}')">Mark Paid</button>` : ""}
              </div>` : ""}
            </section>
            <section class="panel">
              <div class="panel-header"><div><h2>Slip Breakdown</h2><p>Attached detail slips and reconciliation comparison.</p></div></div>
              ${calc.attached.length ? renderSlipTable(calc.attached) : `<p class="notice">This demo invoice represents an imported manual batch. Approved totals are stored separately for reconciliation comparison.</p>`}
            </section>
          </div>
        </div>
      </section>
    </div>
  `);
}

function reconcileInvoice(id, status) {
  const invoice = state.invoices.find((item) => item.id === id);
  if (!invoice) return;
  const before = invoice.status;
  invoice.status = status;
  const action = status === "Reconciled" ? "Approved reconciliation" : status === "Partially Reconciled" ? "Marked partial reconciliation" : "Rejected reconciliation";
  addAudit(action, before, status, id);
  addNotification(status === "Reconciled" ? "Invoice Reconciled" : "Invoice Not Reconciled", "Vendor Billing", `${id} was updated to ${status}.`);
  closeModal();
  toast(`${id} updated to ${status}.`);
}

function markPaid(id) {
  const invoice = state.invoices.find((item) => item.id === id);
  if (!invoice) return;
  const ref = `PAY-${Math.floor(90000 + Math.random() * 9999)}`;
  const before = invoice.status;
  invoice.status = "Paid";
  invoice.paymentRef = ref;
  invoice.paymentDate = nowParts().date;
  invoice.comments = `${invoice.comments} Payment completed and ready for archive.`;
  addAudit("Marked invoice paid", before, "Paid", `${id} · ${ref}`);
  addNotification("Invoice Paid", "Vendor Billing", `${id} was paid with reference ${ref}.`);
  closeModal();
  toast(`${id} paid with reference ${ref}.`);
}

function renderPayments() {
  const payable = state.invoices.filter((invoice) => ["Reconciled", "Paid"].includes(invoice.status));
  return `
    <section class="panel">
      <div class="panel-header"><div><h2>Payment Actions</h2><p>Generate payment reference, store payment date, comments, and archive readiness.</p></div></div>
      ${renderInvoiceTable(payable, "admin")}
    </section>
  `;
}

function renderGovernance() {
  return `
    <div class="grid metrics">
      <div class="metric"><span>Active Users</span><strong>${state.users.filter((user) => user.status === "Active").length}</strong><small>Create, deactivate, reset, and assign roles</small></div>
      <div class="metric"><span>Roles</span><strong>${roles.length}</strong><small>Permission profiles configured</small></div>
      <div class="metric"><span>Organizations</span><strong>3</strong><small>Vendors and utility companies</small></div>
      <div class="metric"><span>Audit Events</span><strong>${state.audit.length}</strong><small>Immutable log records</small></div>
    </div>
    <div class="grid two-col">
      <section class="panel">
        <div class="panel-header"><div><h2>User Management</h2><p>Create users, assign roles, deactivate accounts, and reset passwords.</p></div><button class="btn primary" onclick="createUser()">Create User</button></div>
        <div class="table-wrap"><table><thead><tr><th>User</th><th>Role</th><th>Organization</th><th>Status</th><th>Actions</th></tr></thead><tbody>
          ${state.users.map((user, index) => `<tr><td>${user.name}</td><td>${user.role}</td><td>${user.org}</td><td><span class="status ${user.status === "Active" ? "confirmed" : "rejected"}">${user.status}</span></td><td><button class="mini-btn" onclick="toggleUser(${index})">${user.status === "Active" ? "Deactivate" : "Activate"}</button></td></tr>`).join("")}
        </tbody></table></div>
      </section>
      <section class="panel">
        <div class="panel-header"><div><h2>Workflow Configuration</h2><p>Status workflows, notifications, companies, vendors, and permissions.</p></div></div>
        ${renderStatusEngine()}
      </section>
    </div>
  `;
}

function createUser() {
  const name = prompt("New user name", "Sam Carter");
  if (!name) return;
  state.users.push({ name, role: "General Foreman", org: "Evergreen Line Services", status: "Active" });
  addAudit("Created user", "None", "Active", name);
  addNotification("User Created", "Super Admin", `${name} was created.`);
  toast(`${name} created.`);
}

function toggleUser(index) {
  const user = state.users[index];
  const before = user.status;
  user.status = user.status === "Active" ? "Inactive" : "Active";
  addAudit("Updated user status", before, user.status, user.name);
  toast(`${user.name} is now ${user.status}.`);
}

function renderAudit() {
  return `
    ${renderFilters(["Created", "Submitted", "Confirmed", "Rejected", "Paid"])}
    <section class="panel">
      <div class="panel-header"><div><h2>Immutable Audit Trail</h2><p>User, role, date, time, IP, action, before state, after state, and comments.</p></div><button class="btn" onclick="exportReport('audit')">Export CSV</button></div>
      <div class="table-wrap"><table><thead><tr><th>Event</th><th>User / Role</th><th>Date / Time</th><th>IP</th><th>Before</th><th>After</th><th>Comments</th></tr></thead><tbody>
        ${state.audit.filter((item) => `${item.action} ${item.user} ${item.role} ${item.comments}`.toLowerCase().includes(state.query.toLowerCase())).map((item) => `<tr><td><strong>${item.id}</strong><br><small>${item.action}</small></td><td>${item.user}<br><small>${item.role}</small></td><td>${item.date}<br><small>${item.time}</small></td><td>${item.ip}</td><td>${item.before}</td><td>${item.after}</td><td>${item.comments}</td></tr>`).join("")}
      </tbody></table></div>
    </section>
  `;
}

function renderReports() {
  const counts = roleCounts();
  return `
    <section class="panel">
      <div class="panel-header"><div><h2>Report Builder</h2><p>Generate reports by vendor, utility, date range, project, status, and user.</p></div><div class="toolbar"><button class="btn" onclick="exportReport('pdf')">PDF</button><button class="btn" onclick="exportReport('excel')">Excel</button><button class="btn" onclick="exportReport('csv')">CSV</button></div></div>
      <div class="form-grid">
        ${field("Vendor", "vendor", "Evergreen Line Services")}
        ${field("Utility", "utility", "NorthGrid Utility")}
        ${field("Date From", "from", "2026-06-01", "date")}
        ${field("Date To", "to", nowParts().date, "date")}
        ${field("Project", "project", "All")}
        <div class="field"><label>Status</label><select>${slipStatuses.concat(invoiceStatuses).map((status) => `<option>${status}</option>`).join("")}</select></div>
      </div>
    </section>
    <div class="grid metrics">
      <div class="metric"><span>Total Slips</span><strong>${counts.slips}</strong><small>All vendors</small></div>
      <div class="metric"><span>Billable Slips</span><strong>${counts.billable}</strong><small>Billable or confirmed</small></div>
      <div class="metric"><span>Non-Billable Slips</span><strong>${counts.nonBillable}</strong><small>Operationally excluded</small></div>
      <div class="metric"><span>Paid Amount</span><strong>${formatMoney(counts.paid)}</strong><small>Payment controlled</small></div>
    </div>
    <section class="panel"><div class="panel-header"><div><h2>Analytics</h2><p>Reconciled amount, paid amount, outstanding amount, and processing time.</p></div></div>${renderInvoiceSummary()}</section>
  `;
}

function exportReport(type) {
  addAudit("Exported report", "Report Builder", type.toUpperCase(), `${type} export requested`);
  toast(`${type.toUpperCase()} export generated in the audit trail.`);
}

function renderNotifications() {
  return `
    <section class="panel">
      <div class="panel-header"><div><h2>Email and In-App Notifications</h2><p>Trigger events include slip submission, approvals, invoice creation, reconciliation, payment, user creation, and role updates.</p></div></div>
      ${renderNotificationCards(state.notifications.length)}
    </section>
  `;
}

function renderNotificationCards(limit) {
  return `<div class="grid">
    ${state.notifications.slice(0, limit).map((note) => `<div class="card"><div class="card-footer"><strong>${note.event}</strong><span class="status ${note.read ? "draft" : "submitted"}">${note.read ? "Read" : "New"}</span></div><p>${note.message}</p><p>${note.role} · ${note.time}</p></div>`).join("")}
  </div>`;
}

function renderTimeline(items) {
  if (!items.length) return `<div class="empty">No history recorded yet.</div>`;
  return `<div class="timeline">${items.map((item) => `<div class="timeline-item"><span class="dot"></span><div><strong>${item.title}</strong><span>${item.meta}</span><span>${item.text}</span></div></div>`).join("")}</div>`;
}

function render() {
  if (!state.role) renderEntry();
  else renderShell();
}

initializeEnhancedPlatform();
render();

function initializeEnhancedPlatform() {
  roles.length = 0;
  roles.push(
    {
      id: "foreman",
      label: "General Foreman",
      short: "GF",
      user: "Maya Torres",
      organization: "Evergreen Line Services",
      purpose: "Create work entries, track hours, and submit location-based work logs."
    },
    {
      id: "arborist",
      label: "Arborist",
      short: "AR",
      user: "Eli Grant",
      organization: "NorthGrid Utility",
      purpose: "Verify assigned General Foreman submissions and confirm operational records."
    },
    {
      id: "billing",
      label: "Vendor Biller",
      short: "VB",
      user: "Priya Shah",
      organization: "Evergreen Line Services",
      purpose: "Create invoices from verified records and complete vendor reconciliation."
    },
    {
      id: "admin",
      label: "NG Detail Admin",
      short: "DA",
      user: "Jordan Reed",
      organization: "NorthGrid Utility",
      purpose: "Review reconciled invoices, approve payment, release payment, and close payments."
    }
  );

  Object.assign(state, {
    role: null,
    currentUserId: null,
    authRole: "foreman",
    authMode: "signin",
    authPhone: "",
    authOtpSent: false,
    verifiedPhone: "",
    selectedLocationId: "loc-a1",
    selectedSlipIds: [],
    query: "",
    statusFilter: "All",
    credentials: {
      foreman: { username: "foreman", password: "Foreman@123", phone: "555-0101", otp: "246810" },
      arborist: { username: "arborist", password: "Arborist@123", phone: "555-0102", otp: "246810" },
      billing: { username: "biller", password: "Biller@123", phone: "555-0103", otp: "246810" },
      admin: { username: "admin", password: "Admin@123", phone: "555-0104", otp: "246810" }
    },
    masterUsers: [
      { id: "u-foreman-a", fullName: "Maya Torres", employeeId: "GF-1001", phone: "555-0101", email: "maya.torres@evergreen.example", location: "Harbor Road Circuit", zone: "Zone A", address: "1480 Harbor Road, Quincy MA", role: "General Foreman", status: "Active" },
      { id: "u-foreman-b", fullName: "Noah Kim", employeeId: "GF-1002", phone: "555-0105", email: "noah.kim@evergreen.example", location: "Cedar Avenue Circuit", zone: "Zone B", address: "310 Cedar Ave, Newton MA", role: "General Foreman", status: "Active" },
      { id: "u-arborist-a", fullName: "Eli Grant", employeeId: "AR-2001", phone: "555-0102", email: "eli.grant@northgrid.example", location: "Harbor Road Circuit", zone: "Zone A", address: "1480 Harbor Road, Quincy MA", role: "Arborist", status: "Active" },
      { id: "u-arborist-b", fullName: "Rina Patel", employeeId: "AR-2002", phone: "555-0106", email: "rina.patel@northgrid.example", location: "Cedar Avenue Circuit", zone: "Zone B", address: "310 Cedar Ave, Newton MA", role: "Arborist", status: "Active" },
      { id: "u-arborist-c", fullName: "Caleb Brooks", employeeId: "AR-2003", phone: "555-0107", email: "caleb.brooks@northgrid.example", location: "Route 9 Crossing", zone: "Zone C", address: "800 Worcester Road, Framingham MA", role: "Arborist", status: "Active" },
      { id: "u-biller", fullName: "Priya Shah", employeeId: "VB-3001", phone: "555-0103", email: "priya.shah@evergreen.example", location: "All Vendor Locations", zone: "All Zones", address: "12 Vendor Way, Boston MA", role: "Vendor Biller", status: "Active" },
      { id: "u-admin", fullName: "Jordan Reed", employeeId: "DA-4001", phone: "555-0104", email: "jordan.reed@northgrid.example", location: "All Utility Locations", zone: "All Zones", address: "88 Utility Plaza, Waltham MA", role: "NG Detail Admin", status: "Active" }
    ],
    locations: [
      { id: "loc-a1", stateName: "Massachusetts", region: "Metro East", zone: "Zone A", name: "Harbor Road Circuit", address: "1480 Harbor Road, Quincy MA", lat: 42.2529, lng: -70.9968, assignedArboristId: "u-arborist-a", assignedForemanId: "u-foreman-a" },
      { id: "loc-b1", stateName: "Massachusetts", region: "West Metro", zone: "Zone B", name: "Cedar Avenue Circuit", address: "310 Cedar Ave, Newton MA", lat: 42.337, lng: -71.2092, assignedArboristId: "u-arborist-b", assignedForemanId: "u-foreman-b" },
      { id: "loc-c1", stateName: "Massachusetts", region: "Central", zone: "Zone C", name: "Route 9 Crossing", address: "800 Worcester Road, Framingham MA", lat: 42.2996, lng: -71.4257, assignedArboristId: "u-arborist-c", assignedForemanId: "u-foreman-a" },
      { id: "loc-a2", stateName: "Massachusetts", region: "Metro East", zone: "Zone A", name: "Feeder 17B", address: "60 Granite Street, Braintree MA", lat: 42.2079, lng: -71.0033, assignedArboristId: "u-arborist-a", assignedForemanId: "u-foreman-a" }
    ],
    slips: [
      { id: "WE-1048", createdBy: "u-foreman-a", owner: "Maya Torres", locationId: "loc-a1", location: "Harbor Road Circuit", zone: "Zone A", address: "1480 Harbor Road, Quincy MA", lat: 42.2529, lng: -70.9968, assignedArboristId: "u-arborist-a", assignedArborist: "Eli Grant", startDate: "2026-06-01", endDate: "2026-06-05", start: "08:00", end: "18:00", hours: 106, description: "Multi-day vegetation management detail with lane control.", personnel: "Crew A12", status: "Submitted", rate: 94, reviewer: "", comments: "", createdAt: "2026-06-05 18:20", updatedAt: "2026-06-05 18:20" },
      { id: "WE-1047", createdBy: "u-foreman-a", owner: "Maya Torres", locationId: "loc-a2", location: "Feeder 17B", zone: "Zone A", address: "60 Granite Street, Braintree MA", lat: 42.2079, lng: -71.0033, assignedArboristId: "u-arborist-a", assignedArborist: "Eli Grant", startDate: "2026-06-12", endDate: "2026-06-12", start: "07:30", end: "15:00", hours: 7.5, description: "Single-day police detail for emergency tree removal.", personnel: "Crew A12", status: "Verified", rate: 94, reviewer: "Eli Grant", comments: "Hours, location, date, and personnel verified.", createdAt: "2026-06-12 15:20", updatedAt: "2026-06-13 09:10" },
      { id: "WE-1046", createdBy: "u-foreman-b", owner: "Noah Kim", locationId: "loc-b1", location: "Cedar Avenue Circuit", zone: "Zone B", address: "310 Cedar Ave, Newton MA", lat: 42.337, lng: -71.2092, assignedArboristId: "u-arborist-b", assignedArborist: "Rina Patel", startDate: "2026-06-15", endDate: "2026-06-15", start: "09:00", end: "13:00", hours: 4, description: "Lump sum standby support after utility-directed change.", personnel: "Crew B02", status: "Verified", rate: 91, reviewer: "Rina Patel", comments: "Lump sum work entry approved.", createdAt: "2026-06-15 13:22", updatedAt: "2026-06-16 08:40" },
      { id: "WE-1045", createdBy: "u-foreman-a", owner: "Maya Torres", locationId: "loc-c1", location: "Route 9 Crossing", zone: "Zone C", address: "800 Worcester Road, Framingham MA", lat: 42.2996, lng: -71.4257, assignedArboristId: "u-arborist-c", assignedArborist: "Caleb Brooks", startDate: "2026-06-18", endDate: "2026-06-18", start: "06:30", end: "14:30", hours: 8, description: "Roadside pruning around high-voltage distribution crossing.", personnel: "Crew F19", status: "Invoice Created", rate: 96, reviewer: "Caleb Brooks", comments: "Confirmed for invoicing.", createdAt: "2026-06-18 15:01", updatedAt: "2026-06-19 08:15" }
    ],
    invoices: [
      { id: "INV-2208", vendor: "Evergreen Line Services", date: "2026-06-20", slipIds: ["WE-1047", "WE-1046"], status: "Reconciliation Pending", taxRate: 0.0625, documents: 1, paymentRef: "", paymentDate: "", approvedBy: "", comments: "Created by Vendor Biller; awaiting validation checks." },
      { id: "INV-2207", vendor: "Evergreen Line Services", date: "2026-06-19", slipIds: ["WE-1045"], status: "Sent For Payment", taxRate: 0.0625, documents: 2, paymentRef: "", paymentDate: "", approvedBy: "", comments: "Hours, location, date, and personnel match." },
      { id: "INV-2206", vendor: "Evergreen Line Services", date: "2026-06-10", slipIds: [], status: "Paid", manualHours: 18, manualAmount: 1728, approvedHours: 18, approvedAmount: 1728, taxRate: 0.0625, documents: 4, paymentRef: "PAY-91372", paymentDate: "2026-06-18", approvedBy: "Jordan Reed", comments: "Payment released and completed." }
    ],
    notifications: [
      { id: "N-901", event: "Work Submitted", role: "Arborist", message: "WE-1048 was auto-assigned to Eli Grant from Zone A.", time: "2026-06-05 18:20", read: false },
      { id: "N-902", event: "Invoice Reconciled", role: "NG Detail Admin", message: "INV-2207 is in the payment queue.", time: "2026-06-19 10:10", read: false },
      { id: "N-903", event: "Payment Complete", role: "Vendor Biller", message: "INV-2206 was paid with reference PAY-91372.", time: "2026-06-18 15:40", read: true }
    ],
    audit: [
      { id: "AUD-9204", user: "Jordan Reed", role: "NG Detail Admin", location: "All Utility Locations", date: "2026-06-18", time: "15:40", ip: "10.44.12.8", action: "Marked payment complete", before: "Released", after: "Paid", comments: "INV-2206 | PAY-91372" },
      { id: "AUD-9203", user: "Priya Shah", role: "Vendor Biller", location: "Route 9 Crossing", date: "2026-06-19", time: "10:10", ip: "10.19.4.33", action: "Marked reconciled", before: "Reconciliation Pending", after: "Sent For Payment", comments: "INV-2207 | hours/location/date/personnel matched" },
      { id: "AUD-9202", user: "Caleb Brooks", role: "Arborist", location: "Route 9 Crossing", date: "2026-06-19", time: "08:15", ip: "10.31.8.14", action: "Verified work entry", before: "Submitted", after: "Verified", comments: "WE-1045" },
      { id: "AUD-9201", user: "Maya Torres", role: "General Foreman", location: "Harbor Road Circuit", date: "2026-06-05", time: "18:20", ip: "10.2.6.91", action: "Submitted work entry", before: "Draft", after: "Submitted", comments: "WE-1048 | auto-assigned Eli Grant" }
    ],
    users: []
  });
  state.users = state.masterUsers;
  const defaultPasswordByRole = {
    "General Foreman": "Foreman@123",
    "Arborist": "Arborist@123",
    "Vendor Biller": "Biller@123",
    "NG Detail Admin": "Admin@123"
  };
  state.masterUsers.forEach((user) => {
    if (!user.password) user.password = defaultPasswordByRole[user.role] || "Welcome@123";
  });
  state.revealedPasswords = [];
  slipStatuses.splice(0, slipStatuses.length, "Draft", "Submitted", "Verified", "Rejected", "Invoice Created", "Reconciled", "Payment Pending", "Paid");
  invoiceStatuses.splice(0, invoiceStatuses.length, "Invoice Created", "Reconciliation Pending", "Reconciled", "Sent For Payment", "Payment Approved", "Payment Released", "Paid");
}

function currentUser() {
  return state.masterUsers.find((user) => user.id === state.currentUserId);
}

function currentRole() {
  return roles.find((role) => role.id === state.role);
}

function userName(id) {
  return state.masterUsers.find((user) => user.id === id)?.fullName || "Unassigned";
}

function addAudit(action, before, after, comments = "", location = "") {
  const role = currentRole() || roles[0];
  const user = currentUser();
  const time = nowParts();
  state.audit.unshift({
    id: `AUD-${9200 + state.audit.length + 1}`,
    user: user?.fullName || role.user,
    role: role.label,
    location: location || user?.location || "Platform",
    date: time.date,
    time: time.time,
    ip: `10.${Math.floor(Math.random() * 80) + 10}.${Math.floor(Math.random() * 20) + 1}.${Math.floor(Math.random() * 180) + 20}`,
    action,
    before,
    after,
    comments
  });
}

function canSeeWork(work) {
  const user = currentUser();
  if (!user) return false;
  if (state.role === "admin") return true;
  if (state.role === "billing") return ["Verified", "Invoice Created", "Reconciled", "Payment Pending", "Paid"].includes(work.status);
  if (state.role === "arborist") return work.assignedArboristId === user.id;
  return work.createdBy === user.id;
}

function visibleWorks() {
  return state.slips.filter(canSeeWork);
}

function visibleInvoices() {
  if (state.role === "admin") return state.invoices.filter((invoice) => ["Sent For Payment", "Payment Approved", "Payment Released", "Paid"].includes(invoice.status));
  if (state.role === "billing") return state.invoices;
  return [];
}

function calcWorkHours(startDate, endDate, startTime, endTime) {
  const start = new Date(`${startDate}T${startTime}`);
  const end = new Date(`${endDate}T${endTime}`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) return 0;
  return Math.round(((end - start) / 3600000) * 100) / 100;
}

function calcSlipAmount(work) {
  return work.hours * work.rate;
}

function calcInvoice(invoice) {
  const attached = invoice.slipIds.map((id) => state.slips.find((work) => work.id === id)).filter(Boolean);
  const hours = invoice.manualHours ?? attached.reduce((sum, work) => sum + work.hours, 0);
  const subtotal = invoice.manualAmount ?? attached.reduce((sum, work) => sum + calcSlipAmount(work), 0);
  const tax = subtotal * invoice.taxRate;
  return {
    attached,
    hours,
    subtotal,
    tax,
    total: subtotal + tax,
    approvedHours: invoice.approvedHours ?? attached.reduce((sum, work) => sum + work.hours, 0),
    approvedAmount: invoice.approvedAmount ?? attached.reduce((sum, work) => sum + calcSlipAmount(work), 0)
  };
}

function roleCounts() {
  const works = visibleWorks();
  const invoices = visibleInvoices();
  const totalHours = works.reduce((sum, work) => sum + work.hours, 0);
  const paymentPending = state.invoices.filter((invoice) => ["Sent For Payment", "Payment Approved", "Payment Released"].includes(invoice.status));
  return {
    totalHours,
    activeWork: works.filter((work) => ["Draft", "Submitted"].includes(work.status)).length,
    submitted: works.filter((work) => work.status === "Submitted").length,
    pendingReviews: works.filter((work) => work.status === "Submitted").length,
    verified: works.filter((work) => work.status === "Verified").length,
    invoicesCreated: invoices.length,
    reconciliationPending: invoices.filter((invoice) => invoice.status === "Reconciliation Pending").length,
    reconciledInvoices: invoices.filter((invoice) => ["Reconciled", "Sent For Payment", "Payment Approved", "Payment Released", "Paid"].includes(invoice.status)).length,
    paymentPending: paymentPending.length,
    pendingPayments: state.invoices.filter((invoice) => invoice.status === "Sent For Payment").length,
    approvedPayments: state.invoices.filter((invoice) => invoice.status === "Payment Approved").length,
    releasedPayments: state.invoices.filter((invoice) => invoice.status === "Payment Released").length,
    monthlyPaymentSummary: formatMoney(state.invoices.filter((invoice) => invoice.status === "Paid").reduce((sum, invoice) => sum + calcInvoice(invoice).total, 0))
  };
}

function renderEntry() {
  document.body.classList.toggle("dark", false);
  app.innerHTML = `
    <main class="entry">
      <section class="entry-brand">
        <div class="logo"><span class="logo-mark">PD</span><span>Police Detail Management</span></div>
        <div>
          <h1>Role-driven accountability platform.</h1>
          <p>Secure access, location-based arborist assignment, work-hour tracking, invoice reconciliation, payment control, and complete activity timelines.</p>
        </div>
        <div class="entry-stats">
          <div class="entry-stat"><strong>${state.masterUsers.length}</strong><span>Master users</span></div>
          <div class="entry-stat"><strong>${state.locations.length}</strong><span>Managed locations</span></div>
          <div class="entry-stat"><strong>${state.audit.length}</strong><span>Activity events</span></div>
        </div>
      </section>
      <section class="role-panel">
        <h2>Role sign in</h2>
        <p>Users can only enter the dashboard assigned to their role. Higher authority can view lower activity; lower authority cannot access higher workflows.</p>
        <div class="role-grid">
          ${roles.map((role) => renderRoleLoginCard(role)).join("")}
        </div>
      </section>
    </main>
    ${state.toast ? `<div class="toast">${state.toast}</div>` : ""}
  `;
}

function renderRoleLoginCard(role) {
  const isActive = state.authRole === role.id;
  const credential = state.credentials[role.id];
  return `
    <div class="role-card auth-card ${isActive ? "active" : ""}">
      <span class="role-icon">${role.short}</span>
      <div>
        <strong>${role.label}</strong>
        <span>${role.purpose}</span>
        ${isActive ? renderAuthForm(role, credential) : `<button class="mini-btn" onclick="selectAuthRole('${role.id}')">Select role</button>`}
      </div>
      <small>${credential.username}</small>
    </div>
  `;
}

function renderAuthForm(role, credential) {
  if (state.authMode === "forgot") {
    return `
      <form class="auth-form" onsubmit="sendOtp(event, '${role.id}')">
        <input name="phone" placeholder="Registered phone number" value="${state.authPhone || credential.phone}" />
        <button class="btn" type="submit">Send OTP</button>
        <button class="mini-btn" type="button" onclick="setAuthMode('signin')">Back to sign in</button>
      </form>
    `;
  }
  if (state.authMode === "otp") {
    return `
      <form class="auth-form" onsubmit="verifyOtp(event, '${role.id}')">
        <input name="otp" placeholder="Enter OTP" value="246810" />
        <button class="btn" type="submit">Verify OTP</button>
      </form>
    `;
  }
  if (state.authMode === "reset") {
    return `
      <form class="auth-form" onsubmit="resetPassword(event, '${role.id}')">
        <input name="password" type="password" placeholder="New password" value="${credential.password}" />
        <button class="btn primary" type="submit">Reset Password</button>
      </form>
    `;
  }
  return `
    <form class="auth-form" onsubmit="login(event, '${role.id}')">
      <input name="username" placeholder="Username" value="${credential.username}" />
      <input name="password" type="password" placeholder="Password" value="${credential.password}" />
      <div class="toolbar">
        <button class="btn primary" type="submit">Sign In</button>
        <button class="mini-btn" type="button" onclick="setAuthMode('forgot')">Forgot Password</button>
      </div>
    </form>
  `;
}

function selectAuthRole(roleId) {
  state.authRole = roleId;
  state.authMode = "signin";
  state.authPhone = "";
  render();
}

function setAuthMode(mode) {
  state.authMode = mode;
  render();
}

function login(event, roleId) {
  event.preventDefault();
  const data = new FormData(event.target);
  const credential = state.credentials[roleId];
  if (data.get("username") !== credential.username || data.get("password") !== credential.password) {
    toast("Invalid username or password for the selected role.");
    return;
  }
  state.role = roleId;
  state.currentUserId = {
    foreman: "u-foreman-a",
    arborist: "u-arborist-a",
    billing: "u-biller",
    admin: "u-admin"
  }[roleId];
  state.view = "dashboard";
  addAudit("Signed in", "Logged out", "Authenticated", roleId);
  render();
}

function sendOtp(event, roleId) {
  event.preventDefault();
  const phone = new FormData(event.target).get("phone");
  if (phone !== state.credentials[roleId].phone) {
    toast("Phone number does not match this role.");
    return;
  }
  state.authPhone = phone;
  state.authMode = "otp";
  addNotification("OTP Sent", roles.find((role) => role.id === roleId).label, `OTP sent to ${phone}.`);
  toast("OTP sent. Use 246810 in this prototype.");
}

function verifyOtp(event, roleId) {
  event.preventDefault();
  if (new FormData(event.target).get("otp") !== state.credentials[roleId].otp) {
    toast("Invalid OTP.");
    return;
  }
  state.verifiedPhone = state.authPhone;
  state.authMode = "reset";
  toast("OTP verified.");
}

function resetPassword(event, roleId) {
  event.preventDefault();
  state.credentials[roleId].password = new FormData(event.target).get("password");
  state.authMode = "signin";
  addAudit("Reset password", "Password pending reset", "Password updated", roles.find((role) => role.id === roleId).label);
  toast("Password reset. Sign in with the updated password.");
}

function logout() {
  addAudit("Signed out", "Authenticated", "Logged out", state.role || "");
  state.role = null;
  state.currentUserId = null;
  state.view = "dashboard";
  state.authMode = "signin";
  render();
}

function navItems() {
  const base = [{ id: "dashboard", label: "Dashboard", icon: "DB" }];
  const byRole = {
    foreman: [
      { id: "slips", label: "Work Logs", icon: "WL" },
      { id: "create-slip", label: "Create Work Entry", icon: "+" },
      { id: "map", label: "Map", icon: "MP" },
      { id: "notifications", label: "Notifications", icon: "NT" }
    ],
    arborist: [
      { id: "review", label: "Review Queue", icon: "RV" },
      { id: "slips", label: "Work Activity", icon: "WA" },
      { id: "map", label: "Map", icon: "MP" },
      { id: "notifications", label: "Notifications", icon: "NT" }
    ],
    billing: [
      { id: "confirmed", label: "Confirmed Records", icon: "CF" },
      { id: "invoices", label: "Invoice Reconciliation", icon: "IR" },
      { id: "map", label: "Map", icon: "MP" },
      { id: "reports", label: "Reports", icon: "RP" }
    ],
    admin: [
      { id: "payments", label: "Payment Queue", icon: "$" },
      { id: "governance", label: "Administration", icon: "AD" },
      { id: "zones", label: "Zone Management", icon: "ZN" },
      { id: "map", label: "Map", icon: "MP" },
      { id: "audit", label: "Activity Timeline", icon: "AL" },
      { id: "reports", label: "Reports", icon: "RP" }
    ]
  };
  return base.concat(byRole[state.role] || []);
}

function renderShell() {
  const role = currentRole();
  const user = currentUser();
  document.body.classList.toggle("dark", state.dark);
  app.innerHTML = `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="logo"><span class="logo-mark">PD</span><span>PDM Platform</span></div>
        <div class="role-chip">
          <span>Signed in as</span>
          <strong>${user.fullName}</strong>
          <span>${role.label} · ${user.zone}</span>
        </div>
        <nav class="nav">
          ${navItems().map((item) => `
            <button class="${state.view === item.id ? "active" : ""}" onclick="setView('${item.id}')">
              <span class="nav-icon">${item.icon}</span>
              <span>${item.label}</span>
            </button>
          `).join("")}
        </nav>
        <div class="sidebar-actions">
          <button class="btn" onclick="toggleDark()">${state.dark ? "Light" : "Dark"} mode</button>
          <button class="btn" onclick="logout()">Switch role</button>
        </div>
      </aside>
      <main class="main">
        <header class="topbar">
          <div>
            <h1>${pageTitle()}</h1>
            <p>${role.purpose}</p>
          </div>
          <div class="top-actions">
            ${state.role !== "foreman" ? `<button class="btn" onclick="setView('audit')">Activity timeline</button>` : ""}
            ${state.role === "foreman" ? `<button class="btn primary" onclick="setView('create-slip')">Create Work Entry</button>` : ""}
            ${state.role === "billing" ? `<button class="btn primary" onclick="createInvoiceFromSelection()">Create Invoice</button>` : ""}
          </div>
        </header>
        <section class="content">${renderContent()}</section>
      </main>
    </div>
    ${state.toast ? `<div class="toast">${state.toast}</div>` : ""}
  `;
}

function pageTitle() {
  const titles = {
    dashboard: "Workflow Dashboard",
    slips: "Work Logs",
    "create-slip": "Create Work Entry",
    review: "Arborist Verification",
    confirmed: "Confirmed Records",
    invoices: "Invoice Reconciliation",
    payments: "Payment Queue",
    governance: "Central Administration",
    zones: "Zone Management",
    map: "Location Map",
    audit: "Complete Activity Timeline",
    reports: "Reports",
    notifications: "Notification Center"
  };
  return titles[state.view] || "Police Detail Management";
}

function renderContent() {
  if (state.view === "dashboard") return renderDashboard();
  if (state.view === "create-slip") return renderSlipForm();
  if (state.view === "review") return renderReviewQueue();
  if (state.view === "confirmed") return renderConfirmedQueue();
  if (state.view === "invoices") return renderInvoices("billing");
  if (state.view === "payments") return renderPayments();
  if (state.view === "governance") return renderGovernance();
  if (state.view === "zones") return renderZones();
  if (state.view === "map") return renderMapModule();
  if (state.view === "audit") return renderAudit();
  if (state.view === "reports") return renderReports();
  if (state.view === "notifications") return renderNotifications();
  return renderSlips();
}

function renderDashboard() {
  const counts = roleCounts();
  const roleMetrics = {
    foreman: [
      ["Total Hours Worked", counts.totalHours, "Only your assigned work entries"],
      ["Active Work Entries", counts.activeWork, "Draft or submitted logs"],
      ["Submitted Work Logs", counts.submitted, "Sent to assigned Arborist"],
      ["Pending Reviews", counts.pendingReviews, "Awaiting Arborist verification"]
    ],
    arborist: [
      ["Pending Reviews", counts.pendingReviews, "Auto-assigned by location"],
      ["Verified Work Logs", counts.verified, "Approved operational records"],
      ["Assigned Locations", state.locations.filter((loc) => loc.assignedArboristId === state.currentUserId).length, "Zone-linked locations"],
      ["Total Hours Reviewed", counts.totalHours, "Visible assigned hours"]
    ],
    billing: [
      ["Invoices Created", counts.invoicesCreated, "Vendor-created invoice records"],
      ["Reconciliation Pending", counts.reconciliationPending, "Awaiting validation checks"],
      ["Reconciled Invoices", counts.reconciledInvoices, "Ready or sent for payment"],
      ["Payment Pending", counts.paymentPending, "In admin payment flow"]
    ],
    admin: [
      ["Pending Payments", counts.pendingPayments, "Reconciled invoices awaiting approval"],
      ["Approved Payments", counts.approvedPayments, "Approved but not released"],
      ["Released Payments", counts.releasedPayments, "Released but not complete"],
      ["Monthly Payment Summary", counts.monthlyPaymentSummary, "Paid this month"]
    ]
  };
  return `
    <div class="grid metrics">
      ${roleMetrics[state.role].map(([label, value, help]) => `<div class="metric"><span>${label}</span><strong>${value}</strong><small>${help}</small></div>`).join("")}
    </div>
    <div class="grid two-col">
      <section class="panel">
        <div class="panel-header"><div><h2>${state.role === "admin" ? "Payment Governance Board" : "Work Accountability Board"}</h2><p>Records are filtered by role hierarchy and location authority.</p></div></div>
        ${state.role === "admin" ? renderInvoiceSummary() : renderWorkBoard()}
      </section>
      <section class="panel">
        <div class="panel-header"><div><h2>Complete Activity Timeline</h2><p>Every action records user, role, location, date, time, action, old value, and new value.</p></div></div>
        ${renderTimeline(filteredAudit().slice(0, 7).map((item) => ({ title: `${item.action}: ${item.after}`, meta: `${item.user} · ${item.role} · ${item.location} · ${item.date} ${item.time}`, text: `${item.before} -> ${item.after}. ${item.comments}` })))}
      </section>
    </div>
    <div class="grid two-col">
      <section class="panel"><div class="panel-header"><div><h2>Location Assignment</h2><p>Work is auto-routed to the Arborist assigned to the selected location.</p></div></div>${renderLocationAssignmentList()}</section>
      <section class="panel"><div class="panel-header"><div><h2>Notifications</h2><p>Email and in-app workflow triggers.</p></div></div>${renderNotificationCards(3)}</section>
    </div>
  `;
}

function renderWorkBoard() {
  const lanes = ["Draft", "Submitted", "Verified", "Invoice Created"];
  const works = visibleWorks();
  return `<div class="kanban">
    ${lanes.map((lane) => `
      <div class="lane">
        <h3>${lane}</h3>
        ${works.filter((work) => work.status === lane).slice(0, 3).map((work) => `
          <div class="card">
            <strong>${work.id} · ${work.location}</strong>
            <p>${work.zone} · ${work.hours} hours · ${work.assignedArborist}</p>
            <div class="card-footer"><span class="status ${statusClass(work.status)}">${work.status}</span><small>${work.owner}</small></div>
          </div>
        `).join("") || `<div class="empty">No records</div>`}
      </div>
    `).join("")}
  </div>`;
}

function renderLocationAssignmentList() {
  return `<div class="table-wrap"><table><thead><tr><th>Zone</th><th>Location</th><th>Arborist</th><th>Foreman</th></tr></thead><tbody>
    ${state.locations.map((loc) => `<tr><td>${loc.zone}</td><td>${loc.name}<br><small>${loc.address}</small></td><td>${userName(loc.assignedArboristId)}</td><td>${userName(loc.assignedForemanId)}</td></tr>`).join("")}
  </tbody></table></div>`;
}

function renderSlips() {
  return `${renderFilters(slipStatuses)}${renderSlipTable(filteredSlips())}`;
}

function filteredSlips() {
  const q = state.query.toLowerCase();
  return visibleWorks().filter((work) => {
    const matchesStatus = state.statusFilter === "All" || work.status === state.statusFilter;
    const text = `${work.id} ${work.location} ${work.zone} ${work.owner} ${work.assignedArborist} ${work.description}`.toLowerCase();
    return matchesStatus && text.includes(q);
  });
}

function renderSlipTable(works) {
  if (!works.length) return `<div class="empty">No work records match the current filters.</div>`;
  return `
    <div class="table-wrap">
      <table>
        <thead><tr><th>Work Entry</th><th>Location</th><th>Dates</th><th>Total Hours</th><th>Assigned Arborist</th><th>Status</th><th>Owner</th><th>Actions</th></tr></thead>
        <tbody>
          ${works.map((work) => `
            <tr>
              <td><strong>${work.id}</strong><br><small>${work.personnel}</small></td>
              <td>${work.location}<br><small>${work.zone} · ${work.address}</small></td>
              <td>${work.startDate} ${work.start}<br><small>${work.endDate} ${work.end}</small></td>
              <td>${work.hours}</td>
              <td>${work.assignedArborist}</td>
              <td><span class="status ${statusClass(work.status)}">${work.status}</span></td>
              <td>${work.owner}</td>
              <td><div class="row-actions"><button class="mini-btn" onclick="openSlip('${work.id}')">Details</button>${work.status === "Draft" && state.role === "foreman" ? `<button class="mini-btn" onclick="submitSlip('${work.id}')">Submit</button>` : ""}</div></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderSlipForm() {
  return `
    <section class="panel">
      <div class="panel-header"><div><h2>Work Hours Tracking</h2><p>Supports single-day, multi-day, and lump sum entries. Location selection auto-assigns the Arborist.</p></div></div>
      <form id="slipForm" onsubmit="handleSlipSubmit(event, 'Submitted')">
        <div class="form-grid">
          <div class="field wide"><label>Location</label><select name="locationId" onchange="previewLocationAssignment(this.value); updateHoursPreview()">${state.locations.map((loc) => `<option value="${loc.id}" ${loc.id === state.selectedLocationId ? "selected" : ""}>${loc.name} · ${loc.zone}</option>`).join("")}</select></div>
          ${field("Start Date", "startDate", "2026-06-25", "date")}
          ${field("End Date", "endDate", "2026-06-25", "date")}
          ${field("Start Time", "start", "08:00", "time")}
          ${field("End Time", "end", "17:00", "time")}
          <div class="field"><label>Lump Sum Hours</label><input name="lumpHours" type="number" min="0" step="0.25" placeholder="Optional" oninput="updateHoursPreview()" /></div>
          <div class="field"><label>Total Hours</label><input name="totalHours" value="9" readonly /></div>
          <div class="field wide"><label>Work Description</label><textarea name="description" oninput="updateHoursPreview()">Police detail support for utility vegetation management.</textarea></div>
          <div class="field wide"><label>Auto Assignment</label><div id="assignmentPreview" class="notice">${assignmentText(state.selectedLocationId)}</div></div>
        </div>
        <div class="toolbar" style="margin-top:16px">
          <button class="btn" type="button" onclick="saveDraft()">Save Draft</button>
          <button class="btn primary" type="submit">Submit</button>
        </div>
      </form>
    </section>
  `;
}

function field(label, name, value, type = "text") {
  const hourEvents = ["startDate", "endDate", "start", "end"].includes(name) ? `onchange="updateHoursPreview()"` : "";
  return `<div class="field"><label>${label}</label><input type="${type}" name="${name}" value="${value}" ${hourEvents} required /></div>`;
}

function assignmentText(locationId) {
  const loc = state.locations.find((item) => item.id === locationId);
  if (!loc) return "Select a location to assign an Arborist.";
  return `${loc.zone} -> ${userName(loc.assignedArboristId)} | ${loc.address} | ${loc.lat}, ${loc.lng}`;
}

function previewLocationAssignment(locationId) {
  state.selectedLocationId = locationId;
  const target = document.querySelector("#assignmentPreview");
  if (target) target.textContent = assignmentText(locationId);
}

function updateHoursPreview() {
  const form = document.querySelector("#slipForm");
  if (!form) return;
  const lump = Number(form.lumpHours.value);
  const hours = lump > 0 ? lump : calcWorkHours(form.startDate.value, form.endDate.value, form.start.value, form.end.value);
  form.totalHours.value = hours;
}

function saveDraft() {
  const form = document.querySelector("#slipForm");
  handleSlipForm(form, "Draft");
}

function handleSlipSubmit(event, status) {
  event.preventDefault();
  handleSlipForm(event.target, status);
}

function handleSlipForm(form, status) {
  const data = new FormData(form);
  const loc = state.locations.find((item) => item.id === data.get("locationId"));
  const lump = Number(data.get("lumpHours"));
  const hours = lump > 0 ? lump : calcWorkHours(data.get("startDate"), data.get("endDate"), data.get("start"), data.get("end"));
  const id = `WE-${1049 + state.slips.length}`;
  const work = {
    id,
    createdBy: state.currentUserId,
    owner: currentUser().fullName,
    locationId: loc.id,
    location: loc.name,
    zone: loc.zone,
    address: loc.address,
    lat: loc.lat,
    lng: loc.lng,
    assignedArboristId: loc.assignedArboristId,
    assignedArborist: userName(loc.assignedArboristId),
    startDate: data.get("startDate"),
    endDate: data.get("endDate"),
    start: data.get("start"),
    end: data.get("end"),
    hours,
    description: data.get("description"),
    personnel: currentUser().employeeId,
    status,
    rate: 94,
    reviewer: "",
    comments: "",
    createdAt: nowParts().stamp,
    updatedAt: nowParts().stamp
  };
  state.slips.unshift(work);
  addAudit(status === "Draft" ? "Saved work draft" : "Submitted work entry", "New", status, `${id} | auto-assigned ${work.assignedArborist}`, work.location);
  if (status === "Submitted") addNotification("Work Submitted", "Arborist", `${id} was auto-assigned to ${work.assignedArborist} from ${work.zone}.`);
  state.view = "slips";
  toast(`${id} ${status === "Draft" ? "saved as draft" : `submitted to ${work.assignedArborist}`}.`);
}

function submitSlip(id) {
  const work = state.slips.find((item) => item.id === id);
  if (!work || !canSeeWork(work)) return;
  const before = work.status;
  work.status = "Submitted";
  work.updatedAt = nowParts().stamp;
  addAudit("Submitted work entry", before, "Submitted", `${id} | auto-assigned ${work.assignedArborist}`, work.location);
  addNotification("Work Submitted", "Arborist", `${id} is ready for ${work.assignedArborist}.`);
  toast(`${id} submitted.`);
}

function renderReviewQueue() {
  const assigned = visibleWorks();
  return `
    <section class="panel"><div class="panel-header"><div><h2>Pending Assigned Reviews</h2><p>Only work records auto-assigned to your locations appear here.</p></div></div>${renderSlipTable(assigned.filter((work) => work.status === "Submitted"))}</section>
    <section class="panel"><div class="panel-header"><div><h2>Verified and Rejected Records</h2><p>Verification captures reviewer, timestamp, comments, and old/new values.</p></div></div>${renderSlipTable(assigned.filter((work) => ["Verified", "Rejected", "Invoice Created", "Reconciled", "Payment Pending", "Paid"].includes(work.status)))}</section>
  `;
}

function openSlip(id) {
  const work = state.slips.find((item) => item.id === id);
  if (!work || !canSeeWork(work)) return;
  const canReview = state.role === "arborist" && work.status === "Submitted";
  app.insertAdjacentHTML("beforeend", `
    <div class="modal-backdrop" onclick="closeModal(event)">
      <section class="modal" onclick="event.stopPropagation()">
        <div class="modal-head"><h2>${work.id} · ${work.location}</h2><button class="btn icon" onclick="closeModal()">x</button></div>
        <div class="modal-body">
          <div class="grid two-col">
            <section class="panel">
              <div class="panel-header"><div><h2>Work Entry Details</h2><p>${work.zone} · ${work.address}</p></div><span class="status ${statusClass(work.status)}">${work.status}</span></div>
              <div class="form-grid">
                ${detail("Start", `${work.startDate} ${work.start}`)}
                ${detail("End", `${work.endDate} ${work.end}`)}
                ${detail("Total Hours", `${work.hours} Hours`)}
                ${detail("Assigned Arborist", work.assignedArborist)}
                ${detail("Latitude", work.lat)}
                ${detail("Longitude", work.lng)}
                ${detail("Personnel", work.personnel)}
                ${detail("Foreman", work.owner)}
                ${detail("Work Description", work.description, true)}
                ${detail("Reviewer", work.reviewer || "Pending")}
                ${detail("Comments", work.comments || "No comments recorded", true)}
              </div>
              ${canReview ? `<div class="toolbar" style="margin-top:16px">
                <button class="btn success" onclick="reviewSlip('${work.id}', 'Verified')">Verify</button>
                <button class="btn danger" onclick="reviewSlip('${work.id}', 'Rejected')">Reject</button>
              </div>` : ""}
            </section>
            <section class="panel">
              <div class="panel-header"><div><h2>Activity Timeline</h2><p>Complete action trail for this location record.</p></div></div>
              ${renderTimeline(state.audit.filter((item) => item.comments.includes(work.id)).map((item) => ({ title: item.action, meta: `${item.user} · ${item.role} · ${item.location} · ${item.date} ${item.time}`, text: `${item.before} -> ${item.after}` })))}
            </section>
          </div>
        </div>
      </section>
    </div>
  `);
}

function reviewSlip(id, outcome) {
  const work = state.slips.find((item) => item.id === id);
  if (!work || !canSeeWork(work)) return;
  const before = work.status;
  const comment = prompt("Reviewer comments", outcome === "Verified" ? "Hours, location, date, and personnel verified." : "Verification rejected.") || "";
  work.status = outcome;
  work.reviewer = currentUser().fullName;
  work.comments = comment;
  work.updatedAt = nowParts().stamp;
  addAudit(outcome === "Verified" ? "Verified work entry" : "Rejected work entry", before, outcome, `${id} | ${comment}`, work.location);
  if (outcome === "Verified") addNotification("Work Verified", "Vendor Biller", `${id} is confirmed and available for invoice creation.`);
  closeModal();
  toast(`${id} updated to ${outcome}.`);
}

function renderConfirmedQueue() {
  const confirmed = visibleWorks().filter((work) => work.status === "Verified");
  return `
    <section class="panel">
      <div class="panel-header">
        <div><h2>Review Confirmed Records</h2><p>Select verified work records to create an invoice. Vendor Biller owns reconciliation before payment submission.</p></div>
        <button class="btn primary" onclick="createInvoiceFromSelection()">Create Invoice</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Select</th><th>Record</th><th>Location</th><th>Date</th><th>Hours</th><th>Personnel</th><th>Charge</th></tr></thead>
          <tbody>
            ${confirmed.map((work) => `
              <tr>
                <td><input type="checkbox" ${state.selectedSlipIds.includes(work.id) ? "checked" : ""} onchange="toggleSlipSelection('${work.id}')" /></td>
                <td><strong>${work.id}</strong><br><small>${work.owner}</small></td>
                <td>${work.location}<br><small>${work.zone}</small></td>
                <td>${work.startDate}</td>
                <td>${work.hours}</td>
                <td>${work.personnel}</td>
                <td class="money">${formatMoney(calcSlipAmount(work))}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function createInvoiceFromSelection() {
  if (!state.selectedSlipIds.length) {
    toast("Select at least one verified work record first.");
    return;
  }
  const id = `INV-${2209 + state.invoices.length}`;
  const invoice = {
    id,
    vendor: "Evergreen Line Services",
    date: nowParts().date,
    slipIds: [...state.selectedSlipIds],
    status: "Invoice Created",
    taxRate: 0.0625,
    documents: 0,
    paymentRef: "",
    paymentDate: "",
    approvedBy: "",
    comments: "Created by Vendor Biller from verified records."
  };
  state.invoices.unshift(invoice);
  state.slips.forEach((work) => {
    if (state.selectedSlipIds.includes(work.id)) work.status = "Invoice Created";
  });
  addAudit("Created invoice", "Verified", "Invoice Created", `${id} | ${invoice.slipIds.join(", ")}`);
  addNotification("Invoice Created", "Vendor Biller", `${id} created and ready for reconciliation.`);
  state.selectedSlipIds = [];
  state.view = "invoices";
  toast(`${id} created.`);
}

function renderInvoices(mode) {
  return `
    ${renderFilters(invoiceStatuses)}
    <section class="panel">
      <div class="panel-header"><div><h2>Vendor Biller Reconciliation</h2><p>Create Invoice -> Reconciliation -> Submit for Payment. Validation checks include hours, location, date, and personnel.</p></div></div>
      ${renderInvoiceTable(visibleInvoices(), mode)}
    </section>
  `;
}

function renderInvoiceTable(invoices, mode) {
  const filtered = invoices.filter((invoice) => state.statusFilter === "All" || invoice.status === state.statusFilter);
  if (!filtered.length) return `<div class="empty">No invoices match the current filters.</div>`;
  return `
    <div class="table-wrap">
      <table>
        <thead><tr><th>Invoice</th><th>Attached Records</th><th>Hours</th><th>Grand Total</th><th>Status</th><th>Payment</th><th>Actions</th></tr></thead>
        <tbody>
          ${filtered.map((invoice) => {
            const calc = calcInvoice(invoice);
            return `<tr>
              <td><strong>${invoice.id}</strong><br><small>${invoice.date}</small></td>
              <td>${invoice.slipIds.length || "Manual batch"}</td>
              <td>${calc.hours}</td>
              <td class="money">${formatMoney(calc.total)}</td>
              <td><span class="status ${statusClass(invoice.status)}">${invoice.status}</span></td>
              <td>${invoice.paymentRef || "Pending"}</td>
              <td><div class="row-actions">
                <button class="mini-btn" onclick="openInvoice('${invoice.id}', '${mode}')">Details</button>
                ${state.role === "billing" && invoice.status === "Invoice Created" ? `<button class="mini-btn" onclick="startReconciliation('${invoice.id}')">Reconcile</button>` : ""}
                ${state.role === "billing" && invoice.status === "Reconciled" ? `<button class="mini-btn" onclick="submitForPayment('${invoice.id}')">Submit for Payment</button>` : ""}
                ${state.role === "admin" && invoice.status === "Sent For Payment" ? `<button class="mini-btn" onclick="approvePayment('${invoice.id}')">Approve</button>` : ""}
                ${state.role === "admin" && invoice.status === "Payment Approved" ? `<button class="mini-btn" onclick="releasePayment('${invoice.id}')">Release</button>` : ""}
                ${state.role === "admin" && invoice.status === "Payment Released" ? `<button class="mini-btn" onclick="markPaid('${invoice.id}')">Mark Complete</button>` : ""}
              </div></td>
            </tr>`;
          }).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function startReconciliation(id) {
  const invoice = state.invoices.find((item) => item.id === id);
  if (!invoice) return;
  const before = invoice.status;
  invoice.status = "Reconciliation Pending";
  addAudit("Started reconciliation", before, invoice.status, id);
  toast(`${id} moved to reconciliation pending.`);
}

function openInvoice(id, mode) {
  const invoice = state.invoices.find((item) => item.id === id);
  if (!invoice) return;
  const calc = calcInvoice(invoice);
  const checks = validationChecks(invoice);
  app.insertAdjacentHTML("beforeend", `
    <div class="modal-backdrop" onclick="closeModal(event)">
      <section class="modal" onclick="event.stopPropagation()">
        <div class="modal-head"><h2>${invoice.id} · ${invoice.vendor}</h2><button class="btn icon" onclick="closeModal()">x</button></div>
        <div class="modal-body">
          <div class="grid two-col">
            <section class="panel">
              <div class="panel-header"><div><h2>Invoice Details</h2><p>${invoice.date} · ${invoice.documents} documents</p></div><span class="status ${statusClass(invoice.status)}">${invoice.status}</span></div>
              <div class="form-grid">
                ${detail("Invoice Hours", calc.hours)}
                ${detail("Approved Hours", calc.approvedHours)}
                ${detail("Subtotal", formatMoney(calc.subtotal))}
                ${detail("Grand Total", formatMoney(calc.total))}
                ${detail("Payment Reference", invoice.paymentRef || "Pending")}
                ${detail("Comments", invoice.comments, true)}
              </div>
              <div class="toolbar" style="margin-top:14px">${checks.map((check) => `<span class="status ${check.pass ? "confirmed" : "rejected"}">${check.label}: ${check.pass ? "Match" : "Mismatch"}</span>`).join("")}</div>
              ${state.role === "billing" && invoice.status === "Reconciliation Pending" ? `<div class="toolbar" style="margin-top:16px"><button class="btn success" onclick="reconcileInvoice('${invoice.id}')">Mark Reconciled</button></div>` : ""}
            </section>
            <section class="panel">
              <div class="panel-header"><div><h2>Attached Work Records</h2><p>Validation compares hours, location, date, and personnel.</p></div></div>
              ${calc.attached.length ? renderSlipTable(calc.attached) : `<p class="notice">Manual imported batch uses stored approved totals.</p>`}
            </section>
          </div>
        </div>
      </section>
    </div>
  `);
}

function validationChecks(invoice) {
  const attached = invoice.slipIds.map((id) => state.slips.find((work) => work.id === id)).filter(Boolean);
  return [
    { label: "Hours", pass: attached.every((work) => work.hours > 0) },
    { label: "Location", pass: attached.every((work) => Boolean(work.locationId)) },
    { label: "Date", pass: attached.every((work) => Boolean(work.startDate && work.endDate)) },
    { label: "Personnel", pass: attached.every((work) => Boolean(work.personnel && work.assignedArborist)) }
  ];
}

function reconcileInvoice(id) {
  const invoice = state.invoices.find((item) => item.id === id);
  if (!invoice) return;
  const checks = validationChecks(invoice);
  if (!checks.every((check) => check.pass)) {
    toast("Validation mismatch remains. Reconciliation cannot be completed.");
    return;
  }
  const before = invoice.status;
  invoice.status = "Reconciled";
  invoice.comments = "Hours, location, date, and personnel matched by Vendor Biller.";
  invoice.slipIds.forEach((workId) => {
    const work = state.slips.find((item) => item.id === workId);
    if (work) work.status = "Reconciled";
  });
  addAudit("Marked reconciled", before, "Reconciled", `${id} | hours/location/date/personnel matched`);
  addNotification("Invoice Reconciled", "Vendor Biller", `${id} is ready to submit for payment.`);
  closeModal();
  toast(`${id} reconciled.`);
}

function submitForPayment(id) {
  const invoice = state.invoices.find((item) => item.id === id);
  if (!invoice) return;
  const before = invoice.status;
  invoice.status = "Sent For Payment";
  invoice.slipIds.forEach((workId) => {
    const work = state.slips.find((item) => item.id === workId);
    if (work) work.status = "Payment Pending";
  });
  addAudit("Submitted for payment", before, "Sent For Payment", id);
  addNotification("Submit for Payment", "NG Detail Admin", `${id} is in the payment queue.`);
  toast(`${id} sent for payment.`);
}

function renderPayments() {
  return `
    <section class="panel">
      <div class="panel-header"><div><h2>NG Detail Admin Payment Control</h2><p>Payment-only responsibilities: review reconciled invoices, approve payment, release payment, and mark payment complete.</p></div></div>
      ${renderInvoiceTable(visibleInvoices(), "admin")}
    </section>
  `;
}

function approvePayment(id) {
  const invoice = state.invoices.find((item) => item.id === id);
  if (!invoice) return;
  const before = invoice.status;
  invoice.status = "Payment Approved";
  invoice.approvedBy = currentUser().fullName;
  addAudit("Approved payment", before, invoice.status, id);
  toast(`${id} payment approved.`);
}

function releasePayment(id) {
  const invoice = state.invoices.find((item) => item.id === id);
  if (!invoice) return;
  const before = invoice.status;
  invoice.status = "Payment Released";
  addAudit("Released payment", before, invoice.status, id);
  toast(`${id} payment released.`);
}

function markPaid(id) {
  const invoice = state.invoices.find((item) => item.id === id);
  if (!invoice) return;
  const ref = `PAY-${Math.floor(90000 + Math.random() * 9999)}`;
  const before = invoice.status;
  invoice.status = "Paid";
  invoice.paymentRef = ref;
  invoice.paymentDate = nowParts().date;
  invoice.slipIds.forEach((workId) => {
    const work = state.slips.find((item) => item.id === workId);
    if (work) work.status = "Paid";
  });
  addAudit("Marked payment complete", before, "Paid", `${id} | ${ref}`);
  addNotification("Payment Complete", "Vendor Biller", `${id} was paid with reference ${ref}.`);
  toast(`${id} marked payment complete.`);
}

function renderInvoiceSummary() {
  const rows = invoiceStatuses.map((status) => {
    const items = state.invoices.filter((invoice) => invoice.status === status);
    const total = items.reduce((sum, invoice) => sum + calcInvoice(invoice).total, 0);
    return `<tr><td><span class="status ${statusClass(status)}">${status}</span></td><td>${items.length}</td><td class="money">${formatMoney(total)}</td></tr>`;
  }).join("");
  return `<div class="table-wrap"><table><thead><tr><th>Status</th><th>Count</th><th>Amount</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

function renderMapModule() {
  const loc = state.locations.find((item) => item.id === state.selectedLocationId) || state.locations[0];
  const locations = state.role === "foreman"
    ? state.locations.filter((item) => item.assignedForemanId === state.currentUserId)
    : state.role === "arborist"
      ? state.locations.filter((item) => item.assignedArboristId === state.currentUserId)
      : state.locations;
  return `
    <div class="grid two-col">
      <section class="panel">
        <div class="panel-header"><div><h2>Google Maps Work Location Layer</h2><p>Search, zoom, pin selection, and zone visualization are wired to the location master.</p></div><div class="toolbar"><button class="btn icon" onclick="zoomMap(1)">+</button><button class="btn icon" onclick="zoomMap(-1)">-</button></div></div>
        <div class="toolbar" style="margin-bottom:12px"><input placeholder="Search locations" value="${state.query}" oninput="setQuery(this.value)" /></div>
        <div class="map-shell" style="--zoom:${state.mapZoom || 1}">
          <div class="map-grid"></div>
          ${locations.filter((item) => `${item.name} ${item.zone} ${item.address}`.toLowerCase().includes(state.query.toLowerCase())).map((item, index) => `<button class="map-pin zone-${item.zone.slice(-1).toLowerCase()}" style="left:${18 + index * 20}%; top:${28 + (index % 2) * 24}%;" onclick="selectMapLocation('${item.id}')" title="${item.name}"><span>${item.zone.replace("Zone ", "")}</span></button>`).join("")}
          <div class="map-badge">Google Maps</div>
        </div>
      </section>
      <section class="panel">
        <div class="panel-header"><div><h2>Selected Location</h2><p>Pin details and assignment record.</p></div></div>
        <div class="form-grid">
          ${detail("Location Name", loc.name)}
          ${detail("Zone", loc.zone)}
          ${detail("Latitude", loc.lat)}
          ${detail("Longitude", loc.lng)}
          ${detail("Assigned Arborist", userName(loc.assignedArboristId))}
          ${detail("Assigned General Foreman", userName(loc.assignedForemanId))}
          ${detail("Full Address", loc.address, true)}
          ${detail("Hierarchy", `${loc.stateName} -> ${loc.region} -> ${loc.zone} -> ${loc.name}`, true)}
        </div>
      </section>
    </div>
  `;
}

function selectMapLocation(id) {
  state.selectedLocationId = id;
  addAudit("Selected map pin", "Previous location", id, state.locations.find((loc) => loc.id === id)?.name || id);
  render();
}

function zoomMap(delta) {
  state.mapZoom = Math.max(0.8, Math.min(1.5, (state.mapZoom || 1) + delta * 0.1));
  render();
}

function renderGovernance() {
  return `
    <div class="grid metrics">
      <div class="metric"><span>Fixed Roles</span><strong>4</strong><small>General Foreman, Arborist, Vendor Biller, NG Detail Admin</small></div>
      <div class="metric"><span>Active Users</span><strong>${state.masterUsers.filter((user) => user.status === "Active").length}</strong><small>Globally connected master records</small></div>
      <div class="metric"><span>Locations</span><strong>${state.locations.length}</strong><small>Users linked to zones and locations</small></div>
      <div class="metric"><span>Activity Events</span><strong>${state.audit.length}</strong><small>Full accountability trail</small></div>
    </div>
    <section class="panel">
      <div class="panel-header"><div><h2>Centralized Role Administration</h2><p>Master record changes update dashboards, assignments, workflows, payments, and reports through shared user/location IDs.</p></div></div>
      <div class="table-wrap"><table><thead><tr><th>Full Name</th><th>Employee ID</th><th>Phone</th><th>Email</th><th>Location</th><th>Zone</th><th>Role</th><th>Password</th><th>Status</th><th>Actions</th></tr></thead><tbody>
        ${state.masterUsers.map((user, index) => {
          const revealed = state.revealedPasswords.includes(user.id);
          return `<tr><td>${user.fullName}</td><td>${user.employeeId}</td><td>${user.phone}</td><td>${user.email}</td><td>${user.location}<br><small>${user.address}</small></td><td>${user.zone}</td><td>${user.role}</td><td><span style="font-family:monospace">${revealed ? user.password : "••••••••"}</span> <button class="mini-btn" onclick="togglePasswordReveal(${index})">${revealed ? "Hide" : "Show"}</button></td><td><span class="status ${user.status === "Active" ? "confirmed" : "rejected"}">${user.status}</span></td><td><div class="row-actions"><button class="mini-btn" onclick="toggleUser(${index})">${user.status === "Active" ? "Deactivate" : "Activate"}</button><button class="mini-btn" onclick="updateUserPassword(${index})">Set Password</button></div></td></tr>`;
        }).join("")}
      </tbody></table></div>
    </section>
  `;
}

function toggleUser(index) {
  const user = state.masterUsers[index];
  const before = user.status;
  user.status = user.status === "Active" ? "Inactive" : "Active";
  addAudit("Updated master user status", before, user.status, user.fullName, user.location);
  toast(`${user.fullName} is now ${user.status}.`);
}

function togglePasswordReveal(index) {
  const user = state.masterUsers[index];
  if (!user) return;
  state.revealedPasswords = state.revealedPasswords.includes(user.id)
    ? state.revealedPasswords.filter((id) => id !== user.id)
    : state.revealedPasswords.concat(user.id);
  render();
}

// Users who can actually sign in are the role representatives; keep their
// login credentials in sync when an admin changes their password.
const loginRepRoleByUserId = {
  "u-foreman-a": "foreman",
  "u-arborist-a": "arborist",
  "u-biller": "billing",
  "u-admin": "admin"
};

function updateUserPassword(index) {
  const user = state.masterUsers[index];
  if (!user) return;
  const next = prompt(`Set a new password for ${user.fullName}`, user.password);
  if (next === null) return;
  const password = next.trim();
  if (!password) {
    toast("Password cannot be empty.");
    return;
  }
  user.password = password;
  const roleKey = loginRepRoleByUserId[user.id];
  if (roleKey && state.credentials[roleKey]) state.credentials[roleKey].password = password;
  if (!state.revealedPasswords.includes(user.id)) state.revealedPasswords.push(user.id);
  addAudit("Updated user password", "Password set", "Password updated", user.fullName, user.location);
  toast(`Password updated for ${user.fullName}.`);
  render();
}

function renderZones() {
  return `
    <section class="panel">
      <div class="panel-header"><div><h2>Zone Management</h2><p>State -> Region -> Zone -> Location, with assigned Arborist and General Foreman.</p></div></div>
      <div class="table-wrap"><table><thead><tr><th>State</th><th>Region</th><th>Zone</th><th>Location</th><th>Address</th><th>Latitude</th><th>Longitude</th><th>Arborist</th><th>Foreman</th></tr></thead><tbody>
        ${state.locations.map((loc) => `<tr><td>${loc.stateName}</td><td>${loc.region}</td><td>${loc.zone}</td><td>${loc.name}</td><td>${loc.address}</td><td>${loc.lat}</td><td>${loc.lng}</td><td>${userName(loc.assignedArboristId)}</td><td>${userName(loc.assignedForemanId)}</td></tr>`).join("")}
      </tbody></table></div>
    </section>
  `;
}

function filteredAudit() {
  if (state.role === "admin") return state.audit;
  const works = visibleWorks();
  const allowedLocations = new Set(works.map((work) => work.location));
  return state.audit.filter((item) => allowedLocations.has(item.location) || item.user === currentUser()?.fullName);
}

function renderAudit() {
  return `
    ${renderFilters(["Signed in", "Submitted", "Verified", "Created", "Reconciled", "Payment"])}
    <section class="panel">
      <div class="panel-header"><div><h2>Complete Activity Timeline</h2><p>User, role, location, date, time, action, old value, and new value.</p></div><button class="btn" onclick="exportReport('csv')">Export CSV</button></div>
      <div class="table-wrap"><table><thead><tr><th>Event</th><th>User / Role</th><th>Location</th><th>Date / Time</th><th>IP</th><th>Old Value</th><th>New Value</th><th>Action Detail</th></tr></thead><tbody>
        ${filteredAudit().filter((item) => `${item.action} ${item.user} ${item.role} ${item.location} ${item.comments}`.toLowerCase().includes(state.query.toLowerCase())).map((item) => `<tr><td><strong>${item.id}</strong><br><small>${item.action}</small></td><td>${item.user}<br><small>${item.role}</small></td><td>${item.location}</td><td>${item.date}<br><small>${item.time}</small></td><td>${item.ip}</td><td>${item.before}</td><td>${item.after}</td><td>${item.comments}</td></tr>`).join("")}
      </tbody></table></div>
    </section>
  `;
}

function renderReports() {
  const reports = ["Work Hours Report", "Location Report", "Arborist Assignment Report", "Invoice Report", "Reconciliation Report", "Payment Report", "Role Activity Report"];
  return `
    <section class="panel">
      <div class="panel-header"><div><h2>Report Center</h2><p>Reports honor role hierarchy and shared master data.</p></div><div class="toolbar"><button class="btn" onclick="exportReport('pdf')">PDF</button><button class="btn" onclick="exportReport('excel')">Excel</button><button class="btn" onclick="exportReport('csv')">CSV</button></div></div>
      <div class="form-grid">
        ${field("Date From", "from", "2026-06-01", "date")}
        ${field("Date To", "to", nowParts().date, "date")}
        <div class="field"><label>Location</label><select>${state.locations.map((loc) => `<option>${loc.name}</option>`).join("")}</select></div>
        <div class="field"><label>Report Type</label><select>${reports.map((report) => `<option>${report}</option>`).join("")}</select></div>
      </div>
    </section>
    <div class="grid three-col">
      ${reports.map((report) => `<section class="panel"><div class="panel-header"><div><h2>${report}</h2><p>Available in PDF, Excel, and CSV.</p></div></div><button class="btn" onclick="exportReport('${report}')">Generate</button></section>`).join("")}
    </div>
  `;
}

function exportReport(type) {
  addAudit("Exported report", "Report Builder", String(type).toUpperCase(), `${type} export requested`);
  toast(`${String(type).toUpperCase()} export generated in activity timeline.`);
}
