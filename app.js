// Brand configuration
const BRAND = {
    name: 'SprintBA',
    tagline: 'Business Analyst як сервіс для стартапів без бюджету на full-time',
    subtitle: 'Демо: за 7 секунд показуємо формат BA-результату за 2–6 тижнів роботи'
};

// Tabs configuration - єдине джерело правди
const TABS = [
    { id: 'ideas', label: 'Ідеї MVP' },
    { id: 'fix', label: 'Fix My Sheet → Data Quality' },
    { id: 'dashboard', label: 'Excel → BI Dashboard' },
    { id: 'forecast', label: 'Forecast & Alerts → Weekly Brief' },
    { id: 'kpi', label: 'KPI Pack → Measurement System' },
    { id: 'pipeline', label: 'Playbook → Sales Operating System' },
    { id: 'team', label: 'Команда' }
];

// Helper function to get tab label by id
function getTabLabel(tabId) {
    const tab = TABS.find(t => t.id === tabId);
    return tab ? tab.label : '';
}

// Мок-дані та стан додатку
const state = {
    activeTab: 'ideas',
    isProcessing: false,
    fixTab: {
        processed: false,
        qualityScore: 42,
        executiveSummary: [
            'Головне вузьке місце: відсутність єдиного визначення стадій продажу призводить до того, що різні члени команди трактують pipeline по-різному',
            'Pipeline не відображає реальність через велику кількість "завислих" угод без оновлень та відсутність обов\'язкових полів для прогнозування',
            'Команда витрачає 4-6 годин на тиждень на ручне формування звітів, оскільки дані неструктуровані та потребують очищення перед аналізом',
            'Відсутність SLA/ownership правил призводить до того, що угоди "висять" без наступного кроку та без контролю за прогресом',
            'Немає класифікації джерел лідів, що робить неможливим оцінку ефективності маркетингових каналів',
            'Прогнози ненадійні через відсутність обов\'язкових полів: очікувана дата закриття, сума, наступний крок',
            'Немає стандартних процедур оновлення даних, що робить звітність неоперативною'
        ],
        observations: [
            { text: 'Немає єдиного визначення стадій — конверсії не можна порівнювати між менеджерами', severity: 'high' },
            { text: 'Відсутні обов\'язкові поля (Owner/Next step/Close date) — forecast не валідний', severity: 'high' },
            { text: 'Угоди не оновлюються >14 днів — pipeline містить "мертві" угоди', severity: 'high' },
            { text: 'Немає Source/Loss reason — неможливо покращувати канали і якість лідів', severity: 'high' },
            { text: 'Немає data owner — ніхто не контролює якість і стандарти', severity: 'high' },
            { text: 'Різні варіанти назв стадій (Won/won/Closed won) — метрики незрівнянні між періодами', severity: 'medium' },
            { text: 'Відсутність стандартних причин програшу — неможливо навчатися на помилках команди', severity: 'medium' },
            { text: 'Порожній відповідальний (Owner) у 23% записів — немає відповідальності за прогрес', severity: 'medium' },
            { text: 'Сума угоди має текстовий формат у 8% записів — автоматичні розрахунки пайплайну неточні', severity: 'low' },
            { text: 'Некоректні формати дат у 12% записів — проблеми з аналізом timing метрик (velocity, cycle)', severity: 'low' }
        ],
        normalization: [
            { raw: 'Won', normalized: 'Угода виграна' },
            { raw: 'won', normalized: 'Угода виграна' },
            { raw: 'Closed won', normalized: 'Угода виграна' },
            { raw: 'Closed Won', normalized: 'Угода виграна' },
            { raw: 'Negotiation', normalized: 'Переговори' },
            { raw: 'Negotiations', normalized: 'Переговори' },
            { raw: 'Proposal', normalized: 'Пропозиція' },
            { raw: 'Qualified', normalized: 'Кваліфіковано' },
            { raw: 'Lead', normalized: 'Лід' },
            { raw: 'New', normalized: 'Лід' },
            { raw: 'In Progress', normalized: 'В роботі' },
            { raw: 'Pending', normalized: 'В очікуванні' }
        ],
        quickWins: [
            'Ввести обов\'язкові поля: Стадія, Сума, Відповідальний, Наступний крок, Дата наступного контакту, Очікувана дата закриття',
            'Узгодити 5-6 стадій pipeline і definition of done для кожної: що має бути заповнено перед переходом',
            'Заборонити текстові значення у полі "Сума" - тільки числа',
            'Автоматично заповнювати дату закриття при переході в стадію "Угода виграна"'
        ],
        twoWeeksPlan: [
            'Налаштувати щотижневий pipeline review на 30 хвилин з правилами оновлення',
            'Визначити джерела лідів і єдині значення для каналів (LinkedIn, Facebook, Website, Cold outreach, Referral)',
            'Ввести причини програшу (loss reasons) для навчання команди та покращення процесу',
            'Побудувати мінімальний набір KPI: win rate, velocity, conversion by stage, pipeline coverage',
            'Створити чек-лист для кожної стадії: обов\'язкові поля та умови переходу',
            'Налаштувати автоматичні нагадування для угод без оновлення > 7 днів',
            'Впровадити ретроспективи щотижня по угодам, що не рухаються',
            'Задокументувати стандарти ведення даних у внутрішній wiki/конфлюенс'
        ],
        operationalRules: [
            'Угода без наступного кроку > 7 днів = ризик, обов\'язковий обговорення на pipeline review',
            'Призначити owner за якість даних (не фултайм, але відповідальність за аудит щомісяця)',
            'Всі зміни стадій повинні супроводжуватися заповненням полів: наступний крок, дата наступного контакту',
            'Очікувана дата закриття має бути реалістичною: не раніше ніж через 2 тижні від поточної дати',
            'Програш угоди обов\'язково вимагає заповнення причини програшу та уроків для команди',
            'Джерело ліда має бути заповнено при створенні нового запису',
            'Всі числові поля (сума, кількість) не можуть містити текст або спеціальні символи',
            'Щомісячний аудит якості даних з метрикою: % записів з обов\'язковими полями'
        ],
        rootCauses: [
            'Немає data owner і ритуалу контролю якості даних — ніхто не відповідає за стандарти',
            'Немає узгоджених довідників значень — кожен записує стадії/джерела по-своєму',
            'Команда не має правил transition між стадіями — коли і як оновлювати угоду',
            'Відсутня дисципліна оновлення — немає мотивації/ритуалів для регулярного ведення',
            'Немає чітких визначень — що означає кожна стадія і що має бути заповнено',
            'Прогноз/звітність не критичні для операцій — тому дані не ведуться акуратно'
        ],
        dataPolicy: [
            'Owner обов\'язковий для кожної активної угоди',
            'Next step + дата обов\'язкові при створенні/оновленні угоди',
            'Close date обов\'язкова з стадії Negotiation+',
            'Loss reason обов\'язкова для Closed Lost',
            'Source обов\'язкова для Lead',
            'Stage має відповідати довіднику: Лід, Кваліфіковано, Пропозиція, Переговори, Угода виграна, Угода втрачена',
            'Amount тільки числовий формат (без тексту або символів)',
            'Угода без оновлення > 14 днів автоматично позначається як ризик',
            'Дата наступного контакту має бути заповнена для всіх активних угод',
            'При переході в "Угода виграна" автоматично заповнюється Close date',
            'Програш угоди вимагає заповнення Loss reason з довідника',
            'Всі дати у форматі DD.MM.YYYY або YYYY-MM-DD'
        ]
    },
    dashboardTab: {
        processed: false,
        kpi: {
            pipelineSum: 2450000,
            winRate: 28,
            avgDeal: 85000,
            staleDeals: 14
        },
        kpiInsights: {
            pipelineSum: 'Coverage нижче норми → ризик не виконати план',
            winRate: 'Win rate низький → проблема на етапі кваліфікації',
            avgDeal: 'Середній чек розмитий → різні типи угод, потрібна сегментація',
            staleDeals: 'Завислі угоди → pipeline містить "мертвий" обсяг'
        },
        execSummary: [
            'Bottleneck на стадії "Лід → Кваліфіковано" (57% конверсії) — недокваліфікація на вході або слабкий screening',
            'Падіння конверсії на "Пропозиція" (47%) вказує на проблеми з оффером або неправильні критерії кваліфікації',
            '14 завислих угод без оновлень >30 днів створюють "мертвий" пайплайн і невірний прогноз',
            'Pipeline покриває ціль (2.45M), але через низький win rate (28%) фактична виручка не досягне плану',
            'Відсутність next step у частині угод → неможливо контролювати прогрес і робити forecast',
            'Пріоритет: pipeline hygiene + stage discipline + qualification criteria'
        ],
        weekPriorities: [
            { title: 'Pipeline hygiene', action: 'Закрити/оновити всі stale >14 днів', impact: 'менше фейкового пайплайну' },
            { title: 'Stage discipline', action: 'DoD + required fields для кожної стадії', impact: 'кращий forecast' },
            { title: 'Qualification', action: 'Єдині критерії Qualified + чек-лист', impact: 'росте win rate' }
        ],
        insights: [
            'Падіння конверсії на стадії "Лід → Кваліфіковано" (57%) вказує на недокваліфікацію на вході або слабкий процес screening',
            'Pipeline покриває ціль (2.45M vs ~2M), але через низький win rate (28%) фактична виручка може не дійти до плану',
            'Велика кількість угод на стадії "Пропозиція" (42) без руху вказує на брак дисципліни follow-up або нечіткі критерії переходу',
            'Відсутність стандартизації стадій призводить до того, що різні члени команди по-різному інтерпретують прогрес угоди',
            '14 "завислих" угод без оновлень > 30 днів створюють ризик "мертвого" пайплайну та неправильного прогнозу',
            'Немає класифікації джерел лідів → неможливо оцінити ефективність маркетингових каналів'
        ],
        funnel: [
            { stage: 'Лід', count: 156, amount: 0, actionHint: 'Зафіксувати джерело і перший контакт' },
            { stage: 'Кваліфіковано', count: 89, amount: 7565000, actionHint: 'Підтвердити потребу/бюджет/роль' },
            { stage: 'Пропозиція', count: 42, amount: 3570000, actionHint: 'Узгодити критерії успіху' },
            { stage: 'Переговори', count: 28, amount: 2380000, actionHint: 'Зафіксувати next step та дату' },
            { stage: 'Угода виграна', count: 15, amount: 1275000, actionHint: 'Визначити handoff/онбординг' }
        ],
        conversions: [
            { from: 'Лід → Кваліфіковано', value: 57, comment: 'Нижче норми → перегляньте messaging', rating: 'low' },
            { from: 'Кваліфіковано → Пропозиція', value: 47, comment: 'Ок, але є простір для покращення', rating: 'medium' },
            { from: 'Пропозиція → Переговори', value: 67, comment: 'Добре', rating: 'good' },
            { from: 'Переговори → Угода виграна', value: 54, comment: 'Ок, але частина втрачається на фіналі', rating: 'medium' }
        ],
        problems: [
            { issue: 'Немає єдиних стадій → стандартизувати 5–6 стадій і DoD', impact: 'Різні інтерпретації прогресують → некоректні метрики', recommendation: 'Визначити єдиний стандарт стадій з Definition of Done для кожної' },
            { issue: 'Частина угод без next step → ввести політику next step', impact: 'Угоди "висять" без контролю та прогнозування', recommendation: 'Обов\'язкове поле Next Step + Next Step Date при створенні/оновленні угоди' },
            { issue: 'Немає класифікації джерел → додати Source і затвердити довідник', impact: 'Неможливо оцінити ефективність каналів лідів', recommendation: 'Ввести поле Source з довідником: LinkedIn, Facebook, Website, Cold outreach, Referral' },
            { issue: 'Завислі угоди → щотижневий pipeline review', impact: 'Неправильний прогноз та втрата часу на "мертві" угоди', recommendation: 'Впровадити щотижневий 30-хв pipeline review для всіх угод без оновлення > 14 днів' },
            { issue: 'Слабка конверсія на "Пропозиція" → перевірити якість кваліфікації', impact: 'Втрата часу на угоди з низьким шансом закриття', recommendation: 'Перевірити критерії кваліфікації на стадії "Кваліфіковано" та додати чек-лист' },
            { issue: '14 угод без оновлень > 30 днів → потребують рішення', impact: 'Забруднення пайплайну та неправильний прогноз', recommendation: 'Провести review: закрити, оновити або призначити новий next step' },
            { issue: 'Win rate 28% → нижче норми для B2B', impact: 'Прогнозована виручка не досягне цілі навіть при достатньому пайплайні', recommendation: 'Аналіз причин програшу та покращення процесу кваліфікації на ранніх стадіях' }
        ],
        planQuickWins: [
            'Ввести обов\'язкові поля: Next Step, Next Step Date для всіх угод',
            'Узгодити 5-6 стадій pipeline: Лід, Кваліфіковано, Пропозиція, Переговори, Угода виграна, Угода втрачена',
            'Призначити owners для всіх угод без відповідального',
            'Оновити всі "завислі" угоди (14 шт) - закрити або встановити next step',
            'Додати поле Source і заповнити для існуючих угод',
            'Встановити правило: угода без оновлення > 14 днів = ризик'
        ],
        planTwoWeeks: [
            'Налаштувати щотижневий pipeline review на 30 хвилин з обов\'язковим оновленням',
            'Створити чек-лист кваліфікації для стадії "Кваліфіковано" (потреба, бюджет, роль, timing)',
            'Ввести причини програшу (loss reasons) для всіх закритих угод',
            'Побудувати базовий набір KPI: win rate, conversion by stage, pipeline coverage, velocity',
            'Проаналізувати конверсію "Лід → Кваліфіковано" і покращити процес screening',
            'Налаштувати автоматичні нагадування для угод без next step > 7 днів',
            'Створити довідник джерел лідів і зафіксувати значення для всіх угод',
            'Впровадити ретроспективу щотижня по втраченим угодам для навчання команди',
            'Задокументувати стандарти ведення пайплайну у внутрішній wiki',
            'Встановити метрику: % угод з заповненими обов\'язковими полями (ціль: > 95%)'
        ]
    },
    forecastAlertsTab: {
        processed: false,
        forecast30: 480000,
        forecast60: 920000,
        atRiskCount: 18,
        leakageAmount: 260000,
        confidenceScore: 78,
        execSummary: [
            'Прогноз на 30 днів: ₴480к (покриття 120% від цілі) — достатньо, але перевірте якість угод на ранніх стадіях',
            'Прогноз на 60 днів: ₴920к — стабільний, але залежить від конверсії на стадії "Пропозиція"',
            'Найбільший ризик: 18 угод під ризиком (потенційний витік ₴260к) через відсутність next step або stale >14 днів',
            'Впевненість прогнозу: 78/100 — висока, але є простір для покращення через дисципліну оновлення',
            'Bottleneck: падіння конверсії на "Пропозиція" (47%) вказує на проблеми з оффером або кваліфікацією',
            'Пріоритет тижня: pipeline hygiene — очистити stale угоди та додати next step для всіх активних'
        ],
        alerts: [
            { text: '12 угод без next step', severity: 'high', action: 'додайте наступний крок і дату' },
            { text: '7 угод з close date у минулому', severity: 'high', action: 'оновіть або закрийте' },
            { text: '9 угод без owner', severity: 'high', action: 'призначте відповідального' },
            { text: '15 stale > 14 днів', severity: 'high', action: 'винести на pipeline review' },
            { text: 'Падіння конверсії на "Пропозиція"', severity: 'medium', action: 'переглянути критерії Qualified/офер' },
            { text: 'Немає Source у 8 угод', severity: 'medium', action: 'додати джерело ліда' },
            { text: 'Угода на "Переговори" > 21 день', severity: 'medium', action: 'ескалація або закриття' },
            { text: 'Відсутня forecast date у 11 угод', severity: 'low', action: 'додати очікувану дату закриття' },
            { text: 'Низький win rate на "Кваліфіковано" (45%)', severity: 'low', action: 'покращити процес кваліфікації' },
            { text: '5 угод з сумою < 50% від середнього', severity: 'low', action: 'перевірити можливість upselling' }
        ],
        priorities: [
            { title: 'Pipeline hygiene', action: 'Очистити stale і додати next step', impact: 'мінус фейковий пайплайн' },
            { title: 'Stage discipline', action: 'Definition of Done для стадій', impact: 'кращий forecast' },
            { title: 'Deal focus', action: 'Топ-5 угод під ризиком: фоллоуап план', impact: 'вищий win rate' }
        ],
        digestText: `Щотижневий звіт ${BRAND.name} - Weekly Exec Brief

📊 ПРОГНОЗ:
• 30 днів: ₴480к (покриття 120% від цілі)
• 60 днів: ₴920к
• Впевненість прогнозу: 78/100

⚠️ СИГНАЛИ РИЗИКУ:
• 12 угод без next step → додайте наступний крок і дату
• 7 угод з close date у минулому → оновіть або закрийте
• 9 угод без owner → призначте відповідального
• 15 stale > 14 днів → винести на pipeline review
• Падіння конверсії на "Пропозиція" → переглянути критерії Qualified/офер

🎯 3 ПРІОРИТЕТИ ТИЖНЯ:
1. Pipeline hygiene: Очистити stale і додати next step → мінус фейковий пайплайн
2. Stage discipline: Definition of Done для стадій → кращий forecast
3. Deal focus: Топ-5 угод під ризиком: фоллоуап план → вищий win rate

📈 МЕТРИКИ:
• Угоди під ризиком: 18
• Потенційний витік: ₴260к
• Pipeline: ₴2.45M
• Win rate: 28%`,
    },
    kpiBuilderTab: {
        processed: false,
        selectedBusinessType: 'b2b-services',
        businessTypes: [
            { value: 'b2b-services', label: 'B2B послуги / агенція' },
            { value: 'b2b-saas', label: 'B2B SaaS' },
            { value: 'ecommerce', label: 'E-commerce' },
            { value: 'consulting', label: 'Консалтинг' },
            { value: 'recruitment', label: 'Рекрутинг / HR' }
        ],
        kpiSets: {
            'b2b-services': {
                packageName: 'KPI пакет для B2B послуг / агенцій',
                kpis: [
                    { kpi: 'Win rate', purpose: 'Відсоток успішно закритих угод', formula: 'Угоди виграні / (Угоди виграні + Угоди втрачені)', data: 'Stage, Close Date' },
                    { kpi: 'Conversion by stage', purpose: 'Конверсія між стадіями pipeline', formula: 'Кількість на стадії N / Кількість на стадії N-1', data: 'Stage' },
                    { kpi: 'Sales cycle length', purpose: 'Середня тривалість циклу продажу', formula: 'Середнє (Close Date - Created Date)', data: 'Created Date, Close Date' },
                    { kpi: 'Average deal size', purpose: 'Середній розмір угоди', formula: 'Сума (Amount) / Кількість угод', data: 'Amount' },
                    { kpi: 'Pipeline coverage', purpose: 'Покриття pipeline відносно цілі', formula: 'Сума pipeline / (Ціль на період / Win rate)', data: 'Amount, Stage' },
                    { kpi: 'Deals without next step', purpose: 'Кількість угод без наступного кроку', formula: 'COUNT де Next Step порожнє', data: 'Next Step' },
                    { kpi: 'Lead-to-qualified rate', purpose: 'Конверсія лідів у кваліфіковані', formula: 'Кваліфіковані / Загальна кількість лідів', data: 'Stage' },
                    { kpi: 'Source performance', purpose: 'Ефективність джерел лідів', formula: 'Win rate по кожному Source', data: 'Source, Stage' },
                    { kpi: 'Velocity (deals/month)', purpose: 'Швидкість закриття угод', formula: 'Кількість виграних угод за місяць', data: 'Close Date, Stage' },
                    { kpi: 'Forecast accuracy (proxy)', purpose: 'Точність прогнозу', formula: 'Фактичні закриття / Прогноз на початок періоду', data: 'Close Date, Expected Close Date' }
                ]
            },
            'b2b-saas': {
                packageName: 'KPI пакет для B2B SaaS',
                kpis: [
                    { kpi: 'Win rate', purpose: 'Відсоток успішно закритих угод', formula: 'Угоди виграні / (Угоди виграні + Угоди втрачені)', data: 'Stage, Close Date' },
                    { kpi: 'Conversion by stage', purpose: 'Конверсія між стадіями', formula: 'Кількість на стадії N / Кількість на стадії N-1', data: 'Stage' },
                    { kpi: 'Sales cycle length', purpose: 'Середня тривалість циклу', formula: 'Середнє (Close Date - Created Date)', data: 'Created Date, Close Date' },
                    { kpi: 'Average deal size (ARR)', purpose: 'Середній річний дохід на угоду', formula: 'Сума (Amount) / Кількість угод', data: 'Amount' },
                    { kpi: 'Pipeline coverage', purpose: 'Покриття pipeline відносно цілі', formula: 'Сума pipeline / (Ціль / Win rate)', data: 'Amount, Stage' },
                    { kpi: 'Trial-to-paid conversion', purpose: 'Конверсія з trial в оплату', formula: 'Оплачені / Загальна кількість trial', data: 'Stage' },
                    { kpi: 'Source performance', purpose: 'Ефективність джерел лідів', formula: 'Win rate по кожному Source', data: 'Source, Stage' },
                    { kpi: 'Deals without next step', purpose: 'Угоди без наступного кроку', formula: 'COUNT де Next Step порожнє', data: 'Next Step' },
                    { kpi: 'Velocity (deals/month)', purpose: 'Швидкість закриття', formula: 'Кількість виграних угод за місяць', data: 'Close Date, Stage' },
                    { kpi: 'Churn risk deals', purpose: 'Угоди з ризиком втрати', formula: 'COUNT де Last Updated > 30 днів', data: 'Last Updated' },
                    { kpi: 'ACV (Annual Contract Value)', purpose: 'Річна вартість контракту', formula: 'Сума (Amount) помножена на місяці', data: 'Amount' }
                ]
            },
            'ecommerce': {
                packageName: 'KPI пакет для E-commerce',
                kpis: [
                    { kpi: 'Win rate', purpose: 'Відсоток успішно закритих угод', formula: 'Угоди виграні / (Угоди виграні + Угоди втрачені)', data: 'Stage, Close Date' },
                    { kpi: 'Conversion by stage', purpose: 'Конверсія між стадіями', formula: 'Кількість на стадії N / Кількість на стадії N-1', data: 'Stage' },
                    { kpi: 'Average deal size', purpose: 'Середній розмір угоди', formula: 'Сума (Amount) / Кількість угод', data: 'Amount' },
                    { kpi: 'Sales cycle length', purpose: 'Середня тривалість циклу', formula: 'Середнє (Close Date - Created Date)', data: 'Created Date, Close Date' },
                    { kpi: 'Cart abandonment rate', purpose: 'Відсоток покинутих кошиків', formula: 'Угоди втрачені на стадії "Кошик" / Загальна кількість', data: 'Stage' },
                    { kpi: 'Source performance', purpose: 'Ефективність каналів', formula: 'Win rate по кожному Source', data: 'Source, Stage' },
                    { kpi: 'Velocity (deals/month)', purpose: 'Швидкість закриття', formula: 'Кількість виграних угод за місяць', data: 'Close Date, Stage' },
                    { kpi: 'Pipeline coverage', purpose: 'Покриття pipeline', formula: 'Сума pipeline / (Ціль / Win rate)', data: 'Amount, Stage' },
                    { kpi: 'Repeat customer rate', purpose: 'Відсоток повторних покупок', formula: 'Угоди від Account з > 1 угодою', data: 'Account/Company' },
                    { kpi: 'Deals without next step', purpose: 'Угоди без наступного кроку', formula: 'COUNT де Next Step порожнє', data: 'Next Step' }
                ]
            },
            'consulting': {
                packageName: 'KPI пакет для консалтингу',
                kpis: [
                    { kpi: 'Win rate', purpose: 'Відсоток успішно закритих угод', formula: 'Угоди виграні / (Угоди виграні + Угоди втрачені)', data: 'Stage, Close Date' },
                    { kpi: 'Conversion by stage', purpose: 'Конверсія між стадіями', formula: 'Кількість на стадії N / Кількість на стадії N-1', data: 'Stage' },
                    { kpi: 'Sales cycle length', purpose: 'Середня тривалість циклу', formula: 'Середнє (Close Date - Created Date)', data: 'Created Date, Close Date' },
                    { kpi: 'Average deal size', purpose: 'Середній розмір угоди', formula: 'Сума (Amount) / Кількість угод', data: 'Amount' },
                    { kpi: 'Pipeline coverage', purpose: 'Покриття pipeline', formula: 'Сума pipeline / (Ціль / Win rate)', data: 'Amount, Stage' },
                    { kpi: 'Project duration (avg)', purpose: 'Середня тривалість проекту', formula: 'Середнє (Close Date - Created Date) для виграних', data: 'Created Date, Close Date' },
                    { kpi: 'Client retention rate', purpose: 'Відсоток повторних клієнтів', formula: 'Угоди від Account з > 1 угодою', data: 'Account/Company' },
                    { kpi: 'Source performance', purpose: 'Ефективність джерел', formula: 'Win rate по кожному Source', data: 'Source, Stage' },
                    { kpi: 'Deals without next step', purpose: 'Угоди без наступного кроку', formula: 'COUNT де Next Step порожнє', data: 'Next Step' },
                    { kpi: 'Velocity (deals/month)', purpose: 'Швидкість закриття', formula: 'Кількість виграних угод за місяць', data: 'Close Date, Stage' },
                    { kpi: 'Proposal acceptance rate', purpose: 'Відсоток прийнятих пропозицій', formula: 'Угоди виграні зі стадії "Пропозиція" / Загальна кількість пропозицій', data: 'Stage' }
                ]
            },
            'recruitment': {
                packageName: 'KPI пакет для рекрутингу / HR',
                kpis: [
                    { kpi: 'Win rate', purpose: 'Відсоток успішно закритих позицій', formula: 'Позиції закриті / (Позиції закриті + Позиції закриті)', data: 'Stage, Close Date' },
                    { kpi: 'Conversion by stage', purpose: 'Конверсія між стадіями', formula: 'Кількість на стадії N / Кількість на стадії N-1', data: 'Stage' },
                    { kpi: 'Time-to-fill', purpose: 'Час до закриття позиції', formula: 'Середнє (Close Date - Created Date)', data: 'Created Date, Close Date' },
                    { kpi: 'Average deal size', purpose: 'Середня вартість закриття', formula: 'Сума (Amount) / Кількість угод', data: 'Amount' },
                    { kpi: 'Pipeline coverage', purpose: 'Покриття pipeline', formula: 'Сума pipeline / (Ціль / Win rate)', data: 'Amount, Stage' },
                    { kpi: 'Candidate-to-placement rate', purpose: 'Конверсія кандидатів у розміщення', formula: 'Розміщені / Загальна кількість кандидатів', data: 'Stage' },
                    { kpi: 'Source performance', purpose: 'Ефективність джерел кандидатів', formula: 'Win rate по кожному Source', data: 'Source, Stage' },
                    { kpi: 'Client repeat rate', purpose: 'Відсоток повторних клієнтів', formula: 'Угоди від Account з > 1 угодою', data: 'Account/Company' },
                    { kpi: 'Deals without next step', purpose: 'Позиції без наступного кроку', formula: 'COUNT де Next Step порожнє', data: 'Next Step' },
                    { kpi: 'Velocity (placements/month)', purpose: 'Швидкість розміщення', formula: 'Кількість закритих позицій за місяць', data: 'Close Date, Stage' }
                ]
            }
        },
        northStar: {
            name: 'Виручка з нових контрактів',
            why: 'Головна метрика росту для B2B послуг / агенцій. Відображає здатність команди закривати нових клієнтів і масштабувати бізнес.'
        },
        leadingIndicators: [
            { name: 'Lead→Qualified rate', hint: 'Конверсія лідів у кваліфіковані' },
            { name: 'Meetings booked', hint: 'Кількість призначених зустрічей' },
            { name: 'Deals with next step', hint: 'Угоди з чітким наступним кроком' },
            { name: 'Sales cycle length (trend)', hint: 'Тенденція зміни тривалості циклу' },
            { name: 'Pipeline coverage', hint: 'Покриття пайплайну відносно цілі' },
            { name: 'Source performance', hint: 'Ефективність каналів лідів' },
            { name: 'Conversion by stage', hint: 'Конверсія між стадіями' }
        ],
        laggingIndicators: [
            { name: 'Win rate', hint: 'Відсоток успішних закриттів' },
            { name: 'Average deal size', hint: 'Середній розмір угоди' },
            { name: 'Revenue forecast 30/60', hint: 'Прогноз виручки на період' },
            { name: 'Pipeline coverage', hint: 'Покриття цілей пайплайном' },
            { name: 'Velocity (deals/month)', hint: 'Швидкість закриття угод' },
            { name: 'Client retention', hint: 'Відсоток повторних клієнтів' },
            { name: 'Forecast accuracy', hint: 'Точність прогнозів' }
        ],
        cadenceRows: [
            { role: 'Фаундер', frequency: 'Щотижня', focus: 'North Star, Win rate, Forecast 30/60' },
            { role: 'Sales', frequency: 'Щодня', focus: 'Pipeline, Next steps, Stale deals' },
            { role: 'Ops', frequency: 'Раз на 2 тижні', focus: 'Data quality, Conversion rates, Source performance' }
        ],
        columnsRequired: [
            { name: 'Stage', required: true },
            { name: 'Amount', required: true },
            { name: 'Owner', required: true },
            { name: 'Created Date', required: true },
            { name: 'Last Updated', required: true },
            { name: 'Next Step', required: true },
            { name: 'Close Date', required: true },
            { name: 'Expected Close Date', required: true }
        ],
        columnsRecommended: [
            { name: 'Source', required: false },
            { name: 'Next Step Date', required: false },
            { name: 'Loss Reason', required: false },
            { name: 'Account/Company', required: false },
            { name: 'Contact', required: false },
            { name: 'Notes', required: false }
        ],
        implementationTips: [
            'Почніть з 8 базових KPI (Win rate, Conversion by stage, Sales cycle, Average deal size, Pipeline coverage, Velocity, Deals without next step, Source performance) і лише потім додавайте розширені',
            'Закріпіть відповідальність за оновлення даних: призначте одного члена команди (RevOps або Sales Manager) відповідальним за якість та регулярність оновлень',
            'Один щотижневий ритуал KPI review на 20-30 хвилин: обговорюйте основні метрики, виявлені проблеми та дії на тиждень',
            'Автоматизуйте збір KPI де можливо: використовуйте формули в таблиці або простий скрипт для обчислення метрик',
            'Впровадіть "Definition of Done" для кожної стадії: чіткі критерії, що має бути заповнено перед переходом угоди далі',
            'Регулярно перевіряйте якість даних: раз на місяць перевіряйте, чи всі обов\'язкові поля заповнені, чи немає дублів',
            'Почніть з простоти: не намагайтесь відстежувати всі 15 KPI відразу, почніть з 5-6 найважливіших',
            'Використовуйте KPI для прийняття рішень: не збирайте метрики "про запас", визначте, які питання допоможуть відповісти ваші KPI'
        ]
    },
    pipelinePlaybookTab: {
        processed: false,
        stages: [
            {
                stage: 'Лід',
                goal: 'Вихідний контакт із потенційним клієнтом',
                dod: ['Джерело ліда зафіксовано', 'Перший контакт здійснено', 'Контактні дані заповнено'],
                requiredFields: ['Source', 'Contact', 'Created Date']
            },
            {
                stage: 'Кваліфіковано',
                goal: 'Підтверджено потребу, бюджет і роль приймача рішення',
                dod: ['Потреба/проблема визначена', 'Бюджет підтверджено або заплановано', 'Ключові контакти ідентифіковані'],
                requiredFields: ['Owner', 'Next Step', 'Next Step Date']
            },
            {
                stage: 'Пропозиція',
                goal: 'Надіслано пропозицію з чіткими критеріями успіху',
                dod: ['Пропозиція надіслана', 'Критерії успіху узгоджені', 'Очікувана дата закриття встановлена'],
                requiredFields: ['Amount', 'Expected Close Date', 'Next Step']
            },
            {
                stage: 'Переговори',
                goal: 'Активне обговорення умов і вирішення питань',
                dod: ['Відповіді на питання надано', 'Next step і дата зафіксовані', 'Close date оновлено'],
                requiredFields: ['Close Date', 'Next Step', 'Next Step Date']
            },
            {
                stage: 'Узгодження / Контракт',
                goal: 'Фінальне узгодження умов перед закриттям',
                dod: ['Умови узгоджено', 'Документи підготовлено', 'Наступний крок для закриття визначено'],
                requiredFields: ['Close Date', 'Next Step', 'Owner']
            },
            {
                stage: 'Виграно / Програно',
                goal: 'Фінальний статус угоди',
                dod: ['Дата закриття заповнена', 'Для програних: причина вказана', 'Документи або handoff завершено'],
                requiredFields: ['Close Date', 'Loss Reason (якщо програно)']
            }
        ],
        disciplineRules: [
            'Кожна активна угода має Next step + дату (Next Step Date)',
            'Owner обов\'язковий для всіх угод (призначений відповідальний)',
            'Close date обов\'язкова зі стадії "Переговори" (або Expected Close Date)',
            'Угода без оновлення > 14 днів = ризик (позначка/перегляд на pipeline review)',
            'Loss reason обов\'язкова для програних угод (для навчання команди)',
            'Source обов\'язкова для нових лідів (для оцінки каналів)',
            'Amount (сума) має бути числом, не текстом',
            'Всі зміни стадій супроводжуються оновленням Next Step і Next Step Date',
            'Очікувана дата закриття має бути реалістичною (не раніше ніж через 2 тижні)',
            'Угода без Owner > 3 днів = призначити відповідального',
            'Автоматичне оновлення Last Updated при зміні будь-якого поля',
            'Щомісячний аудит: % угод з заповненими обов\'язковими полями (ціль: > 95%)'
        ],
        governanceRows: [
            { role: 'Ops', responsibility: 'Щотижневий аудит якості даних', frequency: 'Щотижня', sla: 'Ескалація якщо <80/100' },
            { role: 'Sales', responsibility: 'Оновлення next step після кожного контакту', frequency: 'Щодня', sla: 'Next Step + дата обов\'язкові' },
            { role: 'Фаундер', responsibility: 'Weekly pipeline review', frequency: 'Щотижня', sla: '30 хв, фокус: stale, forecast' },
            { role: 'Sales', responsibility: 'Заповнення обов\'язкових полів при створенні угоди', frequency: 'Разово', sla: 'Owner, Source, Next Step' },
            { role: 'Ops', responsibility: 'Ревізія довідників Source/Loss reason', frequency: 'Раз на 2 тижні', sla: 'Актуалізація значень' }
        ],
        rituals: [
            'Weekly pipeline review (30 хв) — agenda: stale, next steps, top deals, forecast changes',
            'Daily 10 хв — top 3 ризики (угоди під ризиком закриття)',
            'Раз на 2 тижні — ревізія довідників Source/Loss reason',
            'Раз на місяць — ретроспектива втрачених угод (розбір причин програшу)',
            'Щотижневий ритуал оновлення: всі active угоди мають актуальний Next Step',
            'Квартальний аудит якості даних та compliance з правилами дисципліни'
        ],
        enablementSections: {
            qualifiedChecklist: [
                'Перевірити і зафіксувати: яка проблема вирішується?',
                'Підтвердити або оцінити бюджет (діапазон достатній)',
                'Визначити приймача рішення (DM), спонсора та впливових осіб',
                'Оцінити timing: коли потрібне рішення? (urgency)',
                'Перевірити: чи є авторитет для переміщення угоди далі?'
            ],
            crmDataCapture: [
                'Всі контакти з клієнтом (особи, ролі, email, телефон)',
                'Джерело ліда (Source) та campaign (якщо релевантно)',
                'Деталі пропозиції (Amount, терміни, умови)',
                'Кожен next step з датою та описом',
                'Причини програшу (Loss Reason) для навчання команди',
                'Ноти про важливі розмови або договореності'
            ],
            commonLossReasons: [
                'Вибір конкурента (дешевше / кращі умови)',
                'Бюджет не підтверджено / відкладено',
                'Зміна пріоритетів / internal politics',
                'Технічні обмеження / невідповідність продукту',
                'Timing не відповідає (не актуально зараз)',
                'Немає авторитету DM / не може прийняти рішення'
            ]
        },
        planQuickWins: [
            'Ввести обов\'язкові поля: Stage, Amount, Owner, Next Step, Next Step Date',
            'Узгодити 6 стадій pipeline з Definition of Done для кожної',
            'Призначити owners для всіх угод без відповідального',
            'Заповнити Source для всіх існуючих лідів',
            'Встановити Close Date для всіх угод на стадії "Переговори" та далі',
            'Оновити всі "завислі" угоди (Next Step + Next Step Date)'
        ],
        planTwoWeeks: [
            'Впровадити щотижневий Pipeline review (30 хв) з правилами оновлення',
            'Створити чек-лист для стадії "Кваліфіковано" (BANT: Budget, Authority, Need, Timing)',
            'Ввести довідник причин програшу і заповнити для закритих угод',
            'Налаштувати автоматичні нагадування: угода без Next Step > 7 днів',
            'Провести навчання команди по новим правилам дисципліни',
            'Створити шаблони для типової інформації на кожній стадії',
            'Встановити метрику compliance: % угод з заповненими обов\'язковими полями',
            'Задокументувати весь playbook у внутрішній wiki/конфлюенс',
            'Впровадити щомісячний аудит якості даних і compliance',
            'Створити quick reference guide для команди (1 сторінка)'
        ]
    },
    ideasTab: {
        variants: [
            {
                number: 1,
                title: 'Excel → BI Dashboard',
                badge: 'Найшвидший wow',
                targetTab: 'dashboard',
                tldr: 'Завантажили Excel/CSV → за 60 секунд бачимо воронку, KPI, прогноз',
                demo: [
                    'Завантажили Excel/CSV → за 60 секунд бачимо воронку, KPI, прогноз',
                    'Пояснення: "ось де злив", "ось чому цифри не сходяться"'
                ],
                mvp: [
                    'Upload (CSV/XLSX)',
                    'Auto-detect колонок + ручний mapping (Stage/Amount/Date/Owner)',
                    'Dashboard: Funnel + Conversion + Pipeline + Stale deals',
                    'Export PNG/PDF або "Copy summary"'
                ],
                motivation: [
                    '"Я нарешті бачу реальні цифри без аналітика"',
                    '"Не треба впроваджувати CRM/BI"',
                    '"Зробили за 10 хв, а не за тиждень"'
                ],
                metrics: [
                    'Activation: % хто дійшов до Dashboard',
                    'Aha: % хто натиснув Export/Save',
                    'WTP: "скільки заплатив би / підписка?"'
                ],
                upsell: [
                    'Weekly digest',
                    'Google Sheets sync',
                    'Cheap CRM connectors'
                ]
            },
            {
                number: 2,
                title: 'Fix My Sheet (Data Quality Cleaner)',
                badge: 'Фундамент для BI',
                targetTab: 'fix',
                tldr: 'Виявлення та виправлення хаосу в даних: дублікати, некоректні значення, пропуски',
                demo: [
                    '"Хаос" → дублікати, різні стадії, пропуски, зламані дати',
                    '"Generate cleaned file" → нормальна таблиця'
                ],
                mvp: [
                    'Profiling: missing %, duplicates, inconsistent categories',
                    'Normalization: mapping значень (Won/won/Closed Won → Won)',
                    'Dedup rules (email/company + fuzzy)',
                    'Export cleaned CSV/XLSX + лог "що змінено"'
                ],
                motivation: [
                    '"Нам не потрібен BI, бо дані спочатку треба привести до ладу"',
                    '"Це економить години щотижня"',
                    '"Без чистки будь-які дашборди — брехня"'
                ],
                metrics: [
                    '% файлів, де користувач застосував Fix',
                    '% хто повторно завантажує через тиждень',
                    'Time saved (самооцінка)'
                ],
                upsell: [
                    'Автоматична чистка при кожному оновленні',
                    'Правила/валідації + required columns'
                ]
            },
            {
                number: 3,
                title: 'CRM/Sheet → Forecast & Alerts',
                badge: 'Повернення щотижня',
                targetTab: 'forecast',
                tldr: 'Мінімум BI, максимум користі: прогноз та сигнали про угоди, які потребують уваги',
                demo: [
                    '"Ось прогноз на 30/60 днів"',
                    '"Ось 7 угод, які зависли і з\'їдають pipeline"',
                    '"Ось де падає конверсія цього тижня"'
                ],
                mvp: [
                    'Мінімальні поля: Stage + Amount + Close Date / Expected Close',
                    'Forecast: простий (stage-weighted або історичний baseline)',
                    'Alerts: stale deals, no next step, owner missing, close date overdue',
                    'Weekly email/Slack digest (можна без інтеграцій)'
                ],
                motivation: [
                    '"Мені не потрібні 20 графіків — мені потрібні сигнали, що робити"',
                    '"Це як аналітик, який щотижня приносить висновки"'
                ],
                metrics: [
                    'Weekly retention (повернення щотижня)',
                    'Open rate digest',
                    'Менше stale deals / більше оновлень pipeline'
                ],
                upsell: [
                    'Автоматичні tasks (список фоллоу-апів)',
                    'Playbook під тип бізнесу'
                ]
            },
            {
                number: 4,
                title: 'Ops Playbook Generator',
                badge: 'Процес',
                targetTab: 'pipeline',
                tldr: 'Генерація правил дисципліни та структурованого процесу продажів',
                demo: [
                    '"Мінімальний pipeline"',
                    'Правила "що має бути в кожній угоді"',
                    'SLA і ownership',
                    'Шаблон "як ми ведемо угоди"'
                ],
                mvp: [
                    'Wizard 7 питань (тип продажів, цикл, канали, ролі)',
                    'Playbook + checklist + policy',
                    'Шаблон таблиці "правильний pipeline" для копіювання'
                ],
                motivation: [
                    '"Нам не вистачає порядку, не дашбордів"',
                    '"Це як Sales Ops на старті"'
                ],
                metrics: [
                    '% хто реально впровадив правила (самооцінка)',
                    '% хто повернувся з новою таблицею через 2 тижні'
                ],
                upsell: [
                    'Автоматична перевірка compliance',
                    'Інтеграція в Trello/Notion'
                ]
            },
            {
                number: 5,
                title: 'Backlog Generator (BA-lite)',
                badge: 'План задач',
                tldr: 'Генерація пріоритизованого плану покращень з задачами, ролями та критеріями успіху',
                demo: [
                    '"Ось 10 задач, які зроблять продажі вимірюваними"',
                    'User stories + acceptance criteria + пріоритети',
                    'Експорт у Jira/Notion'
                ],
                mvp: [
                    'На базі профайлу даних + кількох відповідей: quick wins + 2-week plan',
                    'Формати: Markdown/Atlassian wiki/CSV'
                ],
                motivation: [
                    '"Ми знаємо, що погано, але не знаємо, що робити"',
                    '"BA дорогий — ми беремо план за €Х/міс"'
                ],
                metrics: [
                    '% хто експортував backlog',
                    '% хто повернувся "оновити план"'
                ],
                upsell: [
                    'Трекінг виконання',
                    'Рекомендації наступних кроків'
                ]
            }
        ]
    },
    toasts: []
};

// Ініціалізація
function init() {
    renderTabs();
    setupEventListeners();
    renderActiveTab();
}

// Налаштування обробників подій
function setupEventListeners() {
    // Таби генеруються в renderTabs(), обробники там же
}

// Рендер таб-бару
function renderTabs() {
    const container = document.getElementById('tabs-container');
    if (!container) return;
    
    container.innerHTML = TABS.map(tab => `
        <button class="tab-button ${state.activeTab === tab.id ? 'active' : ''}" 
                data-tab="${tab.id}" 
                id="tab-${tab.id}">
            ${tab.label}
        </button>
    `).join('');
    
    // Додати обробники подій
    container.querySelectorAll('.tab-button').forEach(button => {
        button.addEventListener('click', (e) => {
            if (state.isProcessing) return;
            const tabId = e.target.dataset.tab || e.target.closest('.tab-button')?.dataset.tab;
            if (tabId) {
                setActiveTab(tabId);
            }
        });
    });
}

// Перемикання вкладок
function setActiveTab(tabId) {
    // Захист: перевірка чи існує таб
    const tabExists = TABS.some(tab => tab.id === tabId);
    if (!tabExists) {
        console.warn(`Tab "${tabId}" not found, falling back to "ideas"`);
        tabId = 'ideas';
    }
    
    state.activeTab = tabId;
    
    // Оновлення UI вкладок
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active', 'tab-active');
    });
    const activeBtn = document.getElementById(`tab-${tabId}`);
    if (activeBtn) {
        activeBtn.classList.add('active', 'tab-active');
    }
    
    // Оновлення контенту
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    const activeContent = document.getElementById(`${tabId}-tab-content`);
    if (activeContent) {
        activeContent.classList.add('active');
    }
    
    renderActiveTab();
}

// Рендер активного табу
function renderActiveTab() {
    switch (state.activeTab) {
        case 'ideas':
            renderIdeasTab();
            break;
        case 'fix':
            renderFixTab();
            break;
        case 'dashboard':
            renderDashboardTab();
            break;
        case 'forecast':
            renderForecastTab();
            break;
        case 'kpi':
            renderKpiBuilderTab();
            break;
        case 'pipeline':
            renderPipelinePlaybookTab();
            break;
        case 'team':
            renderTeamTab();
            break;
        default:
            console.warn(`Unknown tab: ${state.activeTab}, falling back to ideas`);
            state.activeTab = 'ideas';
            renderIdeasTab();
    }
    renderToasts();
}

// Рендер залежно від активного табу (legacy, використовується renderActiveTab)
function render() {
    renderActiveTab();
}

// Початок імітації обробки
function startMockProcessing() {
    if (state.isProcessing) return;
    
    state.isProcessing = true;
    render();
    
    const startTime = Date.now();
    const duration = 7000; // 7 секунд
    let elapsed = 0;
    
    const progressInterval = setInterval(() => {
        elapsed = Date.now() - startTime;
        const progress = Math.min((elapsed / duration) * 100, 100);
        const remainingSeconds = Math.ceil((duration - elapsed) / 1000);
        
        // Оновлення прогрес-бара
        const progressBar = document.querySelector('.progress-bar');
        const progressText = document.querySelector('.progress-text');
        
        if (progressBar) {
            progressBar.style.width = `${progress}%`;
        }
        
        if (progressText) {
            progressText.textContent = `Обробка даних… ${remainingSeconds} с`;
        }
        
        if (elapsed >= duration) {
            clearInterval(progressInterval);
            finishProcessing();
        }
    }, 100);
}

// Завершення обробки
function finishProcessing() {
    state.isProcessing = false;
    
    if (state.activeTab === 'fix') {
        state.fixTab.processed = true;
    } else if (state.activeTab === 'dashboard') {
        state.dashboardTab.processed = true;
    } else if (state.activeTab === 'forecast') {
        state.forecastAlertsTab.processed = true;
        // Динаміка: якщо якість даних покращена (score > 42), зменшимо ризики
        if (state.fixTab.qualityScore > 42) {
            state.forecastAlertsTab.atRiskCount = Math.max(12, state.forecastAlertsTab.atRiskCount - 6);
            state.forecastAlertsTab.leakageAmount = Math.max(180000, state.forecastAlertsTab.leakageAmount - 80000);
        }
    } else if (state.activeTab === 'kpi') {
        state.kpiBuilderTab.processed = true;
    } else if (state.activeTab === 'pipeline') {
        state.pipelinePlaybookTab.processed = true;
    }
    
    render();
}

// Скидання стану
function reset() {
    state.isProcessing = false;
    if (state.activeTab === 'fix') {
        state.fixTab.processed = false;
        state.fixTab.qualityScore = 42;
    } else if (state.activeTab === 'dashboard') {
        state.dashboardTab.processed = false;
    } else if (state.activeTab === 'forecast') {
        state.forecastAlertsTab.processed = false;
        state.forecastAlertsTab.atRiskCount = 18;
        state.forecastAlertsTab.leakageAmount = 260000;
    } else if (state.activeTab === 'kpi') {
        state.kpiBuilderTab.processed = false;
    } else if (state.activeTab === 'pipeline') {
        state.pipelinePlaybookTab.processed = false;
    }
    render();
}

// Рендер залежно від активного табу
function render() {
    if (state.activeTab === 'ideas') {
        renderIdeasTab();
    } else if (state.activeTab === 'fix') {
        renderFixTab();
    } else if (state.activeTab === 'dashboard') {
        renderDashboardTab();
    } else if (state.activeTab === 'forecast') {
        renderForecastTab();
    } else if (state.activeTab === 'kpi') {
        renderKpiBuilderTab();
    } else if (state.activeTab === 'pipeline') {
        renderPipelinePlaybookTab();
    } else if (state.activeTab === 'team') {
        renderTeamTab();
    }
    renderToasts();
}

// Позначити варіант як candidate
function markAsCandidate(variantNumber) {
    showToast(`Додано в кандидати (демо): Варіант ${variantNumber}`);
}

// Перехід до варіанту MVP (залишено для сумісності, якщо використовується)
function tryVariant(tabId) {
    setActiveTab(tabId);
    showToast(`Перехід до вкладки "${getTabName(tabId)}"`);
}

// Отримання назви вкладки
function getTabName(tabId) {
    const names = {
        'ideas': 'Ідеї MVP',
        'fix': 'Очистити таблицю',
        'dashboard': 'Миттєвий дашборд',
        'forecast': 'Прогноз та сигнали',
        'kpi': 'Конструктор KPI',
        'pipeline': 'Пайплайн та правила'
    };
    return names[tabId] || tabId;
}

// Рендер вкладки "Ідеї MVP"
function renderIdeasTab() {
    const container = document.getElementById('ideas-tab-content');
    const variants = state.ideasTab.variants;
    
    // Визначення "Підходить як основна фіча" для кожного варіанту
    const mainFeatureMap = {
        1: 'Так',
        2: 'Так',
        3: 'Так',
        4: 'Можливо',
        5: 'Можливо'
    };
    
    const variantCardsHtml = variants.map(variant => `
        <div class="idea-card">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
                <div>
                    <div style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 0.5rem;">
                        <strong>Підходить як основна фіча:</strong> ${mainFeatureMap[variant.number]}
                    </div>
                </div>
                <span class="badge badge-medium">${variant.badge}</span>
            </div>
            <div class="idea-card-header">
                <h3 class="idea-card-title">Варіант ${variant.number}: ${variant.title}</h3>
                ${variant.targetTab ? `<p style="font-size: 0.875rem; color: var(--text-secondary); margin-top: 0.5rem; margin-bottom: 0;">Відкрити демо-вкладку: <strong>${getTabLabel(variant.targetTab)}</strong></p>` : ''}
            </div>
            <p class="idea-card-tldr">${variant.tldr}</p>
            
            <div class="idea-section">
                <h4 class="idea-section-title">Що показуємо на демо</h4>
                <ul class="idea-section-list">
                    ${variant.demo.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
            
            <div class="idea-section">
                <h4 class="idea-section-title">MVP (мінімум)</h4>
                <ul class="idea-section-list">
                    ${variant.mvp.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
            
            <div class="idea-section">
                <h4 class="idea-section-title">Мотивація (чому куплять)</h4>
                <ul class="idea-section-list">
                    ${variant.motivation.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
            
            <div class="idea-section">
                <h4 class="idea-section-title">Метрики успіху пілоту</h4>
                <ul class="idea-section-list">
                    ${variant.metrics.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
            
            <div class="idea-section">
                <h4 class="idea-section-title">Далі (upsell)</h4>
                <ul class="idea-section-list">
                    ${variant.upsell.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
            ${variant.targetTab ? `
            <div style="margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid var(--border-color);">
                <button class="btn btn-primary" onclick="setActiveTab('${variant.targetTab}')" style="width: 100%;">
                    Спробувати цей варіант →
                </button>
            </div>
            ` : ''}
        </div>
    `).join('');
    
    container.innerHTML = `
        <div class="card">
            <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                <span class="badge badge-info">Brainstorm</span>
            </div>
            <h1 class="card-title" style="margin-bottom: 1rem;">Business Analyst як сервіс для стартапів</h1>
            <div style="font-size: 1.125rem; color: var(--text-secondary); line-height: 1.8;">
                <p style="margin-bottom: 1rem;">
                    Продукт частково заміняє BA/RevOps там, де немає бюджету/потреби в фултайм BA.
                </p>
                <p style="margin-bottom: 1rem;">
                    Ми даємо результат у форматі BA-артефактів: Executive Summary → Findings → Recommendations → план на 2 тижні.
                </p>
                <p>
                    На демо інвесторам ми формуємо одну "killer feature", яку будемо продавати.
                </p>
            </div>
        </div>
        
        <div class="card" style="background: #fff3cd; border: 2px solid #ffc107; margin-bottom: 2rem;">
            <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                <span class="badge badge-medium" style="background: #dc2626; color: white;">Killer feature</span>
            </div>
            <h3 class="card-subtitle" style="margin-bottom: 1rem; color: #92400e;">Важливо: ми обираємо лише 1 ідею</h3>
            <ul class="executive-summary-list" style="margin-top: 0; color: #78350f;">
                <li><strong>Нижче — 5 варіантів. Це не набір фіч, які ми робимо разом.</strong></li>
                <li><strong>Наша ціль: обрати 1 основний варіант (killer feature) для MVP.</strong></li>
                <li>Опційно: додати 1–2 допоміжні модулі лише якщо вони підсилюють основну цінність.</li>
            </ul>
            <div style="margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid #ffc107;">
                <p style="font-weight: 600; margin-bottom: 0.5rem; color: #92400e;">Правило вибору:</p>
                <ul class="executive-summary-list" style="margin-top: 0; color: #78350f;">
                    <li><strong>Основна фіча</strong> = найбільший wow + найшвидше доведення цінності.</li>
                    <li><strong>Допоміжні</strong> = роблять результат схожим на роботу BA за 2–6 тижнів.</li>
                </ul>
            </div>
        </div>
        
        <div class="card">
            <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                <span class="badge badge-success">MVP scope</span>
            </div>
            <h3 class="card-subtitle" style="margin-bottom: 1rem;">Що має бути в MVP (база)</h3>
            <ul class="executive-summary-list" style="margin-top: 0;">
                <li>Єдине натискання "Залити дані" → результат (демо-обробка 7 сек у продукті).</li>
                <li>Executive Summary (1 хв читання)</li>
                <li>Findings + Recommendations (стратегічно, не дрібні технічні правки)</li>
                <li>Мінімальний артефакт: "Скопіювати звіт" або "Завантажити .md"</li>
                <li>Нуль налаштувань: працює навіть з Excel/Sheets</li>
                <li>Один зрозумілий use-case, без розпорошення</li>
                <li>Демонстраційні мок-дані (для презентації)</li>
                <li>Чітка метрика "успіху пілоту"</li>
            </ul>
        </div>
        
        <div class="card" style="background: var(--bg-secondary); margin-bottom: 2rem;">
            <h3 class="card-subtitle" style="margin-bottom: 1rem;">Навіщо цей список ідей</h3>
            <ul class="executive-summary-list" style="margin-top: 0;">
                <li>Візуалізувати можливі напрямки</li>
                <li>Швидко знайти killer feature</li>
                <li>Перевірити попит на різних типах болю</li>
                <li>Не будувати зайвого</li>
            </ul>
        </div>
        
        <div class="card" style="background: var(--bg-secondary); margin-bottom: 2rem;">
            <h3 class="card-subtitle" style="margin-bottom: 1rem;">Як читати цей екран</h3>
            <ul class="executive-summary-list" style="margin-top: 0;">
                <li><strong>Що показуємо на демо</strong> — сценарій на 60–120 секунд</li>
                <li><strong>MVP (мінімум)</strong> — що обов'язково має бути в першій версії</li>
                <li><strong>Мотивація</strong> — чому маленькі команди готові платити</li>
                <li><strong>Метрики пілоту</strong> — як зрозуміти, що ідея працює</li>
                <li><strong>Далі (upsell)</strong> — що додати після першого попиту</li>
            </ul>
        </div>
        
        <div class="card" style="background: var(--bg-secondary); margin-bottom: 2rem;">
            <h3 class="card-subtitle" style="margin-bottom: 1rem;">Як вибрати варіант (обираємо 1 основний)</h3>
            <ul class="executive-summary-list" style="margin-top: 0;">
                <li>Якщо дані хаотичні → <strong>Варіант 2</strong></li>
                <li>Якщо хочуть цифри негайно → <strong>Варіант 1</strong></li>
                <li>Якщо хочуть "що робити" щотижня → <strong>Варіант 3</strong></li>
                <li>Якщо немає процесу → <strong>Варіант 4</strong></li>
                <li>Якщо треба план для команди → <strong>Варіант 5</strong></li>
            </ul>
        </div>
        
        <div class="ideas-grid">
            ${variantCardsHtml}
        </div>
    `;
}

// Рендер вкладки "Очистити таблицю"
function renderFixTab() {
    const container = document.getElementById('fix-tab-content');
    
    if (!state.fixTab.processed && !state.isProcessing) {
        // Початковий стан
        container.innerHTML = `
            <div class="card">
                <h1 class="card-title" style="margin-bottom: 0.5rem;">${getTabLabel('fix')}</h1>
                <p style="font-size: 1.125rem; color: var(--text-secondary); margin-bottom: 2rem; line-height: 1.8;">
                    За 7 секунд демо ми показуємо формат результату, який BA робить за 2–3 тижні.<br>
                    Вихід: Executive Summary → Findings → Root Causes → Recommendations + Data Policy.
                </p>
            </div>
            
            <div class="card" style="background: var(--bg-secondary);">
                <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                    <span class="badge badge-info">BA report</span>
                    <span class="badge badge-success">Demo</span>
                </div>
                <h3 class="card-subtitle" style="margin-bottom: 1rem;">BA Deliverable за 7 секунд</h3>
                <ul class="executive-summary-list" style="margin-top: 0;">
                    <li><strong>Роль:</strong> Business Analyst / RevOps (part-time)</li>
                    <li><strong>Формат:</strong> Executive Summary → Findings → Recommendations</li>
                    <li><strong>Артефакти:</strong> Data Policy + cleaned шаблон + план на 2 тижні</li>
                    <li><strong>Ефект:</strong> прогноз і звітність перестають брехати</li>
                </ul>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle" style="margin-bottom: 1.5rem;">Що ви отримаєте</h2>
                <ul class="executive-summary-list" style="margin-top: 0;">
                    <li><strong>Executive Summary</strong> на 1 сторінку</li>
                    <li><strong>Список системних проблем</strong> + бізнес-наслідки</li>
                    <li><strong>Data Policy</strong> (стандарти введення даних)</li>
                    <li><strong>План впровадження</strong> на 2 тижні</li>
                </ul>
                <div class="button-group" style="margin-top: 2rem;">
                    <button class="btn btn-primary" onclick="startMockProcessing()">Залити дані</button>
                </div>
            </div>
        `;
    } else if (state.isProcessing) {
        // Стан обробки
        container.innerHTML = `
            <div class="card">
                <div class="progress-container">
                    <div class="progress-label">
                        <span>Обробка даних</span>
                        <span>0%</span>
                    </div>
                    <div class="progress-bar-wrapper">
                        <div class="progress-bar" style="width: 0%"></div>
                    </div>
                    <div class="progress-text">Обробка даних… 7 с</div>
                </div>
            </div>
        `;
    } else {
        // Результати після обробки
        const observationsHtml = state.fixTab.observations.map(obs => `
            <li class="issue-item">
                <span class="issue-text">${obs.text}</span>
                <span class="badge badge-${obs.severity}">
                    ${obs.severity === 'high' ? 'Висока' : obs.severity === 'medium' ? 'Середня' : 'Низька'}
                </span>
            </li>
        `).join('');
        
        const normalizationHtml = state.fixTab.normalization.map(item => `
            <tr>
                <td>${item.raw}</td>
                <td>${item.normalized}</td>
            </tr>
        `).join('');
        
        const executiveSummaryHtml = state.fixTab.executiveSummary.slice(0, 6).map(point => `<li>${point}</li>`).join('');
        const findingsHtml = state.fixTab.observations.map(obs => `
            <li class="issue-item">
                <span class="issue-text"><strong>[${obs.severity === 'high' ? 'Висока' : obs.severity === 'medium' ? 'Середня' : 'Низька'}]</strong> ${obs.text}</span>
            </li>
        `).join('');
        const rootCausesHtml = state.fixTab.rootCauses.map(cause => `<li>${cause}</li>`).join('');
        const quickWinsHtml = state.fixTab.quickWins.map(win => `<li>${win}</li>`).join('');
        const twoWeeksPlanHtml = state.fixTab.twoWeeksPlan.map(plan => `<li>${plan}</li>`).join('');
        const operationalRulesHtml = state.fixTab.operationalRules.map(rule => `<li>${rule}</li>`).join('');
        const dataPolicyHtml = state.fixTab.dataPolicy.map(rule => `<li>${rule}</li>`).join('');
        
        container.innerHTML = `
            <div class="card">
                <h1 class="card-title" style="margin-bottom: 0.5rem;">${getTabLabel('fix')}</h1>
                <p style="font-size: 1.125rem; color: var(--text-secondary); margin-bottom: 1.5rem; line-height: 1.8;">
                    За 7 секунд демо ми показуємо формат результату, який BA робить за 2–3 тижні.<br>
                    Вихід: Executive Summary → Findings → Root Causes → Recommendations + Data Policy.
                </p>
            </div>
            
            <div class="card">
                <h2 class="card-title">Оцінка якості даних</h2>
                <div class="quality-score">
                    <div class="score-value">${state.fixTab.qualityScore}</div>
                    <div class="score-max">/100</div>
                </div>
                <div class="progress-bar-wrapper" style="margin-top: 1rem;">
                    <div class="progress-bar" style="width: ${state.fixTab.qualityScore}%"></div>
                </div>
                <div class="score-insight" style="margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid var(--border-color);">
                    <p style="color: var(--text-secondary); line-height: 1.8;">
                        Поточна якість даних ${state.fixTab.qualityScore}/100 створює ризики для надійного прогнозування та управління продажами. 
                        Відсутність стандартизованих процесів призводить до того, що pipeline не відображає реальність, а команда витрачає значний час на ручне формування звітів. 
                        Без покращення якості даних неможливо побудувати стабільні метрики конверсії та ефективно контролювати прогрес угод.
                    </p>
                </div>
            </div>
            
            <div class="card">
                <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                    <span class="badge badge-info">BA report</span>
                </div>
                <h2 class="card-subtitle">Executive Summary</h2>
                <ul class="executive-summary-list">
                    ${executiveSummaryHtml}
                </ul>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle">Ключові спостереження (Findings)</h2>
                <ul class="issues-list">
                    ${findingsHtml}
                </ul>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle">Root Causes (чому так сталося)</h2>
                <ul class="executive-summary-list">
                    ${rootCausesHtml}
                </ul>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle">Recommendations (стратегічно)</h2>
                <div style="margin-top: 1.5rem;">
                    <h3 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 1rem; color: var(--primary-color);">
                        Швидкі перемоги (1 день)
                    </h3>
                    <ol class="recommendations-list">
                        ${quickWinsHtml}
                    </ol>
                </div>
                <div style="margin-top: 2rem;">
                    <h3 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 1rem; color: var(--primary-color);">
                        План на 2 тижні
                    </h3>
                    <ol class="recommendations-list">
                        ${twoWeeksPlanHtml}
                    </ol>
                </div>
                <div style="margin-top: 2rem;">
                    <h3 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 1rem; color: var(--primary-color);">
                        Операційні правила (назавжди)
                    </h3>
                    <ol class="recommendations-list">
                        ${operationalRulesHtml}
                    </ol>
                </div>
            </div>
            
            <div class="card">
                <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                    <span class="badge badge-success">Policy</span>
                </div>
                <h2 class="card-subtitle">Data Policy (preview)</h2>
                <ol class="recommendations-list">
                    ${dataPolicyHtml}
                </ol>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle">Артефакти (що ви отримуєте)</h2>
                <ul class="executive-summary-list" style="list-style: none; padding-left: 0;">
                    <li style="display: flex; align-items: center; margin-bottom: 0.75rem;">
                        <input type="checkbox" checked readonly style="margin-right: 0.75rem; width: 18px; height: 18px;">
                        <span>Очищений шаблон таблиці (демо)</span>
                    </li>
                    <li style="display: flex; align-items: center; margin-bottom: 0.75rem;">
                        <input type="checkbox" checked readonly style="margin-right: 0.75rem; width: 18px; height: 18px;">
                        <span>Data Policy (правила)</span>
                    </li>
                    <li style="display: flex; align-items: center; margin-bottom: 0.75rem;">
                        <input type="checkbox" checked readonly style="margin-right: 0.75rem; width: 18px; height: 18px;">
                        <span>План впровадження на 2 тижні</span>
                    </li>
                    <li style="display: flex; align-items: center;">
                        <input type="checkbox" checked readonly style="margin-right: 0.75rem; width: 18px; height: 18px;">
                        <span>Стислий звіт для фаундера</span>
                    </li>
                </ul>
            </div>
            
            <div class="button-group">
                <button class="btn btn-primary" onclick="generateCleanedFile()">Згенерувати cleaned шаблон (демо)</button>
                <button class="btn btn-secondary" onclick="downloadDataPolicy()">Завантажити Data Policy</button>
                <button class="btn btn-danger" onclick="reset()">Скинути</button>
            </div>
        `;
    }
}

// Рендер вкладки "Миттєвий дашборд"
function renderDashboardTab() {
    const container = document.getElementById('dashboard-tab-content');
    
    if (!state.dashboardTab.processed && !state.isProcessing) {
        // Початковий стан
        container.innerHTML = `
            <div class="card">
                <h1 class="card-title" style="margin-bottom: 0.5rem;">${getTabLabel('dashboard')}</h1>
                <p style="font-size: 1.125rem; color: var(--text-secondary); margin-bottom: 2rem; line-height: 1.8;">
                    Швидкий зріз продажів: воронка, конверсії, ризики, і 3 рішення на тиждень.<br>
                    Формат заміняє BA part-time для стартапів без бюджету на full-time.
                </p>
            </div>
            
            <div class="card" style="background: var(--bg-secondary);">
                <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                    <span class="badge badge-info">BA report</span>
                    <span class="badge badge-success">Demo</span>
                </div>
                <h3 class="card-subtitle" style="margin-bottom: 1rem;">BA Deliverable за 7 секунд</h3>
                <ul class="executive-summary-list" style="margin-top: 0;">
                    <li><strong>Роль:</strong> BA/RevOps part-time</li>
                    <li><strong>Вихід:</strong> Snapshot → Findings → Next moves</li>
                    <li><strong>Артефакт:</strong> короткий звіт .md для фаундера/інвестора</li>
                    <li><strong>Ефект:</strong> ясність + контроль без BI/CRM</li>
                </ul>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle" style="margin-bottom: 1.5rem;">Що ви отримаєте</h2>
                <ul class="executive-summary-list" style="margin-top: 0;">
                    <li><strong>1 сторінка KPI + воронка</strong></li>
                    <li><strong>Діагноз:</strong> де злив і чому</li>
                    <li><strong>3 пріоритети тижня + план на 7 днів</strong></li>
                </ul>
                <div class="button-group" style="margin-top: 2rem;">
                    <button class="btn btn-primary" onclick="startMockProcessing()">Залити дані</button>
                    <button class="btn btn-secondary" onclick="showDashboardDemo()">Показати демо</button>
                </div>
            </div>
        `;
    } else if (state.isProcessing) {
        // Стан обробки
        container.innerHTML = `
            <div class="card">
                <div class="progress-container">
                    <div class="progress-label">
                        <span>Обробка даних</span>
                        <span>0%</span>
                    </div>
                    <div class="progress-bar-wrapper">
                        <div class="progress-bar" style="width: 0%"></div>
                    </div>
                    <div class="progress-text">Обробка даних… 7 с</div>
                </div>
            </div>
        `;
    } else {
        // Результати після обробки
        const dashboard = state.dashboardTab;
        const kpi = dashboard.kpi;
        const maxFunnelAmount = Math.max(...dashboard.funnel.map(s => s.amount));
        
        const execSummaryHtml = dashboard.execSummary.map(point => `<li>${point}</li>`).join('');
        
        const funnelHtml = dashboard.funnel.map(stage => {
            const percentage = maxFunnelAmount > 0 ? (stage.amount / maxFunnelAmount) * 100 : (stage.count / dashboard.funnel[0].count) * 100;
            const displayAmount = stage.amount > 0 ? `₴${(stage.amount / 1000).toFixed(0)}к` : '';
            return `
                <li class="funnel-item">
                    <div class="funnel-header">
                        <div>
                            <span style="font-weight: 600;">${stage.stage}</span>
                            <span style="margin-left: 1rem; color: var(--text-secondary);">${stage.count} угод ${displayAmount}</span>
                        </div>
                    </div>
                    <div style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 0.5rem; margin-top: 0.25rem;">
                        ${stage.actionHint}
                    </div>
                    <div class="funnel-bar-wrapper">
                        <div class="funnel-bar" style="width: ${percentage}%">${stage.count}</div>
                    </div>
                </li>
            `;
        }).join('');
        
        const conversionsHtml = dashboard.conversions.map(conv => {
            const ratingClass = conv.rating === 'good' ? 'badge badge-low' : conv.rating === 'medium' ? 'badge badge-medium' : 'badge badge-high';
            const ratingText = conv.rating === 'good' ? 'Добре' : conv.rating === 'medium' ? 'Ок' : 'Слабко';
            return `
                <div class="conversion-item">
                    <div class="conversion-label">${conv.from}</div>
                    <div class="conversion-value">${conv.value}%</div>
                    <div style="font-size: 0.875rem; color: var(--text-secondary); margin-top: 0.5rem;">${conv.comment}</div>
                    <span class="${ratingClass}" style="margin-top: 0.5rem; display: inline-block;">${ratingText}</span>
                </div>
            `;
        }).join('');
        
        const problemsHtml = dashboard.problems.map(prob => `
            <div class="problem-card-detailed">
                <div class="problem-title">${prob.issue}</div>
                <div class="problem-impact">Чому важливо: ${prob.impact}</div>
                <div class="problem-recommendation">Рекомендована дія: ${prob.recommendation}</div>
            </div>
        `).join('');
        
        const quickWinsHtml = dashboard.planQuickWins.map(win => `<li>${win}</li>`).join('');
        const twoWeeksHtml = dashboard.planTwoWeeks.map(plan => `<li>${plan}</li>`).join('');
        
        container.innerHTML = `
            <div class="kpi-grid">
                <div class="kpi-card">
                    <div class="kpi-label">Сума пайплайну</div>
                    <div class="kpi-value">₴${(kpi.pipelineSum / 1000).toFixed(0)}к</div>
                    <div class="kpi-insight">${dashboard.kpiInsights.pipelineSum}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-label">Win rate</div>
                    <div class="kpi-value">${kpi.winRate}%</div>
                    <div class="kpi-insight">${dashboard.kpiInsights.winRate}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-label">Середній чек</div>
                    <div class="kpi-value">₴${(kpi.avgDeal / 1000).toFixed(0)}к</div>
                    <div class="kpi-insight">${dashboard.kpiInsights.avgDeal}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-label">Завислі угоди</div>
                    <div class="kpi-value">${kpi.staleDeals}</div>
                    <div class="kpi-insight">${dashboard.kpiInsights.staleDeals}</div>
                </div>
            </div>
            
            <div class="card">
                <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                    <span class="badge badge-info">BA report</span>
                </div>
                <h2 class="card-subtitle">Executive Summary (1 хв читання)</h2>
                <ul class="executive-summary-list">
                    ${execSummaryHtml}
                </ul>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle">Воронка (де злив)</h2>
                <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1rem;">Мета: показати bottleneck</p>
                <ul class="funnel-list">
                    ${funnelHtml}
                </ul>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle">Конверсії між стадіями</h2>
                <div class="conversion-grid">
                    ${conversionsHtml}
                </div>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle">Key Findings + Next moves</h2>
                <div class="problems-grid">
                    ${problemsHtml}
                </div>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle">План на 7 днів (3 пріоритети)</h2>
                <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1.5rem;">
                    3 речі, які дадуть найбільший ефект за тиждень
                </p>
                <div class="plan-grid">
                    ${dashboard.weekPriorities.map(priority => `
                        <div style="border: 1px solid var(--border-color); border-radius: var(--radius); padding: 1.25rem; background: var(--bg-secondary);">
                            <h3 style="font-size: 1rem; font-weight: 600; margin-bottom: 0.75rem; color: var(--primary-color);">
                                ${priority.title}
                            </h3>
                            <div style="font-size: 0.95rem; margin-bottom: 0.75rem; color: var(--text-primary);">
                                <strong>Дія:</strong> ${priority.action}
                            </div>
                            <div style="font-size: 0.875rem; color: var(--text-secondary);">
                                <strong>Ефект:</strong> ${priority.impact}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="button-group">
                <button class="btn btn-primary" onclick="copyDashboardReport()">Скопіювати board-ready звіт</button>
                <button class="btn btn-secondary" onclick="downloadDashboardReport()">Завантажити snapshot.md</button>
                <button class="btn btn-danger" onclick="reset()">Скинути</button>
            </div>
        `;
    }
}

// Показати демо дашборду (миттєво)
function showDashboardDemo() {
    state.dashboardTab.processed = true;
    render();
}

// Рендер вкладки "Прогноз та сигнали"
function renderForecastTab() {
    const container = document.getElementById('forecast-tab-content');
    
    if (!state.forecastAlertsTab.processed && !state.isProcessing) {
        // Початковий стан
        container.innerHTML = `
            <div class="card">
                <h1 class="card-title" style="margin-bottom: 0.5rem;">${getTabLabel('forecast')}</h1>
                <p style="font-size: 1.125rem; color: var(--text-secondary); margin-bottom: 2rem; line-height: 1.8;">
                    Прогноз на 30/60 днів + сигнали ризику в пайплайні.<br>
                    Ви отримуєте список дій на тиждень замість 20 графіків.
                </p>
            </div>
            
            <div class="card" style="background: var(--bg-secondary);">
                <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                    <span class="badge badge-info">BA report</span>
                    <span class="badge badge-success">Demo</span>
                </div>
                <h3 class="card-subtitle" style="margin-bottom: 1rem;">BA Deliverable за 7 секунд</h3>
                <ul class="executive-summary-list" style="margin-top: 0;">
                    <li><strong>Роль:</strong> BA/RevOps part-time</li>
                    <li><strong>Вихід:</strong> Forecast → Alerts → Weekly priorities</li>
                    <li><strong>Артефакт:</strong> weekly digest для команди (копіювання/файл)</li>
                    <li><strong>Ефект:</strong> дисципліна пайплайну + прогнозованість</li>
                </ul>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle" style="margin-bottom: 1.5rem;">Що ви отримаєте</h2>
                <ul class="executive-summary-list" style="margin-top: 0;">
                    <li><strong>Прогноз 30/60 днів</strong> (простий, але практичний)</li>
                    <li><strong>Впевненість прогнозу</strong> (0–100)</li>
                    <li><strong>Список сигналів ризику</strong> з діями</li>
                    <li><strong>Weekly digest + 3 пріоритети тижня</strong></li>
                </ul>
                <div class="button-group" style="margin-top: 2rem;">
                    <button class="btn btn-primary" onclick="startMockProcessing()">Залити дані</button>
                    <button class="btn btn-secondary" onclick="showForecastDemo()">Показати демо</button>
                </div>
            </div>
        `;
    } else if (state.isProcessing) {
        // Стан обробки
        container.innerHTML = `
            <div class="card">
                <div class="progress-container">
                    <div class="progress-label">
                        <span>Обробка даних</span>
                        <span>0%</span>
                    </div>
                    <div class="progress-bar-wrapper">
                        <div class="progress-bar" style="width: 0%"></div>
                    </div>
                    <div class="progress-text">Обробка даних… 7 с</div>
                </div>
            </div>
        `;
    } else {
        // Результати після обробки
        const forecast = state.forecastAlertsTab;
        
        const execSummaryHtml = forecast.execSummary.map(point => `<li>${point}</li>`).join('');
        
        const alertsHtml = forecast.alerts.map(alert => `
            <li class="issue-item" style="display: flex; align-items: flex-start; gap: 0.75rem; padding: 0.75rem 0; border-bottom: 1px solid var(--border-light);">
                <span class="badge badge-${alert.severity}" style="flex-shrink: 0;">
                    ${alert.severity === 'high' ? 'Високий' : alert.severity === 'medium' ? 'Середній' : 'Низький'}
                </span>
                <div style="flex: 1;">
                    <div style="font-weight: 500; margin-bottom: 0.25rem;">${alert.text}</div>
                    <div style="font-size: 0.875rem; color: var(--text-secondary);">→ ${alert.action}</div>
                </div>
            </li>
        `).join('');
        
        const prioritiesHtml = forecast.priorities.map(priority => `
            <div style="border: 1px solid var(--border-color); border-radius: var(--radius); padding: 1.25rem; background: var(--bg-secondary);">
                <h3 style="font-size: 1rem; font-weight: 600; margin-bottom: 0.75rem; color: var(--primary-color);">
                    ${priority.title}
                </h3>
                <div style="font-size: 0.95rem; margin-bottom: 0.75rem; color: var(--text-primary);">
                    <strong>Дія:</strong> ${priority.action}
                </div>
                <div style="font-size: 0.875rem; color: var(--text-secondary);">
                    <strong>Ефект:</strong> ${priority.impact}
                </div>
            </div>
        `).join('');
        
        container.innerHTML = `
            <div class="card">
                <h1 class="card-title" style="margin-bottom: 0.5rem;">${getTabLabel('forecast')}</h1>
                <p style="font-size: 1.125rem; color: var(--text-secondary); margin-bottom: 1.5rem; line-height: 1.8;">
                    Прогноз на 30/60 днів + сигнали ризику в пайплайні.<br>
                    Ви отримуєте список дій на тиждень замість 20 графіків.
                </p>
            </div>
            
            <div class="kpi-grid" style="grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));">
                <div class="kpi-card">
                    <div class="kpi-label">Прогноз 30 днів</div>
                    <div class="kpi-value">₴${(forecast.forecast30 / 1000).toFixed(0)}к</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-label">Прогноз 60 днів</div>
                    <div class="kpi-value">₴${(forecast.forecast60 / 1000).toFixed(0)}к</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-label">Угоди під ризиком</div>
                    <div class="kpi-value">${forecast.atRiskCount}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-label">Потенційний витік</div>
                    <div class="kpi-value">₴${(forecast.leakageAmount / 1000).toFixed(0)}к</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-label">Впевненість прогнозу</div>
                    <div class="kpi-value">${forecast.confidenceScore}/100</div>
                    <div class="kpi-insight" style="font-size: 0.85rem; margin-top: 0.5rem;">
                        Висока впевненість = дані заповнені та угоди регулярно оновлюються.
                    </div>
                </div>
            </div>
            
            <div class="card">
                <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                    <span class="badge badge-info">BA report</span>
                </div>
                <h2 class="card-subtitle">Executive Summary</h2>
                <ul class="executive-summary-list">
                    ${execSummaryHtml}
                </ul>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle">Сигнали (Alerts) з діями</h2>
                <ul class="issues-list" style="list-style: none; padding-left: 0;">
                    ${alertsHtml}
                </ul>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle">3 пріоритети тижня</h2>
                <div class="plan-grid" style="grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.25rem;">
                    ${prioritiesHtml}
                </div>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle">Weekly digest (для Slack/Email)</h2>
                <div class="digest-box" style="background: var(--bg-secondary); padding: 1.25rem; border-radius: var(--radius); border: 1px solid var(--border-color);">
                    <pre class="digest-text" style="margin: 0; white-space: pre-wrap; font-family: inherit; font-size: 0.9rem; line-height: 1.6;">${forecast.digestText}</pre>
                </div>
                <div class="button-group" style="margin-top: 1.5rem;">
                    <button class="btn btn-secondary" onclick="copyDigest()">Скопіювати digest</button>
                    <button class="btn btn-secondary" onclick="downloadDigestTxt()">Завантажити digest.txt</button>
                </div>
            </div>
            
            <div class="card" style="background: var(--bg-secondary);">
                <h3 style="font-size: 1rem; font-weight: 600; margin-bottom: 1rem;">Що підвищує впевненість прогнозу</h3>
                <ul class="executive-summary-list" style="margin-top: 0; font-size: 0.9rem;">
                    <li>Owner заповнений</li>
                    <li>Next step заповнений</li>
                    <li>Close date актуальна</li>
                    <li>Оновлення угоди за останні 14 днів</li>
                </ul>
            </div>
            
            <div class="button-group">
                <button class="btn btn-danger" onclick="reset()">Скинути</button>
            </div>
        `;
    }
}

// Показати демо прогнозу (миттєво)
function showForecastDemo() {
    state.forecastAlertsTab.processed = true;
    render();
}

// Рендер вкладки "Конструктор KPI"
function renderKpiBuilderTab() {
    const container = document.getElementById('kpi-tab-content');
    
    if (!state.kpiBuilderTab.processed && !state.isProcessing) {
        // Початковий стан
        const businessTypesOptions = state.kpiBuilderTab.businessTypes.map(bt => 
            `<option value="${bt.value}" ${bt.value === state.kpiBuilderTab.selectedBusinessType ? 'selected' : ''}>${bt.label}</option>`
        ).join('');
        
        container.innerHTML = `
            <div class="card">
                <h1 class="card-title" style="margin-bottom: 0.5rem;">${getTabLabel('kpi')}</h1>
                <p style="font-size: 1.125rem; color: var(--text-secondary); margin-bottom: 2rem; line-height: 1.8;">
                    Набір KPI під ваш тип бізнесу + визначення + мінімальні дані для збору.<br>
                    Ви отримуєте KPI-документ як артефакт BA за 2–3 тижні — у демо за 7 секунд.
                </p>
            </div>
            
            <div class="card" style="background: var(--bg-secondary);">
                <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                    <span class="badge badge-info">BA report</span>
                    <span class="badge badge-success">Demo</span>
                </div>
                <h3 class="card-subtitle" style="margin-bottom: 1rem;">BA Deliverable за 7 секунд</h3>
                <ul class="executive-summary-list" style="margin-top: 0;">
                    <li><strong>Роль:</strong> BA/RevOps part-time</li>
                    <li><strong>Вихід:</strong> North Star → KPI tree → Cadence</li>
                    <li><strong>Артефакт:</strong> KPI pack (.md) + список колонок + правила збору</li>
                    <li><strong>Ефект:</strong> команда міряє одне й те саме, цифри співставні</li>
                </ul>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle" style="margin-bottom: 1rem;">Тип бізнесу</h2>
                <select id="business-type-select" class="business-type-select" onchange="updateBusinessType()">
                    ${businessTypesOptions}
                </select>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle" style="margin-bottom: 1.5rem;">Що ви отримаєте</h2>
                <ul class="executive-summary-list" style="margin-top: 0;">
                    <li><strong>North Star metric</strong> (1 ключова метрика)</li>
                    <li><strong>Leading indicators</strong> (що впливає наперед)</li>
                    <li><strong>Lagging indicators</strong> (результат)</li>
                    <li><strong>KPI документ:</strong> визначення, формули, потрібні колонки</li>
                    <li><strong>Cadence:</strong> хто і як часто дивиться</li>
                </ul>
                <div class="button-group" style="margin-top: 2rem;">
                    <button class="btn btn-primary" onclick="startMockProcessing()">Залити дані</button>
                    <button class="btn btn-secondary" onclick="showKpiExample()">Показати приклад без даних</button>
                </div>
            </div>
        `;
    } else if (state.isProcessing) {
        // Стан обробки
        container.innerHTML = `
            <div class="card">
                <div class="progress-container">
                    <div class="progress-label">
                        <span>Обробка даних</span>
                        <span>0%</span>
                    </div>
                    <div class="progress-bar-wrapper">
                        <div class="progress-bar" style="width: 0%"></div>
                    </div>
                    <div class="progress-text">Обробка даних… 7 с</div>
                </div>
            </div>
        `;
    } else {
        // Результати після обробки
        const kpiSet = state.kpiBuilderTab.kpiSets[state.kpiBuilderTab.selectedBusinessType];
        const tab = state.kpiBuilderTab;
        
        const leadingIndicatorsHtml = tab.leadingIndicators.map(ind => `
            <li style="padding: 0.5rem 0; border-bottom: 1px solid var(--border-light);">
                <strong>${ind.name}</strong> — ${ind.hint}
            </li>
        `).join('');
        
        const laggingIndicatorsHtml = tab.laggingIndicators.map(ind => `
            <li style="padding: 0.5rem 0; border-bottom: 1px solid var(--border-light);">
                <strong>${ind.name}</strong> — ${ind.hint}
            </li>
        `).join('');
        
        const cadenceTableHtml = tab.cadenceRows.map(row => `
            <tr>
                <td><strong>${row.role}</strong></td>
                <td>${row.frequency}</td>
                <td>${row.focus}</td>
            </tr>
        `).join('');
        
        const kpiTableHtml = kpiSet.kpis.map((kpi, index) => `
            <tr>
                <td><strong>${kpi.kpi}</strong>${index < 8 ? ' <span class="badge badge-high" style="margin-left: 0.5rem; font-size: 0.7rem;">must-have</span>' : ''}</td>
                <td>${kpi.purpose}</td>
                <td>${kpi.formula}</td>
                <td>${kpi.data}</td>
            </tr>
        `).join('');
        
        const columnsRequiredHtml = tab.columnsRequired.map(col => `
            <span class="badge badge-high" style="margin: 0.25rem;">${col.name}</span>
        `).join('');
        
        const columnsRecommendedHtml = tab.columnsRecommended.map(col => `
            <span class="badge" style="background: var(--bg-secondary); color: var(--text-secondary); margin: 0.25rem;">${col.name}</span>
        `).join('');
        
        container.innerHTML = `
            <div class="card">
                <h1 class="card-title" style="margin-bottom: 0.5rem;">${getTabLabel('kpi')}</h1>
                <p style="font-size: 1.125rem; color: var(--text-secondary); margin-bottom: 1.5rem; line-height: 1.8;">
                    Набір KPI під ваш тип бізнесу + визначення + мінімальні дані для збору.<br>
                    Ви отримуєте KPI-документ як артефакт BA за 2–3 тижні — у демо за 7 секунд.
                </p>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle">North Star Metric</h2>
                <div style="background: var(--bg-secondary); padding: 1.25rem; border-radius: var(--radius); border-left: 4px solid var(--primary-color); margin-top: 1rem;">
                    <h3 style="font-size: 1.5rem; font-weight: 700; color: var(--primary-color); margin-bottom: 0.75rem;">
                        ${tab.northStar.name}
                    </h3>
                    <p style="color: var(--text-secondary); line-height: 1.6; margin: 0;">
                        ${tab.northStar.why}
                    </p>
                </div>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle">KPI Tree</h2>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem; margin-top: 1.5rem;">
                    <div>
                        <h3 style="font-size: 1.1rem; font-weight: 600; margin-bottom: 1rem; color: var(--primary-color);">
                            Leading indicators
                        </h3>
                        <ul style="list-style: none; padding: 0; margin: 0;">
                            ${leadingIndicatorsHtml}
                        </ul>
                    </div>
                    <div>
                        <h3 style="font-size: 1.1rem; font-weight: 600; margin-bottom: 1rem; color: var(--primary-color);">
                            Lagging indicators
                        </h3>
                        <ul style="list-style: none; padding: 0; margin: 0;">
                            ${laggingIndicatorsHtml}
                        </ul>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle">Cadence (хто і коли дивиться)</h2>
                <div style="overflow-x: auto; margin-top: 1.5rem;">
                    <table>
                        <thead>
                            <tr>
                                <th>Роль</th>
                                <th>Частота</th>
                                <th>На що дивиться</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${cadenceTableHtml}
                        </tbody>
                    </table>
                </div>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle">KPI пакет (10–15 KPI)</h2>
                <div style="overflow-x: auto; margin-top: 1.5rem;">
                    <table>
                        <thead>
                            <tr>
                                <th>KPI</th>
                                <th>Навіщо (impact)</th>
                                <th>Визначення / формула</th>
                                <th>Мінімальні дані</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${kpiTableHtml}
                        </tbody>
                    </table>
                </div>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle">Мінімальна структура таблиці</h2>
                <div style="margin-top: 1.5rem;">
                    <h3 style="font-size: 1rem; font-weight: 600; margin-bottom: 1rem;">Обовʼязкові (для базових KPI)</h3>
                    <div style="margin-bottom: 2rem;">
                        ${columnsRequiredHtml}
                    </div>
                    <h3 style="font-size: 1rem; font-weight: 600; margin-bottom: 1rem;">Рекомендовані (для покращення)</h3>
                    <div>
                        ${columnsRecommendedHtml}
                    </div>
                </div>
            </div>
            
            <div class="button-group">
                <button class="btn btn-primary" onclick="copyKpiPackage()">Скопіювати KPI pack (.md)</button>
                <button class="btn btn-secondary" onclick="downloadKpiPackage()">Завантажити KPI_pack.md</button>
                <button class="btn btn-danger" onclick="reset()">Скинути</button>
            </div>
        `;
    }
}

// Оновлення типу бізнесу
function updateBusinessType() {
    const select = document.getElementById('business-type-select');
    if (select) {
        state.kpiBuilderTab.selectedBusinessType = select.value;
    }
}

// Показати приклад без даних (миттєво)
function showKpiExample() {
    state.kpiBuilderTab.processed = true;
    render();
}

// Рендер вкладки "Пайплайн та правила"
function renderPipelinePlaybookTab() {
    const container = document.getElementById('pipeline-tab-content');
    
    if (!state.pipelinePlaybookTab.processed && !state.isProcessing) {
        // Початковий стан
        container.innerHTML = `
            <div class="card">
                <h1 class="card-title" style="margin-bottom: 0.5rem;">${getTabLabel('pipeline')}</h1>
                <p style="font-size: 1.125rem; color: var(--text-secondary); margin-bottom: 2rem; line-height: 1.8;">
                    Еталонний пайплайн + правила дисципліни + ритуали команди.<br>
                    Це заміна Sales Ops/BA part-time для стартапів без бюджету на full-time.
                </p>
            </div>
            
            <div class="card" style="background: var(--bg-secondary);">
                <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                    <span class="badge badge-info">BA report</span>
                    <span class="badge badge-success">Demo</span>
                </div>
                <h3 class="card-subtitle" style="margin-bottom: 1rem;">BA Deliverable за 7 секунд</h3>
                <ul class="executive-summary-list" style="margin-top: 0;">
                    <li><strong>Роль:</strong> BA/RevOps part-time</li>
                    <li><strong>Вихід:</strong> Pipeline → Stage Gates → Governance</li>
                    <li><strong>Артефакт:</strong> Playbook (.md) + шаблон таблиці + політики</li>
                    <li><strong>Ефект:</strong> прогнозованість та контроль угод</li>
                </ul>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle" style="margin-bottom: 1.5rem;">Що ви отримаєте</h2>
                <ul class="executive-summary-list" style="margin-top: 0;">
                    <li><strong>Еталонний pipeline</strong> (5–6 стадій)</li>
                    <li><strong>Definition of Done</strong> для кожної стадії</li>
                    <li><strong>Правила дисципліни</strong> (Data Policy для пайплайну)</li>
                    <li><strong>Governance:</strong> owner, cadence, escalation</li>
                    <li><strong>Enablement:</strong> підказки для команди</li>
                </ul>
                <div class="button-group" style="margin-top: 2rem;">
                    <button class="btn btn-primary" onclick="startMockProcessing()">Залити дані</button>
                    <button class="btn btn-secondary" onclick="showPipelineDemo()">Показати демо</button>
                </div>
            </div>
        `;
    } else if (state.isProcessing) {
        // Стан обробки
        container.innerHTML = `
            <div class="card">
                <div class="progress-container">
                    <div class="progress-label">
                        <span>Обробка даних</span>
                        <span>0%</span>
                    </div>
                    <div class="progress-bar-wrapper">
                        <div class="progress-bar" style="width: 0%"></div>
                    </div>
                    <div class="progress-text">Обробка даних… 7 с</div>
                </div>
            </div>
        `;
    } else {
        // Результати після обробки
        const playbook = state.pipelinePlaybookTab;
        
        const stagesTableHtml = playbook.stages.map(stage => {
            const dodHtml = stage.dod.map(item => `<li>${item}</li>`).join('');
            const fieldsHtml = stage.requiredFields.map(field => `<span class="badge badge-high" style="margin-right: 0.5rem; margin-bottom: 0.25rem;">${field}</span>`).join('');
            return `
                <tr>
                    <td><strong>${stage.stage}</strong></td>
                    <td>${stage.goal}</td>
                    <td><ul style="margin: 0; padding-left: 1.25rem;">${dodHtml}</ul></td>
                    <td>${fieldsHtml}</td>
                </tr>
            `;
        }).join('');
        
        const rulesHtml = playbook.disciplineRules.map(rule => `<li>${rule}</li>`).join('');
        const ritualsHtml = playbook.rituals.map(ritual => `<li>${ritual}</li>`).join('');
        
        const governanceTableHtml = playbook.governanceRows.map(row => `
            <tr>
                <td><strong>${row.role}</strong></td>
                <td>${row.responsibility}</td>
                <td>${row.frequency}</td>
                <td>${row.sla}</td>
            </tr>
        `).join('');
        
        const qualifiedChecklistHtml = playbook.enablementSections.qualifiedChecklist.map(item => `<li>${item}</li>`).join('');
        const crmDataHtml = playbook.enablementSections.crmDataCapture.map(item => `<li>${item}</li>`).join('');
        const lossReasonsHtml = playbook.enablementSections.commonLossReasons.map(item => `<li>${item}</li>`).join('');
        
        const quickWinsHtml = playbook.planQuickWins.map(win => `<li>${win}</li>`).join('');
        const twoWeeksHtml = playbook.planTwoWeeks.map(plan => `<li>${plan}</li>`).join('');
        
        container.innerHTML = `
            <div class="card">
                <h1 class="card-title" style="margin-bottom: 0.5rem;">${getTabLabel('pipeline')}</h1>
                <p style="font-size: 1.125rem; color: var(--text-secondary); margin-bottom: 1.5rem; line-height: 1.8;">
                    Еталонний пайплайн + правила дисципліни + ритуали команди.<br>
                    Це заміна Sales Ops/BA part-time для стартапів без бюджету на full-time.
                </p>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle">Еталонний pipeline + Stage Gates</h2>
                <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1rem; font-style: italic;">
                    Якщо DoD не виконано — перехід заборонений.
                </p>
                <div style="overflow-x: auto; margin-top: 1.5rem;">
                    <table>
                        <thead>
                            <tr>
                                <th>Стадія</th>
                                <th>Мета</th>
                                <th>Definition of Done</th>
                                <th>Обовʼязкові поля</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${stagesTableHtml}
                        </tbody>
                    </table>
                </div>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle">Ключові правила дисципліни (Data Policy)</h2>
                <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1rem; font-style: italic;">
                    Це те, що BA/RevOps закріплює як стандарт роботи.
                </p>
                <ul class="executive-summary-list" style="margin-top: 1rem;">
                    ${rulesHtml}
                </ul>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle">Governance (керування процесом)</h2>
                <div style="overflow-x: auto; margin-top: 1.5rem;">
                    <table>
                        <thead>
                            <tr>
                                <th>Хто</th>
                                <th>Відповідальність</th>
                                <th>Частота</th>
                                <th>SLA / правило ескалації</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${governanceTableHtml}
                        </tbody>
                    </table>
                </div>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle">Ритуали команди (cadence)</h2>
                <ul class="executive-summary-list" style="margin-top: 1rem;">
                    ${ritualsHtml}
                </ul>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle">Enablement (як вести угоди)</h2>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin-top: 1.5rem;">
                    <div style="border: 1px solid var(--border-color); border-radius: var(--radius); padding: 1.25rem; background: var(--bg-secondary);">
                        <h3 style="font-size: 1rem; font-weight: 600; margin-bottom: 0.75rem; color: var(--primary-color);">
                            Що перевіряти на Qualified
                        </h3>
                        <ul class="executive-summary-list" style="margin: 0; font-size: 0.9rem;">
                            ${qualifiedChecklistHtml}
                        </ul>
                    </div>
                    <div style="border: 1px solid var(--border-color); border-radius: var(--radius); padding: 1.25rem; background: var(--bg-secondary);">
                        <h3 style="font-size: 1rem; font-weight: 600; margin-bottom: 0.75rem; color: var(--primary-color);">
                            Що фіксувати у CRM/таблиці
                        </h3>
                        <ul class="executive-summary-list" style="margin: 0; font-size: 0.9rem;">
                            ${crmDataHtml}
                        </ul>
                    </div>
                    <div style="border: 1px solid var(--border-color); border-radius: var(--radius); padding: 1.25rem; background: var(--bg-secondary);">
                        <h3 style="font-size: 1rem; font-weight: 600; margin-bottom: 0.75rem; color: var(--primary-color);">
                            Типові причини програшу (Loss reasons)
                        </h3>
                        <ul class="executive-summary-list" style="margin: 0; font-size: 0.9rem;">
                            ${lossReasonsHtml}
                        </ul>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <h2 class="card-subtitle">План впровадження (2 тижні)</h2>
                <div class="plan-grid" style="grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin-top: 1.5rem;">
                    <div>
                        <h3 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 1rem; color: var(--primary-color);">
                            Швидкі перемоги (1 день)
                        </h3>
                        <ol class="recommendations-list">
                            ${quickWinsHtml}
                        </ol>
                    </div>
                    <div>
                        <h3 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 1rem; color: var(--primary-color);">
                            План на 2 тижні
                        </h3>
                        <ol class="recommendations-list">
                            ${twoWeeksHtml}
                        </ol>
                    </div>
                </div>
            </div>
            
            <div class="button-group">
                <button class="btn btn-primary" onclick="copyPipelinePlaybook()">Скопіювати playbook (.md)</button>
                <button class="btn btn-secondary" onclick="downloadPipelinePlaybook()">Завантажити playbook.md</button>
                <button class="btn btn-secondary" onclick="copyPipelineTemplate()" style="font-size: 0.9rem; padding: 8px 16px;">Скопіювати шаблон таблиці</button>
                <button class="btn btn-danger" onclick="reset()">Скинути</button>
            </div>
        `;
    }
}

// Показати демо пайплайну (миттєво)
function showPipelineDemo() {
    state.pipelinePlaybookTab.processed = true;
    render();
}

// Рендер вкладки "Команда"
function renderTeamTab() {
    const container = document.getElementById('team-tab-content');
    
    container.innerHTML = `
        <div class="card" style="background: linear-gradient(135deg, var(--primary-light) 0%, var(--bg-primary) 100%); border: none;">
            <h1 class="card-title" style="margin-bottom: 0.75rem; font-size: 2rem;">Команда</h1>
            <p style="font-size: 1.125rem; color: var(--text-primary); margin-bottom: 1rem; line-height: 1.8; font-weight: 500;">
                Ми будуємо Business Analyst як сервіс для стартапів без бюджету на full-time BA.
            </p>
            <p style="font-size: 1rem; color: var(--text-secondary); margin-bottom: 1.5rem; line-height: 1.7;">
                Наша сила — поєднання продуктового мислення, GTM/партнерств та інженерії (CRM + AI).
            </p>
            <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
                <span class="badge badge-info">Investor demo</span>
                <span class="badge badge-success">BA-as-a-Service</span>
                <span class="badge" style="background: var(--bg-secondary); color: var(--text-primary);">Excel/Sheets-first</span>
            </div>
        </div>
        
        <div class="card">
            <h2 class="card-subtitle">Чому ми виграємо</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin-top: 1.5rem;">
                <div style="border-left: 4px solid var(--primary-color); padding-left: 1.25rem;">
                    <h3 style="font-size: 1.1rem; font-weight: 600; margin-bottom: 0.75rem; color: var(--primary-color);">
                        Швидкий продукт
                    </h3>
                    <p style="color: var(--text-secondary); line-height: 1.6; margin: 0;">
                        MVP і демо за дні, інтеграції — за тижні.
                    </p>
                </div>
                <div style="border-left: 4px solid var(--success-color); padding-left: 1.25rem;">
                    <h3 style="font-size: 1.1rem; font-weight: 600; margin-bottom: 0.75rem; color: var(--success-color);">
                        CRM + процес
                    </h3>
                    <p style="color: var(--text-secondary); line-height: 1.6; margin: 0;">
                        Розуміємо пайплайн, KPI, дисципліну, governance.
                    </p>
                </div>
                <div style="border-left: 4px solid var(--warning-color); padding-left: 1.25rem;">
                    <h3 style="font-size: 1.1rem; font-weight: 600; margin-bottom: 0.75rem; color: var(--warning-color);">
                        AI як прискорювач
                    </h3>
                    <p style="color: var(--text-secondary); line-height: 1.6; margin: 0;">
                        AI перетворює хаос у структурований BA-результат (summary, findings, playbook).
                    </p>
                </div>
            </div>
        </div>
        
        <div class="card">
            <h2 class="card-subtitle">Засновники</h2>
            <div class="team-grid">
                <div class="profile-card">
                    <div style="display: flex; gap: 1.5rem; margin-bottom: 1.5rem;">
                        <img src="bd.jpg" alt="Bohdan Durbak" class="avatar-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                        <div class="avatar-circle" style="background: var(--primary-color); color: white; font-size: 1.5rem; font-weight: 700; display: none;">
                            BD
                        </div>
                        <div style="flex: 1;">
                            <h3 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem;">Bohdan Durbak</h3>
                            <p class="role-title">CEO / GTM & Partnerships</p>
                        </div>
                    </div>
                    
                    <p style="color: var(--text-primary); line-height: 1.7; margin-bottom: 1.5rem;">
                        Відповідає за go-to-market, партнерства та перші продажі. Вміє швидко знаходити 'вхід' у ринок, збирати фідбек і перетворювати його на чіткий оффер.
                    </p>
                    
                    <div style="margin-bottom: 1.5rem;">
                        <h4 style="font-size: 0.875rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-secondary); margin-bottom: 0.75rem;">Сильні сторони</h4>
                        <ul class="highlights-list">
                            <li>Позиціонування продукту та меседжі</li>
                            <li>Партнерства та канали (інкубатори/спільноти/SMB)</li>
                            <li>Валідація попиту та упаковка value</li>
                            <li>Формування pipeline клієнтів</li>
                        </ul>
                    </div>
                    
                    <div style="margin-bottom: 1.5rem;">
                        <h4 style="font-size: 0.875rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-secondary); margin-bottom: 0.75rem;">Відповідає за</h4>
                        <p style="color: var(--text-primary); line-height: 1.6; margin: 0;">
                            GTM, партнерства, комунікація з інвесторами
                        </p>
                    </div>
                    
                    <a href="https://www.linkedin.com/in/bohdan-durbak/" target="_blank" class="link-btn">LinkedIn профіль</a>
                </div>
                
                <div class="profile-card">
                    <div style="display: flex; gap: 1.5rem; margin-bottom: 1.5rem;">
                        <img src="kb.png" alt="Kostiantyn Buriak" class="avatar-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                        <div class="avatar-circle" style="background: var(--success-color); color: white; font-size: 1.5rem; font-weight: 700; display: none;">
                            KB
                        </div>
                        <div style="flex: 1;">
                            <h3 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem;">Kostiantyn Buriak</h3>
                            <p class="role-title">Full-stack Engineer (CRM & AI) / Tech Lead</p>
                        </div>
                    </div>
                    
                    <p style="color: var(--text-primary); line-height: 1.7; margin-bottom: 1.5rem;">
                        Будує продукт під ключ: бекенд, інтеграції, CRM-конектори та прототипи. Фокус — автоматизація BA-артефактів через AI: summary, findings, правила, playbook.
                    </p>
                    
                    <div style="margin-bottom: 1.5rem;">
                        <h4 style="font-size: 0.875rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-secondary); margin-bottom: 0.75rem;">Сильні сторони</h4>
                        <ul class="highlights-list">
                            <li>Інтеграції та API (Excel/Sheets/cheap CRM)</li>
                            <li>CRM експертиза (Zoho/Salesforce-подібні процеси)</li>
                            <li>Backend + інфраструктура (Node/Python, сервери)</li>
                            <li>AI-пайплайни для генерації BA deliverables</li>
                            <li>Швидка реалізація MVP та демо</li>
                        </ul>
                    </div>
                    
                    <div style="margin-bottom: 1.5rem;">
                        <h4 style="font-size: 0.875rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-secondary); margin-bottom: 0.75rem;">Відповідає за</h4>
                        <p style="color: var(--text-primary); line-height: 1.6; margin: 0;">
                            Архітектура, інтеграції, якість даних, AI-логіка, деплой
                        </p>
                    </div>
                    
                    <a href="https://www.linkedin.com/in/kburiak/" target="_blank" class="link-btn">LinkedIn профіль</a>
                </div>
            </div>
            <p class="muted" style="font-size: 0.85rem; margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid var(--border-light); text-align: center;">
                Щоб підставити фото: збережіть аватар з LinkedIn у assets/bohdan.jpg та assets/kostya.png
            </p>
        </div>
        
        <div class="card" style="background: var(--bg-secondary); text-align: center;">
            <p style="color: var(--text-secondary); line-height: 1.7; margin: 0;">
                Команда закриває весь цикл: оффер → інтеграції → BA-артефакти → результат для фаундера.
            </p>
        </div>
    `;
}

// Генерація очищеного файлу (демо)
function generateCleanedFile() {
    // Оновлення score після "генерації"
    state.fixTab.qualityScore = 86;
    render();
    showToast('Підготовлено cleaned шаблон + Data Policy (демо). Якість даних: 86/100');
}

// Завантаження Data Policy
function downloadDataPolicy() {
    const policy = state.fixTab.dataPolicy.join('\n');
    const content = `DATA POLICY - СТАНДАРТИ ВЕДЕННЯ ДАНИХ\n\n` + 
                    policy.split('\n').map((rule, i) => `${i + 1}. ${rule}`).join('\n');
    
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data-policy.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast('Data Policy завантажено');
}

// Завантаження правил (залишено для сумісності)
function downloadRulesTxt() {
    const rules = [
        'ПОЛІТИКА ВЕДЕННЯ PIPELINE ТА УПРАВЛІННЯ ДАНИМИ',
        '',
        '1. СТАНДАРТИЗАЦІЯ СТАДІЙ ПРОДАЖУ',
        '   Всі стадії мають бути уніфіковані: Лід, Кваліфіковано, Пропозиція, Переговори, Угода виграна, Угода втрачена.',
        '   Визначення "Definition of Done" для кожної стадії обов\'язкове перед переходом угоди.',
        '',
        '2. ОБОВ\'ЯЗКОВІ ПОЛЯ ДЛЯ ПРОГНОЗУ',
        '   При створенні/оновленні угоди обов\'язкові поля: Стадія, Сума (тільки числа), Відповідальний (Owner),',
        '   Наступний крок, Дата наступного контакту, Очікувана дата закриття, Джерело ліда.',
        '',
        '3. SLA ТА OWNERSHIP',
        '   Угода без наступного кроку > 7 днів вважається ризиковою і обов\'язково обговорюється на pipeline review.',
        '   Власник даних (Data Owner) проводить щомісячний аудит якості та впроваджує покращення.',
        '',
        '4. ПРОЦЕСИ ОНОВЛЕННЯ',
        '   Щотижневий pipeline review на 30 хвилин з обов\'язковим оновленням полів всіма відповідальними.',
        '   Всі зміни стадій супроводжуються заповненням: наступний крок, дата наступного контакту.',
        '',
        '5. КЛАСИФІКАЦІЯ ТА АНАЛІТИКА',
        '   Джерела лідів: LinkedIn, Facebook, Website, Cold outreach, Referral (єдині значення).',
        '   При програші угоди обов\'язково заповнюється причина програшу для навчання команди.',
        '',
        '6. КОНТРОЛЬ ЯКОСТІ',
        '   Формат дат: DD.MM.YYYY або YYYY-MM-DD.',
        '   Всі числові поля не можуть містити текст або спеціальні символи.',
        '   Щомісячна метрика: % записів з обов\'язковими полями (ціль: > 95%).',
        '',
        '7. ДОКУМЕНТАЦІЯ ТА НАВЧАННЯ',
        '   Всі стандарти задокументовані у внутрішній wiki/конфлюенс.',
        '   Нових співробітників обов\'язково навчають стандартам ведення даних на першому тижні.'
    ].join('\n');
    
    const blob = new Blob([rules], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rules.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast('Пакет правил завантажено');
}

// Копіювання digest у буфер обміну
function copyDigest() {
    const digestText = state.forecastAlertsTab.digestText;
    navigator.clipboard.writeText(digestText).then(() => {
        showToast('Digest скопійовано в буфер обміну');
    }).catch(() => {
        // Fallback для старих браузерів
        const textarea = document.createElement('textarea');
        textarea.value = digestText;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('Digest скопійовано в буфер обміну');
    });
}

// Завантаження digest.txt
function downloadDigestTxt() {
    const digestText = state.forecastAlertsTab.digestText;
    
    const blob = new Blob([digestText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'digest.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast('Digest завантажено');
}

// Копіювання короткого звіту дашборду
function copyDashboardReport() {
    const dashboard = state.dashboardTab;
    const kpi = dashboard.kpi;
    
    let report = `# Board-ready Snapshot - Продажі\n\n`;
    
    report += `## KPI\n\n`;
    report += `- **Сума пайплайну**: ₴${(kpi.pipelineSum / 1000).toFixed(0)}к - ${dashboard.kpiInsights.pipelineSum}\n`;
    report += `- **Win rate**: ${kpi.winRate}% - ${dashboard.kpiInsights.winRate}\n`;
    report += `- **Середній чек**: ₴${(kpi.avgDeal / 1000).toFixed(0)}к - ${dashboard.kpiInsights.avgDeal}\n`;
    report += `- **Завислі угоди**: ${kpi.staleDeals} - ${dashboard.kpiInsights.staleDeals}\n\n`;
    
    report += `## Executive Summary\n\n`;
    dashboard.execSummary.forEach(point => {
        report += `- ${point}\n`;
    });
    
    report += `\n## Key Findings + Next moves\n\n`;
    dashboard.problems.forEach((prob, index) => {
        report += `${index + 1}. **${prob.issue}**\n`;
        report += `   - Чому важливо: ${prob.impact}\n`;
        report += `   - Рекомендована дія: ${prob.recommendation}\n\n`;
    });
    
    report += `## План на 7 днів (3 пріоритети)\n\n`;
    dashboard.weekPriorities.forEach(priority => {
        report += `### ${priority.title}\n`;
        report += `- **Дія:** ${priority.action}\n`;
        report += `- **Ефект:** ${priority.impact}\n\n`;
    });
    
    navigator.clipboard.writeText(report).then(() => {
        showToast('Board-ready звіт підготовлено (демо)');
    }).catch(() => {
        const textarea = document.createElement('textarea');
        textarea.value = report;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('Board-ready звіт підготовлено (демо)');
    });
}

// Завантаження звіту дашборду
function downloadDashboardReport() {
    const dashboard = state.dashboardTab;
    const kpi = dashboard.kpi;
    
    let report = `# Board-ready Snapshot - Продажі\n\n`;
    
    report += `## KPI\n\n`;
    report += `- **Сума пайплайну**: ₴${(kpi.pipelineSum / 1000).toFixed(0)}к - ${dashboard.kpiInsights.pipelineSum}\n`;
    report += `- **Win rate**: ${kpi.winRate}% - ${dashboard.kpiInsights.winRate}\n`;
    report += `- **Середній чек**: ₴${(kpi.avgDeal / 1000).toFixed(0)}к - ${dashboard.kpiInsights.avgDeal}\n`;
    report += `- **Завислі угоди**: ${kpi.staleDeals} - ${dashboard.kpiInsights.staleDeals}\n\n`;
    
    report += `## Executive Summary\n\n`;
    dashboard.execSummary.forEach(point => {
        report += `- ${point}\n`;
    });
    
    report += `\n## Воронка продажів\n\n`;
    dashboard.funnel.forEach(stage => {
        const displayAmount = stage.amount > 0 ? `₴${(stage.amount / 1000).toFixed(0)}к` : '';
        report += `- **${stage.stage}**: ${stage.count} угод ${displayAmount} - ${stage.actionHint}\n`;
    });
    
    report += `\n## Конверсії між стадіями\n\n`;
    dashboard.conversions.forEach(conv => {
        report += `- **${conv.from}**: ${conv.value}% - ${conv.comment}\n`;
    });
    
    report += `\n## Key Findings + Next moves\n\n`;
    dashboard.problems.forEach((prob, index) => {
        report += `${index + 1}. **${prob.issue}**\n`;
        report += `   - Чому важливо: ${prob.impact}\n`;
        report += `   - Рекомендована дія: ${prob.recommendation}\n\n`;
    });
    
    report += `## План на 7 днів (3 пріоритети)\n\n`;
    dashboard.weekPriorities.forEach(priority => {
        report += `### ${priority.title}\n`;
        report += `- **Дія:** ${priority.action}\n`;
        report += `- **Ефект:** ${priority.impact}\n\n`;
    });
    
    const blob = new Blob([report], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'snapshot.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast('Звіт завантажено');
}

// Копіювання KPI пакету
function copyKpiPackage() {
    const kpiSet = state.kpiBuilderTab.kpiSets[state.kpiBuilderTab.selectedBusinessType];
    const tab = state.kpiBuilderTab;
    let markdown = `# Measurement System - ${kpiSet.packageName}\n\n`;
    
    markdown += `## North Star Metric\n\n`;
    markdown += `**${tab.northStar.name}**\n\n`;
    markdown += `${tab.northStar.why}\n\n`;
    
    markdown += `## KPI Tree\n\n`;
    markdown += `### Leading Indicators\n\n`;
    tab.leadingIndicators.forEach(ind => {
        markdown += `- **${ind.name}** — ${ind.hint}\n`;
    });
    markdown += `\n### Lagging Indicators\n\n`;
    tab.laggingIndicators.forEach(ind => {
        markdown += `- **${ind.name}** — ${ind.hint}\n`;
    });
    
    markdown += `\n## Cadence (хто і коли дивиться)\n\n`;
    markdown += `| Роль | Частота | На що дивиться |\n`;
    markdown += `|------|---------|----------------|\n`;
    tab.cadenceRows.forEach(row => {
        markdown += `| ${row.role} | ${row.frequency} | ${row.focus} |\n`;
    });
    
    markdown += `\n## KPI пакет (10–15 KPI)\n\n`;
    markdown += `| KPI | Навіщо (impact) | Визначення / формула | Мінімальні дані |\n`;
    markdown += `|-----|-----------------|----------------------|-----------------|\n`;
    kpiSet.kpis.forEach(kpi => {
        markdown += `| ${kpi.kpi} | ${kpi.purpose} | ${kpi.formula} | ${kpi.data} |\n`;
    });
    
    markdown += `\n## Мінімальна структура таблиці\n\n`;
    markdown += `### Обовʼязкові (для базових KPI)\n\n`;
    tab.columnsRequired.forEach(col => {
        markdown += `- ${col.name}\n`;
    });
    markdown += `\n### Рекомендовані (для покращення)\n\n`;
    tab.columnsRecommended.forEach(col => {
        markdown += `- ${col.name}\n`;
    });
    
    navigator.clipboard.writeText(markdown).then(() => {
        showToast('KPI pack підготовлено (демо)');
    }).catch(() => {
        const textarea = document.createElement('textarea');
        textarea.value = markdown;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('KPI пакет скопійовано в буфер обміну');
    });
}

// Завантаження KPI пакету
function downloadKpiPackage() {
    const kpiSet = state.kpiBuilderTab.kpiSets[state.kpiBuilderTab.selectedBusinessType];
    const tab = state.kpiBuilderTab;
    let markdown = `# Measurement System - ${kpiSet.packageName}\n\n`;
    
    markdown += `## North Star Metric\n\n`;
    markdown += `**${tab.northStar.name}**\n\n`;
    markdown += `${tab.northStar.why}\n\n`;
    
    markdown += `## KPI Tree\n\n`;
    markdown += `### Leading Indicators\n\n`;
    tab.leadingIndicators.forEach(ind => {
        markdown += `- **${ind.name}** — ${ind.hint}\n`;
    });
    markdown += `\n### Lagging Indicators\n\n`;
    tab.laggingIndicators.forEach(ind => {
        markdown += `- **${ind.name}** — ${ind.hint}\n`;
    });
    
    markdown += `\n## Cadence (хто і коли дивиться)\n\n`;
    markdown += `| Роль | Частота | На що дивиться |\n`;
    markdown += `|------|---------|----------------|\n`;
    tab.cadenceRows.forEach(row => {
        markdown += `| ${row.role} | ${row.frequency} | ${row.focus} |\n`;
    });
    
    markdown += `\n## KPI пакет (10–15 KPI)\n\n`;
    markdown += `| KPI | Навіщо (impact) | Визначення / формула | Мінімальні дані |\n`;
    markdown += `|-----|-----------------|----------------------|-----------------|\n`;
    kpiSet.kpis.forEach(kpi => {
        markdown += `| ${kpi.kpi} | ${kpi.purpose} | ${kpi.formula} | ${kpi.data} |\n`;
    });
    
    markdown += `\n## Мінімальна структура таблиці\n\n`;
    markdown += `### Обовʼязкові (для базових KPI)\n\n`;
    tab.columnsRequired.forEach(col => {
        markdown += `- ${col.name}\n`;
    });
    markdown += `\n### Рекомендовані (для покращення)\n\n`;
    tab.columnsRecommended.forEach(col => {
        markdown += `- ${col.name}\n`;
    });
    
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'KPI_pack.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast('KPI пакет завантажено');
}

// Копіювання pipeline playbook
function copyPipelinePlaybook() {
    const playbook = state.pipelinePlaybookTab;
    
    let markdown = `# Sales Operating System - Playbook\n\n`;
    
    markdown += `## Еталонний pipeline + Stage Gates\n\n`;
    markdown += `| Стадія | Мета | Definition of Done | Обов'язкові поля |\n`;
    markdown += `|--------|------|-------------------|------------------|\n`;
    
    playbook.stages.forEach(stage => {
        const dod = stage.dod.map(item => `- ${item}`).join(' ');
        const fields = stage.requiredFields.join(', ');
        markdown += `| ${stage.stage} | ${stage.goal} | ${dod} | ${fields} |\n`;
    });
    
    markdown += `\n## Ключові правила дисципліни (Data Policy)\n\n`;
    playbook.disciplineRules.forEach((rule, index) => {
        markdown += `${index + 1}. ${rule}\n`;
    });
    
    markdown += `\n## Governance (керування процесом)\n\n`;
    markdown += `| Хто | Відповідальність | Частота | SLA / правило ескалації |\n`;
    markdown += `|-----|------------------|---------|--------------------------|\n`;
    playbook.governanceRows.forEach(row => {
        markdown += `| ${row.role} | ${row.responsibility} | ${row.frequency} | ${row.sla} |\n`;
    });
    
    markdown += `\n## Ритуали команди (cadence)\n\n`;
    playbook.rituals.forEach(ritual => {
        markdown += `- ${ritual}\n`;
    });
    
    markdown += `\n## Enablement (як вести угоди)\n\n`;
    markdown += `### Що перевіряти на Qualified\n\n`;
    playbook.enablementSections.qualifiedChecklist.forEach(item => {
        markdown += `- ${item}\n`;
    });
    
    markdown += `\n### Що фіксувати у CRM\n\n`;
    playbook.enablementSections.crmDataCapture.forEach(item => {
        markdown += `- ${item}\n`;
    });
    
    markdown += `\n### Типові причини програшу\n\n`;
    playbook.enablementSections.commonLossReasons.forEach(item => {
        markdown += `- ${item}\n`;
    });
    
    markdown += `\n## План впровадження\n\n`;
    markdown += `### Швидкі перемоги (1 день)\n\n`;
    playbook.planQuickWins.forEach((win, index) => {
        markdown += `${index + 1}. ${win}\n`;
    });
    
    markdown += `\n### План на 2 тижні\n\n`;
    playbook.planTwoWeeks.forEach((plan, index) => {
        markdown += `${index + 1}. ${plan}\n`;
    });
    
    navigator.clipboard.writeText(markdown).then(() => {
        showToast('Playbook скопійовано в буфер обміну');
    }).catch(() => {
        const textarea = document.createElement('textarea');
        textarea.value = markdown;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('Playbook скопійовано в буфер обміну');
    });
}

// Завантаження pipeline playbook
function downloadPipelinePlaybook() {
    const playbook = state.pipelinePlaybookTab;
    
    let markdown = `# Sales Operating System - Playbook\n\n`;
    
    markdown += `## Еталонний pipeline + Stage Gates\n\n`;
    markdown += `| Стадія | Мета | Definition of Done | Обов'язкові поля |\n`;
    markdown += `|--------|------|-------------------|------------------|\n`;
    
    playbook.stages.forEach(stage => {
        const dod = stage.dod.map(item => `- ${item}`).join(' ');
        const fields = stage.requiredFields.join(', ');
        markdown += `| ${stage.stage} | ${stage.goal} | ${dod} | ${fields} |\n`;
    });
    
    markdown += `\n## Ключові правила дисципліни (Data Policy)\n\n`;
    playbook.disciplineRules.forEach((rule, index) => {
        markdown += `${index + 1}. ${rule}\n`;
    });
    
    markdown += `\n## Governance (керування процесом)\n\n`;
    markdown += `| Хто | Відповідальність | Частота | SLA / правило ескалації |\n`;
    markdown += `|-----|------------------|---------|--------------------------|\n`;
    playbook.governanceRows.forEach(row => {
        markdown += `| ${row.role} | ${row.responsibility} | ${row.frequency} | ${row.sla} |\n`;
    });
    
    markdown += `\n## Ритуали команди (cadence)\n\n`;
    playbook.rituals.forEach(ritual => {
        markdown += `- ${ritual}\n`;
    });
    
    markdown += `\n## Enablement (як вести угоди)\n\n`;
    markdown += `### Що перевіряти на Qualified\n\n`;
    playbook.enablementSections.qualifiedChecklist.forEach(item => {
        markdown += `- ${item}\n`;
    });
    
    markdown += `\n### Що фіксувати у CRM\n\n`;
    playbook.enablementSections.crmDataCapture.forEach(item => {
        markdown += `- ${item}\n`;
    });
    
    markdown += `\n### Типові причини програшу\n\n`;
    playbook.enablementSections.commonLossReasons.forEach(item => {
        markdown += `- ${item}\n`;
    });
    
    markdown += `\n## План впровадження\n\n`;
    markdown += `### Швидкі перемоги (1 день)\n\n`;
    playbook.planQuickWins.forEach((win, index) => {
        markdown += `${index + 1}. ${win}\n`;
    });
    
    markdown += `\n### План на 2 тижні\n\n`;
    playbook.planTwoWeeks.forEach((plan, index) => {
        markdown += `${index + 1}. ${plan}\n`;
    });
    
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'playbook.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast('Playbook підготовлено (демо)');
}

// Копіювання шаблону таблиці
function copyPipelineTemplate() {
    const template = `Stage,Amount,Owner,Next step,Next step date,Close date,Source,Loss reason`;
    navigator.clipboard.writeText(template).then(() => {
        showToast('Шаблон таблиці скопійовано');
    }).catch(() => {
        const textarea = document.createElement('textarea');
        textarea.value = template;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('Шаблон таблиці скопійовано');
    });
}

// Експорт у Jira (демо) - загальна функція
function exportToJira() {
    showToast('Експортовано в Jira (демо)');
}

// Відкриття модального вікна
function openModal(message) {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');
    if (modal && modalBody) {
        modalBody.textContent = message;
        modal.style.display = 'flex';
        // Закриття при кліку поза modal
        modal.onclick = function(event) {
            if (event.target === modal) {
                closeModal();
            }
        };
    }
}

// Закриття модального вікна
function closeModal() {
    const modal = document.getElementById('modal');
    if (modal) {
        modal.style.display = 'none';
        modal.onclick = null;
    }
}

// Показ toast-повідомлення
function showToast(message) {
    const id = Date.now();
    state.toasts.push({ id, message });
    renderToasts();
    
    // Автоматичне видалення через 3 секунди
    setTimeout(() => {
        state.toasts = state.toasts.filter(t => t.id !== id);
        renderToasts();
    }, 3000);
}

// Рендер toast-повідомлень
function renderToasts() {
    const container = document.getElementById('toast-container');
    container.innerHTML = state.toasts.map(toast => `
        <div class="toast">${toast.message}</div>
    `).join('');
}

// Запуск при завантаженні сторінки
init();