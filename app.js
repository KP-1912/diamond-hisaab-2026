/* Diamond Hisab: offline tracker for diamond pieces, payments and balance, month by month. */
(function () {
  'use strict';

  const KEY = 'diamondHisab.v1';
  const LANG_KEY = 'diamondHisab.lang';
  const DEFAULT_RATE = 9;

  // ---------- translations (Gujarati is the default) ----------
  const STRINGS = {
    gu: {
      appName: 'ડાયમંડ હિસાબ',
      otherLang: 'English',
      otherLangShort: 'EN',
      perPc: '/ નંગ',
      monthHisab: 'મહિનાનો હિસાબ',
      monthRemaining: 'આ મહિનાની બાકી (લેવાના)',
      diamonds: 'હીરા',
      earned: 'કમાણી',
      received: 'મળેલ',
      prevBal: 'પાછલા મહિનાની બાકી:',
      grandTotal: 'કુલ બાકી:',
      goToday: 'આજે જાઓ',
      today: 'આજે',
      tabAddPcs: '💎 હીરા ઉમેરો',
      tabAddPay: '₹ પૈસા મળ્યા',
      phPcs: 'કેટલા નંગ? દા.ત. 100',
      phPay: 'કેટલા રૂપિયા? દા.ત. 400',
      phNote: 'નોંધ (જરૂરી નથી), દા.ત. શેઠ પાસેથી રોકડ',
      addPcs: 'હીરા ઉમેરો',
      addPay: 'પૈસા ઉમેરો',
      daySummary: 'દિવસનો હિસાબ',
      amount: 'રકમ',
      receivedToday: 'આજે મળેલ',
      dayBalance: 'દિવસની બાકી',
      noEntriesDay: 'આ દિવસે હજુ કોઈ એન્ટ્રી નથી.',
      pcs: 'નંગ',
      paymentReceived: 'પૈસા મળ્યા',
      share: 'શેર કરો',
      dayWise: 'દિવસ મુજબ હિસાબ',
      allMonths: 'બધા મહિના',
      colDate: 'તારીખ',
      colPcs: 'નંગ',
      colRemaining: 'બાકી',
      colDay: 'વાર',
      colMonth: 'મહિનો',
      reportHelp: 'તે દિવસ ખોલવા લાઈન પર ટેપ કરો. "બાકી" એટલે આ મહિનામાં તે દિવસ સુધીના લેવાના બાકી પૈસા. દરેક મહિનાનો હિસાબ અલગ છે.',
      noEntriesMonth: 'આ મહિને કોઈ એન્ટ્રી નથી.',
      total: 'કુલ',
      monthTotal: '{m} કુલ',
      allTotalRemaining: 'બધા મહિનાની કુલ બાકી',
      mSub: '{pcs} નંગ · કમાણી {e} · મળેલ {p}',
      remaining: 'બાકી',
      rateTitle: 'એક હીરાનો ભાવ',
      save: 'સેવ કરો',
      rateHelp: 'નવી એન્ટ્રીમાં આ ભાવ લાગશે. જૂની એન્ટ્રીનો ભાવ બદલાતો નથી, એટલે જૂનો હિસાબ ભૂલથી બદલાય નહીં. કોઈ એન્ટ્રીનો ભાવ બદલવો હોય તો તેના પર ટેપ કરો.',
      langTitle: 'ભાષા',
      backupTitle: 'બેકઅપ અને એક્સપોર્ટ',
      backupHelp: 'ડેટા ફક્ત આ ફોનમાં જ સેવ થાય છે. નિયમિત બેકઅપ લો, અને ફોન બદલતા પહેલાં ખાસ લો.',
      exportCsv: 'મહિના મુજબ રિપોર્ટ ડાઉનલોડ કરો (Excel)',
      backupBtn: 'બેકઅપ ફાઇલ ડાઉનલોડ કરો',
      restoreBtn: 'બેકઅપ ફાઇલમાંથી ડેટા પાછો લાવો',
      dangerTitle: 'સાવધાન',
      clearBtn: 'બધો ડેટા કાઢી નાખો',
      footer: 'ડાયમંડ હિસાબ · ઇન્ટરનેટ વગર ચાલે છે · v1.3',
      navDay: 'દિવસ',
      navReport: 'મહિનો',
      navSettings: 'સેટિંગ',
      editPcs: 'હીરા બદલો',
      editPay: 'પૈસા બદલો',
      lblPcs: 'નંગ',
      lblRate: 'ભાવ (₹ એક નંગનો)',
      lblAmount: 'રકમ (₹)',
      lblNote: 'નોંધ',
      delete: 'કાઢી નાખો',
      cancel: 'રદ કરો',
      undo: 'પાછું કરો',
      tSaveFail: 'સેવ ન થયું. ફોનની જગ્યા ભરાઈ ગઈ હોઈ શકે.',
      tEnterPcs: 'કેટલા નંગ તે લખો',
      tEnterPay: 'મળેલી રકમ લખો',
      tAddedPcs: '{n} નંગ ઉમેર્યા ({amt})',
      tAddedPay: '{amt} મળ્યા, ઉમેર્યું',
      tPickDate: 'તારીખ પસંદ કરો',
      tWholePcs: 'નંગ પૂરી સંખ્યામાં લખો',
      tBadRate: 'સાચો ભાવ લખો',
      tBadAmount: 'સાચી રકમ લખો',
      tSaved: 'સેવ થયું',
      tDeleted: 'એન્ટ્રી કાઢી નાખી',
      tCopied: 'રિપોર્ટ કૉપી થયો',
      tShareFail: 'શેર ન થયું',
      tRateSet: 'ભાવ {r} / નંગ સેટ થયો',
      tNothingExport: 'હજુ ડાઉનલોડ કરવા જેવું કંઈ નથી',
      tBackupDone: 'બેકઅપ ડાઉનલોડ થયો',
      cRestore: 'આ બેકઅપમાંથી {n} એન્ટ્રી પાછી લાવવી છે? આ ફોનનો હાલનો બધો ડેટા બદલાઈ જશે.',
      tRestored: '{n} એન્ટ્રી પાછી આવી',
      tBadBackup: 'આ ફાઇલ સાચી બેકઅપ ફાઇલ નથી',
      tNoData: 'કાઢવા માટે કોઈ ડેટા નથી',
      tCleared: 'બધો ડેટા કાઢી નાખ્યો',
      pwLabel: 'પાસવર્ડ',
      pwDelEntryTitle: 'આ એન્ટ્રી કાઢી નાખવી છે?',
      pwDelEntryMsg: 'ખાતરી કરવા માટે પાસવર્ડ નાખો.',
      pwClearTitle: 'બધો ડેટા કાઢી નાખવો છે?',
      pwClearMsg: 'બધી {n} એન્ટ્રી કાઢી નખાશે. ખાતરી ન હોય તો પહેલાં બેકઅપ લો. ખાતરી કરવા માટે પાસવર્ડ નાખો.',
      pwRestoreTitle: 'બેકઅપમાંથી ડેટા પાછો લાવવો છે?',
      pwRestoreBtn: 'પાછો લાવો',
      pwEmpty: 'પાસવર્ડ નાખો',
      pwChecking: 'તપાસી રહ્યા છીએ…',
      pwWrong: 'ખોટો પાસવર્ડ. હજુ {n} વાર પ્રયત્ન કરી શકો.',
      pwLocked: 'ઘણી વાર ખોટો પાસવર્ડ નાખ્યો. {s} સેકન્ડ પછી ફરી પ્રયત્ન કરો.',
      shPaid: 'મળ્યા',
      shRemaining: 'બાકી',
      shMonthRemaining: 'આ મહિનાની બાકી'
    },
    en: {
      appName: 'Diamond Hisab',
      otherLang: 'ગુજરાતી',
      otherLangShort: 'ગુજ',
      perPc: '/ pc',
      monthHisab: 'Monthly hisab',
      monthRemaining: 'This month remaining (to receive)',
      diamonds: 'Diamonds',
      earned: 'Earned',
      received: 'Received',
      prevBal: 'Previous months remaining:',
      grandTotal: 'Total remaining:',
      goToday: 'Go to today',
      today: 'Today',
      tabAddPcs: '💎 Add diamonds',
      tabAddPay: '₹ Payment received',
      phPcs: 'How many pieces? e.g. 100',
      phPay: 'How much ₹? e.g. 400',
      phNote: 'Note (optional), e.g. cash from boss',
      addPcs: 'Add diamonds',
      addPay: 'Add payment',
      daySummary: 'Day summary',
      amount: 'Amount',
      receivedToday: 'Received today',
      dayBalance: 'Day balance',
      noEntriesDay: 'No entries for this day yet.',
      pcs: 'pcs',
      paymentReceived: 'Payment received',
      share: 'Share',
      dayWise: 'Day-wise hisab',
      allMonths: 'All months',
      colDate: 'Date',
      colPcs: 'Pcs',
      colRemaining: 'Remaining',
      colDay: 'Day',
      colMonth: 'Month',
      reportHelp: 'Tap a row to open that day. "Remaining" is what is still to be received this month up to that day. Each month is counted separately.',
      noEntriesMonth: 'No entries this month.',
      total: 'Total',
      monthTotal: '{m} total',
      allTotalRemaining: 'Total remaining, all months',
      mSub: '{pcs} pcs · earned {e} · received {p}',
      remaining: 'Remaining',
      rateTitle: 'Rate per diamond',
      save: 'Save',
      rateHelp: 'New entries use this rate. Old entries keep the rate they were added with, so past totals never change by mistake. Tap an entry to edit its rate.',
      langTitle: 'Language',
      backupTitle: 'Backup & export',
      backupHelp: 'Data is saved only on this phone. Take a backup regularly, or before changing phones.',
      exportCsv: 'Export month-wise report (Excel)',
      backupBtn: 'Download backup file',
      restoreBtn: 'Restore from backup file',
      dangerTitle: 'Danger zone',
      clearBtn: 'Delete all data',
      footer: 'Diamond Hisab · works offline · v1.3',
      navDay: 'Day',
      navReport: 'Month',
      navSettings: 'Settings',
      editPcs: 'Edit diamonds',
      editPay: 'Edit payment',
      lblPcs: 'Pieces',
      lblRate: 'Rate (₹ per piece)',
      lblAmount: 'Amount (₹)',
      lblNote: 'Note',
      delete: 'Delete',
      cancel: 'Cancel',
      undo: 'Undo',
      tSaveFail: 'Could not save. Storage may be full.',
      tEnterPcs: 'Enter number of pieces',
      tEnterPay: 'Enter amount received',
      tAddedPcs: 'Added {n} pcs ({amt})',
      tAddedPay: 'Added payment {amt}',
      tPickDate: 'Pick a date',
      tWholePcs: 'Pieces must be a whole number',
      tBadRate: 'Enter a valid rate',
      tBadAmount: 'Enter a valid amount',
      tSaved: 'Saved',
      tDeleted: 'Entry deleted',
      tCopied: 'Report copied',
      tShareFail: 'Could not share',
      tRateSet: 'Rate set to {r} / pc',
      tNothingExport: 'Nothing to export yet',
      tBackupDone: 'Backup downloaded',
      cRestore: 'Restore {n} entries from this backup? This replaces all data on this phone.',
      tRestored: 'Restored {n} entries',
      tBadBackup: 'That file is not a valid backup',
      tNoData: 'No data to delete',
      tCleared: 'All data deleted',
      pwLabel: 'Password',
      pwDelEntryTitle: 'Delete this entry?',
      pwDelEntryMsg: 'Enter the password to confirm.',
      pwClearTitle: 'Delete all data?',
      pwClearMsg: 'All {n} entries will be deleted. Take a backup first if unsure. Enter the password to confirm.',
      pwRestoreTitle: 'Restore from backup?',
      pwRestoreBtn: 'Restore',
      pwEmpty: 'Enter the password',
      pwChecking: 'Checking…',
      pwWrong: 'Wrong password. {n} tries left.',
      pwLocked: 'Too many wrong tries. Try again in {s} seconds.',
      shPaid: 'received',
      shRemaining: 'remaining',
      shMonthRemaining: 'This month remaining'
    }
  };

  let lang = 'gu';
  try { if (localStorage.getItem(LANG_KEY) === 'en') lang = 'en'; } catch (e) { /* ignore */ }
  const t = (key, vars) => {
    let s = STRINGS[lang][key] ?? STRINGS.en[key] ?? key;
    if (vars) for (const k in vars) s = s.replace('{' + k + '}', vars[k]);
    return s;
  };
  const locale = () => (lang === 'gu' ? 'gu-IN' : 'en-IN');

  // ---------- helpers ----------
  const $ = (id) => document.getElementById(id);
  const pad = (n) => String(n).padStart(2, '0');
  const ymd = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parseYmd = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const todayStr = () => ymd(new Date());
  const addDays = (s, n) => { const d = parseYmd(s); d.setDate(d.getDate() + n); return ymd(d); };
  const addMonths = (m, n) => { const d = parseYmd(m + '-01'); d.setMonth(d.getMonth() + n); return ymd(d).slice(0, 7); };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  // Round to paise. Shifting via the exponent avoids float errors like 1.005 * 100 = 100.49999.
  const round2 = (n) => {
    if (!Number.isFinite(n) || Math.abs(n) >= 1e15) return Math.round(n * 100) / 100;
    return Number(Math.round(Number(n + 'e2')) + 'e-2');
  };

  // Numbers stay in normal 0-9 digits in both languages, so amounts are easy to check.
  const numFmt = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 });
  const money = (n) => (n < 0 ? '-₹' : '₹') + numFmt.format(Math.abs(round2(n)));
  const num = (n) => numFmt.format(n);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const fmtLong = (s) => parseYmd(s).toLocaleDateString(locale(), { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  const fmtShort = (s) => parseYmd(s).toLocaleDateString(locale(), { day: '2-digit', month: 'short' });
  const fmtDow = (s) => parseYmd(s).toLocaleDateString(locale(), { weekday: 'short' });
  const fmtMonth = (m) => parseYmd(m + '-01').toLocaleDateString(locale(), { month: 'long', year: 'numeric' });
  const fmtTime = (ts) => new Date(ts).toLocaleTimeString(locale(), { hour: 'numeric', minute: '2-digit' });

  // ---------- storage ----------
  const isRealDate = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && ymd(parseYmd(s)) === s;
  const cleanRate = (r) => (typeof r === 'number' && Number.isFinite(r) && r >= 0 ? round2(r) : DEFAULT_RATE);

  function validEntry(e) {
    if (!e || typeof e.id !== 'string' || !e.id || !isRealDate(e.date)) return false;
    if (e.type === 'pcs') return Number.isInteger(e.pcs) && e.pcs > 0 && Number.isFinite(e.rate) && e.rate >= 0;
    if (e.type === 'pay') return Number.isFinite(e.amount) && e.amount > 0;
    return false;
  }

  /** Keep only well-formed entries, normalise their fields and make ids unique. */
  function cleanEntries(list) {
    const seen = new Set();
    const out = [];
    for (const e of Array.isArray(list) ? list : []) {
      if (!validEntry(e)) continue;
      const ts = Number(e.ts) || Date.now();
      const c = e.type === 'pcs'
        ? { id: e.id, type: 'pcs', date: e.date, pcs: e.pcs, rate: round2(e.rate), ts }
        : { id: e.id, type: 'pay', date: e.date, amount: round2(e.amount), note: typeof e.note === 'string' ? e.note.slice(0, 60) : '', ts };
      if (seen.has(c.id)) c.id = uid();
      seen.add(c.id);
      out.push(c);
    }
    return out;
  }

  function load() {
    let raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) { /* storage blocked */ }
    if (!raw) return { rate: DEFAULT_RATE, entries: [] };
    try {
      const d = JSON.parse(raw);
      return { rate: cleanRate(d && d.rate), entries: cleanEntries(d && d.entries) };
    } catch (e) {
      // Keep the unreadable data aside instead of silently overwriting it on the next save.
      try { localStorage.setItem(KEY + '.corrupt.' + Date.now(), raw); } catch (e2) { /* ignore */ }
      return { rate: DEFAULT_RATE, entries: [] };
    }
  }
  let state = load();
  /** Persist state. Returns false (and warns the user) if the phone refused to save. */
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); return true; }
    catch (e) { toast(t('tSaveFail')); return false; }
  }

  const amountOf = (e) => e.type === 'pcs' ? round2(e.pcs * e.rate) : 0;
  const paidOf = (e) => e.type === 'pay' ? e.amount : 0;
  const inMonth = (m) => state.entries.filter((e) => e.date.startsWith(m));

  function totals(entries) {
    let pcs = 0, earned = 0, paid = 0;
    for (const e of entries) {
      if (e.type === 'pcs') { pcs += e.pcs; earned += amountOf(e); }
      else paid += e.amount;
    }
    return { pcs, earned: round2(earned), paid: round2(paid), bal: round2(earned - paid) };
  }

  /** Day rows for one month; "remaining" runs from ₹0 at the start of that month. */
  function monthDays(m) {
    const map = new Map();
    for (const e of inMonth(m)) {
      let d = map.get(e.date);
      if (!d) { d = { date: e.date, pcs: 0, amount: 0, paid: 0 }; map.set(e.date, d); }
      d.pcs += e.type === 'pcs' ? e.pcs : 0;
      d.amount += amountOf(e);
      d.paid += paidOf(e);
    }
    const days = [...map.values()].sort((a, b) => a.date < b.date ? -1 : 1);
    let run = 0;
    for (const d of days) {
      d.amount = round2(d.amount); d.paid = round2(d.paid);
      run = round2(run + d.amount - d.paid);
      d.remaining = run;
    }
    return days;
  }

  /** Everything about one month: its own totals, plus money left over from earlier months. */
  function monthInfo(m) {
    const s = totals(inMonth(m));
    const prev = totals(state.entries.filter((e) => e.date < m + '-01')).bal;
    return { s, prev, all: round2(prev + s.bal) };
  }

  const allMonths = () => {
    const set = new Set(state.entries.map((e) => e.date.slice(0, 7)));
    set.add(todayStr().slice(0, 7));
    return [...set].sort();
  };
  const balClass = (n) => n > 0 ? 'pos' : n < 0 ? 'neg' : '';

  function carryHtml(prev, all) {
    if (!prev) return '';
    return `<span>${esc(t('prevBal'))} <b>${money(prev)}</b></span><span>${esc(t('grandTotal'))} <b>${money(all)}</b></span>`;
  }

  // ---------- language ----------
  function applyStaticText() {
    document.documentElement.lang = lang;
    document.title = t('appName');
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll('[data-lang]').forEach((b) => b.classList.toggle('on', b.dataset.lang === lang));
    // Full name on normal phones, short code on small ones (switched by CSS).
    $('langBtn').innerHTML = `<span class="long">${esc(t('otherLang'))}</span><span class="short">${esc(t('otherLangShort'))}</span>`;
    $('langBtn').setAttribute('aria-label', t('otherLang'));
    $('toastAction').textContent = t('undo');
    $('addBtn').textContent = mode === 'pcs' ? t('addPcs') : t('addPay');
  }
  function setLang(l) {
    lang = l === 'en' ? 'en' : 'gu';
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }
    applyStaticText();
    updateHint();
    render();
  }
  $('langBtn').addEventListener('click', () => setLang(lang === 'gu' ? 'en' : 'gu'));
  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

  // ---------- toast ----------
  let toastTimer = null, toastUndo = null;
  function toast(msg, undo) {
    $('toastMsg').textContent = msg;
    toastUndo = undo || null;
    $('toastAction').hidden = !undo;
    $('toast').classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $('toast').classList.remove('show'), undo ? 5000 : 2500);
  }
  $('toastAction').addEventListener('click', () => {
    if (toastUndo) toastUndo();
    toastUndo = null;
    $('toast').classList.remove('show');
  });

  // ---------- password confirmation ----------
  // Every action that removes data goes through askPassword(), which resolves true only
  // after the correct password. Cancel, Esc or closing the dialog resolves false.
  let pwResolve = null;

  function lockMessage(r) {
    return r.waitMs > 0 ? t('pwLocked', { s: Math.ceil(r.waitMs / 1000) }) : t('pwWrong', { n: r.triesLeft });
  }
  function setPwError(msg, info) {
    $('pwErr').textContent = msg || '';
    $('pwErr').classList.toggle('info', !!info);
  }

  function askPassword({ title, message, detail, okLabel }) {
    if (pwResolve) finishPassword(false);
    return new Promise((resolve) => {
      pwResolve = resolve;
      $('pwTitle').textContent = title;
      $('pwMsg').textContent = message;
      $('pwDetail').textContent = detail || '';
      $('pwDetail').hidden = !detail;
      $('pwOk').textContent = okLabel;
      $('pwOk').disabled = false;
      $('pwInput').value = '';
      $('pwInput').type = 'password';
      $('pwShow').classList.remove('on');
      setPwError('');
      $('pwDlg').showModal();
      setTimeout(() => $('pwInput').focus(), 50);
    });
  }
  function finishPassword(ok) {
    const resolve = pwResolve;
    pwResolve = null;
    $('pwInput').value = '';
    if ($('pwDlg').open) $('pwDlg').close();
    if (resolve) resolve(ok);
  }
  $('pwCancel').addEventListener('click', () => finishPassword(false));
  $('pwDlg').addEventListener('close', () => finishPassword(false));
  $('pwShow').addEventListener('click', () => {
    const show = $('pwInput').type === 'password';
    $('pwInput').type = show ? 'text' : 'password';
    $('pwShow').classList.toggle('on', show);
    $('pwInput').focus();
  });
  $('pwForm').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const pw = $('pwInput').value;
    if (!pw) { setPwError(t('pwEmpty')); return; }
    $('pwOk').disabled = true;
    setPwError(t('pwChecking'), true);
    // Let the "checking" text paint before the (deliberately slow) hash runs.
    setTimeout(() => {
      const r = window.DHLock.verify(pw);
      $('pwOk').disabled = false;
      if (r.ok) { finishPassword(true); return; }
      $('pwInput').value = '';
      $('pwInput').focus();
      setPwError(lockMessage(r));
    }, 30);
  });

  function describeEntry(e) {
    return e.type === 'pcs'
      ? `${fmtLong(e.date)} · ${num(e.pcs)} ${t('pcs')} · ${money(amountOf(e))}`
      : `${fmtLong(e.date)} · ${t('paymentReceived')} ${money(e.amount)}`;
  }

  // ---------- view switching ----------
  let currentView = 'day';
  function showView(name) {
    if (name === 'report' && currentView !== 'report') selMonth = curDate.slice(0, 7);
    currentView = name;
    document.querySelectorAll('.view').forEach((v) => v.classList.toggle('active', v.id === 'view-' + name));
    document.querySelectorAll('.tabbar button').forEach((b) => b.classList.toggle('on', b.dataset.view === name));
    window.scrollTo(0, 0);
    render();
  }
  document.querySelectorAll('.tabbar button').forEach((b) => b.addEventListener('click', () => showView(b.dataset.view)));

  // ---------- day view ----------
  let curDate = todayStr();
  let mode = 'pcs';

  function setDate(s) { curDate = s; render(); }
  $('prevDay').addEventListener('click', () => setDate(addDays(curDate, -1)));
  $('nextDay').addEventListener('click', () => setDate(addDays(curDate, 1)));
  $('todayBtn').addEventListener('click', () => setDate(todayStr()));
  $('dateInput').addEventListener('change', (e) => {
    // If the picker is cleared or gives a bad value, stay on the current day and show it again.
    if (isRealDate(e.target.value)) setDate(e.target.value);
    else e.target.value = curDate;
  });

  function setMode(m) {
    mode = m;
    document.querySelectorAll('.seg button[data-mode]').forEach((b) => {
      const on = b.dataset.mode === m;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on);
    });
    $('pcsFields').hidden = m !== 'pcs';
    $('payFields').hidden = m !== 'pay';
    $('addBtn').textContent = m === 'pcs' ? t('addPcs') : t('addPay');
    (m === 'pcs' ? $('pcsInput') : $('payInput')).focus();
  }
  document.querySelectorAll('.seg button[data-mode]').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));

  function updateHint() {
    const n = Number($('pcsInput').value);
    $('pcsHint').innerHTML = n > 0
      ? `${num(n)} × ${money(state.rate)} = <b>${money(n * state.rate)}</b>`
      : '';
  }
  $('pcsInput').addEventListener('input', updateHint);

  $('addForm').addEventListener('submit', (ev) => {
    ev.preventDefault();
    let entry;
    if (mode === 'pcs') {
      const n = Number($('pcsInput').value);
      if (!(n > 0)) { toast(t('tEnterPcs')); $('pcsInput').focus(); return; }
      if (!Number.isInteger(n)) { toast(t('tWholePcs')); $('pcsInput').focus(); return; }
      entry = { id: uid(), type: 'pcs', date: curDate, pcs: n, rate: state.rate, ts: Date.now() };
      $('pcsInput').value = '';
      updateHint();
    } else {
      const a = round2(Number($('payInput').value));
      if (!(a > 0)) { toast(t('tEnterPay')); $('payInput').focus(); return; }
      entry = { id: uid(), type: 'pay', date: curDate, amount: a, note: $('payNote').value.trim(), ts: Date.now() };
      $('payInput').value = '';
      $('payNote').value = '';
    }
    state.entries.push(entry);
    if (!save()) { state.entries.pop(); render(); return; }
    render();
    const msg = entry.type === 'pcs'
      ? t('tAddedPcs', { n: num(entry.pcs), amt: money(amountOf(entry)) })
      : t('tAddedPay', { amt: money(entry.amount) });
    toast(msg, () => {
      state.entries = state.entries.filter((e) => e.id !== entry.id);
      save(); render();
    });
  });

  /** Big card on the Day screen: only the month of the selected date. */
  function renderSummary() {
    const m = curDate.slice(0, 7);
    const { s, prev, all } = monthInfo(m);
    $('heroMonth').textContent = fmtMonth(m);
    $('sumRemaining').textContent = money(s.bal);
    $('sumPcs').textContent = num(s.pcs);
    $('sumEarned').textContent = money(s.earned);
    $('sumPaid').textContent = money(s.paid);
    $('heroCarry').innerHTML = carryHtml(prev, all);
    $('heroCarry').hidden = !prev;
    $('rateBadge').textContent = money(state.rate) + ' ' + t('perPc');
  }

  function renderDay() {
    const isToday = curDate === todayStr();
    $('dateLabel').textContent = (isToday ? t('today') + ' · ' : '') + fmtLong(curDate);
    $('dateInput').value = curDate;
    $('todayBtn').hidden = isToday;

    const items = state.entries.filter((e) => e.date === curDate).sort((a, b) => a.ts - b.ts);
    const s = totals(items);
    $('dPcs').textContent = num(s.pcs);
    $('dAmount').textContent = money(s.earned);
    $('dPaid').textContent = money(s.paid);
    $('dBal').textContent = money(s.bal);

    const list = $('dayList');
    if (!items.length) {
      list.innerHTML = `<li class="empty"><span class="big-emoji">💎</span>${esc(t('noEntriesDay'))}</li>`;
      return;
    }
    list.innerHTML = items.map((e) => {
      const time = fmtTime(e.ts);
      if (e.type === 'pcs') {
        return `<li data-id="${e.id}"><span class="ico">💎</span><span class="main"><b>${num(e.pcs)} ${esc(t('pcs'))}</b><small>@ ${money(e.rate)} ${esc(t('perPc'))} · ${time}</small></span><span class="amt">${money(amountOf(e))}</span><span class="chev">›</span></li>`;
      }
      return `<li data-id="${e.id}"><span class="ico pay">₹</span><span class="main"><b>${esc(t('paymentReceived'))}</b><small>${e.note ? esc(e.note) + ' · ' : ''}${time}</small></span><span class="amt pay">−${money(e.amount)}</span><span class="chev">›</span></li>`;
    }).join('');
  }
  $('dayList').addEventListener('click', (ev) => {
    const li = ev.target.closest('li[data-id]');
    if (li) openEdit(li.dataset.id);
  });

  // ---------- edit dialog ----------
  // Track the entry by id, not by object: state is reloaded from storage when the app
  // returns from the background, so an object reference could point at a stale copy.
  let editingId = null;
  const findEntry = (id) => state.entries.find((x) => x.id === id);

  function openEdit(id) {
    const e = findEntry(id);
    if (!e) return;
    editingId = id;
    $('editDate').value = e.date;
    const v2 = $('editV2');
    if (e.type === 'pcs') {
      $('editTitle').textContent = t('editPcs');
      $('editL1').textContent = t('lblPcs');
      $('editV1').value = e.pcs; $('editV1').step = '1'; $('editV1').inputMode = 'numeric';
      $('editL2').textContent = t('lblRate');
      v2.type = 'number'; v2.step = 'any'; v2.min = '0'; v2.inputMode = 'decimal'; v2.removeAttribute('maxlength'); v2.required = true;
      v2.value = e.rate;
    } else {
      $('editTitle').textContent = t('editPay');
      $('editL1').textContent = t('lblAmount');
      $('editV1').value = e.amount; $('editV1').step = 'any'; $('editV1').inputMode = 'decimal';
      $('editL2').textContent = t('lblNote');
      v2.type = 'text'; v2.removeAttribute('step'); v2.removeAttribute('min'); v2.inputMode = 'text'; v2.maxLength = 60; v2.required = false;
      v2.value = e.note || '';
    }
    $('editDlg').showModal();
  }
  $('editCancel').addEventListener('click', () => $('editDlg').close());
  $('editForm').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const editing = findEntry(editingId);
    if (!editing) { $('editDlg').close(); return; }
    const date = $('editDate').value;
    const v1 = Number($('editV1').value);
    if (!isRealDate(date)) { toast(t('tPickDate')); return; }
    const before = { ...editing };
    if (editing.type === 'pcs') {
      const r = Number($('editV2').value);
      if (!(v1 > 0) || !Number.isInteger(v1)) { toast(t('tWholePcs')); return; }
      if (!(r >= 0) || $('editV2').value === '') { toast(t('tBadRate')); return; }
      editing.pcs = v1; editing.rate = round2(r);
    } else {
      if (!(v1 > 0)) { toast(t('tBadAmount')); return; }
      editing.amount = round2(v1); editing.note = $('editV2').value.trim();
    }
    editing.date = date;
    if (!save()) { Object.assign(editing, before); return; }
    $('editDlg').close();
    render();
    toast(t('tSaved'));
  });
  $('editDelete').addEventListener('click', async () => {
    const target = findEntry(editingId);
    if (!target) return;
    const id = target.id;
    $('editDlg').close();
    const ok = await askPassword({
      title: t('pwDelEntryTitle'), message: t('pwDelEntryMsg'),
      detail: describeEntry(target), okLabel: t('delete')
    });
    if (!ok) return;
    // Look it up again: the data may have been reloaded while the password box was open.
    const idx = state.entries.findIndex((x) => x.id === id);
    if (idx < 0) return;
    const [removed] = state.entries.splice(idx, 1);
    if (!save()) { state.entries.splice(idx, 0, removed); render(); return; }
    render();
    toast(t('tDeleted'), () => {
      state.entries.splice(Math.min(idx, state.entries.length), 0, removed);
      save(); render();
    });
  });
  $('editDlg').addEventListener('close', () => { editingId = null; });

  // ---------- month (report) view ----------
  let selMonth = todayStr().slice(0, 7);

  $('prevMonth').addEventListener('click', () => { selMonth = addMonths(selMonth, -1); renderReport(); });
  $('nextMonth').addEventListener('click', () => { selMonth = addMonths(selMonth, 1); renderReport(); });

  function renderReport() {
    const months = allMonths();
    const lastMonth = months[months.length - 1];
    $('monthLabel').textContent = fmtMonth(selMonth);
    $('nextMonth').disabled = selMonth >= lastMonth;

    const { s, prev, all } = monthInfo(selMonth);
    $('mBal').textContent = money(s.bal);
    $('mPcs').textContent = num(s.pcs);
    $('mEarned').textContent = money(s.earned);
    $('mPaid').textContent = money(s.paid);
    $('mCarry').innerHTML = carryHtml(prev, all);
    $('mCarry').hidden = !prev;

    const days = monthDays(selMonth);
    if (!days.length) {
      $('reportBody').innerHTML = `<tr class="carry-row"><td colspan="5" style="text-align:center;padding:22px">${esc(t('noEntriesMonth'))}</td></tr>`;
      $('reportFoot').innerHTML = '';
    } else {
      // data-label is shown above each value when the table turns into cards on phones.
      const L = { pcs: esc(t('colPcs')), amt: esc(t('amount')), paid: esc(t('received')), rem: esc(t('colRemaining')) };
      const cells = (pcs, amt, paid, rem, remCls = '') =>
        `<td class="r c-pcs" data-label="${L.pcs}">${pcs}</td><td class="r c-amt" data-label="${L.amt}">${amt}</td>` +
        `<td class="r c-paid" data-label="${L.paid}">${paid}</td><td class="r c-rem ${remCls}" data-label="${L.rem}">${rem}</td>`;
      $('reportBody').innerHTML = days.map((d) =>
        `<tr data-date="${d.date}"><td class="c-date">${fmtShort(d.date)}<span class="dow">${fmtDow(d.date)}</span></td>` +
        cells(num(d.pcs), money(d.amount), d.paid ? money(d.paid) : '–', money(d.remaining), balClass(d.remaining)) + '</tr>'
      ).join('');
      $('reportFoot').innerHTML =
        `<tr><td class="c-date">${esc(t('total'))}</td>${cells(num(s.pcs), money(s.earned), money(s.paid), money(s.bal))}</tr>`;
    }

    $('monthList').innerHTML = months.slice().reverse().map((m) => {
      const ms = totals(inMonth(m));
      return `<li data-month="${m}" class="${m === selMonth ? 'on' : ''}">` +
        `<span class="m-name">${fmtMonth(m)}</span>` +
        `<span class="m-bal ${balClass(ms.bal)}"><small>${esc(t('remaining'))}</small>${money(ms.bal)}</span>` +
        `<span class="m-sub">${esc(t('mSub', { pcs: num(ms.pcs), e: money(ms.earned), p: money(ms.paid) }))}</span></li>`;
    }).join('');
  }
  $('reportBody').addEventListener('click', (ev) => {
    const tr = ev.target.closest('tr[data-date]');
    if (!tr) return;
    curDate = tr.dataset.date;
    showView('day');
  });
  $('monthList').addEventListener('click', (ev) => {
    const li = ev.target.closest('li[data-month]');
    if (!li) return;
    selMonth = li.dataset.month;
    renderReport();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  $('shareBtn').addEventListener('click', async () => {
    const days = monthDays(selMonth);
    const { s, prev, all } = monthInfo(selMonth);
    const lines = [`${t('appName')} · ${fmtMonth(selMonth)}`, ''];
    for (const d of days) {
      lines.push(`${fmtShort(d.date)}: ${num(d.pcs)} ${t('pcs')} = ${money(d.amount)}` +
        (d.paid ? `, ${t('shPaid')} ${money(d.paid)}` : '') + ` | ${t('shRemaining')} ${money(d.remaining)}`);
    }
    lines.push('', `${t('total')}: ${num(s.pcs)} ${t('pcs')} = ${money(s.earned)}`, `${t('received')}: ${money(s.paid)}`,
      `${t('shMonthRemaining')}: ${money(s.bal)}`);
    if (prev) lines.push(`${t('prevBal')} ${money(prev)}`, `${t('grandTotal')} ${money(all)}`);
    const text = lines.join('\n');
    try {
      if (navigator.share) { await navigator.share({ title: t('appName'), text }); return; }
      await navigator.clipboard.writeText(text);
      toast(t('tCopied'));
    } catch (e) {
      if (e && e.name === 'AbortError') return;
      toast(t('tShareFail'));
    }
  });

  // ---------- settings ----------
  $('rateForm').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const r = Number($('rateInput').value);
    if ($('rateInput').value === '' || !(r >= 0)) { toast(t('tBadRate')); return; }
    const oldRate = state.rate;
    state.rate = round2(r);
    if (!save()) { state.rate = oldRate; return; }
    render(); updateHint();
    toast(t('tRateSet', { r: money(state.rate) }));
  });

  function download(name, content, type) {
    const blob = new Blob([content], { type });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  $('exportCsv').addEventListener('click', () => {
    if (!state.entries.length) { toast(t('tNothingExport')); return; }
    const rows = [[t('colMonth'), t('colDate'), t('colDay'), t('colPcs'), t('amount'), t('received'), t('colRemaining')]];
    const months = [...new Set(state.entries.map((e) => e.date.slice(0, 7)))].sort();
    for (const m of months) {
      for (const d of monthDays(m)) rows.push([fmtMonth(m), d.date, fmtDow(d.date), d.pcs, d.amount, d.paid, d.remaining]);
      const s = totals(inMonth(m));
      rows.push([t('monthTotal', { m: fmtMonth(m) }), '', '', s.pcs, s.earned, s.paid, s.bal]);
      rows.push([]);
    }
    rows.push([t('allTotalRemaining'), '', '', '', '', '', totals(state.entries).bal]);
    const cell = (c) => /[",\n]/.test(String(c)) ? `"${String(c).replace(/"/g, '""')}"` : c;
    const csv = '﻿' + rows.map((r) => r.map(cell).join(',')).join('\r\n');
    download(`diamond-hisab-${todayStr()}.csv`, csv, 'text/csv;charset=utf-8');
  });

  $('backupBtn').addEventListener('click', () => {
    const data = { app: 'diamond-hisab', version: 1, exportedAt: new Date().toISOString(), ...state };
    download(`diamond-hisab-backup-${todayStr()}.json`, JSON.stringify(data, null, 2), 'application/json');
    toast(t('tBackupDone'));
  });

  $('restoreInput').addEventListener('change', async (ev) => {
    const file = ev.target.files[0];
    ev.target.value = '';
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!data || !Array.isArray(data.entries)) throw new Error('bad');
      const entries = cleanEntries(data.entries);
      if (!entries.length) throw new Error('no valid entries');
      const ok = await askPassword({
        title: t('pwRestoreTitle'), message: t('cRestore', { n: entries.length }), okLabel: t('pwRestoreBtn')
      });
      if (!ok) return;
      const previous = state;
      state = { rate: cleanRate(data.rate), entries };
      if (!save()) { state = previous; return; }
      render();
      toast(t('tRestored', { n: entries.length }));
    } catch (e) {
      toast(t('tBadBackup'));
    }
  });

  $('clearBtn').addEventListener('click', async () => {
    if (!state.entries.length) { toast(t('tNoData')); return; }
    const ok = await askPassword({
      title: t('pwClearTitle'), message: t('pwClearMsg', { n: state.entries.length }), okLabel: t('clearBtn')
    });
    if (!ok) return;
    const removed = state.entries;
    state.entries = [];
    if (!save()) { state.entries = removed; return; }
    render();
    toast(t('tCleared'), () => { state.entries = removed; save(); render(); });
  });

  function renderSettings() {
    if (document.activeElement !== $('rateInput')) $('rateInput').value = state.rate;
  }

  // ---------- render ----------
  function render() {
    renderSummary();
    if (currentView === 'day') renderDay();
    else if (currentView === 'report') renderReport();
    else renderSettings();
  }

  // Refresh "today" when the app comes back after midnight.
  let lastToday = todayStr();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    const now = todayStr();
    if (now !== lastToday) { if (curDate === lastToday) curDate = now; lastToday = now; }
    state = load();
    render();
  });

  applyStaticText();
  updateHint();
  render();

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();
