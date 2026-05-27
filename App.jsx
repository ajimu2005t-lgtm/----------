import React, { useState, useMemo } from 'react';
import {
  LayoutGrid, Users, Briefcase, FileText, BarChart3, Settings,
  LogOut, CheckCircle2, Clock, AlertCircle, Search, Plus,
  Calendar, DollarSign, Menu, X, ArrowUpRight, ArrowDownRight,
  ChevronRight, ChevronDown, UserPlus, ListFilter,
  ClipboardList, CheckSquare, Eye, EyeOff, Edit, Check, Trash2
} from 'lucide-react';

// =====================================================================
// 1. マスタデータ定義 (DDLスキーマに完全準拠)
// =====================================================================
const m_category_large = [
  { large_category_id: 1, large_category_name: "民事" },
  { large_category_id: 2, large_category_name: "刑事" },
  { large_category_id: 3, large_category_name: "家事" },
  { large_category_id: 4, large_category_name: "在留資格" }
];

const m_category_medium = [
  { medium_category_id: 101, large_category_id: 1, medium_category_name: "契約交渉・作成" },
  { medium_category_id: 102, large_category_id: 1, medium_category_name: "債権回収" },
  { medium_category_id: 201, large_category_id: 3, medium_category_name: "離婚交渉" },
  { medium_category_id: 202, large_category_id: 3, medium_category_name: "遺産分割協議書作成" },
  { medium_category_id: 301, large_category_id: 4, medium_category_name: "技術・人文知識・国際業務" },
  { medium_category_id: 302, large_category_id: 4, medium_category_name: "留学から就職への変更" }
];

const m_task = [
  { task_id: 1, task_name: "訴状作成", standard_days: 7 },
  { task_id: 2, task_name: "期日出席", standard_days: 30 },
  { task_id: 3, task_name: "理由書作成", standard_days: 14 },
  { task_id: 4, task_name: "職権住民票・戸籍 収集", standard_days: 10 },
  { task_id: 5, task_name: "最終合意書 捺印立会", standard_days: 5 }
];

const m_user = [
  { user_id: 10, user_name: "高橋 一郎", login_id: "takahashi", role: "管理" },
  { user_id: 11, user_name: "鈴木 健一", login_id: "suzuki", role: "更新" },
  { user_id: 12, user_name: "佐藤 花子", login_id: "sato", role: "更新" }
];

const m_office_info_default = {
  office_id: 1,
  company_name_1: "高橋 共同行政書士事務所",
  company_name_2: "Takahashi & Partners",
  postal_code: "100-0001",
  address_prefecture: "東京都",
  address_city: "千代田区",
  address_town_number: "一ツ橋 1-1-1",
  building_name: "パレスビル 5F",
  phone_number: "03-1234-5678",
  fax_number: "03-1234-5679",
  email: "contact@takahashi-office.jp",
  registration_number: "T1234567890123",
  bank_name: "みずほ銀行",
  bank_branch_name: "丸の内支店",
  bank_account_type: "普通",
  bank_account_number: "9876543",
  bank_account_holder: "タカハシ イチロウ",
  tax_rate: 10.00,
  date_check_standard: "受任日"
};

// =====================================================================
// 2. トランザクション初期データ (モックデータベース)
// =====================================================================
const initialCustomers = [
  {
    customer_id: 1, customer_name: '株式会社 鈴木商事', kana: 'スズキショウジ', representative_name: '鈴木 健一',
    representative_title: '代表取締役', billing_department: '総務部', billing_contact_name: '佐藤 花子',
    is_case_disabled: 0, postal_code: '100-0001', address_prefecture: '東京都', address_city: '千代田区',
    address_detail: '一ツ橋 1-1-1', building_name: 'パレスビル 5F', phone_number: '03-1234-5678', fax_number: '03-1234-5679',
    contact_name_1: '高橋 一郎', contact_title_1: '総務課長', contact_mobile_1: '090-1111-2222', contact_email_1: 'takahashi@suzuki.co.jp',
    contact_name_2: '渡辺 次郎', contact_title_2: '担当係長', contact_mobile_2: '090-3333-4444', contact_email_2: 'watanabe@suzuki.co.jp',
    mail_section: 1, mail_stop_date: '', send_methods_postal: 1, send_methods_email: 1, send_methods_line: 0,
    deleted_at: '', deleted_reason: '', created_at: '2025-04-10 10:00:00', updated_at: '2026-05-20 15:30:00'
  },
  {
    customer_id: 2, customer_name: '佐藤 健二 様', kana: 'サトウケンジ', representative_name: '佐藤 健二',
    representative_title: '個人', billing_department: '本人宛', billing_contact_name: '佐藤 健二',
    is_case_disabled: 0, postal_code: '150-0002', address_prefecture: '東京都', address_city: '渋谷区',
    address_detail: '渋谷 2-2-2', building_name: '渋谷マンション 201号室', phone_number: '090-8765-4321', fax_number: '',
    contact_name_1: '佐藤 健二', contact_title_1: '本人', contact_mobile_1: '090-8765-4321', contact_email_1: 'kenji.s@email.com',
    contact_name_2: '', contact_title_2: '', contact_mobile_2: '', contact_email_2: '',
    mail_section: 1, mail_stop_date: '', send_methods_postal: 1, send_methods_email: 1, send_methods_line: 1,
    deleted_at: '', deleted_reason: '', created_at: '2025-08-15 11:00:00', updated_at: '2026-05-18 09:15:00'
  },
];

const initialCases = [
  {
    case_id: 1, case_no: '26-0001', branch_no: '1', customer_id: 1, case_name: '特許ライセンス契約交渉支援',
    applicant_name: '株式会社 鈴木商事', applicant_short_name: '鈴木商事', introducer_id: 1, introducer_contact_name: '高橋 一郎',
    reward_amount: 350000, large_category_id: 1, medium_category_id: 101, other_memo: '海外ライセンス供与を含む複雑な契約交渉案件。',
    user_id: 10, assistant_user_id: 11, applicant_address_1: '東京都千代田区一ツ橋 1-1-1', applicant_address_2: 'パレスビル 5F',
    applicant_email: 'info@suzuki.co.jp', applicant_title: '代表取締役', applicant_department: '総務部',
    applicant_contact_name: '佐藤 花子', applicant_prefecture: '東京都', applicant_city: '千代田区',
    applicant_address_detail: '一ツ橋 1-1-1 パレスビル 5F', applicant_phone_number: '03-1234-5678',
    billing_target_type: 1, billing_name_format_type: 1, invoice_number: 'INV-26-0001-A',
    consultation_date: '2026-04-10', quote_presentation_date: '2026-04-12', acceptance_date: '2026-04-15',
    file_creation_date: '2026-04-16', application_date: '2026-04-20', billing_date: '2026-05-10',
    deposit_completion_date: '', decision_date: '2026-05-15', case_close_date: '', canceled_date: '', canceled_reason: '',
    created_at: '2026-04-10 10:00:00', updated_at: '2026-05-20 15:30:00', progress: '対応中',
    tasks: [{ task_id: 101, task_name: '訴状作成', note: '条項の起案チェック。', date_scheduled: '2026-05-20', date_rescheduled: '2026-05-22', date_executed: '2026-05-24' }]
  }
];

const initialInvoices = [
  {
    invoice_id: 1, case_id: 1, invoice_number: 'INV-26-0001-A', invoice_branch_no: '01',
    billing_to_name_1: '株式会社 鈴木商事', billing_to_name_2: '総務部', billing_to_name_3: '鈴木 健一 代表取締役',
    billing_postal_code: '100-0001', billing_address_1: '東京都千代田区一ツ橋 1-1-1', billing_address_2: 'パレスビル 5F',
    issue_date: '2026-05-10', billing_date: '2026-05-10', due_date: '2026-05-31',
    reward_exclusive_amount: 350000, reward_discount_amount: 20000, reward_net_amount: 330000,
    reward_tax_amount: 33000, reward_inclusive_amount: 363000, expense_exclusive_amount: 15000,
    expense_tax_amount: 1500, expense_inclusive_amount: 16500, total_amount: 379500, status: '未入金',
    details: [
      { invoice_detail_id: 501, detail_type: 3, item_name: "報酬: 特許庁契約交渉代理", quantity: 1, unit_price: 350000, amount: 350000, tax_amount: 35000, invoice_flag: "適格", tax_type: "10%", is_tax_included: 0, memo: "受任時契約報酬" },
      { invoice_detail_id: 502, detail_type: 1, item_name: "課税実費: 官公庁郵送費", quantity: 5, unit_price: 3000, amount: 15000, tax_amount: 1500, invoice_flag: "適格", tax_type: "10%", is_tax_included: 0, memo: "発送実費立替" }
    ]
  }
];

const monthlySalesDatabase = [
  { year: 2025, month: 1, val: 95 }, { year: 2025, month: 2, val: 110 }, { year: 2025, month: 3, val: 130 },
  { year: 2025, month: 4, val: 140 }, { year: 2025, month: 5, val: 125 }, { year: 2025, month: 6, val: 160 },
  { year: 2025, month: 7, val: 170 }, { year: 2025, month: 8, val: 155 }, { year: 2025, month: 9, val: 180 },
  { year: 2025, month: 10, val: 200 }, { year: 2025, month: 11, val: 210 }, { year: 2025, month: 12, val: 250 },
  { year: 2026, month: 1, val: 120 }, { year: 2026, month: 2, val: 180 }, { year: 2026, month: 3, val: 150 },
  { year: 2026, month: 4, val: 240 }, { year: 2026, month: 5, val: 225 }, { year: 2026, month: 6, val: 290 },
  { year: 2026, month: 7, val: 210 }, { year: 2026, month: 8, val: 195 }, { year: 2026, month: 9, val: 260 },
  { year: 2026, month: 10, val: 280 }, { year: 2026, month: 11, val: 310 }, { year: 2026, month: 12, val: 360 },
];

const initialDashboardTasks = [
  { id: 1, title: '鈴木商事様 ライセンス契約書草案作成', deadline: '2026-05-28', category: '事件簿タスク', priority: '高', completed: false },
  { id: 2, title: '佐藤様 戸籍謄本等必要書類の収集完了確認', deadline: '2026-06-02', category: '受任業務未対応', priority: '低', completed: true },
];

// =====================================================================
// 3. ナビゲーション定義
// =====================================================================
const navigationStructure = [
  { category: "顧客管理", view: "customer", icon: <Users size={18} />, items: [{ name: "顧客一覧表", tab: "list" }, { name: "顧客 登録・更新", tab: "register" }] },
  { category: "受任業務管理", view: "case", icon: <Briefcase size={18} />, items: [{ name: "事件一覧", tab: "list" }, { name: "事件簿登録・更新", tab: "register" }, { name: "事件簿タスク", tab: "task" }] },
  { category: "請求書・入金管理", view: "billing", icon: <FileText size={18} />, items: [{ name: "請求書作成・明細", tab: "invoice" }, { name: "立替表 登録・更新", tab: "expenses" }, { name: "入金管理表", tab: "deposit" }] },
  { category: "業務管理", view: "sales", icon: <BarChart3 size={18} />, items: [{ name: "売上管理表", tab: "report" }] },
  { category: "システム管理", view: "system", icon: <Settings size={18} />, items: [{ name: "各種マスタ設定", tab: "masters" }, { name: "ユーザー管理", tab: "users" }, { name: "事務所情報", tab: "office" }, { name: "リンク設定", tab: "links" }, { name: "データ 最適化", tab: "optimize" }] }
];

// =====================================================================
// 4. 各種フォームの初期ステート定義
// =====================================================================
const defaultCustomerForm = {
  customer_id: '', customer_name: '', kana: '', representative_name: '', representative_title: '', billing_department: '', billing_contact_name: '',
  is_case_disabled: 0, postal_code: '', address_prefecture: '', address_city: '', address_detail: '', building_name: '', phone_number: '', fax_number: '',
  contact_name_1: '', contact_title_1: '', contact_mobile_1: '', contact_email_1: '', contact_name_2: '', contact_title_2: '', contact_mobile_2: '', contact_email_2: '',
  mail_section: 1, mail_stop_date: '', send_methods_postal: 1, send_methods_email: 0, send_methods_line: 0, deleted_at: '', deleted_reason: '', created_at: '', updated_at: ''
};

const defaultCaseForm = {
  case_id: '', case_no: '', branch_no: '1', customer_id: '', case_name: '', applicant_name: '', applicant_short_name: '',
  introducer_id: '', introducer_contact_name: '', reward_amount: '', large_category_id: 1, medium_category_id: 101, other_memo: '',
  user_id: '', assistant_user_id: '', applicant_address_1: '', applicant_address_2: '', applicant_email: '', applicant_title: '', applicant_department: '',
  applicant_contact_name: '', applicant_prefecture: '', applicant_city: '', applicant_address_detail: '', applicant_phone_number: '',
  billing_target_type: 1, billing_name_format_type: 1, invoice_number: '', consultation_date: '', quote_presentation_date: '', acceptance_date: '',
  file_creation_date: '', application_date: '', billing_date: '', deposit_completion_date: '', decision_date: '', case_close_date: '',
  canceled_date: '', canceled_reason: '', created_at: '', updated_at: ''
};

const defaultInvoiceForm = {
  invoice_id: '', case_id: '', invoice_number: '', invoice_branch_no: '', billing_to_name_1: '', billing_to_name_2: '', billing_to_name_3: '',
  billing_postal_code: '', billing_address_1: '', billing_address_2: '', issue_date: '', billing_date: '', due_date: '',
  reward_exclusive_amount: 0, reward_discount_amount: 0, expense_exclusive_amount: 0, status: '未入金'
};

const defaultTaskForm = { taskSearchNo: '', branchNo: '1', taskSelectedCaseId: '', task_name: '訴状作成', note: '', date_scheduled: '', date_rescheduled: '', date_executed: '' };

// =====================================================================
// 5. 共通UIコンポーネント群 (コード量削減と統一感向上)
// =====================================================================

// 汎用のフォーム行ラッパー
const FormRow = ({ label, children, labelWidth = "w-32", bgClass = "bg-[#004d3d]", borderClass = "border-[#b1cbbe]" }) => (
  <div className={`flex rounded overflow-hidden border ${borderClass} bg-white shadow-sm relative`}>
    <div className={`${labelWidth} ${bgClass} text-white font-bold text-center py-1.5 flex items-center justify-center text-[11px] shrink-0 select-none`}>
      {label}
    </div>
    <div className="flex-1 flex min-w-0">
      {children}
    </div>
  </div>
);

// テキスト入力
const FormInput = ({ label, value, onChange, placeholder, type = "text", required, disabled, bgClass, labelWidth, inputClass = "px-2" }) => (
  <FormRow label={label} labelWidth={labelWidth} bgClass={disabled && bgClass === undefined ? "bg-gray-400" : bgClass} borderClass={disabled ? "border-[#b1cbbe] bg-gray-100/80" : "border-[#b1cbbe]"}>
    <input
      type={type} value={value} onChange={onChange} required={required} disabled={disabled} placeholder={placeholder}
      className={`flex-1 min-w-0 h-8 text-xs focus:outline-none bg-transparent ${disabled ? 'cursor-not-allowed text-gray-500 font-bold' : ''} ${inputClass}`}
    />
  </FormRow>
);

// チェックボックス (単体)
const FormCheckbox = ({ label, checked, onChange, text }) => (
  <FormRow label={label}>
    <div className="px-3 h-8 flex items-center">
      <label className="flex items-center gap-1.5 cursor-pointer text-xs text-gray-700 font-semibold">
        <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="w-4 h-4 rounded border-[#b1cbbe] text-[#004d3d] focus:ring-[#004d3d] shrink-0" />
        <span className="shrink-0">{text}</span>
      </label>
    </div>
  </FormRow>
);

// ラジオボタングループ
const FormRadioGroup = ({ label, name, value, onChange, options, bgClass }) => (
  <FormRow label={label} bgClass={bgClass}>
    <div className="px-3 h-8 flex items-center gap-4 text-xs text-gray-700 font-semibold whitespace-nowrap overflow-x-auto min-w-0 flex-1">
      {options.map((opt, i) => (
        <label key={i} className="flex items-center gap-1.5 cursor-pointer shrink-0">
          <input type="radio" name={name} checked={value === opt.value} onChange={() => onChange(opt.value)} className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-500 accent-purple-600 cursor-pointer shrink-0" />
          <span className="shrink-0">{opt.label}</span>
        </label>
      ))}
    </div>
  </FormRow>
);

// タブボタン
const TabButton = ({ active, onClick, label }) => (
  <button
    type="button" onClick={onClick}
    className={`px-6 py-2 text-xs font-bold rounded-t-lg transition-all border-t border-x ${active ? 'bg-[#004d3d] text-white border-[#004d3d]' : 'bg-white text-[#004d3d] border-[#b1cbbe] hover:bg-gray-50'}`}
  >
    {label}
  </button>
);


// =====================================================================
// 6. アプリケーション・コンポーネント (Main)
// =====================================================================
export default function App() {
  // --- システム・認証系 ---
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [showLogoutMessage, setShowLogoutMessage] = useState(false);
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('password');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loginError, setLoginError] = useState('');
  const [showConfirmLogoutModal, setShowConfirmLogoutModal] = useState(false);

  // --- UI・ナビゲーション系 ---
  const [currentView, setCurrentView] = useState('dashboard');
  const [activeItemName, setActiveItemName] = useState('総合ダッシュボード');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const [customerTab, setCustomerTab] = useState('list');
  const [customerFormSubTab, setCustomerFormSubTab] = useState('basic');
  const [caseTab, setCaseTab] = useState('list');
  const [caseFormSubTab, setCaseFormSubTab] = useState('basic');
  const [billingTab, setBillingTab] = useState('invoice');
  const [systemTab, setSystemTab] = useState('masters');
  
  const [caseCustomerSearchQuery, setCaseCustomerSearchQuery] = useState('');
  const [isCaseCustomerSearchFocused, setIsCaseCustomerSearchFocused] = useState(false);
  const [caseIntroducerSearchQuery, setCaseIntroducerSearchQuery] = useState('');
  const [isCaseIntroducerSearchFocused, setIsCaseIntroducerSearchFocused] = useState(false);
  const [billingCaseSearchQuery, setBillingCaseSearchQuery] = useState('');
  const [isBillingCaseSearchFocused, setIsBillingCaseSearchFocused] = useState(false);

  const [expandedCategories, setExpandedCategories] = useState({ customer: true, case: false, billing: false, sales: false, system: false });
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // --- データベース・エンティティ系 ---
  const [customers, setCustomers] = useState(initialCustomers);
  const [cases, setCases] = useState(initialCases);
  const [invoices, setInvoices] = useState(initialInvoices);
  const [dashboardTasks, setDashboardTasks] = useState(initialDashboardTasks);
  const [searchQuery, setSearchQuery] = useState('');

  // --- 入力フォーム ステート ---
  const [cForm, setCForm] = useState(defaultCustomerForm);
  const [caseF, setCaseF] = useState(defaultCaseForm);
  const [invF, setInvF] = useState(defaultInvoiceForm);
  const [taskF, setTaskF] = useState(defaultTaskForm);
  const [currentCaseTasks, setCurrentCaseTasks] = useState([]);

  const [invDetails, setInvDetails] = useState([]);
  const [detailInput, setDetailInput] = useState({ type: 3, name: '', qty: 1, price: 0, tax: '10%', memo: '' });

  // --- 立替金 (立替表登録用) ステート ---
  const [expenseF, setExpenseF] = useState({
    case_id: '',
    case_no: '',
    branch_no: '1',
    case_name: '',
    applicant_short_name: '',
    customer_name: '',
    customer_id: '',
    reward_amount: 0,
    issue_date: new Date().toISOString().split('T')[0],
    billing_date: new Date().toISOString().split('T')[0],
    due_date: '',
    invoice_number: ''
  });

  const [taxableItems10, setTaxableItems10] = useState([
    { id: 1, name: '官公庁宛郵送切手代', qty: 5, price: 120, memo: '理由書発送用' },
    { id: 2, name: '各種証明書 請求手数料', qty: 2, price: 750, memo: '戸籍謄本等請求' }
  ]);

  const [taxFreeItems, setTaxFreeItems] = useState([
    { id: 1, name: '登録免許税・印紙代', qty: 1, price: 30000, memo: '申請用法定費用' },
    { id: 2, name: '職権住民票・戸籍 取得手数料', qty: 3, price: 450, memo: '自治体窓口実費' }
  ]);

  const [multiTaxItems, setMultiTaxItems] = useState([
    { id: 1, name: '出張旅費（特急券）', qty: 1, price: 8500, invoice_type: '適格', tax_rate: '10%', memo: '現地立会同行分' },
    { id: 2, name: '打合せ時お茶代', qty: 4, price: 150, invoice_type: '適格', tax_rate: '8%', memo: '来客対応実費' }
  ]);

  const [expenseCaseSearchQuery, setExpenseCaseSearchQuery] = useState('');
  const [isExpenseCaseSearchFocused, setIsExpenseCaseSearchFocused] = useState(false);

  // 売上・チャート用
  const [selectedPeriod, setSelectedPeriod] = useState('fullYear2025');
  const [customStartYear, setCustomStartYear] = useState(2026);
  const [customStartMonth, setCustomStartMonth] = useState(1);
  const [customEndYear, setCustomEndYear] = useState(2026);
  const [customEndMonth, setCustomEndMonth] = useState(6);

  // --- 共通ハンドラー ---
  const handleCChange = (field, value) => setCForm(prev => ({ ...prev, [field]: value }));
  const handleCaseChange = (field, value) => setCaseF((prev) => ({ ...prev, [field]: value }));
  const handleInvChange = (field, value) => setInvF(prev => ({ ...prev, [field]: value }));
  const handleTaskChange = (field, value) => setTaskF(prev => ({ ...prev, [field]: value }));
  const handleDetChange = (field, value) => setDetailInput(prev => ({ ...prev, [field]: value }));

  // --- 計算ロジック ---
  const calculations = useMemo(() => {
    let rewardExclusive = 0, expenseExclusive = 0, rewardTax = 0, expenseTax = 0;
    invDetails.forEach(d => {
      const lineAmt = Number(d.quantity) * Number(d.unit_price);
      if (d.detail_type === 3) { rewardExclusive += lineAmt; if (d.tax_type === '10%') rewardTax += Math.round(lineAmt * 0.1); else if (d.tax_type === '8%') rewardTax += Math.round(lineAmt * 0.08); }
      else if (d.detail_type === 1) { expenseExclusive += lineAmt; if (d.tax_type === '10%') expenseTax += Math.round(lineAmt * 0.1); }
      else if (d.detail_type === 2) { expenseExclusive += lineAmt; }
    });
    const reward_net_amount = rewardExclusive - Number(invF.reward_discount_amount);
    const reward_inclusive_amount = reward_net_amount + rewardTax;
    const expense_inclusive_amount = expenseExclusive + expenseTax;
    const total_amount = reward_inclusive_amount + expense_inclusive_amount;
    return { rewardExclusive, reward_net_amount, rewardTax, reward_inclusive_amount, expenseExclusive, expenseTax, expense_inclusive_amount, total_amount };
  }, [invDetails, invF.reward_discount_amount]);

  // --- 立替表 リアルタイム合計計算ロジック ---
  const expenseCalculations = useMemo(() => {
    // 1. 課税立替金(10%)
    const t10Excl = taxableItems10.reduce((acc, cur) => acc + (Number(cur.qty || 0) * Number(cur.price || 0)), 0);
    const t10Tax = Math.round(t10Excl * 0.1);
    const t10Incl = t10Excl + t10Tax;

    // 2. 非課税立替金
    const tFreeTotal = taxFreeItems.reduce((acc, cur) => acc + (Number(cur.qty || 0) * Number(cur.price || 0)), 0);

    // 3. 複数税率・インボイス対応課税立替金
    let tMultiExcl = 0;
    let tMulti10Tax = 0;
    let tMulti8Tax = 0;
    multiTaxItems.forEach(item => {
      const amt = Number(item.qty || 0) * Number(item.price || 0);
      tMultiExcl += amt;
      if (item.tax_rate === '10%') {
        tMulti10Tax += Math.round(amt * 0.1);
      } else if (item.tax_rate === '8%') {
        tMulti8Tax += Math.round(amt * 0.08);
      }
    });
    const tMultiTaxTotal = tMulti10Tax + tMulti8Tax;
    const tMultiIncl = tMultiExcl + tMultiTaxTotal;

    // 立替金総合計
    const totalExcl = t10Excl + tMultiExcl; // 課税分のみの税抜
    const totalTax10 = t10Tax + tMulti10Tax;
    const totalTax8 = tMulti8Tax;
    const totalTaxSum = totalTax10 + totalTax8;
    const expensesTotalIncl = t10Incl + tFreeTotal + tMultiIncl;

    // 報酬額（事件簿連動時の一時計算）
    const rewardBase = Number(expenseF.reward_amount || 0);
    const rewardTax = Math.round(rewardBase * 0.1);
    const rewardTotal = rewardBase + rewardTax;

    return {
      t10Excl, t10Tax, t10Incl,
      tFreeTotal,
      tMultiExcl, tMulti10Tax, tMulti8Tax, tMultiTaxTotal, tMultiIncl,
      totalExcl, totalTax10, totalTax8, totalTaxSum, expensesTotalIncl,
      rewardBase, rewardTax, rewardTotal
    };
  }, [taxableItems10, taxFreeItems, multiTaxItems, expenseF.reward_amount]);

  const addDays = (dateStr, days) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return '';
    date.setDate(date.getDate() + days);
    return date.toISOString().split('T')[0];
  };

  const searchResults = useMemo(() => {
    if (!globalSearchQuery.trim()) return { customers: [], cases: [] };
    const q = globalSearchQuery.toLowerCase();
    return {
      customers: customers.filter(c => (c.customer_name && c.customer_name.toLowerCase().includes(q)) || (c.kana && c.kana.toLowerCase().includes(q)) || (c.phone_number && c.phone_number.includes(q))),
      cases: cases.filter(c => (c.case_name && c.case_name.toLowerCase().includes(q)) || (c.case_no && c.case_no.toLowerCase().includes(q)) || (c.customer && c.customer.toLowerCase().includes(q)))
    };
  }, [globalSearchQuery, customers, cases]);

  // --- アクション・イベント ---
  const handleGlobalSearchClick = (type, item) => {
    if (type === 'customer') { loadCustomerToForm(item); handleMenuClick('customer', 'register', '顧客管理 > 顧客 登録・更新'); }
    else if (type === 'case') { loadCaseToForm(item); handleMenuClick('case', 'register', '受任業務管理 > 事件簿 登録・更新'); }
    setGlobalSearchQuery(''); setIsSearchFocused(false);
  };

  const showToast = (message) => { setToastMessage(message); setTimeout(() => setToastMessage(''), 3000); };
  const handleLogin = (e) => { e.preventDefault(); if (username === 'admin' && password === 'password') { setIsLoggedIn(true); setShowLogoutMessage(false); showToast('ログインに成功しました。'); } else setLoginError('ユーザー名またはパスワードが正しくありません。'); };
  const handleLogoutConfirm = () => { setIsLoggedIn(false); setShowConfirmLogoutModal(false); setShowLogoutMessage(true); setPassword(''); };
  const handleMenuClick = (view, tab, itemName) => { setCurrentView(view); setActiveItemName(itemName); if (view === 'customer' && tab) setCustomerTab(tab); if (view === 'case' && tab) setCaseTab(tab); if (view === 'billing' && tab) setBillingTab(tab); if (view === 'system' && tab) setSystemTab(tab); setSidebarOpen(false); };
  const toggleCategory = (view) => setExpandedCategories((prev) => ({ ...prev, [view]: !prev[view] }));

  // --- 顧客管理系 ---
  const resetCustomerForm = () => { setCForm(defaultCustomerForm); setCustomerFormSubTab('basic'); };
  const loadCustomerToForm = (cust) => { setCForm({ ...defaultCustomerForm, ...cust }); setCustomerTab('register'); setCustomerFormSubTab('basic'); setActiveItemName('顧客管理 > 顧客 登録・更新'); };
  const handleCustomerQuickSearch = () => {
    if (!cForm.customer_name) { showToast('検索するお客様名を入力してください。'); return; }
    const matched = customers.find(c => c.customer_name.includes(cForm.customer_name) || (c.kana && c.kana.includes(cForm.customer_name)));
    if (matched) { loadCustomerToForm(matched); showToast(`顧客データ「${matched.customer_name}」をロードしました。`); } else showToast('該当する顧客が見つかりませんでした。');
  };
  const handleSaveCustomer = (e) => {
    e.preventDefault();
    if (!cForm.customer_name) { showToast('お客様名は必須です。'); return; }
    const todayStr = new Date().toISOString().replace('T', ' ').substring(0, 19);
    if (cForm.customer_id) { setCustomers(customers.map(c => c.customer_id === cForm.customer_id ? { ...cForm, updated_at: todayStr } : c)); showToast(`お客様「${cForm.customer_name}」の情報を更新しました。`); }
    else { const newId = customers.length > 0 ? Math.max(...customers.map(c => Number(c.customer_id))) + 1 : 1; setCustomers([{ ...cForm, customer_id: newId, created_at: todayStr, updated_at: todayStr }, ...customers]); showToast(`新規顧客「${cForm.customer_name}」を登録しました。`); }
    setCForm(defaultCustomerForm); setCustomerTab('list');
  };

  // --- 事件簿系 ---
  const resetCaseForm = () => { setCaseF(defaultCaseForm); setCaseFormSubTab('basic'); setCaseCustomerSearchQuery(''); setCaseIntroducerSearchQuery(''); };
  const loadCaseToForm = (item) => { setCaseF({ ...defaultCaseForm, ...item }); setCaseTab('register'); setCaseFormSubTab('basic'); setCaseCustomerSearchQuery(''); setCaseIntroducerSearchQuery(''); setActiveItemName('受任業務管理 > 事件簿 登録・更新'); };
  const handleAutoFillFromCustomerForCase = (type, cId) => {
    const matched = customers.find(c => c.customer_id === Number(cId));
    if (!matched) return;
    if (type === 'client') {
      setCaseF((prev) => ({
        ...prev, customer_id: matched.customer_id, applicant_name: matched.customer_name, applicant_short_name: matched.customer_name.substring(0, 10),
        applicant_address_1: matched.address_prefecture + matched.address_city, applicant_address_2: matched.address_detail + ' ' + matched.building_name,
        applicant_email: matched.contact_email_1, applicant_prefecture: matched.address_prefecture, applicant_city: matched.address_city,
        applicant_address_detail: matched.address_detail, applicant_phone_number: matched.phone_number, applicant_contact_name: matched.representative_name || '',
        applicant_title: matched.representative_title || '', applicant_department: matched.billing_department || '', billing_name: matched.customer_name + ' 御中'
      }));
      showToast(`顧客情報「${matched.customer_name}」のデータをロードしました。`);
    } else if (type === 'referrer') { setCaseF((prev) => ({ ...prev, introducer_id: matched.customer_id, introducer_contact_name: matched.representative_name || matched.customer_name })); showToast(`紹介先に「${matched.customer_name}」を適用しました。`); }
  };
  const handleSaveCase = (e) => {
    e.preventDefault();
    if (!caseF.case_name) { showToast('事件名を入力してください。'); return; }
    const matchedCust = customers.find(c => c.customer_id === Number(caseF.customer_id));
    const clientName = matchedCust ? matchedCust.customer_name : '未指定';
    const timestampStr = new Date().toISOString().replace('T', ' ').substring(0, 19);
    if (caseF.case_id) { setCases(cases.map(c => c.case_id === caseF.case_id ? { ...caseF, customer: clientName, updated_at: timestampStr } : c)); showToast(`事件簿【ID: ${caseF.case_id}】を更新保存しました。`); }
    else {
      const nextId = cases.length > 0 ? Math.max(...cases.map(c => c.case_id)) + 1 : 1;
      const newCase = { ...caseF, case_id: nextId, case_no: caseF.case_no || `26-00${nextId}`, customer: clientName, acceptance_date: caseF.acceptance_date || new Date().toISOString().split('T')[0], created_at: timestampStr, updated_at: timestampStr, progress: '新規受付', tasks: [] };
      setCases([newCase, ...cases]); showToast(`受任事件【No. ${newCase.case_no}】を作成しました。`);
    }
    setCaseF(defaultCaseForm); setCaseTab('list');
  };

  // --- タスク系 ---
  const resetTaskForm = () => { setTaskF(defaultTaskForm); setCurrentCaseTasks([]); };
  const handleTaskTemplateChange = (taskName) => {
    handleTaskChange('task_name', taskName);
    const matchedTask = m_task.find(t => t.task_name === taskName);
    const targetCase = cases.find(c => c.case_id === Number(taskF.taskSelectedCaseId));
    if (matchedTask && targetCase && targetCase.acceptance_date) handleTaskChange('date_scheduled', addDays(targetCase.acceptance_date, matchedTask.standard_days));
  };
  const loadCaseForTask = (searchKey, branchNo) => {
    const targetCase = cases.find(c => 
      (c.case_no === searchKey && (!branchNo || c.branch_no === branchNo)) || 
      c.case_id === Number(searchKey) || 
      c.case_name.includes(searchKey)
    );
    if (targetCase) {
      handleTaskChange('taskSelectedCaseId', targetCase.case_id); 
      handleTaskChange('taskSearchNo', targetCase.case_no); 
      handleTaskChange('branchNo', targetCase.branch_no || '1');
      setCurrentCaseTasks(targetCase.tasks || []);
      const matchedTask = m_task.find(t => t.task_name === taskF.task_name);
      if (matchedTask && targetCase.acceptance_date) handleTaskChange('date_scheduled', addDays(targetCase.acceptance_date, matchedTask.standard_days));
      showToast(`事件No: ${targetCase.case_no} (枝: ${targetCase.branch_no || '1'}) をロードしました。`);
    } else showToast('該当する事件が見つかりません。');
  };
  const handleAddGridTask = () => {
    if (!taskF.taskSelectedCaseId) { showToast('事件を選択してください。'); return; }
    const newTaskRow = { task_id: Date.now(), task_name: taskF.task_name, note: taskF.note, date_scheduled: taskF.date_scheduled, date_rescheduled: taskF.date_rescheduled, date_executed: taskF.date_executed };
    const updatedTasks = [...currentCaseTasks, newTaskRow];
    setCurrentCaseTasks(updatedTasks); setCases(cases.map(c => c.case_id === Number(taskF.taskSelectedCaseId) ? { ...c, tasks: updatedTasks } : c));
    setTaskF({ ...taskF, note: '', date_scheduled: '', date_rescheduled: '', date_executed: '' }); showToast('タスクを追加しました。');
  };
  const handleRemoveGridTask = (id) => {
    const updatedTasks = currentCaseTasks.filter(t => t.task_id !== id);
    setCurrentCaseTasks(updatedTasks); setCases(cases.map(c => c.case_id === Number(taskF.taskSelectedCaseId) ? { ...c, tasks: updatedTasks } : c));
  };
  const handleSaveAllTaskGridData = () => {
    if (!taskF.taskSelectedCaseId) { showToast('事件が読み込まれていません。'); return; }
    setCases(cases.map(c => c.case_id === Number(taskF.taskSelectedCaseId) ? { ...c, tasks: currentCaseTasks, updated_at: new Date().toISOString() } : c));
    showToast(`事件のタスク日程を一括保存しました。`); resetTaskForm(); setCaseTab('list');
  };

  // --- 請求書系 ---
  const resetInvoiceForm = () => { setInvF(defaultInvoiceForm); setInvDetails([]); setBillingCaseSearchQuery(''); };
  const loadInvoiceToForm = (inv) => { setInvF({ ...defaultInvoiceForm, ...inv }); setInvDetails(inv.details || []); setBillingCaseSearchQuery(''); showToast(`請求No: ${inv.invoice_number} のフォームを展開しました。`); };
  const handleAutoLoadCaseForInvoice = (cId) => {
    const targetCase = cases.find(c => c.case_id === Number(cId));
    if (!targetCase) return;
    const customerObj = customers.find(cust => cust.customer_id === targetCase.customer_id);
    const todayStr = new Date().toISOString().split('T')[0];
    setInvF({
      ...invF, case_id: targetCase.case_id, invoice_number: targetCase.invoice_number || `INV-${targetCase.case_no}`, invoice_branch_no: targetCase.branch_no || '01',
      billing_to_name_1: targetCase.applicant_name || '', billing_to_name_2: targetCase.applicant_department || '総務宛', billing_to_name_3: `${targetCase.applicant_contact_name || ''} ${targetCase.applicant_title || ''}`,
      billing_postal_code: customerObj ? customerObj.postal_code || '100-0001' : '100-0001', billing_address_1: targetCase.applicant_address_1 || '', billing_address_2: targetCase.applicant_address_2 || '',
      issue_date: todayStr, billing_date: todayStr
    });
    setInvDetails([{ invoice_detail_id: Date.now(), detail_type: 3, item_name: `報酬: ${targetCase.case_name}`, quantity: 1, unit_price: targetCase.reward_amount, amount: targetCase.reward_amount, tax_amount: Math.round(targetCase.reward_amount * 0.1), invoice_flag: "適格", tax_type: "10%", is_tax_included: 0, memo: "基本報酬" }]);
    showToast(`事件「${targetCase.case_name}」より明細データを構築しました。`);
  };
  const handleAddInvoiceDetailLine = () => {
    if (!detailInput.name) { showToast('内訳内容を入力してください。'); return; }
    const rawAmt = Number(detailInput.qty) * Number(detailInput.price);
    let calcTax = 0;
    if (detailInput.type === 3 || detailInput.type === 1) { if (detailInput.tax === '10%') calcTax = Math.round(rawAmt * 0.1); else if (detailInput.tax === '8%') calcTax = Math.round(rawAmt * 0.08); }
    setInvDetails([...invDetails, { invoice_detail_id: Date.now(), detail_type: Number(detailInput.type), item_name: detailInput.name, quantity: detailInput.qty, unit_price: detailInput.price, amount: rawAmt, tax_amount: calcTax, invoice_flag: detailInput.type === 3 ? "適格" : "非適格", tax_type: detailInput.tax, is_tax_included: 0, memo: detailInput.memo }]);
    setDetailInput({ type: 3, name: '', qty: 1, price: 0, tax: '10%', memo: '' });
  };
  const handleRemoveInvoiceDetailLine = (detailId) => setInvDetails(invDetails.filter(d => d.invoice_detail_id !== detailId));
  const handleSaveInvoiceRecord = (e) => {
    e.preventDefault();
    if (!invF.case_id || !invF.invoice_number) { showToast('必須項目を入力してください。'); return; }
    const finalInvData = { ...invF, reward_exclusive_amount: calculations.rewardExclusive, reward_net_amount: calculations.reward_net_amount, reward_tax_amount: calculations.rewardTax, reward_inclusive_amount: calculations.reward_inclusive_amount, expense_exclusive_amount: calculations.expenseExclusive, expense_tax_amount: calculations.expenseTax, expense_inclusive_amount: calculations.expense_inclusive_amount, total_amount: calculations.total_amount, details: invDetails };
    if (invF.invoice_id) { setInvoices(invoices.map(i => i.invoice_id === invF.invoice_id ? finalInvData : i)); showToast(`請求データ【No. ${invF.invoice_number}】を更新しました。`); }
    else { const nextId = invoices.length > 0 ? Math.max(...invoices.map(i => Number(i.invoice_id))) + 1 : 1; setInvoices([{ ...finalInvData, invoice_id: nextId }, ...invoices]); showToast(`新規請求データ【No. ${invF.invoice_number}】を保存しました。`); }
    resetInvoiceForm();
  };

  // --- 立替金 読込 & 操作系 ---
  const handleLoadCaseForExpense = (searchKey, branchNo) => {
    const targetCase = cases.find(c => 
      (c.case_no === searchKey && (!branchNo || c.branch_no === branchNo)) || 
      c.case_id === Number(searchKey) || 
      c.case_name.includes(searchKey)
    );
    if (targetCase) {
      const customerObj = customers.find(cust => cust.customer_id === targetCase.customer_id);
      setExpenseF({
        ...expenseF,
        case_id: targetCase.case_id,
        case_no: targetCase.case_no,
        branch_no: targetCase.branch_no || '1',
        case_name: targetCase.case_name,
        applicant_short_name: targetCase.applicant_short_name || targetCase.applicant_name,
        customer_name: customerObj ? customerObj.customer_name : '未取得',
        customer_id: targetCase.customer_id,
        reward_amount: targetCase.reward_amount || 0,
        invoice_number: targetCase.invoice_number || `INV-${targetCase.case_no}`
      });
      showToast(`事件簿: ${targetCase.case_name} (枝: ${targetCase.branch_no || '1'}) を立替表へロードしました。`);
    } else {
      showToast('該当する事件簿情報が見つかりません。');
    }
  };

  const addGridTaxable10 = () => {
    setTaxableItems10([...taxableItems10, { id: Date.now(), name: '', qty: 1, price: 0, memo: '' }]);
  };
  const removeGridTaxable10 = (id) => {
    setTaxableItems10(taxableItems10.filter(item => item.id !== id));
  };
  const updateGridTaxable10 = (id, field, value) => {
    setTaxableItems10(taxableItems10.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const addGridTaxFree = () => {
    setTaxFreeItems([...taxFreeItems, { id: Date.now(), name: '', qty: 1, price: 0, memo: '' }]);
  };
  const removeGridTaxFree = (id) => {
    setTaxFreeItems(taxFreeItems.filter(item => item.id !== id));
  };
  const updateGridTaxFree = (id, field, value) => {
    setTaxFreeItems(taxFreeItems.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const addGridMultiTax = () => {
    setMultiTaxItems([...multiTaxItems, { id: Date.now(), name: '', qty: 1, price: 0, invoice_type: '適格', tax_rate: '10%', memo: '' }]);
  };
  const removeGridMultiTax = (id) => {
    setMultiTaxItems(multiTaxItems.filter(item => item.id !== id));
  };
  const updateGridMultiTax = (id, field, value) => {
    setMultiTaxItems(multiTaxItems.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const handleSaveExpensesForm = (e) => {
    e.preventDefault();
    if (!expenseF.case_id) {
      showToast('対象事件を選択、または検索読込してください。');
      return;
    }
    showToast(`立替表【事件No: ${expenseF.case_no} (枝: ${expenseF.branch_no || '1'})】を登録・保存しました。`);
  };

  // --- グラフ計算等 ---
  const activeChart = useMemo(() => {
    let filtered = []; let titleStr = ''; let isYoyApplicable = false;
    if (selectedPeriod === 'fullYear2025') { titleStr = '2025年通年実績'; filtered = monthlySalesDatabase.filter(d => d.year === 2025); }
    else if (selectedPeriod === 'lastMonth') { titleStr = '先月分（2026年4月 実績）'; filtered = monthlySalesDatabase.filter(d => d.year === 2026 && d.month === 4); isYoyApplicable = true; }
    else if (selectedPeriod === 'custom') {
      titleStr = `カスタム期間 (${customStartYear}/${customStartMonth} ～ ${customEndYear}/${customEndMonth})`;
      const startS = customStartYear * 12 + (customStartMonth - 1); const endS = customEndYear * 12 + (customEndMonth - 1);
      if (startS > endS) return { title: 'エラー', error: '日付の指定が不正です。', dataset: [] };
      filtered = monthlySalesDatabase.filter(d => { const ds = d.year * 12 + (d.month - 1); return ds >= startS && ds <= endS; });
      isYoyApplicable = filtered.some(d => d.year === 2026);
    }
    if (filtered.length === 0) return { title: titleStr, error: 'データなし', dataset: [] };
    const maxVal = Math.max(Math.max(...filtered.map(d => d.val)), 1);
    let curTotal = 0, prevTotal = 0;
    const dataset = filtered.map(d => {
      const labelStr = `${d.year % 100}年${d.month}月`; let yoy = null;
      if (isYoyApplicable && d.year === 2026) {
        const pd = monthlySalesDatabase.find(x => x.year === d.year - 1 && x.month === d.month);
        if (pd) { yoy = Number(((d.val / pd.val) * 100).toFixed(1)); curTotal += d.val; prevTotal += pd.val; }
      }
      return { label: labelStr, val: d.val, height: `${Math.round((d.val / maxVal) * 85) + 10}%`, yoy };
    });
    let totalYoy = (isYoyApplicable && prevTotal > 0) ? Number(((curTotal / prevTotal) * 100).toFixed(1)) : null;
    let maxIdx = 0, maxT = -1; filtered.forEach((d, i) => { if (d.val > maxT) { maxT = d.val; maxIdx = i; } });
    return { title: titleStr, highestIdx: maxIdx, dataset, totalYoy, isYoyApplicable };
  }, [selectedPeriod, customStartYear, customStartMonth, customEndYear, customEndMonth]);

  const selectedCaseForTaskObj = cases.find(c => c.case_id === Number(taskF.taskSelectedCaseId));

  // =====================================================================
  // 7. 各種View (Render Helpers) - 大規模JSXの分割
  // =====================================================================

  const renderDashboard = () => (
    <div className="animate-fade-in space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 border border-[#d5e2d8] shadow-sm flex items-center space-x-4">
          <div className="p-3 rounded-lg bg-emerald-50 text-[#244f4b]"><Briefcase size={22} /></div>
          <div><p className="text-xs text-gray-500 font-medium">現在受任中</p><h3 className="text-lg md:text-2xl font-bold text-gray-900 mt-0.5">{cases.length} 件</h3></div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-[#d5e2d8] shadow-sm flex items-center space-x-4">
          <div className="p-3 rounded-lg bg-yellow-50 text-yellow-600"><Clock size={22} /></div>
          <div><p className="text-xs text-gray-500 font-medium">未対応タスク</p><h3 className="text-lg md:text-2xl font-bold text-gray-900 mt-0.5">{dashboardTasks.filter(t => !t.completed).length} 件</h3></div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-[#d5e2d8] shadow-sm flex items-center space-x-4">
          <div className="p-3 rounded-lg bg-blue-50 text-blue-600"><DollarSign size={22} /></div>
          <div><p className="text-xs text-gray-500 font-medium">今月受注額</p><h3 className="text-lg md:text-2xl font-bold text-gray-900 mt-0.5">35 万円</h3></div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-[#d5e2d8] shadow-sm flex items-center space-x-4">
          <div className="p-3 rounded-lg bg-indigo-50 text-indigo-600"><Users size={22} /></div>
          <div><p className="text-xs text-gray-500 font-medium">顧客総数</p><h3 className="text-lg md:text-2xl font-bold text-gray-900 mt-0.5">{customers.length} 名</h3></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl p-5 border border-[#d5e2d8] shadow-sm">
            <h3 className="text-sm font-bold text-[#244f4b] mb-3">よく使う業務メニュー</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button onClick={() => handleMenuClick('customer', 'register', '顧客管理 > 顧客 登録・更新')} className="p-3 bg-[#e8f0eb] border border-[#cbd5cd] rounded-lg text-xs font-bold text-[#244f4b] hover:bg-[#cbd5cd] transition-all text-center flex flex-col items-center justify-center gap-1.5"><Users size={16} /><span>顧客 登録・更新</span></button>
              <button onClick={() => handleMenuClick('case', 'register', '受任業務管理 > 事件簿 登録・更新')} className="p-3 bg-[#e8f0eb] border border-[#cbd5cd] rounded-lg text-xs font-bold text-[#244f4b] hover:bg-[#cbd5cd] transition-all text-center flex flex-col items-center justify-center gap-1.5"><Briefcase size={16} /><span>事件簿 登録・更新</span></button>
              <button onClick={() => handleMenuClick('billing', 'invoice', '請求書・入金管理 > 請求書発行')} className="p-3 bg-[#e8f0eb] border border-[#cbd5cd] rounded-lg text-xs font-bold text-[#244f4b] hover:bg-[#cbd5cd] transition-all text-center flex flex-col items-center justify-center gap-1.5"><FileText size={16} /><span>請求書発行</span></button>
              <button onClick={() => handleMenuClick('sales', 'report', '業務管理 > 売上管理表')} className="p-3 bg-[#e8f0eb] border border-[#cbd5cd] rounded-lg text-xs font-bold text-[#244f4b] hover:bg-[#cbd5cd] transition-all text-center flex flex-col items-center justify-center gap-1.5"><BarChart3 size={16} /><span>売上管理表</span></button>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 border border-[#d5e2d8] shadow-sm animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div className="flex items-center space-x-3">
                <h3 className="text-sm font-bold text-[#244f4b] flex items-center gap-2"><BarChart3 size={16} /><span>売上推移 （{activeChart.title}）</span></h3>
                {activeChart.isYoyApplicable && activeChart.totalYoy !== null && (
                  <div className="flex items-center space-x-1 bg-emerald-50 border border-emerald-200 text-emerald-800 px-2.5 py-0.5 rounded-full text-[11px] font-bold shadow-sm">
                    {activeChart.totalYoy >= 100 ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}<span>昨対比: {activeChart.totalYoy}%</span>
                  </div>
                )}
              </div>
              <div className="flex bg-[#e8f0eb] p-1 rounded-lg border border-[#cbd5cd] overflow-x-auto whitespace-nowrap text-xs">
                {[{ key: 'fullYear2025', label: '昨年実績' }, { key: 'lastMonth', label: '先月分' }, { key: 'custom', label: '期間カスタム' }].map((p) => (
                  <button key={p.key} onClick={() => setSelectedPeriod(p.key)} className={`px-3 py-1 font-bold rounded-md ${selectedPeriod === p.key ? 'bg-[#244f4b] text-white' : 'text-[#244f4b]'}`}>{p.label}</button>
                ))}
              </div>
            </div>
            {selectedPeriod === 'custom' && (
              <div className="p-3 bg-[#f2f7f3] border border-[#cbd5cd] rounded-lg flex flex-wrap items-center gap-3 text-xs mb-4">
                <span className="font-bold text-gray-600">開始:</span>
                <select value={customStartYear} onChange={(e) => setCustomStartYear(Number(e.target.value))} className="border rounded"><option value={2025}>2025年</option><option value={2026}>2026年</option></select>
                <select value={customStartMonth} onChange={(e) => setCustomStartMonth(Number(e.target.value))} className="border rounded">{[...Array(12)].map((_, i) => <option key={i + 1} value={i + 1}>{i + 1}月</option>)}</select>
                <span className="font-bold text-gray-600">終了:</span>
                <select value={customEndYear} onChange={(e) => setCustomEndYear(Number(e.target.value))} className="border rounded"><option value={2025}>2025年</option><option value={2026}>2026年</option></select>
                <select value={customEndMonth} onChange={(e) => setCustomEndMonth(Number(e.target.value))} className="border rounded">{[...Array(12)].map((_, i) => <option key={i + 1} value={i + 1}>{i + 1}月</option>)}</select>
              </div>
            )}
            <div className="w-full h-48 md:h-64 flex items-end justify-between pt-6 px-2 border-b border-gray-200 overflow-x-auto gap-2">
              {activeChart.dataset && activeChart.dataset.map((item, idx) => (
                <div key={idx} className="flex flex-col items-center flex-1 min-w-[42px] max-w-[80px] group relative animate-fade-in">
                  <div className={`w-full rounded-t transition-all duration-300 ${idx === activeChart.highestIdx ? 'bg-[#244f4b]' : 'bg-[#cbd5cd]'}`} style={{ height: item.height }}></div>
                  <span className="text-[9px] font-bold text-gray-500 mt-1">{item.val}</span>
                  <span className="text-[9px] text-gray-500 font-semibold mt-1">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-5 border border-[#d5e2d8] shadow-sm flex flex-col h-full">
            <div className="flex items-center justify-between mb-4 pb-2 border-b">
              <h3 className="text-sm font-bold text-[#244f4b] flex items-center gap-1.5"><CheckCircle2 size={16} /><span>未対応タスク</span></h3>
            </div>
            <div className="space-y-3 max-h-[350px] overflow-y-auto">
              {dashboardTasks.map((task) => (
                <div key={task.id} className="p-3 rounded-lg border bg-[#f2f7f3] border-[#d5e2d8]">
                  <p className="text-xs font-semibold">{task.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCustomer = () => (
    <div className="bg-white rounded-xl border border-[#d5e2d8] shadow-sm overflow-hidden animate-fade-in">
      <div className="bg-gradient-to-r from-[#244f4b] to-[#2c615c] text-white p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3"><Users size={24} className="text-emerald-300" /><div><h2 className="text-xl font-bold">顧客管理</h2><p className="text-xs text-gray-300">顧客マスター確認、詳細登録、抹消手続きの一元化を行います。</p></div></div>
          {customerTab === 'list' && (
            <button onClick={() => { resetCustomerForm(); setCustomerTab('register'); }} className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2 px-4 rounded-lg flex items-center gap-1 shadow animate-fade-in"><Plus size={14} /><span>新規顧客の追加</span></button>
          )}
        </div>
        <div className="flex space-x-2 border-b border-white/20 -mb-6 mt-4">
          <button onClick={() => setCustomerTab('list')} className={`py-2 px-4 text-sm font-bold border-b-2 transition-all flex items-center space-x-2 ${customerTab === 'list' ? 'border-emerald-400 text-emerald-300 bg-white/10' : 'border-transparent hover:text-white text-white/80'}`}><ListFilter size={16} /><span>顧客一覧表</span></button>
          <button onClick={() => { if (!cForm.customer_id) resetCustomerForm(); setToastMessage(''); setCustomerTab('register'); }} className={`py-2 px-4 text-sm font-bold border-b-2 transition-all flex items-center space-x-2 ${customerTab === 'register' ? 'border-emerald-400 text-emerald-300 bg-white/10' : 'border-transparent hover:text-white text-white/80'}`}><UserPlus size={16} /><span>顧客 登録・更新</span></button>
        </div>
      </div>
      <div className="p-6 bg-[#f7faf8]">
        {customerTab === 'list' ? (
          <div className="space-y-4 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
              <h3 className="text-sm font-bold text-[#244f4b]">登録済 顧客マスター一覧</h3>
              <input type="text" placeholder="名前で検索..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-3 pr-4 py-2 text-xs border rounded-lg w-full sm:w-64 focus:outline-none focus:ring-1 focus:ring-[#244f4b] shadow-sm" />
            </div>
            <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
              <table className="w-full text-xs text-left min-w-[700px]">
                <thead><tr className="bg-[#e8f0eb] text-[#244f4b] font-bold border-b"><th className="p-3">顧客ID</th><th className="p-3">お客様名</th><th className="p-3">代表者・役職</th><th className="p-3">電話番号</th><th className="p-3 text-center">編集</th></tr></thead>
                <tbody className="divide-y divide-gray-100">
                  {customers.filter(c => c.customer_name.includes(searchQuery)).map((c, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="p-3 font-mono font-bold text-gray-500">C00{c.customer_id}</td>
                      <td className="p-3 font-bold text-gray-900">{c.customer_name}</td>
                      <td className="p-3">{c.representative_name} ({c.representative_title})</td>
                      <td className="p-3">{c.phone_number}</td>
                      <td className="p-3 text-center"><button onClick={() => loadCustomerToForm(c)} className="p-2 hover:bg-emerald-50 text-[#244f4b] rounded-full inline-flex transition-colors"><Edit size={16} /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto bg-[#e6eee9] rounded-xl border border-[#b1cbbe] p-6 shadow-md animate-fade-in text-[12px]">
            <h3 className="text-center text-lg font-bold text-[#004d3d] tracking-widest mb-4">顧客 登録・更新</h3>
            <div className="flex justify-center border-b border-[#b1cbbe] mb-6 gap-2">
              <TabButton active={customerFormSubTab === 'basic'} onClick={() => setCustomerFormSubTab('basic')} label="基本情報・住所" />
              <TabButton active={customerFormSubTab === 'contacts'} onClick={() => setCustomerFormSubTab('contacts')} label="担当者・その他情報" />
            </div>
            <form onSubmit={handleSaveCustomer} className="space-y-4">
              {customerFormSubTab === 'basic' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 animate-fade-in">
                  <div className="space-y-3">
                    <div className="flex gap-2 items-center">
                      <div className="flex-1">
                        <FormInput label="お客様名" value={cForm.customer_name} onChange={(e) => handleCChange('customer_name', e.target.value)} required />
                      </div>
                      <button type="button" onClick={handleCustomerQuickSearch} className="h-8 px-4 bg-[#cbd5cd] border border-[#b1cbbe] rounded hover:bg-gray-200 font-bold transition-colors">検索</button>
                    </div>
                    <FormInput label="お客様ID" value={cForm.customer_id ? `C00${cForm.customer_id}` : '自動採番'} disabled bgClass="bg-[#004d3d]" />
                    <FormInput label="代表者名" value={cForm.representative_name} onChange={(e) => handleCChange('representative_name', e.target.value)} />
                    <FormInput label="役職" value={cForm.representative_title} onChange={(e) => handleCChange('representative_title', e.target.value)} />
                    <FormInput label="請求先部署" value={cForm.billing_department} onChange={(e) => handleCChange('billing_department', e.target.value)} />
                    <FormInput label="請求先担当者名" value={cForm.billing_contact_name} onChange={(e) => handleCChange('billing_contact_name', e.target.value)} />
                    <FormCheckbox label="事件簿" checked={cForm.is_case_disabled === 1} onChange={(checked) => handleCChange('is_case_disabled', checked ? 1 : 0)} text="不可" />
                  </div>
                  <div className="space-y-3">
                    <FormInput label="郵便番号" value={cForm.postal_code} onChange={(e) => handleCChange('postal_code', e.target.value)} placeholder="100-0001" />
                    <FormInput label="住所 (都道府県)" value={cForm.address_prefecture} onChange={(e) => handleCChange('address_prefecture', e.target.value)} />
                    <FormInput label="住所 (市区町村)" value={cForm.address_city} onChange={(e) => handleCChange('address_city', e.target.value)} />
                    <FormInput label="住所" value={cForm.address_detail} onChange={(e) => handleCChange('address_detail', e.target.value)} />
                    <FormInput label="ビル名" value={cForm.building_name} onChange={(e) => handleCChange('building_name', e.target.value)} />
                    <FormInput label="電話番号" value={cForm.phone_number} onChange={(e) => handleCChange('phone_number', e.target.value)} />
                    <FormInput label="FAX" value={cForm.fax_number} onChange={(e) => handleCChange('fax_number', e.target.value)} />
                  </div>
                </div>
              )}
              {customerFormSubTab === 'contacts' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 animate-fade-in">
                  <div className="space-y-3">
                    <div>
                      <span className="text-gray-500 font-bold text-[11px] block mb-1">担当者1</span>
                      <div className="space-y-2.5">
                        <FormInput label="名前" value={cForm.contact_name_1} onChange={(e) => handleCChange('contact_name_1', e.target.value)} />
                        <FormInput label="役職" value={cForm.contact_title_1} onChange={(e) => handleCChange('contact_title_1', e.target.value)} />
                        <FormInput label="携帯電話" value={cForm.contact_mobile_1} onChange={(e) => handleCChange('contact_mobile_1', e.target.value)} />
                        <FormInput label="メール" type="email" value={cForm.contact_email_1} onChange={(e) => handleCChange('contact_email_1', e.target.value)} />
                      </div>
                    </div>

                    {/* 郵便物区分・停止日・送付方法を各1行ずつ独立させ、表示の余裕と統一感を確保 */}
                    <FormRadioGroup label="郵便物" name="mail_section" value={cForm.mail_section} onChange={(val) => handleCChange('mail_section', val)} options={[{label: "送る", value: 1}, {label: "送らない", value: 0}]} />
                    <FormInput label="停止日" type="date" value={cForm.mail_stop_date} onChange={(e) => handleCChange('mail_stop_date', e.target.value)} />
                    
                    <FormRow label="送付方法">
                      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-semibold text-gray-700 py-1.5 px-3 items-center w-full min-w-0">
                        <label className="flex items-center gap-1.5 cursor-pointer shrink-0">
                          <input type="checkbox" checked={cForm.send_methods_postal === 1} onChange={(e) => handleCChange('send_methods_postal', e.target.checked ? 1 : 0)} className="w-4 h-4 rounded text-[#004d3d] border-[#b1cbbe] shrink-0" />
                          <span className="shrink-0">郵便</span>
                        </label>
                        <label className="flex items-center gap-1.5 cursor-pointer shrink-0">
                          <input type="checkbox" checked={cForm.send_methods_email === 1} onChange={(e) => handleCChange('send_methods_email', e.target.checked ? 1 : 0)} className="w-4 h-4 rounded text-[#004d3d] border-[#b1cbbe] shrink-0" />
                          <span className="shrink-0">メール</span>
                        </label>
                        <label className="flex items-center gap-1.5 cursor-pointer shrink-0">
                          <input type="checkbox" checked={cForm.send_methods_line === 1} onChange={(e) => handleCChange('send_methods_line', e.target.checked ? 1 : 0)} className="w-4 h-4 rounded text-[#004d3d] border-[#b1cbbe] shrink-0" />
                          <span className="shrink-0">LINE</span>
                        </label>
                      </div>
                    </FormRow>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <span className="text-gray-500 font-bold text-[11px] block mb-1">担当者2</span>
                      <div className="space-y-2.5">
                        <FormInput label="名前" value={cForm.contact_name_2} onChange={(e) => handleCChange('contact_name_2', e.target.value)} />
                        <FormInput label="役職" value={cForm.contact_title_2} onChange={(e) => handleCChange('contact_title_2', e.target.value)} />
                        <FormInput label="携帯電話" value={cForm.contact_mobile_2} onChange={(e) => handleCChange('contact_mobile_2', e.target.value)} />
                        <FormInput label="メール" type="email" value={cForm.contact_email_2} onChange={(e) => handleCChange('contact_email_2', e.target.value)} />
                      </div>
                    </div>
                    <FormInput label="抹消日" type="date" value={cForm.deleted_at} onChange={(e) => handleCChange('deleted_at', e.target.value)} />
                    <FormInput label="抹消理由" value={cForm.deleted_reason} onChange={(e) => handleCChange('deleted_reason', e.target.value)} />
                    <FormInput label="登録日" value={cForm.created_at || '新規登録時に自動保存'} disabled />
                    <FormInput label="更新日" value={cForm.updated_at || '新規登録時に自動保存'} disabled />
                  </div>
                </div>
              )}
              <div className="flex items-center justify-between border-[#b1cbbe] pt-5 mt-6 border-t">
                <div className="flex gap-2">
                  <button type="button" onClick={() => setCustomerTab('list')} className="px-6 h-9 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold rounded shadow transition-colors">閉じる</button>
                  <button type="button" onClick={resetCustomerForm} className="px-6 h-9 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold rounded shadow transition-colors">クリア</button>
                </div>
                <button type="submit" className="px-8 h-9 bg-[#244f4b] text-white hover:bg-opacity-90 font-bold rounded shadow transition-transform active:scale-95">登録・更新</button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );

  const renderCase = () => (
    <div className="bg-white rounded-xl border border-[#d5e2d8] shadow-sm overflow-hidden animate-fade-in">
      <div className="bg-[#244f4b] text-white p-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold flex items-center gap-2"><Briefcase size={22} className="text-emerald-300" /> 受任業務管理</h2>
          {caseTab === 'list' && <button onClick={() => { resetCaseForm(); setCaseTab('register'); }} className="bg-emerald-600 text-white font-bold text-xs py-2 px-4 rounded-lg flex items-center gap-1 shadow hover:bg-emerald-500 transition-colors"><Plus size={14} /><span>新規事件の追加</span></button>}
        </div>
        <div className="flex space-x-2 border-b border-white/20 -mb-6 mt-4">
          {[{ tab: 'list', name: '事件一覧' }, { tab: 'register', name: '事件簿登録・更新' }, { tab: 'task', name: '事件簿タスク' }].map(t => (
            <button key={t.tab} onClick={() => setCaseTab(t.tab)} className={`py-2 px-4 text-sm font-bold border-b-2 transition-all ${caseTab === t.tab ? 'border-emerald-400 text-emerald-300 bg-white/10' : 'border-transparent text-white/80 hover:text-white'}`}>{t.name}</button>
          ))}
        </div>
      </div>
      <div className="p-6 bg-[#f7faf8]">
        {caseTab === 'list' ? (
          <div className="overflow-x-auto rounded-xl border bg-white shadow-sm animate-fade-in">
            <table className="w-full text-xs text-left min-w-[700px]">
              <thead><tr className="bg-[#e8f0eb] text-[#244f4b] font-bold border-b"><th className="p-3">事件ID/No (枝)</th><th className="p-3">事件名 / 顧客</th><th className="p-3">分類</th><th className="p-3 text-right">報酬額</th><th className="p-3 text-center">編集</th></tr></thead>
              <tbody>
                {cases.map((c, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition-colors border-b last:border-b-0">
                    <td className="p-3 font-mono font-bold text-gray-500">{c.case_id} <br /><span className="text-[10px] font-normal">{c.case_no} (枝: {c.branch_no || '1'})</span></td>
                    <td className="p-3"><strong>{c.case_name}</strong><div className="text-[10px] text-gray-400">顧客: {c.customer}</div></td>
                    <td className="p-3 text-gray-600">{m_category_medium.find(m => m.medium_category_id === c.medium_category_id)?.medium_category_name || ''}</td>
                    <td className="p-3 text-emerald-800 font-bold font-mono text-right">¥{c.reward_amount.toLocaleString()}</td>
                    <td className="p-3 text-center"><button onClick={() => loadCaseToForm(c)} className="p-2 hover:bg-emerald-50 text-[#244f4b] rounded-full transition-colors inline-flex"><Edit size={16} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : caseTab === 'register' ? (
          <div className="max-w-6xl mx-auto bg-[#e6eee9] rounded-xl border border-[#b1cbbe] p-6 shadow-md animate-fade-in text-[12px]">
            <h3 className="text-center text-lg font-bold text-[#004d3d] tracking-widest mb-4">事件簿 登録・更新</h3>
            <div className="flex justify-center border-b border-[#b1cbbe] mb-6 gap-2">
              <TabButton active={caseFormSubTab === 'basic'} onClick={() => setCaseFormSubTab('basic')} label="事件 基本情報" />
              <TabButton active={caseFormSubTab === 'applicant'} onClick={() => setCaseFormSubTab('applicant')} label="申請人情報・請求先設定" />
              <TabButton active={caseFormSubTab === 'progress'} onClick={() => setCaseFormSubTab('progress')} label="進捗日付・中止設定" />
            </div>
            <form onSubmit={handleSaveCase} className="space-y-4">
              {caseFormSubTab === 'basic' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 animate-fade-in col-span-2">
                  <div className="space-y-3">
                    <FormRow label="事件No / 枝">
                      <input type="text" value={caseF.case_no} onChange={(e) => handleCaseChange('case_no', e.target.value)} className="w-2/3 h-8 px-2 text-xs focus:outline-none font-mono font-bold" placeholder="yy-0000" />
                      <div className="w-px bg-gray-200 self-stretch"></div>
                      <input type="text" value={caseF.branch_no} onChange={(e) => handleCaseChange('branch_no', e.target.value)} className="w-1/3 h-8 px-2 text-xs focus:outline-none text-center font-mono" placeholder="枝No" />
                    </FormRow>
                    <FormInput label="事件名" value={caseF.case_name} onChange={(e) => handleCaseChange('case_name', e.target.value)} required />
                    
                    <FormRow label="依頼者ID">
                      <div className="flex-1 flex items-center relative min-w-0">
                        {caseF.customer_id ? (
                          <div className="flex-grow flex items-center justify-between px-2 h-8 bg-emerald-50">
                            <span className="text-xs font-bold text-emerald-900 truncate">{customers.find(c => c.customer_id === Number(caseF.customer_id))?.customer_name || '選択顧客'}</span>
                            <button type="button" onClick={() => { handleCaseChange('customer_id', ''); setCaseCustomerSearchQuery(''); }} className="text-gray-400 hover:text-red-500 font-bold px-1 text-xs shrink-0">✕ 変更</button>
                          </div>
                        ) : (
                          <div className="w-full relative">
                            <input type="text" value={caseCustomerSearchQuery} onChange={(e) => setCaseCustomerSearchQuery(e.target.value)} onFocus={() => setIsCaseCustomerSearchFocused(true)} onBlur={() => setTimeout(() => setIsCaseCustomerSearchFocused(false), 200)} placeholder="顧客名・フリガナを入力..." className="w-full h-8 px-2 text-xs focus:outline-none placeholder-gray-400 font-semibold" />
                            {isCaseCustomerSearchFocused && (
                              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#b1cbbe] rounded-md shadow-lg max-h-48 overflow-y-auto z-50 text-gray-800">
                                {customers.filter(c => c.customer_name.toLowerCase().includes(caseCustomerSearchQuery.toLowerCase()) || (c.kana && c.kana.toLowerCase().includes(caseCustomerSearchQuery.toLowerCase()))).map(c => (
                                  <div key={c.customer_id} onMouseDown={() => { handleCaseChange('customer_id', c.customer_id); handleAutoFillFromCustomerForCase('client', c.customer_id); setCaseCustomerSearchQuery(''); }} className="p-2 text-xs hover:bg-[#e8f0eb] cursor-pointer border-b border-gray-100 flex justify-between items-center"><span className="font-bold text-gray-800">{c.customer_name}</span><span className="text-[10px] text-gray-400">{c.kana || ''}</span></div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </FormRow>

                    <FormRow label="大・中分類">
                      <select value={caseF.large_category_id} onChange={(e) => { const lId = Number(e.target.value); handleCaseChange('large_category_id', lId); const matchedM = m_category_medium.find(m => m.large_category_id === lId); if (matchedM) handleCaseChange('medium_category_id', matchedM.medium_category_id); }} className="w-1/2 h-8 px-2 text-xs bg-white focus:outline-none border-r border-gray-200">{m_category_large.map(lc => <option key={lc.large_category_id} value={lc.large_category_id}>{lc.large_category_name}</option>)}</select>
                      <select value={caseF.medium_category_id} onChange={(e) => handleCaseChange('medium_category_id', Number(e.target.value))} className="w-1/2 h-8 px-2 text-xs bg-white focus:outline-none">{m_category_medium.filter(m => m.large_category_id === Number(caseF.large_category_id)).map(mc => <option key={mc.medium_category_id} value={mc.medium_category_id}>{mc.medium_category_name}</option>)}</select>
                    </FormRow>
                  </div>
                  <div className="space-y-3">
                    <FormRow label="担当・補助">
                      <select value={caseF.user_id} onChange={(e) => handleCaseChange('user_id', e.target.value)} className="w-1/2 h-8 px-2 text-xs bg-white focus:outline-none border-r border-gray-200"><option value="">担当者</option>{m_user.map(u => <option key={u.user_id} value={u.user_id}>{u.user_name}</option>)}</select>
                      <select value={caseF.assistant_user_id} onChange={(e) => handleCaseChange('assistant_user_id', e.target.value)} className="w-1/2 h-8 px-2 text-xs bg-white focus:outline-none"><option value="">補助担当</option>{m_user.map(u => <option key={u.user_id} value={u.user_id}>{u.user_name}</option>)}</select>
                    </FormRow>
                    <FormRow label="報酬額">
                      <input type="number" value={caseF.reward_amount} onChange={(e) => handleCaseChange('reward_amount', e.target.value)} className="flex-1 min-w-0 h-8 px-2 text-xs focus:outline-none font-mono text-emerald-800 font-bold" placeholder="金額を円単位で入力" />
                      <span className="h-8 flex items-center px-3 bg-gray-50 border-l border-gray-200 font-bold text-gray-500">円</span>
                    </FormRow>
                    
                    <FormRow label="紹介者・担当者">
                      <div className="w-1/2 h-8 relative border-r border-gray-200 flex items-center">
                        {caseF.introducer_id ? (
                          <div className="w-full flex items-center justify-between px-2 h-full bg-emerald-50/50"><span className="text-[11px] font-bold text-emerald-800 truncate">{customers.find(c => c.customer_id === Number(caseF.introducer_id))?.customer_name || '紹介元'}</span><button type="button" onClick={() => { handleCaseChange('introducer_id', ''); setCaseIntroducerSearchQuery(''); }} className="text-gray-400 hover:text-red-500 font-bold px-1 text-[10px]">✕</button></div>
                        ) : (
                          <div className="w-full relative">
                            <input type="text" value={caseIntroducerSearchQuery} onChange={(e) => setCaseIntroducerSearchQuery(e.target.value)} onFocus={() => setIsCaseIntroducerSearchFocused(true)} onBlur={() => setTimeout(() => setIsCaseIntroducerSearchFocused(false), 200)} placeholder="紹介元を検索..." className="w-full h-8 px-2 text-xs focus:outline-none placeholder-gray-400" />
                            {isCaseIntroducerSearchFocused && (
                              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#b1cbbe] rounded-md shadow-lg max-h-36 overflow-y-auto z-50 text-gray-800">
                                {customers.filter(c => c.customer_name.toLowerCase().includes(caseIntroducerSearchQuery.toLowerCase())).map(c => (
                                  <div key={c.customer_id} onMouseDown={() => { handleCaseChange('introducer_id', c.customer_id); handleAutoFillFromCustomerForCase('referrer', c.customer_id); setCaseIntroducerSearchQuery(''); }} className="p-1.5 text-[11px] hover:bg-[#e8f0eb] cursor-pointer border-b border-gray-100">{c.customer_name}</div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                      <input type="text" value={caseF.introducer_contact_name} onChange={(e) => handleCaseChange('introducer_contact_name', e.target.value)} className="w-1/2 h-8 px-2 text-xs focus:outline-none" placeholder="担当者氏名" />
                    </FormRow>
                    <FormRow label="その他(備考)">
                      <textarea value={caseF.other_memo} onChange={(e) => handleCaseChange('other_memo', e.target.value)} className="flex-1 min-w-0 h-14 p-2 text-xs focus:outline-none resize-none" placeholder="事件メモ等を入力してください" />
                    </FormRow>
                  </div>
                </div>
              )}
              {caseFormSubTab === 'applicant' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 animate-fade-in">
                  <div className="space-y-3">
                    <FormInput label="申請人名" value={caseF.applicant_name} onChange={(e) => handleCaseChange('applicant_name', e.target.value)} />
                    <FormInput label="申請人略名" value={caseF.applicant_short_name} onChange={(e) => handleCaseChange('applicant_short_name', e.target.value)} />
                    <FormRow label="役職 / 部署">
                      <input type="text" value={caseF.applicant_title} onChange={(e) => handleCaseChange('applicant_title', e.target.value)} className="w-1/2 h-8 px-2 text-xs focus:outline-none border-r border-gray-200" placeholder="役職名" />
                      <input type="text" value={caseF.applicant_department} onChange={(e) => handleCaseChange('applicant_department', e.target.value)} className="w-1/2 h-8 px-2 text-xs focus:outline-none" placeholder="部署名" />
                    </FormRow>
                    <FormInput label="担当者名" value={caseF.applicant_contact_name} onChange={(e) => handleCaseChange('applicant_contact_name', e.target.value)} />
                    <div className="flex flex-col sm:flex-row gap-3">
                      <div className="flex-1 min-w-0"><FormInput label="メール" type="email" value={caseF.applicant_email} onChange={(e) => handleCaseChange('applicant_email', e.target.value)} labelWidth="w-16" /></div>
                      <div className="flex-1 min-w-0"><FormInput label="電話番号" value={caseF.applicant_phone_number} onChange={(e) => handleCaseChange('applicant_phone_number', e.target.value)} labelWidth="w-16" /></div>
                    </div>
                    <FormInput label="請求書No." value={caseF.invoice_number} onChange={(e) => handleCaseChange('invoice_number', e.target.value)} placeholder="INV-yy-xxxx" inputClass="font-mono px-2" />
                  </div>
                  <div className="space-y-3">
                    <FormRow label="都道府県/市区町村">
                      <input type="text" value={caseF.applicant_prefecture} onChange={(e) => { handleCaseChange('applicant_prefecture', e.target.value); handleCaseChange('applicant_address_1', e.target.value + (caseF.applicant_city || '')); }} className="w-1/2 h-8 px-2 text-xs focus:outline-none border-r border-gray-200" placeholder="都道府県" />
                      <input type="text" value={caseF.applicant_city} onChange={(e) => { handleCaseChange('applicant_city', e.target.value); handleCaseChange('applicant_address_1', (caseF.applicant_prefecture || '') + e.target.value); }} className="w-1/2 h-8 px-2 text-xs focus:outline-none" placeholder="市区町村" />
                    </FormRow>
                    <FormInput label="住所(町名・ビル)" value={caseF.applicant_address_detail} onChange={(e) => { handleCaseChange('applicant_address_detail', e.target.value); handleCaseChange('applicant_address_2', e.target.value); }} placeholder="番地・建物名" />
                    <FormRadioGroup label="請求先区分" name="billing_target_type" value={Number(caseF.billing_target_type)} onChange={(val) => handleCaseChange('billing_target_type', val)} options={[{label: "依頼者", value: 1}, {label: "申請人", value: 2}, {label: "紹介者", value: 3}]} />
                    <FormRadioGroup label="請求先宛名" name="billing_name_format_type" value={Number(caseF.billing_name_format_type)} onChange={(val) => handleCaseChange('billing_name_format_type', val)} options={[{label: "会社名", value: 1}, {label: "会社・個人", value: 2}, {label: "個人名", value: 3}]} />
                  </div>
                </div>
              )}
              {caseFormSubTab === 'progress' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 animate-fade-in">
                  <div className="space-y-2.5">
                    <span className="text-gray-500 font-bold text-[11px] block mb-1">進捗マイルストーン日付</span>
                    <FormInput label="相談日" type="date" value={caseF.consultation_date} onChange={(e) => handleCaseChange('consultation_date', e.target.value)} />
                    <FormInput label="報酬額提示日" type="date" value={caseF.quote_presentation_date} onChange={(e) => handleCaseChange('quote_presentation_date', e.target.value)} />
                    <FormRow label="受任日 (必須) *" bgClass="bg-[#004d3d]" borderClass="border-emerald-400 bg-emerald-50/20">
                      <input type="date" value={caseF.acceptance_date} onChange={(e) => handleCaseChange('acceptance_date', e.target.value)} className="flex-1 min-w-0 h-8 px-2 text-xs focus:outline-none font-bold text-emerald-900 bg-transparent" required />
                    </FormRow>
                    <FormInput label="ファイル作成日" type="date" value={caseF.file_creation_date} onChange={(e) => handleCaseChange('file_creation_date', e.target.value)} />
                    <FormInput label="申請日" type="date" value={caseF.application_date} onChange={(e) => handleCaseChange('application_date', e.target.value)} />
                    <FormInput label="請求日" type="date" value={caseF.billing_date} onChange={(e) => handleCaseChange('billing_date', e.target.value)} />
                    <FormInput label="入金完了日" type="date" value={caseF.deposit_completion_date} onChange={(e) => handleCaseChange('deposit_completion_date', e.target.value)} />
                    <FormInput label="処分決定日" type="date" value={caseF.decision_date} onChange={(e) => handleCaseChange('decision_date', e.target.value)} />
                    <FormInput label="事件閉鎖日" type="date" value={caseF.case_close_date} onChange={(e) => handleCaseChange('case_close_date', e.target.value)} />
                  </div>
                  <div className="space-y-3">
                    <span className="text-gray-500 font-bold text-[11px] block mb-1">中止・取消設定</span>
                    <FormInput label="中止日" type="date" value={caseF.canceled_date} onChange={(e) => handleCaseChange('canceled_date', e.target.value)} bgClass="bg-red-800" disabled={false} />
                    <FormInput label="中止理由" value={caseF.canceled_reason} onChange={(e) => handleCaseChange('canceled_reason', e.target.value)} bgClass="bg-red-800" placeholder="中止・却下等の理由を記載" />
                    <span className="text-gray-500 font-bold text-[11px] block mb-1 pt-2">システムタイムスタンプ</span>
                    <FormInput label="登録日時" value={caseF.created_at || '新規登録時に自動記録'} disabled />
                    <FormInput label="更新日時" value={caseF.updated_at || '新規登録時に自動記録'} disabled />
                  </div>
                </div>
              )}
              <div className="flex items-center justify-between border-t border-[#b1cbbe] pt-5 mt-6 col-span-1 md:col-span-2">
                <div className="flex gap-2">
                  <button type="button" onClick={() => setCaseTab('list')} className="px-6 h-9 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold rounded shadow transition-colors">閉じる</button>
                  <button type="button" onClick={resetCaseForm} className="px-6 h-9 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold rounded shadow transition-colors">クリア</button>
                </div>
                <button type="submit" className="px-8 h-9 bg-[#244f4b] text-white hover:bg-opacity-90 font-bold rounded shadow transition-transform active:scale-95">登録・更新</button>
              </div>
            </form>
          </div>
        ) : (
          <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#cbd5cd] p-4 sm:p-6 shadow-sm animate-fade-in text-[13px]">
            <div className="p-4 bg-[#e8f0eb]/30 border border-[#cbd5cd] rounded-xl space-y-4 mb-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-grow flex flex-col sm:flex-row sm:items-center gap-2">
                  <div className="flex-grow">
                    <FormRow label="事件No / 枝" labelWidth="w-28" bgClass="bg-[#244f4b]" borderClass="border-[#aebfab]">
                      <input type="text" value={taskF.taskSearchNo} onChange={(e) => handleTaskChange('taskSearchNo', e.target.value)} className="w-2/3 h-8 px-2 text-xs focus:outline-none font-mono font-bold" placeholder="26-0001" />
                      <div className="w-px bg-gray-200 self-stretch"></div>
                      <input type="text" value={taskF.branchNo || ''} onChange={(e) => handleTaskChange('branchNo', e.target.value)} className="w-1/3 h-8 px-2 text-xs focus:outline-none text-center font-mono" placeholder="1" />
                    </FormRow>
                  </div>
                  <button type="button" onClick={() => loadCaseForTask(taskF.taskSearchNo, taskF.branchNo)} className="px-4 h-8 bg-[#cbd5cd] text-gray-800 font-bold border border-[#aebfab] rounded shadow-sm shrink-0 hover:bg-gray-200 transition-colors">読込</button>
                </div>
                <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-2">
                  <span className="text-gray-500 font-bold text-xs whitespace-nowrap shrink-0">事件選択:</span>
                  <select value={taskF.taskSelectedCaseId} onChange={(e) => { if (e.target.value) loadCaseForTask(e.target.value); }} className="w-full h-8 px-2 border border-[#aebfab] rounded bg-white font-bold text-xs focus:outline-none focus:ring-1 focus:ring-[#244f4b]">
                    <option value="">-- 一覧からロード --</option>
                    {cases.map(c => <option key={c.case_id} value={c.case_id}>{c.case_name} ({c.case_no} - {c.branch_no || '1'})</option>)}
                  </select>
                </div>
              </div>
              {selectedCaseForTaskObj && (
                <div className="pt-3 border-t border-[#cbd5cd]/50 text-xs space-y-1 animate-fade-in text-gray-700">
                  <p><strong>事件名:</strong> {selectedCaseForTaskObj.case_name}</p>
                  <p><strong>受任日:</strong> {selectedCaseForTaskObj.acceptance_date || '未設定'}</p>
                  <p><strong>申請人名:</strong> {selectedCaseForTaskObj.applicant_name}</p>
                </div>
              )}
            </div>

            <div className="border border-[#cbd5cd] rounded-xl bg-[#e8f0eb]/20 p-4 space-y-4 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">タスク項目選択 (標準期限付)</label>
                    <select value={taskF.task_name} onChange={(e) => handleTaskTemplateChange(e.target.value)} className="w-full h-8 px-2 border border-[#aebfab] rounded bg-white text-xs font-bold focus:outline-none focus:ring-1 focus:ring-[#244f4b]">
                      {m_task.map(item => <option key={item.task_id} value={item.task_name}>{item.task_name} (標準: {item.standard_days}日)</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">特記事項</label>
                    <textarea value={taskF.note} onChange={(e) => handleTaskChange('note', e.target.value)} className="w-full h-14 p-2 border border-[#aebfab] rounded text-xs resize-none focus:outline-none focus:ring-1 focus:ring-[#244f4b]" />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div><label className="block text-gray-500 font-bold mb-1">予定日</label><input type="date" value={taskF.date_scheduled} onChange={(e) => handleTaskChange('date_scheduled', e.target.value)} className="w-full h-8 border border-[#aebfab] rounded px-1 focus:outline-none focus:ring-1 focus:ring-[#244f4b]" /></div>
                    <div><label className="block text-gray-500 font-bold mb-1">変更予定</label><input type="date" value={taskF.date_rescheduled} onChange={(e) => handleTaskChange('date_rescheduled', e.target.value)} className="w-full h-8 border border-[#aebfab] rounded px-1 focus:outline-none focus:ring-1 focus:ring-[#244f4b]" /></div>
                    <div><label className="block text-gray-500 font-bold mb-1">実施日</label><input type="date" value={taskF.date_executed} onChange={(e) => handleTaskChange('date_executed', e.target.value)} className="w-full h-8 border border-[#aebfab] rounded px-1 focus:outline-none focus:ring-1 focus:ring-[#244f4b]" /></div>
                  </div>
                  <button type="button" onClick={handleAddGridTask} disabled={!taskF.taskSelectedCaseId} className={`w-full py-2.5 rounded font-bold text-xs shadow-sm mt-3 transition-colors ${taskF.taskSelectedCaseId ? 'bg-[#244f4b] text-white hover:bg-opacity-95' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>グリッド 行追加</button>
                </div>
              </div>
            </div>

            <div className="border border-[#cbd5cd] rounded-xl overflow-hidden bg-white mb-6 shadow-sm">
              <table className="w-full text-xs text-left min-w-[600px]">
                <thead><tr className="bg-gray-100 font-bold text-gray-600 border-b border-[#cbd5cd]"><th className="p-3">タスク</th><th className="p-3">特記</th><th className="p-3">予定日</th><th className="p-3">実施日</th><th className="p-3 text-center">削除</th></tr></thead>
                <tbody className="divide-y divide-gray-100">
                  {currentCaseTasks.length === 0 ? <tr><td colSpan={5} className="p-8 text-center text-gray-400 font-semibold bg-gray-50/30">タスクがありません</td></tr> : (
                    currentCaseTasks.map(t => (
                      <tr key={t.task_id} className="hover:bg-gray-50 transition-colors">
                        <td className="p-3 font-bold text-gray-800">{t.task_name}</td><td className="p-3 text-gray-600">{t.note}</td><td className="p-3 font-mono text-gray-600">{t.date_scheduled}</td><td className="p-3 text-emerald-800 font-bold font-mono">{t.date_executed ? `✓ ${t.date_executed}` : ''}</td>
                        <td className="p-3 text-center"><button type="button" onClick={() => handleRemoveGridTask(t.task_id)} className="text-red-500 hover:bg-red-50 p-1.5 rounded-full transition-colors"><Trash2 size={14} /></button></td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <div className="flex justify-between border-t border-[#cbd5cd] pt-5">
              <button type="button" onClick={() => setCaseTab('list')} className="px-6 py-2.5 bg-gray-100 rounded text-xs font-bold hover:bg-gray-200 transition-colors">戻る</button>
              <button type="button" onClick={handleSaveAllTaskGridData} disabled={!taskF.taskSelectedCaseId} className={`px-8 py-2.5 rounded text-xs font-bold shadow transition-all ${taskF.taskSelectedCaseId ? 'bg-[#244f4b] text-white hover:bg-opacity-95' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>全タスク一括保存</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderBilling = () => (
    <div className="bg-white rounded-xl border border-[#d5e2d8] shadow-sm overflow-hidden animate-fade-in">
      <div className="bg-[#244f4b] text-white p-6">
        <div className="flex items-center justify-between"><h2 className="text-xl font-bold flex items-center gap-2"><FileText size={22} className="text-emerald-300" /> 請求・入金管理 (インボイス対応)</h2></div>
        <div className="flex space-x-2 border-b border-white/20 -mb-6 mt-4">
          {[{ tab: 'invoice', name: '請求書作成・明細' }, { tab: 'expenses', name: '立替表 登録・更新' }, { tab: 'deposit', name: '入金消込' }].map((t) => (
            <button key={t.tab} onClick={() => setBillingTab(t.tab)} className={`py-2 px-4 text-sm font-bold border-b-2 transition-colors ${billingTab === t.tab ? 'border-emerald-400 text-emerald-300 bg-white/10' : 'border-transparent hover:text-white text-white/80'}`}>{t.name}</button>
          ))}
        </div>
      </div>
      <div className="p-6 bg-[#f7faf8]">
        
        {/* =========================================
            請求書作成・明細
           ========================================= */}
        {billingTab === 'invoice' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-[#cbd5cd] p-4 sm:p-6 shadow-sm animate-fade-in">
              <div className="text-[#244f4b] font-bold text-sm mb-4 border-b border-[#cbd5cd] pb-2 flex justify-between items-center">
                <span>📊 請求明細データベース連動シミュレーター</span>
                {invF.invoice_id && <span className="bg-amber-100 text-amber-800 text-[10px] px-2 py-0.5 rounded font-bold shadow-sm">編集モード</span>}
              </div>
              <form onSubmit={handleSaveInvoiceRecord} className="space-y-5 text-[13px]">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="relative">
                    <label className="block text-[11px] font-bold text-gray-500 mb-1">対象受任事件簿 <span className="text-red-500">*</span></label>
                    {invF.case_id ? (
                      <div className="flex items-center justify-between h-9 px-3 border border-emerald-300 rounded bg-emerald-50 text-xs"><span className="font-bold text-emerald-900 truncate">{(() => { const matchedCase = cases.find(c => c.case_id === Number(invF.case_id)); return matchedCase ? `${matchedCase.case_name} (${matchedCase.case_no} - ${matchedCase.branch_no || '1'})` : '選択事件'; })()}</span><button type="button" onClick={() => { handleInvChange('case_id', ''); setBillingCaseSearchQuery(''); }} className="text-emerald-700 hover:text-red-600 font-bold px-1 text-xs shrink-0">✕ 変更</button></div>
                    ) : (
                      <div className="w-full relative">
                        <input type="text" value={billingCaseSearchQuery} onChange={(e) => setBillingCaseSearchQuery(e.target.value)} onFocus={() => setIsBillingCaseSearchFocused(true)} onBlur={() => setTimeout(() => setIsBillingCaseSearchFocused(false), 200)} placeholder="事件名、事件Noを入力して検索..." className="w-full h-9 px-3 border border-[#aebfab] rounded bg-white text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#244f4b]" />
                        {isBillingCaseSearchFocused && (
                          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#cbd5cd] rounded-md shadow-lg max-h-48 overflow-y-auto z-50 text-gray-800 text-xs">
                            {cases.filter(c => c.case_name.toLowerCase().includes(billingCaseSearchQuery.toLowerCase()) || (c.case_no && c.case_no.toLowerCase().includes(billingCaseSearchQuery.toLowerCase()))).map(c => (
                              <div key={c.case_id} onMouseDown={() => { handleInvChange('case_id', c.case_id); handleAutoLoadCaseForInvoice(c.case_id); setBillingCaseSearchQuery(''); }} className="p-2 hover:bg-[#e8f0eb] cursor-pointer border-b border-gray-100 flex justify-between items-center"><div className="font-bold text-gray-800 truncate">{c.case_name}</div><div className="text-[10px] text-gray-400 shrink-0 ml-2">No: {c.case_no} - {c.branch_no || '1'}</div></div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  <div><label className="block text-[11px] font-bold text-gray-500 mb-1">請求書No. <span className="text-red-500">*</span></label><input type="text" value={invF.invoice_number} onChange={(e) => handleInvChange('invoice_number', e.target.value)} className="w-full h-9 px-3 border border-[#aebfab] rounded font-mono font-bold focus:outline-none focus:ring-1 focus:ring-[#244f4b]" required /></div>
                  <div><label className="block text-[11px] font-bold text-gray-500 mb-1">発行日</label><input type="date" value={invF.issue_date} onChange={(e) => handleInvChange('issue_date', e.target.value)} className="w-full h-9 px-3 border border-[#aebfab] rounded font-mono focus:outline-none focus:ring-1 focus:ring-[#244f4b]" /></div>
                </div>

                <div className="border border-emerald-200 rounded-xl p-4 bg-emerald-50/30 space-y-4">
                  <div className="font-bold text-[#244f4b] text-[11px] border-b pb-1.5 border-emerald-200">📄 請求明細内訳の動的追加</div>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <div><label className="block text-[10px] text-gray-500 font-bold mb-0.5">区分</label><select value={detailInput.type} onChange={(e) => handleDetChange('type', e.target.value)} className="w-full h-9 px-2 border border-emerald-200 rounded bg-white font-bold focus:outline-none focus:ring-1 focus:ring-[#244f4b]"><option value={3}>報酬等</option><option value={1}>課税実費</option><option value={2}>非課税実費</option></select></div>
                    <div className="sm:col-span-2"><label className="block text-[10px] text-gray-500 font-bold mb-0.5">内訳・細目内容</label><input type="text" value={detailInput.name} onChange={(e) => handleDetChange('name', e.target.value)} className="w-full h-9 px-3 border border-emerald-200 rounded font-bold text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#244f4b]" /></div>
                    <div><label className="block text-[10px] text-gray-500 font-bold mb-0.5">税率</label><select value={detailInput.tax} onChange={(e) => handleDetChange('tax', e.target.value)} className="w-full h-9 px-2 border border-emerald-200 rounded bg-white font-bold focus:outline-none focus:ring-1 focus:ring-[#244f4b]"><option value="10%">10%</option><option value="8%">8%</option><option value="免税">免税</option></select></div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <div><label className="block text-[10px] text-gray-500 font-bold mb-0.5">数量</label><input type="number" value={detailInput.qty} onChange={(e) => handleDetChange('qty', e.target.value)} className="w-full h-9 px-3 border border-emerald-200 rounded font-mono focus:outline-none focus:ring-1 focus:ring-[#244f4b]" /></div>
                    <div><label className="block text-[10px] text-gray-500 font-bold mb-0.5">単価 (円)</label><input type="number" value={detailInput.price} onChange={(e) => handleDetChange('price', e.target.value)} className="w-full h-9 px-3 border border-emerald-200 rounded font-mono focus:outline-none focus:ring-1 focus:ring-[#244f4b]" /></div>
                    <div className="sm:col-span-2 flex items-end"><button type="button" onClick={handleAddInvoiceDetailLine} className="w-full h-9 bg-[#244f4b] hover:bg-[#1a3d3a] text-white font-bold text-xs rounded shadow transition-all flex items-center justify-center gap-1"><Plus size={14} />明細行を追加</button></div>
                  </div>
                  {invDetails.length > 0 && (
                    <div className="overflow-x-auto rounded-lg border border-emerald-200 bg-white shadow-sm mt-3 animate-fade-in">
                      <table className="w-full text-left text-[11px] min-w-[600px]">
                        <thead><tr className="bg-emerald-50 text-[#244f4b] font-bold border-b border-emerald-100"><th className="p-2">区分</th><th className="p-2">内訳</th><th className="p-2 text-right">単価</th><th className="p-2 text-center">数量</th><th className="p-2 text-right">小計(税抜)</th><th className="p-2 text-right">税額</th><th className="p-2 text-center text-red-500">削除</th></tr></thead>
                        <tbody className="divide-y divide-emerald-50">
                          {invDetails.map((det, index) => (
                            <tr key={det.invoice_detail_id || index} className="hover:bg-emerald-50/50">
                              <td className="p-2 font-bold text-gray-500">{det.detail_type === 3 ? '報酬' : det.detail_type === 1 ? '課税実費' : '非課税'}</td><td className="p-2 font-bold text-gray-800">{det.item_name}</td><td className="p-2 text-right font-mono text-gray-600">¥{det.unit_price.toLocaleString()}</td><td className="p-2 text-center font-mono">{det.quantity}</td><td className="p-2 text-right font-mono font-bold text-gray-700">¥{det.amount.toLocaleString()}</td><td className="p-2 text-right font-mono text-gray-400">¥{det.tax_amount.toLocaleString()}</td>
                              <td className="p-2 text-center"><button type="button" onClick={() => handleRemoveInvoiceDetailLine(det.invoice_detail_id)} className="text-red-500 hover:bg-red-50 p-1.5 rounded-full transition-colors"><Trash2 size={13} /></button></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                <div className="bg-[#244f4b]/5 border border-[#cbd5cd] p-4 rounded-xl grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-bold text-gray-800 mt-4">
                  <div className="p-2.5 border border-[#aebfab] rounded bg-white shadow-sm flex flex-col justify-between"><span className="text-gray-400 mb-1">報酬計(税抜)</span><span className="font-mono text-sm text-right">¥{calculations.reward_net_amount.toLocaleString()}</span></div>
                  <div className="p-2.5 border border-[#aebfab] rounded bg-white shadow-sm flex flex-col justify-between"><span className="text-gray-400 mb-1">消費税(10%)</span><span className="font-mono text-sm text-right">¥{calculations.rewardTax.toLocaleString()}</span></div>
                  <div className="p-2.5 border border-[#aebfab] rounded bg-white shadow-sm flex flex-col justify-between"><span className="text-gray-400 mb-1">立替金合計</span><span className="font-mono text-sm text-right">¥{calculations.expense_inclusive_amount.toLocaleString()}</span></div>
                  <div className="p-2.5 border border-[#244f4b] rounded bg-[#244f4b] text-white shadow-sm flex flex-col justify-between"><span className="opacity-80 mb-1">総合請求額</span><span className="font-mono text-base tracking-wider text-right">¥{calculations.total_amount.toLocaleString()}</span></div>
                </div>

                <div className="flex items-center justify-between border-t border-[#cbd5cd] pt-5 mt-5">
                  <div className="flex items-center space-x-2"><span className="font-bold text-xs text-[#244f4b]">ステータス:</span><select value={invF.status} onChange={(e) => handleInvChange('status', e.target.value)} className="h-9 px-3 border border-[#aebfab] rounded bg-white font-bold text-xs focus:outline-none focus:ring-1 focus:ring-[#244f4b]"><option value="未入金">未入金</option><option value="一部入金">一部入金</option><option value="入金済">入金済</option></select></div>
                  <div className="flex gap-2">
                    {invF.invoice_id && <button type="button" onClick={resetInvoiceForm} className="px-5 py-2.5 bg-gray-100 rounded-lg text-xs font-bold hover:bg-gray-200 transition-colors">クリア</button>}
                    <button type="submit" className="px-8 py-2.5 bg-[#244f4b] text-white rounded-lg font-bold text-xs shadow-md hover:bg-opacity-95 transition-all flex items-center gap-1"><Check size={14} /><span>保存</span></button>
                  </div>
                </div>
              </form>
            </div>

            <div className="bg-white rounded-xl border border-[#cbd5cd] p-5 shadow-sm text-xs animate-fade-in">
              <h3 className="text-[#244f4b] font-bold text-sm mb-4">発行・起票済 請求マスタ一覧</h3>
              <div className="overflow-x-auto rounded-lg border border-[#cbd5cd]">
                <table className="w-full text-xs text-left min-w-[800px]">
                  <thead><tr className="bg-[#e8f0eb] text-[#244f4b] font-bold border-b border-[#cbd5cd]"><th className="p-3">ID</th><th className="p-3">請求No</th><th className="p-3">宛名</th><th className="p-3 text-right">総額</th><th className="p-3 text-center">状態</th><th className="p-3 text-center">編集</th></tr></thead>
                  <tbody className="divide-y divide-gray-100">
                    {invoices.map((inv) => (
                      <tr key={inv.invoice_id} className="hover:bg-gray-50 transition-colors">
                        <td className="p-3 font-mono font-bold text-gray-500">{inv.invoice_id}</td><td className="p-3 font-mono font-bold text-gray-800">{inv.invoice_number}</td><td className="p-3 font-bold">{inv.billing_to_name_1}</td><td className="p-3 font-bold text-emerald-800 font-mono text-sm text-right">¥{(inv.total_amount || 0).toLocaleString()}</td>
                        <td className="p-3 text-center"><span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold shadow-sm ${inv.status === '入金済' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-amber-100 text-amber-800 border-amber-200'}`}>{inv.status}</span></td>
                        <td className="p-3 text-center"><button type="button" onClick={() => loadInvoiceToForm(inv)} className="p-2 hover:bg-emerald-50 text-[#244f4b] rounded-full inline-flex transition-colors"><Edit size={14} /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* =========================================
            B. 立替表 登録・更新 (動画に基づく完全再現UI)
           ========================================= */}
        {billingTab === 'expenses' && (
          <div className="space-y-6 animate-fade-in text-[12px]">
            <form onSubmit={handleSaveExpensesForm} className="bg-[#e6eee9] rounded-xl border border-[#b1cbbe] p-5 shadow-md">
              <h3 className="text-center text-lg font-bold text-[#004d3d] tracking-widest mb-4">立替表 登録・更新</h3>
              
              {/* 検索・連動基本エリア - 事件No / 枝 統合フォーム */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#f4f7f5] border border-[#b1cbbe] rounded-xl p-4 mb-6">
                <div className="space-y-2.5">
                  <div className="flex gap-2">
                    <div className="flex-grow">
                      <FormRow label="事件No / 枝" labelWidth="w-24">
                        <input type="text" value={expenseF.case_no} onChange={(e) => setExpenseF({ ...expenseF, case_no: e.target.value })} className="w-2/3 h-8 px-2 text-xs focus:outline-none font-mono font-bold" placeholder="26-0001" />
                        <div className="w-px bg-gray-200 self-stretch"></div>
                        <input type="text" value={expenseF.branch_no} onChange={(e) => setExpenseF({ ...expenseF, branch_no: e.target.value })} className="w-1/3 h-8 px-2 text-xs focus:outline-none text-center font-mono" placeholder="1" />
                      </FormRow>
                    </div>
                    <button type="button" onClick={() => handleLoadCaseForExpense(expenseF.case_no, expenseF.branch_no)} className="h-8 px-4 bg-[#004d3d] hover:bg-opacity-90 text-white font-bold rounded shadow transition-all shrink-0">表示</button>
                  </div>
                  <div className="flex gap-2 relative">
                    <div className="flex-grow">
                      <FormInput label="事件簿検索" value={expenseCaseSearchQuery} onChange={(e) => setExpenseCaseSearchQuery(e.target.value)} onFocus={() => setIsExpenseCaseSearchFocused(true)} onBlur={() => setTimeout(() => setIsExpenseCaseSearchFocused(false), 200)} placeholder="事件名を入力して選択..." labelWidth="w-24" />
                      {isExpenseCaseSearchFocused && (
                        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#b1cbbe] rounded-md shadow-lg max-h-48 overflow-y-auto z-50 text-gray-800 text-xs">
                          {cases.filter(c => c.case_name.toLowerCase().includes(expenseCaseSearchQuery.toLowerCase()) || c.case_no.includes(expenseCaseSearchQuery)).map(c => (
                            <div key={c.case_id} onMouseDown={() => { handleLoadCaseForExpense(c.case_id); setExpenseCaseSearchQuery(''); }} className="p-2 hover:bg-[#e8f0eb] cursor-pointer border-b border-gray-100 flex justify-between items-center font-bold">
                              <span>{c.case_name}</span>
                              <span className="text-[10px] text-gray-400 font-mono">No: {c.case_no} - {c.branch_no || '1'}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <FormInput label="依頼者名" value={expenseF.customer_name} disabled labelWidth="w-24" />
                </div>

                <div className="space-y-2.5">
                  <FormInput label="事件名" value={expenseF.case_name} disabled labelWidth="w-24" />
                  <FormInput label="申請人略名" value={expenseF.applicant_short_name} disabled labelWidth="w-24" />
                  <FormInput label="依頼者ID" value={expenseF.customer_id ? `C00${expenseF.customer_id}` : ''} disabled labelWidth="w-24" />
                </div>
              </div>

              {/* 1. 課税立替金 (10%) */}
              <div className="space-y-3 mb-6 bg-white rounded-xl border border-[#b1cbbe] p-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#cbd5cd] pb-2 mb-3">
                  <h4 className="font-bold text-[#004d3d] text-sm flex items-center gap-1.5">⚖ 課税立替金 (消費税10%適用)</h4>
                  <div className="flex gap-4 mt-2 sm:mt-0">
                    <span className="text-gray-500">税込計: <strong className="font-mono text-emerald-800">¥{expenseCalculations.t10Incl.toLocaleString()}</strong></span>
                    <span className="text-gray-500">税抜計: <strong className="font-mono text-emerald-800">¥{expenseCalculations.t10Excl.toLocaleString()}</strong></span>
                    <span className="text-gray-500">消費税10%: <strong className="font-mono text-emerald-800">¥{expenseCalculations.t10Tax.toLocaleString()}</strong></span>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse min-w-[700px]">
                    <thead>
                      <tr className="bg-emerald-50 text-[#004d3d] font-bold border-b border-[#b1cbbe]">
                        <th className="p-2 w-2/5">内訳・用途</th>
                        <th className="p-2 w-16 text-center">数量</th>
                        <th className="p-2 w-28 text-right">単価(税抜)</th>
                        <th className="p-2 w-28 text-right">小計(税抜)</th>
                        <th className="p-2 w-28 text-right">消費税</th>
                        <th className="p-2">備考</th>
                        <th className="p-2 w-12 text-center text-red-500">削除</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                      {taxableItems10.map((item, idx) => {
                        const total = Number(item.qty || 0) * Number(item.price || 0);
                        const tax = Math.round(total * 0.1);
                        return (
                          <tr key={item.id} className="hover:bg-emerald-50/20">
                            <td className="p-1"><input type="text" value={item.name} onChange={(e) => updateGridTaxable10(item.id, 'name', e.target.value)} className="w-full h-8 px-2 border border-gray-200 rounded text-xs focus:outline-none focus:border-[#004d3d]" placeholder="例: 印紙、切手、交通実費" /></td>
                            <td className="p-1 text-center"><input type="number" value={item.qty} onChange={(e) => updateGridTaxable10(item.id, 'qty', e.target.value)} className="w-full h-8 border border-gray-200 rounded text-xs font-mono text-center focus:outline-none" /></td>
                            <td className="p-1"><input type="number" value={item.price} onChange={(e) => updateGridTaxable10(item.id, 'price', e.target.value)} className="w-full h-8 border border-gray-200 rounded text-xs font-mono text-right pr-2 focus:outline-none" /></td>
                            <td className="p-1 text-right font-mono font-bold text-emerald-950 pr-3">¥{total.toLocaleString()}</td>
                            <td className="p-1 text-right font-mono text-gray-400 pr-3">¥{tax.toLocaleString()}</td>
                            <td className="p-1"><input type="text" value={item.memo} onChange={(e) => updateGridTaxable10(item.id, 'memo', e.target.value)} className="w-full h-8 px-2 border border-gray-200 rounded text-xs focus:outline-none" /></td>
                            <td className="p-1 text-center"><button type="button" onClick={() => removeGridTaxable10(item.id)} className="text-red-500 hover:bg-red-50 p-1.5 rounded-full transition-colors"><Trash2 size={14} /></button></td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <button type="button" onClick={addGridTaxable10} className="w-full h-8 border border-dashed border-emerald-300 hover:bg-emerald-50/50 rounded flex items-center justify-center gap-1 text-[#004d3d] font-bold text-xs transition-colors"><Plus size={14}/>課税立替行を追加</button>
              </div>

              {/* 2. 非課税立替金 */}
              <div className="space-y-3 mb-6 bg-white rounded-xl border border-[#b1cbbe] p-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#cbd5cd] pb-2 mb-3">
                  <h4 className="font-bold text-[#004d3d] text-sm flex items-center gap-1.5">🛡 非課税立替金 (印紙代・法定手数料など)</h4>
                  <div className="flex gap-4 mt-2 sm:mt-0">
                    <span className="text-gray-500">合計: <strong className="font-mono text-emerald-800">¥{expenseCalculations.tFreeTotal.toLocaleString()}</strong></span>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse min-w-[700px]">
                    <thead>
                      <tr className="bg-emerald-50 text-[#004d3d] font-bold border-b border-[#b1cbbe]">
                        <th className="p-2 w-2/5">内訳・用途</th>
                        <th className="p-2 w-16 text-center">数量</th>
                        <th className="p-2 w-28 text-right">単価</th>
                        <th className="p-2 w-28 text-right">計</th>
                        <th className="p-2">備考</th>
                        <th className="p-2 w-12 text-center text-red-500">削除</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                      {taxFreeItems.map((item) => {
                        const total = Number(item.qty || 0) * Number(item.price || 0);
                        return (
                          <tr key={item.id} className="hover:bg-emerald-50/20">
                            <td className="p-1"><input type="text" value={item.name} onChange={(e) => updateGridTaxFree(item.id, 'name', e.target.value)} className="w-full h-8 px-2 border border-gray-200 rounded text-xs focus:outline-none focus:border-[#004d3d]" placeholder="例: 行政手数料、登録登録印紙代" /></td>
                            <td className="p-1 text-center"><input type="number" value={item.qty} onChange={(e) => updateGridTaxFree(item.id, 'qty', e.target.value)} className="w-full h-8 border border-gray-200 rounded text-xs font-mono text-center focus:outline-none" /></td>
                            <td className="p-1"><input type="number" value={item.price} onChange={(e) => updateGridTaxFree(item.id, 'price', e.target.value)} className="w-full h-8 border border-gray-200 rounded text-xs font-mono text-right pr-2 focus:outline-none" /></td>
                            <td className="p-1 text-right font-mono font-bold text-emerald-950 pr-3">¥{total.toLocaleString()}</td>
                            <td className="p-1"><input type="text" value={item.memo} onChange={(e) => updateGridTaxFree(item.id, 'memo', e.target.value)} className="w-full h-8 px-2 border border-gray-200 rounded text-xs focus:outline-none" /></td>
                            <td className="p-1 text-center"><button type="button" onClick={() => removeGridTaxFree(item.id)} className="text-red-500 hover:bg-red-50 p-1.5 rounded-full transition-colors"><Trash2 size={14} /></button></td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <button type="button" onClick={addGridTaxFree} className="w-full h-8 border border-dashed border-emerald-300 hover:bg-emerald-50/50 rounded flex items-center justify-center gap-1 text-[#004d3d] font-bold text-xs transition-colors"><Plus size={14}/>非課税行を追加</button>
              </div>

              {/* 3. 複数税率・インボイス対応課税立替金 */}
              <div className="space-y-3 mb-6 bg-white rounded-xl border border-[#b1cbbe] p-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#cbd5cd] pb-2 mb-3">
                  <h4 className="font-bold text-[#004d3d] text-sm flex items-center gap-1.5">⚡ 複数税率・インボイス対応 課税立替金</h4>
                  <div className="flex gap-4 mt-2 sm:mt-0">
                    <span className="text-gray-500">税込計: <strong className="font-mono text-emerald-800">¥{expenseCalculations.tMultiIncl.toLocaleString()}</strong></span>
                    <span className="text-gray-500">税抜計: <strong className="font-mono text-emerald-800">¥{expenseCalculations.tMultiExcl.toLocaleString()}</strong></span>
                    <span className="text-gray-500">内消費税: <strong className="font-mono text-emerald-800">¥{expenseCalculations.tMultiTaxTotal.toLocaleString()}</strong></span>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse min-w-[850px]">
                    <thead>
                      <tr className="bg-emerald-50 text-[#004d3d] font-bold border-b border-[#b1cbbe]">
                        <th className="p-2 w-1/3">内訳・用途</th>
                        <th className="p-2 w-14 text-center">数量</th>
                        <th className="p-2 w-24 text-right">単価</th>
                        <th className="p-2 w-24 text-right">計(税抜)</th>
                        <th className="p-2 w-24 text-center">インボイス</th>
                        <th className="p-2 w-20 text-center">税</th>
                        <th className="p-2 w-24 text-right">内消費税</th>
                        <th className="p-2">備考</th>
                        <th className="p-2 w-12 text-center text-red-500">削除</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                      {multiTaxItems.map((item) => {
                        const total = Number(item.qty || 0) * Number(item.price || 0);
                        let calcTax = 0;
                        if (item.tax_rate === '10%') calcTax = Math.round(total * 0.1);
                        else if (item.tax_rate === '8%') calcTax = Math.round(total * 0.08);
                        return (
                          <tr key={item.id} className="hover:bg-emerald-50/20">
                            <td className="p-1"><input type="text" value={item.name} onChange={(e) => updateGridMultiTax(item.id, 'name', e.target.value)} className="w-full h-8 px-2 border border-gray-200 rounded text-xs focus:outline-none" placeholder="例: 出張旅費交通機関代、消耗品調達等" /></td>
                            <td className="p-1 text-center"><input type="number" value={item.qty} onChange={(e) => updateGridMultiTax(item.id, 'qty', e.target.value)} className="w-full h-8 border border-gray-200 rounded text-xs font-mono text-center focus:outline-none" /></td>
                            <td className="p-1"><input type="number" value={item.price} onChange={(e) => updateGridMultiTax(item.id, 'price', e.target.value)} className="w-full h-8 border border-gray-200 rounded text-xs font-mono text-right pr-2 focus:outline-none" /></td>
                            <td className="p-1 text-right font-mono font-bold text-emerald-950 pr-3">¥{total.toLocaleString()}</td>
                            <td className="p-1 text-center">
                              <select value={item.invoice_type} onChange={(e) => updateGridMultiTax(item.id, 'invoice_type', e.target.value)} className="h-8 border border-gray-200 rounded text-xs font-bold text-center bg-white">
                                <option value="適格">適格</option>
                                <option value="非適格">非適格</option>
                              </select>
                            </td>
                            <td className="p-1 text-center">
                              <select value={item.tax_rate} onChange={(e) => updateGridMultiTax(item.id, 'tax_rate', e.target.value)} className="h-8 border border-gray-200 rounded text-xs font-bold text-center bg-white">
                                <option value="10%">10%</option>
                                <option value="8%">8%</option>
                                <option value="非課税">非課税</option>
                              </select>
                            </td>
                            <td className="p-1 text-right font-mono text-gray-500 pr-3">¥{calcTax.toLocaleString()}</td>
                            <td className="p-1"><input type="text" value={item.memo} onChange={(e) => updateGridMultiTax(item.id, 'memo', e.target.value)} className="w-full h-8 px-2 border border-gray-200 rounded text-xs focus:outline-none" /></td>
                            <td className="p-1 text-center"><button type="button" onClick={() => removeGridMultiTax(item.id)} className="text-red-500 hover:bg-red-50 p-1.5 rounded-full transition-colors"><Trash2 size={14} /></button></td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <button type="button" onClick={addGridMultiTax} className="w-full h-8 border border-dashed border-emerald-300 hover:bg-emerald-50/50 rounded flex items-center justify-center gap-1 text-[#004d3d] font-bold text-xs transition-colors"><Plus size={14}/>複数税率・インボイス対応行を追加</button>
              </div>

              {/* 集計要約 & 各種決済予定日付 */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-[#f4f7f5] border border-[#b1cbbe] rounded-xl p-5 mb-5 text-gray-700">
                {/* 報酬額 サマリー */}
                <div className="space-y-2">
                  <h4 className="font-bold text-[#004d3d] border-b border-[#b1cbbe] pb-1.5 flex items-center gap-1.5">⚖ 報酬額集計</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs font-bold">
                    <span className="text-gray-400">計(税抜):</span>
                    <span className="font-mono text-right text-[#004d3d]">¥{expenseCalculations.rewardBase.toLocaleString()}</span>
                    <span className="text-gray-400">消費税10%:</span>
                    <span className="font-mono text-right text-[#004d3d]">¥{expenseCalculations.rewardTax.toLocaleString()}</span>
                    <div className="col-span-2 border-t border-[#b1cbbe] my-1"></div>
                    <span className="text-[#004d3d] text-sm">税込合計:</span>
                    <span className="font-mono text-right text-[#004d3d] text-sm">¥{expenseCalculations.rewardTotal.toLocaleString()}</span>
                  </div>
                </div>

                {/* 立替金 サマリー */}
                <div className="space-y-2">
                  <h4 className="font-bold text-[#004d3d] border-b border-[#b1cbbe] pb-1.5 flex items-center gap-1.5">🛡 立替金集計</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs font-bold">
                    <span className="text-gray-400">税抜合計:</span>
                    <span className="font-mono text-right text-[#004d3d]">¥{expenseCalculations.totalExcl.toLocaleString()}</span>
                    <span className="text-gray-400">消費税等合計:</span>
                    <span className="font-mono text-right text-[#004d3d]">¥{expenseCalculations.totalTaxSum.toLocaleString()}</span>
                    <div className="col-span-2 border-t border-[#b1cbbe] my-1"></div>
                    <span className="text-[#004d3d] text-sm">税込合計:</span>
                    <span className="font-mono text-right text-[#004d3d] text-sm">¥{expenseCalculations.expensesTotalIncl.toLocaleString()}</span>
                  </div>
                </div>

                {/* 日程および請求書No設定 */}
                <div className="space-y-2">
                  <h4 className="font-bold text-[#004d3d] border-b border-[#b1cbbe] pb-1.5 flex items-center gap-1.5">📅 日程および請求書情報</h4>
                  <div className="space-y-2">
                    <FormInput label="発行日" type="date" value={expenseF.issue_date} onChange={(e) => handleCaseChange('issue_date', e.target.value)} labelWidth="w-24" />
                    <FormInput label="請求日" type="date" value={expenseF.billing_date} onChange={(e) => handleCaseChange('billing_date', e.target.value)} labelWidth="w-24" />
                    <FormInput label="支払期日" type="date" value={expenseF.due_date} onChange={(e) => handleCaseChange('due_date', e.target.value)} labelWidth="w-24" />
                    <FormInput label="請求書No." value={expenseF.invoice_number} onChange={(e) => handleCaseChange('invoice_number', e.target.value)} placeholder="自動連動" labelWidth="w-24" />
                  </div>
                </div>
              </div>

              {/* アクションボタン */}
              <div className="flex justify-between border-t border-[#b1cbbe] pt-5">
                <button type="button" onClick={() => setBillingTab('invoice')} className="px-6 py-2.5 bg-gray-100 rounded text-xs font-bold hover:bg-gray-200 transition-colors">請求書作成へ戻る</button>
                <button type="submit" disabled={!expenseF.case_id} className={`px-10 py-2.5 rounded font-bold shadow transition-all ${expenseF.case_id ? 'bg-[#004d3d] text-white hover:bg-opacity-95' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>立替表を登録・更新</button>
              </div>
            </form>
          </div>
        )}

        {/* =========================================
            入金消込・口座未入金リスト
           ========================================= */}
        {billingTab === 'deposit' && (
          <div className="space-y-4 bg-white p-5 rounded-xl border border-[#cbd5cd] shadow-sm animate-fade-in">
            <h3 className="text-sm font-bold text-[#244f4b]">入金消込・口座未入金リスト</h3>
            <div className="overflow-x-auto rounded-lg border border-[#cbd5cd]">
              <table className="w-full text-xs text-left min-w-[500px]">
                <thead><tr className="bg-[#e8f0eb] text-[#244f4b] font-bold border-b border-[#cbd5cd]"><th className="p-3">請求No</th><th className="p-3">依頼顧客名</th><th className="p-3 text-right">請求総額</th><th className="p-3 text-center">消込ステータス</th></tr></thead>
                <tbody className="divide-y divide-gray-100">
                  {invoices.map((inv, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="p-3 font-mono font-bold">{inv.invoice_number}</td><td className="p-3 font-bold">{inv.billing_to_name_1}</td><td className="p-3 font-mono font-bold text-emerald-800 text-right text-sm">¥{inv.total_amount.toLocaleString()}</td>
                      <td className="p-3 text-center"><span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${inv.status === '入金済' ? 'bg-emerald-100 text-emerald-800 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200'}`}>{inv.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderSales = () => (
    <div className="bg-white rounded-xl border border-[#d5e2d8] shadow-sm overflow-hidden animate-fade-in">
      <div className="bg-[#244f4b] text-white p-6"><h2 className="text-xl font-bold flex items-center gap-2"><BarChart3 size={22} className="text-emerald-300" />売上管理表</h2></div>
      <div className="p-6 bg-[#f7faf8]">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="p-4 bg-white rounded-xl border border-[#cbd5cd] shadow-sm"><span className="text-[10px] text-gray-500 font-bold block mb-1">当月確定売上高</span><span className="text-xl font-bold text-gray-900 font-mono tracking-wide">¥350,000</span></div>
          <div className="p-4 bg-white rounded-xl border border-[#cbd5cd] shadow-sm"><span className="text-[10px] text-gray-500 font-bold block mb-1">未入金・請求中</span><span className="text-xl font-bold text-amber-700 font-mono tracking-wide">¥379,500</span></div>
          <div className="p-4 bg-white rounded-xl border border-[#cbd5cd] shadow-sm"><span className="text-[10px] text-gray-500 font-bold block mb-1">今年度 累計売上目標</span><span className="text-xl font-bold text-emerald-800 font-mono tracking-wide">¥12,400,000</span></div>
        </div>
        <div className="overflow-x-auto rounded-lg border border-[#cbd5cd] bg-white shadow-sm">
          <table className="w-full text-xs text-left min-w-[500px]">
            <thead><tr className="bg-[#e8f0eb] text-[#244f4b] font-bold border-b border-[#cbd5cd]"><th className="p-3">事件・案件名</th><th className="p-3">依頼顧客</th><th className="p-3 text-right">請求金額 (税込)</th><th className="p-3 text-center">入金ステータス</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {cases.map((c, i) => {
                const matchedInv = invoices.find(inv => inv.case_id === c.case_id);
                return (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="p-3 font-bold text-gray-800">{c.case_name}</td><td className="p-3">{c.customer}</td><td className="p-3 font-bold text-emerald-800 font-mono text-right text-sm">¥{matchedInv ? matchedInv.total_amount.toLocaleString() : c.reward_amount.toLocaleString()}</td>
                    <td className="p-3 text-center"><span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold shadow-sm border ${matchedInv && matchedInv.status === '入金済' ? 'bg-emerald-100 text-emerald-800 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>{matchedInv ? matchedInv.status : '未起票'}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderSystem = () => (
    <div className="bg-white rounded-xl border border-[#d5e2d8] shadow-sm overflow-hidden animate-fade-in">
      <div className="bg-[#244f4b] text-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold flex items-center gap-2"><Settings size={22} className="text-emerald-300" />システム管理</h2>
        </div>
        <div className="flex space-x-2 border-b border-white/20 -mb-6 mt-4">
          {[{ tab: 'masters', name: '各種マスタ設定' }, { tab: 'users', name: 'ユーザー管理' }, { tab: 'office', name: '事務所情報' }, { tab: 'links', name: 'リンク設定' }, { tab: 'optimize', name: 'データ最適化' }].map((t) => (
            <button key={t.tab} onClick={() => setSystemTab(t.tab)} className={`py-2 px-4 text-sm font-bold border-b-2 transition-colors ${systemTab === t.tab ? 'border-emerald-400 text-emerald-300 bg-white/10' : 'border-transparent hover:text-white text-white/80'}`}>{t.name}</button>
          ))}
        </div>
      </div>
      <div className="p-6 bg-[#f7faf8]">
        {systemTab === 'masters' && (
          <div className="space-y-6 animate-fade-in">
            <h3 className="text-[#244f4b] font-bold text-sm">各種マスタ設定</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-5 rounded-xl border border-[#cbd5cd] shadow-sm">
                <div className="flex justify-between items-center mb-4"><h4 className="font-bold text-sm text-gray-800">事件分類マスタ</h4><button className="text-xs bg-[#e8f0eb] text-[#244f4b] px-3 py-1 rounded font-bold hover:bg-[#cbd5cd] transition-colors">追加</button></div>
                <div className="overflow-x-auto border border-gray-200 rounded-lg"><table className="w-full text-xs text-left">
                  <thead><tr className="bg-gray-50 border-b"><th className="p-2.5">大分類</th><th className="p-2.5">中分類</th></tr></thead>
                  <tbody className="divide-y">
                    {m_category_medium.map(m => {
                      const l = m_category_large.find(l => l.large_category_id === m.large_category_id);
                      return <tr key={m.medium_category_id} className="hover:bg-gray-50"><td className="p-2.5 font-bold text-gray-600">{l?.large_category_name}</td><td className="p-2.5">{m.medium_category_name}</td></tr>
                    })}
                  </tbody>
                </table></div>
              </div>
              <div className="bg-white p-5 rounded-xl border border-[#cbd5cd] shadow-sm">
                <div className="flex justify-between items-center mb-4"><h4 className="font-bold text-sm text-gray-800">標準タスクマスタ</h4><button className="text-xs bg-[#e8f0eb] text-[#244f4b] px-3 py-1 rounded font-bold hover:bg-[#cbd5cd] transition-colors">追加</button></div>
                <div className="overflow-x-auto border border-gray-200 rounded-lg"><table className="w-full text-xs text-left">
                  <thead><tr className="bg-gray-50 border-b"><th className="p-2.5">タスク名</th><th className="p-2.5 text-right">標準日数</th></tr></thead>
                  <tbody className="divide-y">
                    {m_task.map(t => <tr key={t.task_id} className="hover:bg-gray-50"><td className="p-2.5 font-bold">{t.task_name}</td><td className="p-2.5 text-right font-mono text-gray-600">{t.standard_days}日</td></tr>)}
                  </tbody>
                </table></div>
              </div>
            </div>
          </div>
        )}
        {systemTab === 'users' && (
          <div className="bg-white p-5 rounded-xl border border-[#cbd5cd] shadow-sm animate-fade-in">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-[#244f4b] font-bold text-sm">システムユーザー管理</h3>
              <button className="text-xs bg-[#244f4b] text-white px-4 py-2 rounded font-bold hover:bg-opacity-90 flex items-center gap-1 transition-all"><Plus size={14}/>新規ユーザー</button>
            </div>
            <div className="overflow-x-auto border border-gray-200 rounded-lg"><table className="w-full text-xs text-left">
              <thead><tr className="bg-gray-50 border-b"><th className="p-3">ID</th><th className="p-3">ユーザー名</th><th className="p-3">ログインID</th><th className="p-3">権限ロール</th><th className="p-3 text-center">操作</th></tr></thead>
              <tbody className="divide-y">
                {m_user.map(u => (
                  <tr key={u.user_id} className="hover:bg-gray-50">
                    <td className="p-3 font-mono text-gray-500">{u.user_id}</td>
                    <td className="p-3 font-bold">{u.user_name}</td>
                    <td className="p-3 font-mono">{u.login_id}</td>
                    <td className="p-3"><span className={`px-2 py-0.5 rounded text-[10px] font-bold ${u.role === '管理' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>{u.role}</span></td>
                    <td className="p-3 text-center"><button className="text-[#244f4b] hover:bg-emerald-50 p-1.5 rounded transition-colors"><Edit size={14}/></button></td>
                  </tr>
                ))}
              </tbody>
            </table></div>
          </div>
        )}
        {systemTab === 'office' && (
          <div className="bg-[#e6eee9] rounded-xl border border-[#b1cbbe] p-6 shadow-sm animate-fade-in text-[12px] max-w-4xl mx-auto">
            <h3 className="text-[#004d3d] font-bold text-sm mb-4 border-b border-[#b1cbbe] pb-2">自事務所情報設定</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
              <div className="space-y-3">
                <FormInput label="事務所名(主)" value={m_office_info_default.company_name_1} onChange={()=>{}} />
                <FormInput label="事務所名(副)" value={m_office_info_default.company_name_2} onChange={()=>{}} />
                <FormInput label="郵便番号" value={m_office_info_default.postal_code} onChange={()=>{}} />
                <FormInput label="都道府県" value={m_office_info_default.address_prefecture} onChange={()=>{}} />
                <FormInput label="市区町村" value={m_office_info_default.address_city} onChange={()=>{}} />
                <FormInput label="番地" value={m_office_info_default.address_town_number} onChange={()=>{}} />
                <FormInput label="建物名" value={m_office_info_default.building_name} onChange={()=>{}} />
              </div>
              <div className="space-y-3">
                <FormInput label="電話番号" value={m_office_info_default.phone_number} onChange={()=>{}} />
                <FormInput label="FAX番号" value={m_office_info_default.fax_number} onChange={()=>{}} />
                <FormInput label="代表メール" value={m_office_info_default.email} onChange={()=>{}} />
                <FormInput label="登録番号" value={m_office_info_default.registration_number} onChange={()=>{}} />
                <FormInput label="銀行名" value={m_office_info_default.bank_name} onChange={()=>{}} />
                <FormRow label="口座情報">
                  <input type="text" value={m_office_info_default.bank_branch_name} readOnly className="w-1/3 h-8 px-2 text-xs border-r border-gray-200" />
                  <input type="text" value={m_office_info_default.bank_account_type} readOnly className="w-1/6 h-8 px-2 text-xs text-center border-r border-gray-200" />
                  <input type="text" value={m_office_info_default.bank_account_number} readOnly className="w-1/2 h-8 px-2 text-xs font-mono" />
                </FormRow>
                <FormInput label="口座名義" value={m_office_info_default.bank_account_holder} onChange={()=>{}} />
              </div>
            </div>
            <div className="mt-6 text-center">
              <button onClick={() => showToast('事務所情報を更新しました。')} className="px-8 h-9 bg-[#244f4b] text-white font-bold rounded shadow hover:bg-opacity-90 transition-transform active:scale-95">更新する</button>
            </div>
          </div>
        )}
        {systemTab === 'links' && (
          <div className="bg-white p-5 rounded-xl border border-[#cbd5cd] shadow-sm animate-fade-in max-w-3xl mx-auto">
            <h3 className="text-[#244f4b] font-bold text-sm mb-4">外部リンク集設定</h3>
            <div className="space-y-3">
              {[
                { name: '法務省', url: 'https://www.moj.go.jp/' },
                { name: '裁判所', url: 'https://www.courts.go.jp/' },
                { name: '出入国在留管理庁', url: 'https://www.moj.go.jp/isa/' },
                { name: 'e-Gov法令検索', url: 'https://elaws.e-gov.go.jp/' }
              ].map((link, i) => (
                <div key={i} className="flex gap-2">
                  <input type="text" value={link.name} readOnly className="w-1/3 h-9 px-3 border border-gray-300 rounded text-xs bg-gray-50 font-bold text-gray-700" />
                  <input type="text" value={link.url} readOnly className="flex-1 h-9 px-3 border border-gray-300 rounded text-xs bg-gray-50 text-blue-600 font-mono" />
                  <button className="h-9 px-3 text-red-500 hover:bg-red-50 rounded border border-transparent transition-colors"><Trash2 size={16}/></button>
                </div>
              ))}
              <button className="h-9 px-4 border border-dashed border-gray-400 text-gray-500 rounded text-xs w-full hover:bg-gray-50 flex items-center justify-center gap-1 font-bold transition-colors"><Plus size={14}/>リンクを追加</button>
            </div>
            <div className="mt-6 text-right">
              <button onClick={() => showToast('リンク集を保存しました。')} className="px-6 h-9 bg-[#244f4b] text-white font-bold rounded shadow hover:bg-opacity-90 text-xs transition-transform active:scale-95">保存</button>
            </div>
          </div>
        )}
        {systemTab === 'optimize' && (
          <div className="p-12 text-center max-w-lg mx-auto space-y-6 animate-fade-in bg-white rounded-xl border border-[#cbd5cd] shadow-sm">
            <div className="w-16 h-16 bg-[#e8f0eb] rounded-full flex items-center justify-center text-[#244f4b] mx-auto shadow-sm"><Settings size={32} /></div>
            <div>
              <h3 className="text-base font-bold text-[#244f4b]">システムメンテナンス</h3>
              <p className="text-xs text-gray-500 mt-2">定期的なデータベースの最適化や手動バックアップを実行します。</p>
            </div>
            <div className="grid grid-cols-1 gap-3 mt-6">
              <button onClick={() => showToast('バックアップを正常に作成しました。')} className="px-6 py-3 bg-[#244f4b] text-white rounded text-xs font-bold hover:bg-opacity-95 active:scale-95 transition-all shadow-sm flex items-center justify-center gap-2">
                <ClipboardList size={16}/>データベースのバックアップ作成
              </button>
              <button onClick={() => showToast('インデックスの再構築が完了しました。')} className="px-6 py-3 bg-white border border-[#244f4b] text-[#244f4b] rounded text-xs font-bold hover:bg-gray-50 active:scale-95 transition-all shadow-sm flex items-center justify-center gap-2">
                <Search size={16}/>検索インデックス再構築
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );


  // =====================================================================
  // 8. 全体レイアウトの構築
  // =====================================================================
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#f0f0f1] flex flex-col items-center justify-center font-sans p-4 select-none animate-fade-in">
        <div className="w-full max-w-[440px] space-y-4">
          {showLogoutMessage && <div className="bg-white border-l-[4px] border-[#2271b1] shadow-sm px-4 py-3 text-[14px]">ログアウトしました。</div>}
          <div className="bg-white border border-[#c3c4c7] shadow-sm p-6 md:p-8 rounded">
            <form onSubmit={handleLogin} className="space-y-6">
              {loginError && <div className="p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-xs font-semibold rounded">{loginError}</div>}
              <div className="space-y-2">
                <label className="block text-[14px] text-[#1d2327]">ユーザー名またはメールアドレス</label>
                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full h-10 px-3 border border-[#8c8f94] rounded focus:outline-none focus:ring-1 focus:ring-[#2271b1]" placeholder="admin" />
              </div>
              <div className="space-y-2">
                <label className="block text-[14px] text-[#1d2327]">パスワード</label>
                <div className="relative">
                  <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} className="w-full h-10 pl-3 pr-10 border border-[#8c8f94] rounded focus:outline-none focus:ring-1 focus:ring-[#2271b1]" placeholder="password" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-2.5 text-[#2271b1]"><EyeOff size={18} /></button>
                </div>
              </div>
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center space-x-2 text-[14px] cursor-pointer"><input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="w-4 h-4 rounded text-[#2271b1]" /><span>ログイン状態を保存する</span></label>
                <input type="submit" value="ログイン" className="h-9 px-4 bg-[#2271b1] text-white text-[13px] font-semibold rounded hover:bg-[#135e96] transition-all cursor-pointer" />
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#e8f0eb] flex flex-col font-sans text-gray-800 antialiased selection:bg-[#244f4b]/20">
      
      {/* --- ヘッダー領域 --- */}
      <header className="bg-[#244f4b] text-white shadow-md z-30 sticky top-0 px-4 md:px-6 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center space-x-3 shrink-0">
          {/* ハンバーガーボタン: 常時表示に変更 (md:hidden を取り除きデスクトップでも開閉できるように設計) */}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1.5 rounded-lg hover:bg-white/10 active:scale-95 transition-all">
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div onClick={() => handleMenuClick('dashboard', '', '総合ダッシュボード')} className="flex items-center space-x-2 cursor-pointer group">
            <div className="bg-[#cbd5cd] p-1.5 rounded-md text-[#244f4b] group-hover:scale-105 transition-transform"><LayoutGrid size={20} /></div>
            <span className="font-bold tracking-wider text-base lg:text-lg hidden md:block">受任業務管理システム</span>
          </div>
        </div>
        
        {/* ヘッダー検索バー */}
        <div className="flex-1 max-w-2xl hidden sm:block relative z-50">
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Search size={16} className="text-white/60" /></div>
            <input type="text" placeholder="顧客名、フリガナ、事件名、事件Noで検索..." value={globalSearchQuery} onChange={(e) => setGlobalSearchQuery(e.target.value)} onFocus={() => setIsSearchFocused(true)} onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)} className="w-full pl-10 pr-4 py-2.5 bg-white/10 border border-white/20 rounded-lg shadow-sm focus:outline-none focus:bg-white/20 focus:ring-2 focus:ring-emerald-400 focus:border-transparent text-sm transition-all font-medium placeholder-white/50 text-white" />
            {isSearchFocused && globalSearchQuery.trim() && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-[#d5e2d8] rounded-xl shadow-lg max-h-96 overflow-y-auto overflow-x-hidden animate-fade-in text-gray-800">
                {searchResults.customers.length === 0 && searchResults.cases.length === 0 ? (
                  <div className="p-5 text-center text-sm text-gray-500 font-medium">該当するデータは見つかりませんでした。</div>
                ) : (
                  <div className="py-2">
                    {searchResults.customers.length > 0 && (
                      <div className="mb-2">
                        <div className="px-4 py-1.5 text-[11px] font-bold text-gray-500 bg-gray-50 flex items-center gap-1.5"><Users size={12}/>顧客マスター</div>
                        {searchResults.customers.map(c => (
                          <div key={c.customer_id} onClick={() => handleGlobalSearchClick('customer', c)} className="px-4 py-2.5 hover:bg-[#e8f0eb] cursor-pointer flex justify-between items-center group transition-colors border-b border-gray-50 last:border-0">
                            <div><div className="font-bold text-sm text-gray-900 group-hover:text-[#244f4b]">{c.customer_name}</div><div className="text-xs text-gray-500 mt-0.5">{c.phone_number} / {c.address_prefecture}{c.address_city}</div></div><ChevronRight size={16} className="text-gray-400 group-hover:text-[#244f4b]" />
                          </div>
                        ))}
                      </div>
                    )}
                    {searchResults.cases.length > 0 && (
                      <div>
                        <div className="px-4 py-1.5 text-[11px] font-bold text-gray-500 bg-gray-50 flex items-center gap-1.5"><Briefcase size={12}/>受任事件</div>
                        {searchResults.cases.map(c => (
                          <div key={c.case_id} onClick={() => handleGlobalSearchClick('case', c)} className="px-4 py-2.5 hover:bg-[#e8f0eb] cursor-pointer flex justify-between items-center group transition-colors border-b border-gray-50 last:border-0">
                            <div><div className="font-bold text-sm text-gray-900 group-hover:text-[#244f4b]">{c.case_name}</div><div className="text-xs text-gray-500 mt-0.5">No: {c.case_no} (枝: {c.branch_no || '1'}) / 顧客: {c.customer}</div></div><ChevronRight size={16} className="text-gray-400 group-hover:text-[#244f4b]" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-3 text-xs md:text-sm shrink-0">
          <div className="hidden lg:block text-right"><p className="font-bold">{m_office_info_default.company_name_1}</p><p className="text-gray-300 text-[10px]">管理者: 高橋 一郎</p></div>
          <div className="w-8 h-8 rounded-full bg-[#cbd5cd] text-[#244f4b] flex items-center justify-center font-bold shadow-sm">高</div>
        </div>
      </header>

      <div className="flex flex-1 relative overflow-hidden">
        
        {/* --- サイドバー領域 ---
            固定ドロワー形式に変更（PC含む全画面幅において、ボタンを押した時のみ前面へスライドイン展開）
        */}
        <aside className={`fixed top-[68px] left-0 h-[calc(100vh-68px)] w-72 bg-[#f2f7f3] border-r border-[#d5e2d8] z-40 overflow-y-auto transition-transform duration-300 ease-in-out flex flex-col justify-between pb-4 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="p-4 flex-grow space-y-4">
            <button onClick={() => handleMenuClick('dashboard', '', '総合ダッシュボード')} className={`w-full py-3 px-4 rounded-lg flex items-center justify-between font-bold text-sm tracking-wide transition-all duration-200 border ${currentView === 'dashboard' ? 'bg-[#244f4b] text-white border-[#244f4b] shadow-md' : 'bg-white text-gray-700 border-[#aebfab] hover:bg-gray-100'}`}>
              <div className="flex items-center space-x-3"><LayoutGrid size={18} /><span>総合ダッシュボード</span></div><ChevronRight size={16} />
            </button>
            <div className="space-y-2.5">
              {navigationStructure.map((cat, catIdx) => {
                const isSelectedCategory = currentView === cat.view;
                const isExpanded = expandedCategories[cat.view] || isSelectedCategory;
                return (
                  <div key={catIdx} className={`bg-white rounded-lg border transition-all duration-300 shadow-sm overflow-hidden ${isSelectedCategory ? 'border-[#244f4b] ring-1 ring-[#244f4b]/20' : 'border-[#d5e2d8]'}`}>
                    <button onClick={() => { toggleCategory(cat.view); if (!isSelectedCategory) handleMenuClick(cat.view, cat.items[0].tab, `${cat.category} > ${cat.items[0].name}`); }} className={`w-full flex items-center space-x-2.5 p-3 font-bold transition-colors text-left ${isSelectedCategory ? 'bg-[#e8f0eb] text-[#244f4b]' : 'text-gray-700 hover:bg-gray-50'}`}>
                      <span className={`${isSelectedCategory ? 'text-[#244f4b]' : 'text-gray-500'}`}>{cat.icon}</span><span className="flex-1 text-xs md:text-sm">{cat.category}</span><div className={`transform transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}><ChevronDown size={16} className="text-gray-400" /></div>
                    </button>
                    <div className={`transition-all duration-300 ease-in-out bg-[#fdfefd] ${isExpanded ? 'max-h-[300px] opacity-100 border-t border-gray-100 p-2 space-y-1' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                      {cat.items.map((item, itemIdx) => {
                        const isSelectedItem = isSelectedCategory && ((cat.view === 'customer' && customerTab === item.tab) || (cat.view === 'case' && caseTab === item.tab) || (cat.view === 'billing' && billingTab === item.tab) || (cat.view === 'sales' && item.tab === 'report') || (cat.view === 'system' && systemTab === item.tab));
                        return (
                          <button key={itemIdx} onClick={() => handleMenuClick(cat.view, item.tab, `${cat.category} > ${item.name}`)} className={`w-full py-2 px-3 rounded text-xs text-left font-medium transition-all duration-150 flex items-center justify-between ${isSelectedItem ? 'bg-[#cbd5cd] text-[#244f4b] font-bold border-l-4 border-[#244f4b] pl-2' : 'text-gray-600 hover:bg-[#e8f0eb] hover:text-[#244f4b]'}`}>
                            <span>{item.name}</span>{isSelectedItem && <div className="w-1.5 h-1.5 rounded-full bg-[#244f4b]"></div>}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="p-4 border-t border-[#d5e2d8] bg-[#f2f7f3]">
            <button onClick={() => setShowConfirmLogoutModal(true)} className="w-full flex items-center justify-center gap-2 bg-[#cbd5cd] text-gray-800 py-2.5 px-4 rounded-lg shadow-sm border border-[#aebfab] font-bold text-xs tracking-wider hover:bg-red-50 hover:text-red-700 transition-all">
              <LogOut size={16} /><span>終了 (ログアウト)</span>
            </button>
          </div>
        </aside>

        {/* 背景の暗幕オーバーレイ: PC環境でも開いている間は常時展開し、どこをクリックしても閉じられるように調整（z-30） */}
        {sidebarOpen && <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/40 z-30 transition-opacity duration-300" />}

        {/* --- メインコンテンツ領域 ---
            サイドバーが浮き上がるため、標準状態・展開状態を問わず、メイン領域が横幅いっぱい（flex-grow / max-w-full）で美しく引き立ちます。
        */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto max-w-full">
          <div className="max-w-6xl mx-auto space-y-6">
            {currentView === 'dashboard' && renderDashboard()}
            {currentView === 'customer' && renderCustomer()}
            {currentView === 'case' && renderCase()}
            {currentView === 'billing' && renderBilling()}
            {currentView === 'sales' && renderSales()}
            {currentView === 'system' && renderSystem()}
          </div>
        </main>

      </div>

      {/* --- モーダル・通知 --- */}
      {showConfirmLogoutModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-lg shadow-xl max-w-sm w-full p-6 space-y-4 border border-[#c3c4c7]">
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b pb-2"><AlertCircle className="text-red-500" size={20} /><span>ログアウトの確認</span></h3>
            <p className="text-xs text-gray-600 leading-relaxed">受任業務管理システムから安全にログアウトします。よろしいですか?</p>
            <div className="flex justify-end gap-3 pt-4">
              <button onClick={() => setShowConfirmLogoutModal(false)} className="px-4 py-2 border border-gray-300 rounded text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors">キャンセル</button>
              <button onClick={handleLogoutConfirm} className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded text-xs font-semibold shadow-sm transition-colors">ログアウトする</button>
            </div>
          </div>
        </div>
      )}

      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-[#244f4b] text-white px-5 py-3 rounded-xl shadow-xl border border-[#cbd5cd] flex items-center gap-3 z-50 animate-slide-in-right">
          <CheckCircle2 size={18} className="text-emerald-300" />
          <span className="text-xs font-semibold tracking-wide">{toastMessage}</span>
        </div>
      )}
      
    </div>
  );
}