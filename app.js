// ===================================================
// EHTIMAM — app.js
// نظام تسجيل الإيرادات اليومية
// ===================================================

// ─── STATE ──────────────────────────────────────────
var state = {
  lang:       'ar',
  role:       null,
  driverName: null,
  sessions:   [],
  employees:  [],
  selectedPayment: 'Cash',
  dashboardDrivers: []
};

// ─── TRANSLATIONS ────────────────────────────────────
var T = {
  ar: {
    appName: 'اهتمام', appSubtitle: 'نظام تسجيل الإيرادات اليومية',
    passLabel: 'كلمة المرور', loginBtn: 'دخول',
    addSessionTitle: 'إضافة جلسة', dateLabel: 'التاريخ',
    empLabel: 'الموظف', selectEmpOpt: 'اختر موظف...',
    payMethodTitle: 'طريقة الدفع',
    payCash: 'كاش', payCard: 'بطاقة', payApp: 'تطبيق', payWallet: 'محفظة',
    serviceTitle: 'مبلغ الخدمة', currencyLabel: 'ريال',
    tipLabel: 'البقشيش (اختياري)',
    addBtnText: 'إضافة للقائمة',
    currentEntriesTitle: 'الإدخالات الحالية',
    emptyText: 'لا توجد إدخالات بعد',
    totalLabel: 'الإجمالي',
    submitBtnText: 'إرسال الكل', clearBtnText: 'مسح الكل',
    logoutBtn: 'خروج', adminSubtitle: 'لوحة الإدارة',
    tabOverview: 'الإيرادات', tabMonthly: 'تحليل شهري',
    filtersTitle: 'الفلاتر', fromLabel: 'من', toLabel: 'إلى',
    driverLabel: 'السائق', empFilterLabel: 'الموظف',
    allDriversOpt: 'الكل', applyFiltersBtn: 'تطبيق', resetFiltersBtn: 'إعادة',
    kpiTotalRevLabel: 'إجمالي الإيرادات', kpiSessionsLabel: 'عدد الجلسات',
    kpiTipsLabel: 'إجمالي البقشيش', kpiCashLabel: 'كاش',
    kpiCardLabel: 'بطاقة', kpiAppLabel: 'تطبيق',
    kpiWalletLabel: 'محفظة', kpiAvgLabel: 'متوسط الجلسة',
    latestEntriesTitle: 'آخر الإدخالات',
    thDate: 'التاريخ', thDriver: 'السائق', thEmployee: 'الموظف',
    thPayment: 'الدفع', thService: 'الخدمة', thTip: 'بقشيش', thTotal: 'الإجمالي',
    noDataText: 'لا توجد بيانات',
    monthlyTitle: 'إيرادات الموظفين الشهرية',
    loadMonthlyBtn: 'عرض', noMonthText: 'اختر شهراً وانقر عرض',
    mthEmployee: 'الموظف', mthService: 'الخدمات', mthTips: 'البقشيش',
    mthTotal: 'الإجمالي', mthSessions: 'الجلسات',
    toastLoginOk: 'مرحباً', toastLoginFail: 'كلمة المرور غير صحيحة',
    toastAdded: 'تمت الإضافة', toastSubmitted: 'تم الإرسال بنجاح',
    toastCleared: 'تم المسح', toastSelectEmp: 'اختر موظف أولاً',
    toastEnterAmount: 'أدخل مبلغ الخدمة', toastNoEntries: 'لا توجد إدخالات',
    toastApiNotSet: 'رابط API غير مضبوط في config.js',
    currency: 'ريال',
    driverNameDisplay: 'السائق'
  },
  en: {
    appName: 'EHTIMAM', appSubtitle: 'Daily Revenue Recording System',
    passLabel: 'Password', loginBtn: 'Login',
    addSessionTitle: 'Add Session', dateLabel: 'Date',
    empLabel: 'Employee', selectEmpOpt: 'Select employee...',
    payMethodTitle: 'Payment Method',
    payCash: 'Cash', payCard: 'Card', payApp: 'App', payWallet: 'Wallet',
    serviceTitle: 'Service Amount', currencyLabel: 'SAR',
    tipLabel: 'Tip (optional)',
    addBtnText: 'Add to List',
    currentEntriesTitle: 'Current Entries',
    emptyText: 'No entries yet',
    totalLabel: 'Total',
    submitBtnText: 'Submit All', clearBtnText: 'Clear All',
    logoutBtn: 'Logout', adminSubtitle: 'Admin Dashboard',
    tabOverview: 'Revenue', tabMonthly: 'Monthly Analysis',
    filtersTitle: 'Filters', fromLabel: 'From', toLabel: 'To',
    driverLabel: 'Driver', empFilterLabel: 'Employee',
    allDriversOpt: 'All', applyFiltersBtn: 'Apply', resetFiltersBtn: 'Reset',
    kpiTotalRevLabel: 'Total Revenue', kpiSessionsLabel: 'Total Sessions',
    kpiTipsLabel: 'Total Tips', kpiCashLabel: 'Cash',
    kpiCardLabel: 'Card', kpiAppLabel: 'App',
    kpiWalletLabel: 'Wallet', kpiAvgLabel: 'Avg Session',
    latestEntriesTitle: 'Latest Entries',
    thDate: 'Date', thDriver: 'Driver', thEmployee: 'Employee',
    thPayment: 'Payment', thService: 'Service', thTip: 'Tip', thTotal: 'Total',
    noDataText: 'No data found',
    monthlyTitle: 'Monthly Employee Revenue',
    loadMonthlyBtn: 'View', noMonthText: 'Select a month and click View',
    mthEmployee: 'Employee', mthService: 'Services', mthTips: 'Tips',
    mthTotal: 'Total', mthSessions: 'Sessions',
    toastLoginOk: 'Welcome', toastLoginFail: 'Incorrect password',
    toastAdded: 'Added', toastSubmitted: 'Submitted successfully',
    toastCleared: 'Cleared', toastSelectEmp: 'Please select an employee',
    toastEnterAmount: 'Enter service amount', toastNoEntries: 'No entries to submit',
    toastApiNotSet: 'API URL not set in config.js',
    currency: 'SAR',
    driverNameDisplay: 'Driver'
  }
};

function t(key) { return T[state.lang][key] || key; }

// ─── API ─────────────────────────────────────────────
async function apiCall(action, data) {
  var url = (typeof CONFIG !== 'undefined') ? CONFIG.API_URL : '';
  if (!url || url === 'REPLACE_WITH_YOUR_APPS_SCRIPT_URL') {
    throw new Error(t('toastApiNotSet'));
  }
  var payload = JSON.stringify(Object.assign({ action: action }, data || {}));
  var fullUrl = url + '?payload=' + encodeURIComponent(payload);
  var res  = await fetch(fullUrl, { method: 'GET' });
  var json = await res.json();
  if (!json.success) throw new Error(json.message || 'API Error');
  return json;
}

// ─── LOADING ──────────────────────────────────────────
function showLoading() { document.getElementById('loadingOverlay').style.display = 'flex'; }
function hideLoading() { document.getElementById('loadingOverlay').style.display = 'none'; }

// ─── TOAST ────────────────────────────────────────────
var toastTimer;
function showToast(msg, type) {
  var el = document.getElementById('toast');
  el.textContent = msg;
  el.className = 'show ' + (type || '');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function() { el.className = ''; }, 3000);
}

// ─── SCREEN ───────────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(function(s) {
    s.classList.remove('active');
  });
  document.getElementById(id).classList.add('active');
}

// ─── LANG ─────────────────────────────────────────────
function toggleLang() {
  state.lang = state.lang === 'ar' ? 'en' : 'ar';
  applyLang();
}

function applyLang() {
  var dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.setAttribute('dir', dir);
  document.documentElement.setAttribute('lang', state.lang);

  var keys = Object.keys(T[state.lang]);
  keys.forEach(function(key) {
    var el = document.getElementById(key + 'El') || document.getElementById(key);
    if (el) el.textContent = T[state.lang][key];
  });

  // Logout buttons
  document.querySelectorAll('[id^="logoutBtn"]').forEach(function(b) {
    b.textContent = t('logoutBtn');
  });

  // Driver name label
  var dnEl = document.getElementById('driverNameDisplay');
  if (dnEl) dnEl.textContent = state.driverName || t('driverNameDisplay');

  renderSessionsList();
}

// ─── LOGIN ────────────────────────────────────────────
async function login() {
  var password = document.getElementById('passwordInput').value.trim();
  if (!password) return;

  var errEl = document.getElementById('loginError');
  errEl.style.display = 'none';

  showLoading();
  try {
    var res = await apiCall('login', { password: password });
    state.role       = res.role;
    state.driverName = res.driverName;

    showToast(t('toastLoginOk') + ' ' + res.driverName, 'success');

    if (res.role === 'admin') {
      showScreen('adminScreen');
      loadDashboard();
      setDefaultDates();
    } else {
      showScreen('driverScreen');
      document.getElementById('driverNameDisplay').textContent = res.driverName;
      setTodayDate();
      loadEmployees();
    }
  } catch (err) {
    errEl.textContent = err.message;
    errEl.style.display = 'block';
    showToast(err.message, 'error');
  } finally {
    hideLoading();
  }
}

document.getElementById('passwordInput').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') login();
});

function logout() {
  state.role       = null;
  state.driverName = null;
  state.sessions   = [];
  document.getElementById('passwordInput').value = '';
  document.getElementById('loginError').style.display = 'none';
  showScreen('loginScreen');
  renderSessionsList();
}

// ─── DATE HELPERS ─────────────────────────────────────
function todayISO() {
  var d = new Date();
  return d.toISOString().split('T')[0];
}

function thisMonthISO() {
  var d = new Date();
  return d.toISOString().slice(0, 7);
}

function setTodayDate() {
  var el = document.getElementById('entryDate');
  if (el) el.value = todayISO();
}

function setDefaultDates() {
  var now  = new Date();
  var from = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
  var to   = todayISO();
  var fEl  = document.getElementById('filterFrom');
  var tEl  = document.getElementById('filterTo');
  if (fEl) fEl.value = from;
  if (tEl) tEl.value = to;
  var mp = document.getElementById('monthPicker');
  if (mp) mp.value = thisMonthISO();
}

// ─── EMPLOYEES ────────────────────────────────────────
async function loadEmployees() {
  try {
    var res = await apiCall('getEmployees');
    state.employees = res.data || [];
    var sel = document.getElementById('employeeSelect');
    sel.innerHTML = '<option value="">' + t('selectEmpOpt') + '</option>';
    state.employees.forEach(function(name) {
      var opt = document.createElement('option');
      opt.value = name;
      opt.textContent = name;
      sel.appendChild(opt);
    });
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// ─── PAYMENT ──────────────────────────────────────────
function selectPayment(btn) {
  document.querySelectorAll('.pay-btn').forEach(function(b) { b.classList.remove('selected'); });
  btn.classList.add('selected');
  state.selectedPayment = btn.dataset.pay;
}

// ─── QUICK AMOUNTS ────────────────────────────────────
function addQuick(amount) {
  var el = document.getElementById('serviceAmount');
  var current = Number(el.value) || 0;
  el.value = current + amount;
}

// ─── ADD SESSION ──────────────────────────────────────
function addSession() {
  var employee      = document.getElementById('employeeSelect').value;
  var serviceAmount = Number(document.getElementById('serviceAmount').value) || 0;
  var tipAmount     = Number(document.getElementById('tipAmount').value) || 0;
  var date          = document.getElementById('entryDate').value;

  if (!employee) { showToast(t('toastSelectEmp'), 'error'); return; }
  if (!serviceAmount) { showToast(t('toastEnterAmount'), 'error'); return; }

  state.sessions.push({
    date:          date,
    employee:      employee,
    paymentMethod: state.selectedPayment,
    serviceAmount: serviceAmount,
    tipAmount:     tipAmount,
    totalAmount:   serviceAmount + tipAmount
  });

  // Reset inputs
  document.getElementById('serviceAmount').value = '';
  document.getElementById('tipAmount').value = '';
  document.getElementById('employeeSelect').value = '';

  renderSessionsList();
  showToast(t('toastAdded'), 'success');
}

// ─── RENDER SESSIONS ──────────────────────────────────
function renderSessionsList() {
  var list  = document.getElementById('sessionsList');
  var badge = document.getElementById('entriesCountBadge');
  var bar   = document.getElementById('totalBar');
  var row   = document.getElementById('actionRow');
  var total = 0;

  badge.textContent = state.sessions.length;

  if (state.sessions.length === 0) {
    list.innerHTML = '<div class="empty-state"><span class="empty-icon">📋</span><span>' + t('emptyText') + '</span></div>';
    bar.style.display = 'none';
    if (row) row.style.display = 'none';
    return;
  }

  if (row) row.style.display = 'grid';

  var html = '';
  state.sessions.forEach(function(s, i) {
    total += s.totalAmount;
    var payLabels = {
      Cash: t('payCash'), Card: t('payCard'), App: t('payApp'), Wallet: t('payWallet')
    };
    var payClass = { Cash:'pay-cash', Card:'pay-card', App:'pay-app', Wallet:'pay-wallet' }[s.paymentMethod] || '';
    html += '<div class="session-item">' +
      '<div class="session-info">' +
        '<div class="session-name">' + escHtml(s.employee) + '</div>' +
        '<div class="session-meta">' +
          '<span class="pay-badge ' + payClass + '">' + (payLabels[s.paymentMethod] || s.paymentMethod) + '</span>' +
          (s.tipAmount ? ' · ' + t('currency') + ' ' + s.tipAmount + ' ' + (state.lang === 'ar' ? 'بقشيش' : 'tip') : '') +
        '</div>' +
      '</div>' +
      '<div class="session-amount">' + t('currency') + ' ' + s.totalAmount + '</div>' +
      '<button class="session-delete" onclick="removeSession(' + i + ')">✕</button>' +
    '</div>';
  });

  list.innerHTML = html;
  bar.style.display = 'flex';
  document.getElementById('totalDisplay').textContent = t('currency') + ' ' + total;
}

function removeSession(index) {
  state.sessions.splice(index, 1);
  renderSessionsList();
}

// ─── SUBMIT ALL ───────────────────────────────────────
async function submitAll() {
  if (state.sessions.length === 0) { showToast(t('toastNoEntries'), 'error'); return; }
  showLoading();
  try {
    var date = document.getElementById('entryDate').value || todayISO();
    var res = await apiCall('submitEntries', {
      entries:    state.sessions,
      driverName: state.driverName,
      date:       date
    });
    showToast(t('toastSubmitted') + ' (' + res.saved + ')', 'success');
    state.sessions = [];
    renderSessionsList();
  } catch (err) {
    showToast(err.message, 'error');
  } finally {
    hideLoading();
  }
}

function clearAll() {
  state.sessions = [];
  renderSessionsList();
  showToast(t('toastCleared'));
}

// ─── ADMIN: TABS ──────────────────────────────────────
function showTab(name) {
  document.querySelectorAll('.tab-btn').forEach(function(b) { b.classList.remove('active'); });
  document.querySelectorAll('.tab-pane').forEach(function(p) { p.classList.remove('active'); });
  document.getElementById('tab' + name.charAt(0).toUpperCase() + name.slice(1)).classList.add('active');
  document.getElementById('pane' + name.charAt(0).toUpperCase() + name.slice(1)).classList.add('active');
}

// ─── ADMIN: DASHBOARD ─────────────────────────────────
async function loadDashboard() {
  showLoading();
  try {
    var res = await apiCall('getDashboard', {
      fromDate: document.getElementById('filterFrom').value || '',
      toDate:   document.getElementById('filterTo').value   || '',
      driver:   document.getElementById('filterDriver').value || '',
      employee: document.getElementById('filterEmployee').value || ''
    });

    var t_ = res.totals;
    setText('kpiTotalRev', fmt(t_.totalRevenue));
    setText('kpiSessions',  t_.sessions);
    setText('kpiTips',      fmt(t_.tips));
    setText('kpiCash',      fmt(t_.cash));
    setText('kpiCard',      fmt(t_.card));
    setText('kpiApp',       fmt(t_.app));
    setText('kpiWallet',    fmt(t_.wallet));
    setText('kpiAvg',       t_.sessions ? fmt(Math.round(t_.totalRevenue / t_.sessions)) : '0');

    // Populate driver filter
    var drSel = document.getElementById('filterDriver');
    var current = drSel.value;
    drSel.innerHTML = '<option value="">' + t('allDriversOpt') + '</option>';
    (res.drivers || []).forEach(function(d) {
      var opt = document.createElement('option');
      opt.value = d; opt.textContent = d;
      if (d === current) opt.selected = true;
      drSel.appendChild(opt);
    });

    // Render table
    var tbody = document.getElementById('entriesBody');
    if (!res.entries || res.entries.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:2rem;color:var(--text3);">' + t('noDataText') + '</td></tr>';
    } else {
      var html = '';
      res.entries.forEach(function(e) {
        var payClass = { Cash:'pay-cash', Card:'pay-card', App:'pay-app', Wallet:'pay-wallet' }[e.paymentMethod] || '';
        var payLabels = { Cash: t('payCash'), Card: t('payCard'), App: t('payApp'), Wallet: t('payWallet') };
        html += '<tr>' +
          '<td>' + escHtml(e.date) + '</td>' +
          '<td>' + escHtml(e.driver) + '</td>' +
          '<td>' + escHtml(e.employee) + '</td>' +
          '<td><span class="pay-badge ' + payClass + '">' + (payLabels[e.paymentMethod] || e.paymentMethod) + '</span></td>' +
          '<td>' + fmt(e.serviceAmount) + '</td>' +
          '<td>' + (e.tipAmount ? fmt(e.tipAmount) : '—') + '</td>' +
          '<td style="font-family:Tajawal,sans-serif;font-weight:700;color:var(--green);">' + fmt(e.totalAmount) + '</td>' +
        '</tr>';
      });
      tbody.innerHTML = html;
    }
  } catch (err) {
    showToast(err.message, 'error');
  } finally {
    hideLoading();
  }
}

function resetFilters() {
  setDefaultDates();
  document.getElementById('filterDriver').value   = '';
  document.getElementById('filterEmployee').value = '';
  loadDashboard();
}

// ─── ADMIN: MONTHLY ───────────────────────────────────
async function loadMonthly() {
  var month = document.getElementById('monthPicker').value;
  if (!month) { showToast('اختر شهراً', 'error'); return; }
  showLoading();
  try {
    var res = await apiCall('getEmployeeMonthly', { month: month });
    var tbody = document.getElementById('monthlyBody');
    if (!res.data || res.data.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:2rem;color:var(--text3);">لا توجد بيانات لهذا الشهر</td></tr>';
    } else {
      var html = '';
      res.data.forEach(function(e) {
        html += '<tr class="emp-row">' +
          '<td>' + escHtml(e.name) + '</td>' +
          '<td>' + fmt(e.serviceTotal) + '</td>' +
          '<td style="color:var(--amber);">' + fmt(e.tipTotal) + '</td>' +
          '<td style="font-family:Tajawal,sans-serif;font-weight:700;color:var(--green);">' + fmt(e.total) + '</td>' +
          '<td><span class="badge badge-green">' + e.sessions + '</span></td>' +
        '</tr>';
      });
      tbody.innerHTML = html;
    }
  } catch (err) {
    showToast(err.message, 'error');
  } finally {
    hideLoading();
  }
}

// ─── UTILS ────────────────────────────────────────────
function fmt(n) {
  return (Number(n) || 0).toLocaleString('ar-SA');
}

function escHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function setText(id, val) {
  var el = document.getElementById(id);
  if (el) el.textContent = val;
}

// ─── INIT ─────────────────────────────────────────────
(function init() {
  applyLang();
  setTodayDate();

  // Check if API is not set — warn developer
  var url = (typeof CONFIG !== 'undefined') ? CONFIG.API_URL : '';
  if (!url || url === 'REPLACE_WITH_YOUR_APPS_SCRIPT_URL') {
    var errEl = document.getElementById('loginError');
    if (errEl) {
      errEl.textContent = '⚠ ضع رابط Apps Script في config.js';
      errEl.style.display = 'block';
      errEl.style.color = 'var(--amber)';
    }
  }
})();
