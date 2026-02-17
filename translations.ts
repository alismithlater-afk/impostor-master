
import { LanguageCode } from './types';

export interface TranslationSchema {
  // Navigation Tabs
  home: string;
  library: string;
  stats: string;
  settings: string;
  
  // Auth
  login: string;
  signup: string;
  email: string;
  password: string;
  confirm_password: string;
  full_name: string;
  logout: string;
  authorize: string;
  recruit: string;
  agent_login: string;
  new_agent: string;
  dossier_clear: string;
  already_exists: string;
  invalid_creds: string;
  checking_registry: string;
  record_found: string;
  no_record: string;
  back_to_login: string;
  secure_pass: string;
  
  // Home
  start_mission: string;
  local_multiplayer: string;
  dossiers: string;
  word_library: string;
  briefing: string;
  how_to_play: string;
  global_network: string;
  authenticated: string;
  welcome_agent: string;
  coming_soon: string;
  
  // Setup
  mission_config: string;
  operation_dossier: string;
  field_agents: string;
  traitors: string;
  debrief_timer: string;
  deploy: string;
  abort: string;
  random_selection: string;
  rng_protocol: string;
  change_dossier: string;
  agent_aliases: string;
  close_database: string;
  global_db_empty: string;
  subtle_hints: string;
  
  // Game Flow
  biometric_required: string;
  possession_warning: string;
  decrypt_role: string;
  impostor_detected: string;
  infiltrate_undetected: string;
  subtle_intel: string;
  agent_directive: string;
  debriefing: string;
  network_integrity: string;
  secret_word: string;
  identified_operatives: string;
  traitor: string;
  new_op: string;
  return_to_hq: string;
  scanning_comm: string;
  interrogation_warning: string;
  agents_clean: string;
  breach_won: string;
  resume_analysis: string;
  pause_analysis: string;
  interrogation_start: string;
  
  // Settings & Stats
  system_config: string;
  sensory_prefs: string;
  dark_mode: string;
  sound_intel: string;
  low_motion: string;
  operative_registry: string;
  mission_defaults: string;
  legal_security: string;
  performance_log: string;
  missions: string;
  network: string;
  active_roster: string;
  wins: string;
  caught: string;
  language: string;
  new_alias_placeholder: string;
  no_aliases_saved: string;
  mission_records_sub: string;
  live_sync: string;
  no_mission_data: string;
  
  // Categories Page
  dossier_intel: string;
  expand_archive: string;
  new_target_word: string;
  cryptic_hint: string;
  insert_record: string;
  records_count: string;
  custom_badge: string;
  add_category: string;
  add_word: string;
  category_name: string;
  select_target_dossier: string;
  success_added: string;
  err_unique: string;
  err_required: string;
  delete_confirm: string;
  
  // Languages
  en: string;
  fa: string;
  ru: string;
  hi: string;
  ur: string;
  de: string;
  ar: string;
  select_language: string;
  lang_briefing_sub: string;
  
  // Rules
  rule_1_title: string;
  rule_1_desc: string;
  rule_2_title: string;
  rule_2_desc: string;
  rule_3_title: string;
  rule_3_desc: string;
  rule_4_title: string;
  rule_4_desc: string;
}

export const UI_TRANSLATIONS: Record<LanguageCode, TranslationSchema> = {
  en: {
    home: "Home", library: "Library", stats: "Stats", settings: "Settings",
    login: "Login", signup: "Sign Up", email: "Email Address", password: "Password",
    confirm_password: "Confirm Security Code", full_name: "Full Agent Name", logout: "Logout",
    authorize: "Authorize", recruit: "Recruit", agent_login: "Agent Login", new_agent: "New Operative",
    dossier_clear: "Dossier clear. Create account.", already_exists: "Operative found. Routing back...",
    invalid_creds: "Verification failed. Credentials rejected.", checking_registry: "Checking registry...",
    record_found: "Operative record found.", no_record: "No record. Routing to recruitment...",
    back_to_login: "Back to Login", secure_pass: "Secure & Pass", start_mission: "Start Mission",
    local_multiplayer: "Local Multiplayer Mode", dossiers: "Dossiers", word_library: "Word Library",
    briefing: "Briefing", how_to_play: "How to Play", global_network: "Global Network",
    authenticated: "Authenticated", welcome_agent: "Welcome, Agent", coming_soon: "Coming Soon",
    mission_config: "Mission Config", operation_dossier: "Operation Dossier", field_agents: "Field Agents",
    traitors: "Traitors", debrief_timer: "Debrief Timer", deploy: "Deploy", abort: "Abort Config",
    random_selection: "Random Selection", rng_protocol: "RNG Protocol", change_dossier: "Change Dossier",
    agent_aliases: "Agent Aliases", close_database: "Close Database", global_db_empty: "Global database empty",
    subtle_hints: "Subtle Hints", biometric_required: "Biometric ID Required",
    possession_warning: "Take possession. Others must avert their gaze.", decrypt_role: "Decrypt Role",
    impostor_detected: "Impostor Detected", infiltrate_undetected: "Infiltrate the network undetected",
    subtle_intel: "Subtle Intel", agent_directive: "Agent Directive", debriefing: "Debriefing",
    network_integrity: "Network Integrity Report", secret_word: "Secret Word", identified_operatives: "Identified Operatives",
    traitor: "Traitor", new_op: "New Op", return_to_hq: "Return to HQ", scanning_comm: "Scanning Comm...",
    interrogation_warning: "Observe patterns. The breach is active.", agents_clean: "Agents Clean",
    breach_won: "Breach Won", resume_analysis: "Resume Analysis", pause_analysis: "Pause Analysis",
    interrogation_start: "Operative starts the interrogation", system_config: "System Config",
    sensory_prefs: "Sensory Preferences", dark_mode: "Dark Mode", sound_intel: "Sound Intel",
    low_motion: "Low Motion", operative_registry: "Global Operative Registry", mission_defaults: "Mission Defaults",
    legal_security: "Legal & Security", performance_log: "Performance Log", missions: "Missions",
    network: "Network", active_roster: "Active Roster", wins: "WINS", caught: "CAUGHT", language: "Language",
    new_alias_placeholder: "New Agent Alias...", no_aliases_saved: "No persistent aliases saved.",
    mission_records_sub: "Agent mission records.", live_sync: "Live Sync", no_mission_data: "No mission data recorded",
    dossier_intel: "Dossier Intel", expand_archive: "Expand Archive", new_target_word: "New Word",
    cryptic_hint: "Cryptic Hint", insert_record: "Insert Record", records_count: "Records",
    custom_badge: "Custom", add_category: "New Category", add_word: "New Word",
    category_name: "Archive Name", select_target_dossier: "Select Target Dossier",
    success_added: "Entry encrypted successfully.", err_unique: "Duplicate entry detected.",
    err_required: "Input required.", delete_confirm: "Confirm deletion?",
    en: "English", fa: "Persian", ru: "Russian", hi: "Hindi", ur: "Urdu", de: "German", ar: "Arabic",
    select_language: "Select Language", lang_briefing_sub: "Choose your mission briefing language.",
    rule_1_title: "Pass the Phone", rule_1_desc: "Sit in a circle. The host sets up the game and passes the device around.",
    rule_2_title: "Reveal Roles", rule_2_desc: "Each player views their role in secret. Normal agents see a word; impostors see a cryptic hint.",
    rule_3_title: "Interrogate", rule_3_desc: "Discuss the category. Ask vague questions to expose the fraud without giving away the word.",
    rule_4_title: "Identify & Vote", rule_4_desc: "The impostor must blend in and guess the word. At the end, vote to eliminate the suspect."
  },
  fa: {
    home: "خانه", library: "کتابخانه", stats: "آمار", settings: "تنظیمات",
    login: "ورود", signup: "ثبت نام", email: "آدرس ایمیل", password: "رمز عبور",
    confirm_password: "تایید رمز امنیتی", full_name: "نام کامل مامور", logout: "خروج",
    authorize: "تایید صلاحیت", recruit: "استخدام", agent_login: "ورود مامور", new_agent: "مامور جدید",
    dossier_clear: "پرونده پاک است. حساب بسازید.", already_exists: "مامور پیدا شد. انتقال به ورود...",
    invalid_creds: "تایید ناموفق. اعتبار رد شد.", checking_registry: "بررسی ثبت‌نام...",
    record_found: "سابقه مامور پیدا شد.", no_record: "سابقه‌ای نیست. انتقال به استخدام...",
    back_to_login: "بازگشت به ورود", secure_pass: "امن کردن و انتقال", start_mission: "شروع ماموریت",
    local_multiplayer: "حالت چندنفره محلی", dossiers: "پرونده‌ها", word_library: "کتابخانه کلمات",
    briefing: "توجیهی", how_to_play: "نحوه بازی", global_network: "شبکه جهانی",
    authenticated: "احراز هویت شده", welcome_agent: "خوش آمدید، مامور", coming_soon: "به زودی",
    mission_config: "تنظیمات ماموریت", operation_dossier: "پرونده عملیات", field_agents: "ماموران میدانی",
    traitors: "خائنین", debrief_timer: "زمان‌سنج گزارش", deploy: "استقرار", abort: "لغو تنظیمات",
    random_selection: "انتخاب تصادفی", rng_protocol: "پروتکل شانس", change_dossier: "تغییر پرونده",
    agent_aliases: "نام‌های مستعار", close_database: "بستن دیتابیس", global_db_empty: "دیتابیس جهانی خالی است",
    subtle_hints: "سرنخ‌های ظریف", biometric_required: "شناسه بیومتریک لازم است",
    possession_warning: "گوشی را بگیرید. دیگران نباید نگاه کنند.", decrypt_role: "رمزگشایی نقش",
    impostor_detected: "جاسوس شناسایی شد", infiltrate_undetected: "بدون شناسایی در شبکه نفوذ کنید",
    subtle_intel: "اطلاعات ظریف", agent_directive: "دستورالعمل مامور", debriefing: "گزارش نهایی",
    network_integrity: "گزارش یکپارچگی شبکه", secret_word: "کلمه رمز", identified_operatives: "ماموران شناسایی شده",
    traitor: "خائن", new_op: "عملیات جدید", return_to_hq: "بازگشت به ستاد", scanning_comm: "اسکن ارتباطات...",
    interrogation_warning: "الگوها را زیر نظر بگیرید. نفوذ فعال است.", agents_clean: "ماموران پاک هستند",
    breach_won: "نفوذ پیروز شد", resume_analysis: "ادامه تحلیل", pause_analysis: "توقف تحلیل",
    interrogation_start: "مامور بازجویی را شروع می‌کند", system_config: "تنظیمات سیستم",
    sensory_prefs: "ترجیحات حسی", dark_mode: "حالت تاریک", sound_intel: "صدای هوشمند",
    low_motion: "حرکت کم", operative_registry: "ثبت‌نام جهانی ماموران", mission_defaults: "پیش‌فرض‌های ماموریت",
    legal_security: "حقوقی و امنیتی", performance_log: "گزارش عملکرد", missions: "ماموریت‌ها",
    network: "شبکه", active_roster: "فهرست فعال", wins: "بردها", caught: "لو رفته", language: "زبان",
    new_alias_placeholder: "نام مستعار جدید...", no_aliases_saved: "نام مستعار ذخیره شده‌ای نیست.",
    mission_records_sub: "سوابق ماموریت مامور.", live_sync: "همگام‌سازی زنده", no_mission_data: "داده‌ای ثبت نشده است",
    dossier_intel: "اطلاعات پرونده", expand_archive: "گسترش آرشیو", new_target_word: "کلمه جدید",
    cryptic_hint: "سرنخ مرموز", insert_record: "ثبت رکورد", records_count: "رکوردها",
    custom_badge: "سفارشی", add_category: "دسته جدید", add_word: "کلمه جدید",
    category_name: "نام آرشیو", select_target_dossier: "انتخاب پرونده هدف",
    success_added: "با موفقیت ثبت شد.", err_unique: "مقدار تکراری است.",
    err_required: "وارد کردن این مورد الزامی است.", delete_confirm: "حذف تایید شود؟",
    en: "English", fa: "فارسی", ru: "Русский", hi: "हिन्दी", ur: "اردو", de: "Deutsch", ar: "العربية",
    select_language: "انتخاب زبان", lang_briefing_sub: "زبان توجیهی ماموریت را انتخاب کنید.",
    rule_1_title: "گوشی را دست به دست کنید", rule_1_desc: "به صورت دایره‌ای بنشینید. میزبان بازی را تنظیم کرده و دستگاه را می‌چرخاند.",
    rule_2_title: "مشاهده نقش‌ها", rule_2_desc: "هر بازیکن نقش خود را مخفیانه می‌بیند. ماموران عادی یک کلمه می‌بینند؛ جاسوس‌ها یک سرنخ مرموز.",
    rule_3_title: "بازجویی", rule_3_desc: "درباره دسته‌بندی بحث کنید. سوالات مبهم بپرسید تا جاسوس را بدون لو دادن کلمه پیدا کنید.",
    rule_4_title: "شناسایی و رای‌گیری", rule_4_desc: "جاسوس باید همرنگ جماعت شود و کلمه را حدس بزند. در پایان، برای حذف مظنون رای دهید."
  },
  ru: {
    home: "Главная", library: "Архив", stats: "Итоги", settings: "Опции",
    login: "Вход", signup: "Регистрация", email: "Email адрес", password: "Пароль",
    confirm_password: "Подтвердите код", full_name: "Полное имя агента", logout: "Выход",
    authorize: "Авторизовать", recruit: "Нанять", agent_login: "Вход агента", new_agent: "Новый оперативник",
    dossier_clear: "Досье чисто. Создайте аккаунт.", already_exists: "Оперативник найден. Возврат...",
    invalid_creds: "Ошибка проверки. Учетные данные отклонены.", checking_registry: "Проверка реестра...",
    record_found: "Запись оперативника найдена.", no_record: "Записей нет. Переход к найму...",
    back_to_login: "Назад к входу", secure_pass: "Скрыть и передать", start_mission: "Начать миссию",
    local_multiplayer: "Локальный мультиплеер", dossiers: "Досье", word_library: "Библиотека слов",
    briefing: "Брифинг", how_to_play: "Как играть", global_network: "Глобальная сеть",
    authenticated: "Авторизован", welcome_agent: "Добро пожаловать, агент", coming_soon: "Скоро",
    mission_config: "Конфигурация миссии", operation_dossier: "Досье операции", field_agents: "Полевые агенты",
    traitors: "Предатели", debrief_timer: "Таймер разбора", deploy: "Развернуть", abort: "Отмена",
    random_selection: "Случайный выбор", rng_protocol: "Протокол ГСЧ", change_dossier: "Сменить досье",
    agent_aliases: "Псевдонимы", close_database: "Закрыть базу", global_db_empty: "База данных пуста",
    subtle_hints: "Тонкие подсказки", biometric_required: "Требуется биометрия",
    possession_warning: "Возьмите устройство. Остальные должны отвернуться.", decrypt_role: "Расшифровать роль",
    impostor_detected: "Самозванец обнаружен", infiltrate_undetected: "Проникните в сеть незамеченным",
    subtle_intel: "Тонкая разведка", agent_directive: "Директива агента", debriefing: "Разбор полетов",
    network_integrity: "Отчет о целостности сети", secret_word: "Секретное слово", identified_operatives: "Выявленные оперативники",
    traitor: "Предатель", new_op: "Новая опер.", return_to_hq: "В штаб", scanning_comm: "Сканирование связи...",
    interrogation_warning: "Следите за паттернами. Утечка активна.", agents_clean: "Агенты чисты",
    breach_won: "Утечка удалась", resume_analysis: "Продолжить анализ", pause_analysis: "Пауза анализа",
    interrogation_start: "Оперативник начинает допрос", system_config: "Системный конфиг",
    sensory_prefs: "Сенсорные настройки", dark_mode: "Темная тема", sound_intel: "Звуковая разведка",
    low_motion: "Минимум анимации", operative_registry: "Глобальный реестр", mission_defaults: "Настройки миссии",
    legal_security: "Право и безопасность", performance_log: "Журнал успехов", missions: "Миссии",
    network: "Сеть", active_roster: "Активный состав", wins: "ПОБЕДЫ", caught: "ПОЙМАН", language: "Язык",
    new_alias_placeholder: "Новый псевдоним...", no_aliases_saved: "Нет сохраненных псевдонимов.",
    mission_records_sub: "Записи миссий агента.", live_sync: "Синхронизация", no_mission_data: "Нет данных о миссиях",
    dossier_intel: "Разведданные досье", expand_archive: "Расширить архив", new_target_word: "Новое слово",
    cryptic_hint: "Криптическая подсказка", insert_record: "Добавить запись", records_count: "Записей",
    custom_badge: "Своё", add_category: "Новая категория", add_word: "Новое слово",
    category_name: "Название архива", select_target_dossier: "Выберите архив",
    success_added: "Запись успешно добавлена.", err_unique: "Такая запись уже есть.",
    err_required: "Заполните поле.", delete_confirm: "Удалить запись?",
    en: "English", fa: "فارسی", ru: "Русский", hi: "हिन्दी", ur: "اردو", de: "Deutsch", ar: "العربية",
    select_language: "Выберите язык", lang_briefing_sub: "Выберите язык для брифингов.",
    rule_1_title: "Передайте телефон", rule_1_desc: "Сядьте в круг. Хост настраивает игру и передает устройство по кругу.",
    rule_2_title: "Узнайте роли", rule_2_desc: "Каждый игрок тайно видит свою роль. Агенты видят слово; самозванцы — загадочную подсказку.",
    rule_3_title: "Допрос", rule_3_desc: "Обсудите категорию. Задавайте туманные вопросы, чтобы выявить лжеца, не выдав слова.",
    rule_4_title: "Голосование", rule_4_desc: "Самозванец должен слиться с толпой и угадать слово. В конце проголосуйте за подозреваемого."
  },
  hi: {
    home: "घर", library: "पुस्तकालय", stats: "आंकड़े", settings: "सेटिंग्स",
    login: "लॉगिन", signup: "साइन अप", email: "ईमेल पता", password: "पासवर्ड",
    confirm_password: "सुरक्षा कोड की पुष्टि करें", full_name: "एजेंट का पूरा नाम", logout: "लॉगआउट",
    authorize: "अधिकृत करें", recruit: "भर्ती करें", agent_login: "एजेंट लॉगिन", new_agent: "नया ऑपरेटिव",
    dossier_clear: "डोज़ियर साफ़ है। खाता बनाएँ।", already_exists: "ऑपरेटिव मिला। वापस भेज रहे हैं...",
    invalid_creds: "सत्यापन विफल। क्रेडेंशियल अस्वीकृत।", checking_registry: "रजिस्ट्री की जाँच हो रही है...",
    record_found: "ऑपरेटिव रिकॉर्ड मिला।", no_record: "कोई रिकॉर्ड नहीं। भर्ती पर भेज रहे हैं...",
    back_to_login: "लॉगिन पर वापस", secure_pass: "सुरक्षित और पास", start_mission: "मिशन शुरू करें",
    local_multiplayer: "लोकल मल्टीप्लेयर मोड", dossiers: "डोज़ियर", word_library: "शब्द लाइब्रेरी",
    briefing: "ब्रीफिंग", how_to_play: "कैसे खेलें", global_network: "वैश्विक नेटवर्क",
    authenticated: "प्रमाणित", welcome_agent: "स्वागत है, एजेंट", coming_soon: "जल्द आ रहा है",
    mission_config: "मिशन कॉन्फ़िग", operation_dossier: "ऑपरेशन डोज़ियर", field_agents: "फील्ड एजेंट",
    traitors: "गद्दार", debrief_timer: "डिब्रीफ़ टाइमर", deploy: "तैनात करें", abort: "कॉन्फ़िग रद्द करें",
    random_selection: "यादृच्छिक चयन", rng_protocol: "RNG प्रोटोकॉल", change_dossier: "डोज़ियर बदलें",
    agent_aliases: "एजेंट के उपनाम", close_database: "देटाबेस बंद करें", global_db_empty: "वैश्विक डेटाबेस खाली है",
    subtle_hints: "गुप्त संकेत", biometric_required: "बायोमेट्रिक आईडी आवश्यक",
    possession_warning: "डिवाइस लें। दूसरों को नज़र फेर लेनी चाहिए।", decrypt_role: "भूमिका डिक्रिप्ट करें",
    impostor_detected: "पाखंडी का पता चला", infiltrate_undetected: "बिना पता चले नेटवर्क में घुसपैठ करें",
    subtle_intel: "सूक्ष्म जानकारी", agent_directive: "एजेंट निर्देश", debriefing: "डिब्रीफ़िंग",
    network_integrity: "नेटवर्क अखंडता रिपोर्ट", secret_word: "गुप्त शब्द", identified_operatives: "पहचाने गए ऑपरेटिव",
    traitor: "गद्दार", new_op: "नया ऑपरेशन", return_to_hq: "मुख्यालय लौटें", scanning_comm: "संचार स्कैनिंग...",
    interrogation_warning: "पैटर्न देखें। उल्लंघन सक्रिय है।", agents_clean: "एजेंट साफ़ हैं",
    breach_won: "उल्लंघन जीत गया", resume_analysis: "विश्लेषण फिर से शुरू करें", pause_analysis: "विश्लेषण रोकें",
    interrogation_start: "ऑपरेटिव पूछताछ शुरू करता है", system_config: "सिस्टम कॉन्फ़िग",
    sensory_prefs: "संवेदी प्राथमिकताएँ", dark_mode: "डार्क मोड", sound_intel: "साउंड इंटेल",
    low_motion: "कम मोशन", operative_registry: "वैश्विक ऑपरेटिव रजिस्ट्री", mission_defaults: "मिशन डिफ़ॉल्ट",
    legal_security: "कानूनी और सुरक्षा", performance_log: "प्रदर्शन लॉग", missions: "मिशन",
    network: "नेटवर्क", active_roster: "सक्रिय रोस्टर", wins: "जीत", caught: "पकड़ा गया", language: "भाषा",
    new_alias_placeholder: "नया एजेंट उपनाम...", no_aliases_saved: "कोई स्थायी उपनाम सहेजा नहीं गया है।",
    mission_records_sub: "एजेंट मिशन रिकॉर्ड।", live_sync: "लाइव सिंक", no_mission_data: "कोई मिशन डेटा रिकॉर्ड नहीं किया गया",
    dossier_intel: "डोज़ियर जानकारी", expand_archive: "संग्रह का विस्तार करें", new_target_word: "नया शब्द",
    cryptic_hint: "गुप्त संकेत", insert_record: "रिकॉर्ड दर्ज करें", records_count: "रिकॉर्ड",
    custom_badge: "कस्टम", add_category: "नई श्रेणी", add_word: "नया शब्द",
    category_name: "संग्रह का नाम", select_target_dossier: "टारगेट डोज़ियर चुनें",
    success_added: "सफलतापूर्वक जोड़ा गया।", err_unique: "पहले से मौजूद है।",
    err_required: "जानकारी आवश्यक है।", delete_confirm: "हटाने की पुष्टि करें?",
    en: "English", fa: "فارسی", ru: "Русский", hi: "हिन्दी", ur: "اردो", de: "Deutsch", ar: "العربية",
    select_language: "भाषा चुनें", lang_briefing_sub: "अपनी मिशन ब्रीफिंग भाषा चुनें।",
    rule_1_title: "फोन पास करें", rule_1_desc: "घेरे में बैठें। होस्ट गेम सेट करता है और डिवाइस को चारों ओर पास करता है।",
    rule_2_title: "भूमिकाएँ देखें", rule_2_desc: "प्रत्येक खिलाड़ी गुप्त रूप से अपनी भूमिका देखता है। सामान्य एजेंट एक शब्द देखते हैं; पाखंडी एक गुप्त संकेत देखते हैं।",
    rule_3_title: "पूछताछ", rule_3_desc: "श्रेणी पर चर्चा करें। शब्द बताए बिना गद्दार को उजागर करने के लिए अस्पष्ट प्रश्न पूछें।",
    rule_4_title: "पहचान और वोट", rule_4_desc: "पाखंडी को घुलना-मिलना चाहिए और शब्द का अनुमान लगाना चाहिए। अंत में, संदिग्ध को हटाने के लिए वोट करें।"
  },
  ur: {
    home: "گھر", library: "لائبریری", stats: "اعداد و شمار", settings: "ترتیبات",
    login: "لاگ ان", signup: "سائن اپ", email: "ای میل ایڈریس", password: "پاس ورڈ",
    confirm_password: "سیکیورٹی کوڈ کی تصدیق کریں", full_name: "ایجنٹ کا مکمل نام", logout: "لاگ آؤٹ",
    authorize: "اجازت دیں", recruit: "بھرتی کریں", agent_login: "ایجنٹ لاگ ان", new_agent: "نیا آپریٹو",
    dossier_clear: "ڈوزیئر صاف ہے۔ اکاؤنٹ بنائیں۔", already_exists: "آپریٹو مل گیا۔ واپس جا رہے ہیں...",
    invalid_creds: "تصدیق ناکام۔ اسناد مسترد کر دی گئیں۔", checking_registry: "رجسٹری چیک ہو رہی ہے...",
    record_found: "آپریٹو ریکارڈ مل گیا۔", no_record: "कोई ریکارڈ نہیں ملا۔ بھرتی پر جا رہے ہیں...",
    back_to_login: "لاگ ان پر واپس", secure_pass: "محفوظ اور پاس", start_mission: "مشن شروع کریں",
    local_multiplayer: "لوکل ملٹی پلیئر موڈ", dossiers: "ڈوزیئرز", word_library: "ورڈ لائبریری",
    briefing: "بریفنگ", how_to_play: "کیسے کھیلنا ہے", global_network: "عالمی نیٹ ورک",
    authenticated: "تصدیق شدہ", welcome_agent: "خوش آمدید، ایجنٹ", coming_soon: "جلد آ رہا ہے",
    mission_config: "مشن کنفیگ", operation_dossier: "آپریشن ڈوزیئر", field_agents: "فیلڈ ایجنٹس",
    traitors: "غدار", debrief_timer: "ڈی بریف ٹائمر", deploy: "تعینات کریں", abort: "کنفیگ ختم کریں",
    random_selection: "بے ترتیب انتخاب", rng_protocol: "RNG پروٹوکول", change_dossier: "ڈوزیئر تبدیل کریں",
    agent_aliases: "ایجنٹ کے عرفی نام", close_database: "ڈیٹا بیس بند کریں", global_db_empty: "عالمی ڈیٹا بیس خالی ہے",
    subtle_hints: "خفیہ اشارے", biometric_required: "بایومیٹرک آئی ڈی درکار ہے",
    possession_warning: "ڈیوائس پکڑیں۔ دوسروں کو نظریں ہٹا لینی چاہئیں۔", decrypt_role: "رول ڈکرپٹ کریں",
    impostor_detected: "جاسوس کا پتہ چل گیا", infiltrate_undetected: "بغیر پتہ چلے نیٹ ورک میں گھسیں",
    subtle_intel: "خفیہ معلومات", agent_directive: "ایجنٹ ہدایت", debriefing: "ڈی بریفنگ",
    network_integrity: "نیٹ ورک کی رپورٹ", secret_word: "خفیہ لفظ", identified_operatives: "شناخت شدہ آپریٹوز",
    traitor: "غدار", new_op: "نیا آپریشن", return_to_hq: "ہیڈ کوارٹر واپس جائیں", scanning_comm: "کمیونیکیشن اسکیننگ...",
    interrogation_warning: "پیٹرنز دیکھیں۔ خلاف ورزی فعال ہے۔", agents_clean: "ایجنٹس صاف ہیں",
    breach_won: "خلاف ورزی جیت گئی", resume_analysis: "تجزیہ دوبارہ شروع کریں", pause_analysis: "تجزیہ روکیں",
    interrogation_start: "آپریٹو پوچھ گچھ شروع کرتا ہے", system_config: "سسٹم کنفیگ",
    sensory_prefs: "حسی ترجیحات", dark_mode: "ڈارک موڈ", sound_intel: "ساؤنڈ انٹیل",
    low_motion: "کم موشن", operative_registry: "عالمی آپریٹو رجسٹري", mission_defaults: "مشن ڈیفالٹس",
    legal_security: "قانونی اور سیکیورٹی", performance_log: "کارکردگی کا لاگ", missions: "مشنز",
    network: "نیٹ ورک", active_roster: "فعال روسٹر", wins: "جیت", caught: "پکڑا گیا", language: "زبان",
    new_alias_placeholder: "نیا ایجنٹ عرفی نام...", no_aliases_saved: "کوئی مستقل عرفی نام محفوظ نہیں ہے۔",
    mission_records_sub: "ایجنٹ مشن ریکارڈز۔", live_sync: "لائیو سنک", no_mission_data: "کوئی مشن ڈیٹا ریکارڈ نہیں کیا گیا",
    dossier_intel: "ڈوزیئر معلومات", expand_archive: "آرکائیو کو وسعت دیں", new_target_word: "نیا لفظ",
    cryptic_hint: "خفیہ اشارہ", insert_record: "ریکارڈ درج کریں", records_count: "ریکارڈز",
    custom_badge: "سفارشی", add_category: "نئی کیٹیگری", add_word: "نیا لفظ",
    category_name: "آرکائیو کا نام", select_target_dossier: "نشانی منتخب کریں",
    success_added: "کامیابی سے شامل ہو گیا۔", err_unique: "پہلے سے موجود ہے۔",
    err_required: "معلومات درکار ہیں۔", delete_confirm: "ختم کرنے کی تصدیق؟",
    en: "English", fa: "فارسی", ru: "Русский", hi: "हिन्दी", ur: "اردو", de: "Deutsch", ar: "العربية",
    select_language: "زبان منتخب کریں", lang_briefing_sub: "اپنی مشن بریفنگ زبان منتخب کریں۔",
    rule_1_title: "فون پاس کریں", rule_1_desc: "دائرے میں بیٹھیں۔ ہوسٹ گیم سیٹ کرتا ہے اور ڈیوائس کو سب کو پاس کرتا ہے۔",
    rule_2_title: "رولز دیکھیں", rule_2_desc: "ہر کھلاڑی خفیہ طور پر اپنا رول دیکھتا ہے۔ عام ایجنٹس ایک لفظ دیکھتے ہیں؛ جاسوس ایک خفیہ اشارہ دیکھتے ہیں۔",
    rule_3_title: "پوچھ گچھ", rule_3_desc: "کیٹیگری پر بحث کریں۔ لفظ بتائے بغیر غدار کو بے نقاب کرنے کے لیے مبہم سوالات پوچھیں۔",
    rule_4_title: "شناخت اور ووٹ", rule_4_desc: "جاسوس کو گھل مل جانا چاہیے اور لفظ کا اندازہ لگانا چاہیے۔ آخر میں، مشتبہ کو نکالنے کے لیے ووٹ دیں۔"
  },
  de: {
    home: "Start", library: "Archiv", stats: "Erfolge", settings: "Optionen",
    login: "Anmelden", signup: "Registrieren", email: "E-Mail-Adresse", password: "Passwort",
    confirm_password: "Sicherheitscode bestätigen", full_name: "Vollständiger Agentenname", logout: "Abmelden",
    authorize: "Autorisieren", recruit: "Rekrutieren", agent_login: "Agenten-Login", new_agent: "Neuer Einsatzkraft",
    dossier_clear: "Dossier sauber. Konto erstellen.", already_exists: "Einsatzkraft gefunden. Zurückleitung...",
    invalid_creds: "Verifizierung fehlgeschlagen. Anmeldedaten abgelehnt.", checking_registry: "Prüfe Register...",
    record_found: "Einsatzdatensatz gefunden.", no_record: "Kein Datensatz. Weiterleitung zur Rekrutierung...",
    back_to_login: "Zurück zum Login", secure_pass: "Sichern & Weiter", start_mission: "Mission starten",
    local_multiplayer: "Lokaler Mehrspielermodus", dossiers: "Dossiers", word_library: "Wortbibliothek",
    briefing: "Briefing", how_to_play: "Anleitung", global_network: "Globales Netzwerk",
    authenticated: "Authentifiziert", welcome_agent: "Willkommen, Agent", coming_soon: "Demnächst",
    mission_config: "Missionskonfiguration", operation_dossier: "Operationsdossier", field_agents: "Feldagenten",
    traitors: "Verräter", debrief_timer: "Nachbesprechungs-Timer", deploy: "Einsatz", abort: "Abbrechen",
    random_selection: "Zufällige Auswahl", rng_protocol: "Zufallsprotokoll", change_dossier: "Dossier ändern",
    agent_aliases: "Agenten-Aliase", close_database: "Datenbank schließen", global_db_empty: "Globale Datenbank leer",
    subtle_hints: "Subtile Hinweise", biometric_required: "Biometrische ID erforderlich",
    possession_warning: "Gerät übernehmen. Andere müssen wegschauen.", decrypt_role: "Rolle entschlüsseln",
    impostor_detected: "Impostor entdeckt", infiltrate_undetected: "Das Netzwerk unentdeckt infiltrieren",
    subtle_intel: "Subtile Hinweise", agent_directive: "Agentenrichtlinie", debriefing: "Nachbesprechung",
    network_integrity: "Netzwerkintegritätsbericht", secret_word: "Geheimwort", identified_operatives: "Identifizierte Einsatzkräfte",
    traitor: "Verräter", new_op: "Neue Op", return_to_hq: "Zurück zum HQ", scanning_comm: "Kommunikation scannen...",
    interrogation_warning: "Muster beobachten. Sicherheitslücke ist aktiv.", agents_clean: "Agenten sauber",
    breach_won: "Sicherheitslücke gewonnen", resume_analysis: "Analyse fortsetzen", pause_analysis: "Analyse pausieren",
    interrogation_start: "Einsatzkraft beginnt das Verhör", system_config: "Systemkonfiguration",
    sensory_prefs: "Sensorische Vorlieben", dark_mode: "Dunkelmodus", sound_intel: "Sound-Intel",
    low_motion: "Wenig Bewegung", operative_registry: "Globales Einsatzkräfte-Register", mission_defaults: "Missionsstandards",
    legal_security: "Rechtliches & Sicherheit", performance_log: "Leistungsprotokoll", missions: "Missionen",
    network: "Netzwerk", active_roster: "Aktive Liste", wins: "SIEGE", caught: "ERWISCHT", language: "Sprache",
    new_alias_placeholder: "Neuer Agenten-Alias...", no_aliases_saved: "Keine dauerhaften Aliase gespeichert.",
    mission_records_sub: "Missionsberichte des Agenten.", live_sync: "Live-Synchronisierung", no_mission_data: "Keine Missionsdaten aufgezeichnet",
    dossier_intel: "Dossier-Informationen", expand_archive: "Archiv erweitern", new_target_word: "Neues Wort",
    cryptic_hint: "Kryptischer Hinweis", insert_record: "Datensatz einfügen", records_count: "Einträge",
    custom_badge: "Eigene", add_category: "Neue Kategorie", add_word: "Neues Wort",
    category_name: "Archivname", select_target_dossier: "Dossier wählen",
    success_added: "Erfolgreich hinzugefügt.", err_unique: "Eintrag bereits vorhanden.",
    err_required: "Eingabe erforderlich.", delete_confirm: "Löschen bestätigen?",
    en: "English", fa: "Persian", ru: "Russian", hi: "Hindi", ur: "Urdu", de: "German", ar: "Arabic",
    select_language: "Sprache wählen", lang_briefing_sub: "Wählen Sie die Sprache für Ihre Missionen.",
    rule_1_title: "Telefon weitergeben", rule_1_desc: "Setzt euch in einen Kreis. Der Host richtet das Spiel ein und gibt das Gerät herum.",
    rule_2_title: "Rollen enthüllen", rule_2_desc: "Jeder Spieler sieht heimlich seine Rolle. Normale Agenten sehen ein Wort; Impostoren sehen einen kryptischen Hinweis.",
    rule_3_title: "Verhör", rule_3_desc: "Besprecht die Kategorie. Stellt vage Fragen, um den Betrüger zu entlarven, ohne das Wort preiszugeben.",
    rule_4_title: "Identifizieren & Abstimmen", rule_4_desc: "Der Impostor muss untertauchen und das Wort erraten. Am Ende stimmt ab, um den Verdächtigen zu eliminieren."
  },
  ar: {
    home: "الرئيسية", library: "المكتبة", stats: "الإحصائيات", settings: "الإعدادات",
    login: "تسجيل الدخول", signup: "إنشاء حساب", email: "البريد الإلكتروني", password: "كلمة المرور",
    confirm_password: "تأكيد رمز الأمان", full_name: "اسم العميل الكامل", logout: "تسجيل الخروج",
    authorize: "تفويض", recruit: "تجنيد", agent_login: "دخول العميل", new_agent: "عميل جديد",
    dossier_clear: "الملف نظيف. أنشئ حساباً.", already_exists: "العميل موجود. جارٍ العودة...",
    invalid_creds: "فشل التحقق. المرفوضة.", checking_registry: "جاري التحقق من السجل...",
    record_found: "تم العثور على سجل العميل.", no_record: "لا يوجد سجل. جاري التوجيه للتجنيد...",
    back_to_login: "العودة لتسجيل الدخول", secure_pass: "تأمين وتمرير", start_mission: "بدأ المهمة",
    local_multiplayer: "وضع اللعب الجماعي المحلي", dossiers: "الملفات", word_library: "مكتبة الكلمات",
    briefing: "الإحاطة", how_to_play: "كيف تلعب", global_network: "الشبكة العالمية",
    authenticated: "موثق", welcome_agent: "أهلاً بك، أيها العميل", coming_soon: "قريباً",
    mission_config: "تكوين المهمة", operation_dossier: "ملف العملية", field_agents: "العملاء الميدانيون",
    traitors: "الخونة", debrief_timer: "مؤقت الاستجواب", deploy: "نشر", abort: "إلغاء التكوين",
    random_selection: "اختيار عشوائي", rng_protocol: "بروتوكول RNG", change_dossier: "تغيير الملف",
    agent_aliases: "ألقاب العملاء", close_database: "إغلاق قاعدة البيانات", global_db_empty: "قاعدة البيانات العالمية فارغة",
    subtle_hints: "تلميحات دقيقة", biometric_required: "مطلوب معرف بيومتري",
    possession_warning: "استلم الجهاز. يجب على الآخرين غض البصر.", decrypt_role: "فك تشفير الدور",
    impostor_detected: "تم كشف المحتال", infiltrate_undetected: "تسلل إلى الشبكة دون أن يتم كشفك",
    subtle_intel: "معلومات استخباراتية دقيقة", agent_directive: "توجيهات العميل", debriefing: "الاستخلاص",
    network_integrity: "تقرير سلامة الشبكة", secret_word: "الكلمة السرية", identified_operatives: "العملاء الذين تم تحديدهم",
    traitor: "خائن", new_op: "عملية جديدة", return_to_hq: "العودة للمقر", scanning_comm: "جاري مسح الاتصالات...",
    interrogation_warning: "راقب الأنماط. الخرق نشط.", agents_clean: "العملاء نظيفون",
    breach_won: "فاز الخرق", resume_analysis: "استئناف التحليل", pause_analysis: "إيقاف التحليل مؤقتاً",
    interrogation_start: "يبدأ العميل الاستجواب", system_config: "تكوين النظام",
    sensory_prefs: "تفضيلات الحواس", dark_mode: "الوضع الداكن", sound_intel: "صوت الاستخبارات",
    low_motion: "تقليل الحركة", operative_registry: "سجل العملاء العالمي", mission_defaults: "افتراضيات المهمة",
    legal_security: "القانون والأمن", performance_log: "سجل الأداء", missions: "المهمات",
    network: "الشبكة", active_roster: "القائمة النشطة", wins: "فوز", caught: "مكشوف", language: "اللغة",
    new_alias_placeholder: "لقب عميل جديد...", no_aliases_saved: "لا توجد ألقاب محفوظة.",
    mission_records_sub: "سجلات مهام العميل.", live_sync: "مزامنة حية", no_mission_data: "لا توجد بيانات مهام مسجلة",
    dossier_intel: "معلومات الملف", expand_archive: "توسيع الأرشيف", new_target_word: "كلمة جديدة",
    cryptic_hint: "تلميح غامض", insert_record: "إدراج سجل", records_count: "سجلات",
    custom_badge: "مخصص", add_category: "فئة جديدة", add_word: "كلمة جديدة",
    category_name: "اسم الأرشيف", select_target_dossier: "اختر الملف المستهدف",
    success_added: "تمت الإضافة بنجاح.", err_unique: "إدخال مكرر.",
    err_required: "هذا الحقل مطلوب.", delete_confirm: "تأكيد الحذف؟",
    en: "الإنجليزية", fa: "الفارسية", ru: "الروسية", hi: "الهندية", ur: "الأردية", de: "الألمانية", ar: "العربية",
    select_language: "اختر اللغة", lang_briefing_sub: "اختر لغة إحاطة المهمة الخاصة بك.",
    rule_1_title: "مرر الهاتف", rule_1_desc: "اجلسوا في دائرة. يقوم المضيف بإعداد اللعبة وتمرير الجهاز للجميع.",
    rule_2_title: "كشف الأدوار", rule_2_desc: "يشاهد كل لاعب دوره سراً. يرى العملاء العاديون كلمة؛ ويرى المحتالون تلميحاً غامضاً.",
    rule_3_title: "استجواب", rule_3_desc: "ناقشوا الفئة. اطرحوا أسئلة غامضة لكشف المحتال دون الكشف عن الكلمة.",
    rule_4_title: "تحديد وتصويت", rule_4_desc: "يجب على المحتال الاندماج وتخمين الكلمة. في النهاية، صوتوا لاستبعاد المشتبه به."
  }
};
