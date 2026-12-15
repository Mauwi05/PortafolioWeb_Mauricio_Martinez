// =========================================================================
// 1. DICCIONARIO BILINGÜE (ESPAÑOL / INGLÉS)
// =========================================================================
const TRANSLATIONS = {
  es: {
    pageTitle: 'Ing. Mauricio Martínez | Full-Stack, Mobile, QA & PM',
    'nav.solutions': 'Servicios',
    'nav.projects': 'Proyectos',
    'nav.experience': 'Experiencia',
    'nav.skills': 'Stack',
    'nav.about': 'Sobre mí',
    'nav.cta': 'Cotizar Proyecto',

    'hero.badge': 'DISPONIBLE PARA PROYECTOS WEB, MOBILE, QA & PM',
    'hero.titleStart': 'Transformo ideas en',
    'hero.titleHighlight': 'productos digitales rápidos, escalables y libres de errores.',
    'hero.subtitle': 'Soy <strong>Mauricio Julián Martínez Rodríguez</strong>, Ingeniero en Sistemas Computacionales. Combino <strong class="texto-esmeralda">Desarrollo Full-Stack &amp; Mobile, QA Testing, Análisis de Datos y Project Management</strong> para llevar soluciones de concepto a producción.',
    'hero.focusPrefix': 'Actualmente me enfoco en:',
    'hero.ctaProjects': 'Explorar Proyectos',
    'hero.ctaQuote': 'Cotizar Proyecto',
    'hero.ctaCv': 'Descargar CV',
    'terminal.placeholder': "Escribe 'ayuda' o haz clic arriba...",
    'terminal.cmdAbout': 'sobre-mi',
    'terminal.cmdProjects': 'proyectos',
    'terminal.cmdSkills': 'habilidades',
    'terminal.cmdQa': 'test-qa',
    'terminal.cmdContact': 'contacto',
    'terminal.cmdClear': 'limpiar',

    'metrics.projects': 'Proyectos Web, App & NASA',
    'metrics.tools': 'Tecnologías y Herramientas',
    'metrics.english': 'Inglés B2 • Español Nativo',
    'metrics.approach': 'Full-Stack • QA • Scrum PM',

    'solutions.eyebrow': 'Propuesta de Valor',
    'solutions.title': '¿Cómo puedo impulsar tu proyecto o equipo?',
    'solutions.subtitle': 'Un enfoque integral que une ingeniería de software, pruebas rigurosas de calidad y visión de negocio.',
    'solutions.card1.code': '01 // DESARROLLO WEB & MOBILE',
    'solutions.card1.title': 'Interfaces Modernas & Apps Multiplataforma',
    'solutions.card1.desc': 'Desarrollo de aplicaciones web en React, TypeScript, Tailwind y Vite, así como apps móviles en Flutter y Firebase con experiencia fluida y responsiva.',
    'solutions.card2.code': '02 // CONTROL DE CALIDAD (QA) & APIS',
    'solutions.card2.title': 'Estabilidad & Auditoría Técnica',
    'solutions.card2.desc': 'Pruebas de software, depuración de APIs en Swagger y Postman, rastreo de errores de servidor y evaluación de interfaces para lanzamientos sin fricción.',
    'solutions.card3.code': '03 // GESTIÓN PM, DATOS & IA',
    'solutions.card3.title': 'Optimización de Procesos y Conversión',
    'solutions.card3.desc': 'Dirección ágil con Scrum, bases de datos SQL/NoSQL, analítica CRM (MQL a SQL) e integración estratégica de herramientas de Inteligencia Artificial.',

    'projects.eyebrow': 'Portafolio Interactivo',
    'projects.title': 'Proyectos Destacados',
    'projects.subtitle': 'Explora demos en vivo, vistas previas interactivas y descarga de aplicaciones reales.',
    'projects.filterAll': 'Todos',
    'projects.filterWeb': 'Web & E-commerce',
    'projects.filterMobile': 'Mobile (Flutter)',
    'projects.filterHackathon': 'NASA / IA',
    'projects.openPreview': 'Abrir Vista Previa',
    'projects.exploreApp': 'Explorar App Interactiva',
    'projects.openOrbitDemo': 'Ver Interfaz & Simulador',
    'projects.btnPreview': 'Vista Previa',
    'projects.btnVisit': 'Visitar Sitio',
    'projects.btnExplore': 'Ver Detalles & UI',
    'projects.btnApk': 'Descargar APK',
    'projects.btnOrbitUi': 'Ver Interfaz Real',
    'projects.btnSimulator': 'Simulador NEWS2',

    'projects.raices.type': 'Plataforma Web en Producción',
    'projects.raices.date': 'Jul 2026 - Presente',
    'projects.raices.role': 'QA Tester, Project Manager & Desarrollador Full-Stack',
    'projects.raices.desc': 'Liderazgo del ciclo de desarrollo, programación de interfaces dinámicas en React, colaboración Back-end para integración de IA en la nube, auditorías técnicas y depuración de APIs.',

    'projects.mcommerce.type': 'App Móvil Android (APK)',
    'projects.mcommerce.role': 'Desarrollador Mobile Full-Stack',
    'projects.mcommerce.desc': 'E-commerce multi-vendedor en Flutter con Provider, Firebase Auth, Firestore en tiempo real, Cloudinary, personalizador 3D, algoritmo Border Flood-Fill en dart:ui, Drops en vivo y PayPal Sandbox.',

    'projects.tenon.type': 'E-commerce en Producción',
    'projects.tenon.date': 'Dic 2025 - Mar 2026',
    'projects.tenon.role': 'Gerente E-commerce, Desarrollador Front & Analista Web',
    'projects.tenon.desc': 'Optimización técnica y de rendimiento del sitio en WordPress, análisis de bases de datos de ventas y leads para estrategias comerciales, soporte técnico y automatización de facturación.',

    'projects.orbit.type': 'Hackathon Internacional',
    'projects.orbit.role': 'Desarrollador Frontend & UI',
    'projects.orbit.desc': 'Plataforma 100% offline en React y TypeScript de triaje clínico (NEWS2), anatomía por capas, aire en cabina y bienestar privado (NASA-STD-3001), conectada a FastAPI, SQLite y cola SHA-256.',

    'experience.eyebrow': 'Trayectoria Comprobada',
    'experience.title': 'Experiencia Laboral y Formación',
    'experience.job1.date': 'Jul 2026 - Presente',
    'experience.job1.role': 'QA Tester, Project Manager & Desarrollador Full-Stack',
    'experience.job1.b1': 'Lidero el ciclo de desarrollo del proyecto, ejecutando auditorías, depuración de APIs y resolución de errores de servidor para garantizar estabilidad.',
    'experience.job1.b2': 'Programo interfaces dinámicas en React y colaboro en la lógica Back-end para integrar herramientas de IA en la nube de forma fluida.',
    'experience.job2.date': 'Dic 2025 - Mar 2026',
    'experience.job2.role': 'Gerente E-commerce, Desarrollador Front & Analista Web',
    'experience.job2.b1': 'Lideré la optimización técnica del sitio web (WordPress) y analicé bases de datos de ventas y leads para definir estrategias comerciales.',
    'experience.job2.b2': 'Brindé soporte técnico de sistemas operativos y automaticé el flujo de procesos de facturación.',
    'experience.job3.date': 'Nov 2024 - Dic 2025',
    'experience.job3.role': 'Project Manager & QA de Procesos',
    'experience.job3.b1': 'Integré herramientas de IA para optimizar procesos internos y supervisé la creación y pruebas técnicas de sitios corporativos.',
    'experience.job3.b2': 'Implementé métricas de seguimiento en CRM para maximizar la conversión de prospectos (MQL a SQL).',

    'education.tag': 'FORMACIÓN ACADÉMICA',
    'education.itm': 'Ingeniería en Sistemas Computacionales',
    'education.cobay': 'Tecnologías de la Información y Comunicación',
    'languages.tag': 'IDIOMAS',
    'languages.es': 'Español',
    'languages.esLevel': 'Nativo',
    'languages.en': 'Inglés',
    'languages.enLevel': 'Nivel B2',

    'skills.eyebrow': 'Alineado al CV',
    'skills.title': 'Habilidades Técnicas y Herramientas',
    'skills.subtitle': 'Filtra por área para explorar mi stack de desarrollo, QA, bases de datos y gestión.',
    'skills.tabAll': 'Todas',
    'skills.tabDev': 'Front / Back / Mobile',
    'skills.tabQa': 'QA Tester',
    'skills.tabData': 'Datos & BD',
    'skills.tabPm': 'Gestión & IA',
    'skills.catDev': 'Desarrollo de Software (Front / Back / Mobile)',
    'skills.catQa': 'Control de Calidad (QA Tester)',
    'skills.catData': 'Análisis y Bases de Datos',
    'skills.catPm': 'Gestión y Flujos de Trabajo',
    'skills.qa1': 'Pruebas de Software',
    'skills.qa2': 'Depuración de APIs en Swagger',
    'skills.qa3': 'Rastreo de Errores de Servidor',
    'skills.qa4': 'Evaluación de Interfaces',
    'skills.data1': 'Gestión Analítica de CRM',
    'skills.data2': 'Conversión de Datos (MQL a SQL)',
    'skills.pm1': 'Metodología Scrum',
    'skills.pm2': 'Paquetería Office',
    'skills.pm3': 'Optimización de Flujos con IA',

    'tools.eyebrow': 'ECOSISTEMA DE HERRAMIENTAS',
    'tools.title': 'Herramientas que uso día a día',

    'about.eyebrow': 'Perfil Profesional',
    'about.title': 'Ingeniería en Sistemas Computacionales con visión Full-Stack',
    'about.p1': 'Orientado al desarrollo de software frontend y móvil, testing de calidad (QA) y análisis de datos. Formado en el <strong>Instituto Tecnológico de Mérida</strong>, me especializo en optimizar arquitecturas web, depurar flujos de red y administrar bases de datos para la toma de decisiones.',
    'about.p2': 'Soy una persona responsable y orientada a la excelencia, combinando habilidades técnicas <strong>Full-Stack</strong> con metodologías de gestión (<strong>Project Management y Scrum</strong>) para aportar soluciones eficientes a problemas complejos.',
    'about.cardTitle': 'Ficha Técnica & Contacto',
    'about.institution': 'Institución:',
    'about.languagesLabel': 'Idiomas:',
    'about.languagesValue': 'Español Nativo | Inglés B2',
    'about.emailLabel': 'Correo:',
    'about.phoneLabel': 'Teléfono:',

    'contact.eyebrow': 'Hablemos',
    'contact.title': 'Cotiza tu proyecto o trabajemos juntos',
    'contact.subtitle': 'Selecciona un tema rápido o completa los datos para enviarme tu solicitud directamente por WhatsApp.',
    'contact.chipWeb': 'Sitio Web',
    'contact.chipMobile': 'App Móvil',
    'contact.chipEcom': 'E-commerce',
    'contact.chipQa': 'Auditoría QA',
    'contact.chipAuto': 'Automatización & IA',
    'contact.chipJob': 'Vacante / Entrevista',
    'contact.phName': 'Tu nombre *',
    'contact.phCompany': 'Empresa / Negocio',
    'contact.optDefault': '¿En qué te puedo ayudar? *',
    'contact.opt1': 'Crear un sitio web o plataforma moderna desde cero',
    'contact.opt2': 'Desarrollar una aplicación móvil (Flutter / Firebase)',
    'contact.opt3': 'Desarrollar u optimizar una tienda en línea (E-commerce)',
    'contact.opt4': 'Pruebas de calidad (QA), auditoría y depuración de APIs',
    'contact.opt5': 'Automatización de procesos, CRM o integración con IA',
    'contact.opt6': 'Busco talento: Entrevista para vacante o puesto TI',
    'contact.opt7': 'Otro tipo de proyecto o consulta general',
    'contact.phMessage': 'Cuéntame sobre tu proyecto, objetivos o vacante *',
    'contact.submit': 'Enviar Solicitud por WhatsApp →',
    'contact.orDirect': '¿Prefieres otro canal?',
    'footer.cv': 'CV (PDF)',

    typewriter: [
      'Desarrollo Full-Stack (Frontend & Backend).',
      'Desarrollo Mobile Multiplataforma (Flutter & Firebase).',
      'Testing de Calidad (QA) y Depuración de APIs.',
      'Project Management Ágil (Scrum), Datos e IA.'
    ],
    toastLang: 'Idioma cambiado a Español',
    toastCopy: 'Correo copiado al portapapeles',
    toastMatrixOn: 'Fondo binario activado',
    toastMatrixOff: 'Fondo binario pausado'
  },

  en: {
    pageTitle: 'Mauricio Martínez | Full-Stack, Mobile, QA & PM Engineer',
    'nav.solutions': 'Services',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.skills': 'Stack',
    'nav.about': 'About',
    'nav.cta': 'Start a Project',

    'hero.badge': 'AVAILABLE FOR WEB, MOBILE, QA & PM PROJECTS',
    'hero.titleStart': 'I turn ideas into',
    'hero.titleHighlight': 'fast, scalable, and bug-free digital products.',
    'hero.subtitle': 'I am <strong>Mauricio Julián Martínez Rodríguez</strong>, Computer Systems Engineer. I combine <strong class="texto-esmeralda">Full-Stack &amp; Mobile Development, QA Testing, Data Analysis, and Project Management</strong> to take products from concept to production.',
    'hero.focusPrefix': 'Currently focused on:',
    'hero.ctaProjects': 'Explore Projects',
    'hero.ctaQuote': 'Request a Quote',
    'hero.ctaCv': 'Download CV',
    'terminal.placeholder': "Type 'help' or click a command above...",
    'terminal.cmdAbout': 'about-me',
    'terminal.cmdProjects': 'projects',
    'terminal.cmdSkills': 'skills',
    'terminal.cmdQa': 'qa-check',
    'terminal.cmdContact': 'contact',
    'terminal.cmdClear': 'clear',

    'metrics.projects': 'Web, Mobile & NASA Projects',
    'metrics.tools': 'Technologies & Tools',
    'metrics.english': 'English B2 • Native Spanish',
    'metrics.approach': 'Full-Stack • QA • Scrum PM',

    'solutions.eyebrow': 'Value Proposition',
    'solutions.title': 'How can I elevate your project or team?',
    'solutions.subtitle': 'An end-to-end engineering mindset uniting modern software architecture, rigorous QA testing, and business impact.',
    'solutions.card1.code': '01 // WEB & MOBILE DEVELOPMENT',
    'solutions.card1.title': 'Modern Interfaces & Cross-Platform Apps',
    'solutions.card1.desc': 'Building responsive web apps with React, TypeScript, Tailwind, and Vite, plus cross-platform mobile apps with Flutter and Firebase.',
    'solutions.card2.code': '02 // QUALITY ASSURANCE (QA) & APIS',
    'solutions.card2.title': 'Reliability & Technical Auditing',
    'solutions.card2.desc': 'Software testing, API debugging with Swagger and Postman, server error tracing, and UI validation for rock-solid releases.',
    'solutions.card3.code': '03 // PROJECT MANAGEMENT, DATA & AI',
    'solutions.card3.title': 'Process Optimization & Growth',
    'solutions.card3.desc': 'Agile delivery with Scrum, SQL/NoSQL database management, CRM analytics (MQL to SQL), and AI-driven workflow automation.',

    'projects.eyebrow': 'Interactive Portfolio',
    'projects.title': 'Featured Projects',
    'projects.subtitle': 'Explore live websites, interactive previews, UI simulators, and downloadable mobile builds.',
    'projects.filterAll': 'All',
    'projects.filterWeb': 'Web & E-commerce',
    'projects.filterMobile': 'Mobile (Flutter)',
    'projects.filterHackathon': 'NASA / AI',
    'projects.openPreview': 'Open Live Preview',
    'projects.exploreApp': 'Explore Interactive App',
    'projects.openOrbitDemo': 'View Interface & Simulator',
    'projects.btnPreview': 'Live Preview',
    'projects.btnVisit': 'Visit Website',
    'projects.btnExplore': 'Details & UI',
    'projects.btnApk': 'Download APK',
    'projects.btnOrbitUi': 'View Real UI',
    'projects.btnSimulator': 'NEWS2 Simulator',

    'projects.raices.type': 'Production Web Platform',
    'projects.raices.date': 'Jul 2026 - Present',
    'projects.raices.role': 'QA Tester, Project Manager & Full-Stack Developer',
    'projects.raices.desc': 'Leading the development lifecycle, building dynamic React interfaces, collaborating on back-end cloud AI integrations, running technical audits, and debugging APIs.',

    'projects.mcommerce.type': 'Android Mobile App (APK)',
    'projects.mcommerce.role': 'Full-Stack Mobile Developer',
    'projects.mcommerce.desc': 'Multi-vendor Flutter e-commerce app with layered Provider architecture, Firebase Auth, real-time Firestore, Cloudinary, 3D Custom Lab, custom dart:ui Border Flood-Fill, live Drops, and PayPal Sandbox.',

    'projects.tenon.type': 'Production E-commerce',
    'projects.tenon.date': 'Dec 2025 - Mar 2026',
    'projects.tenon.role': 'E-commerce Manager, Frontend Dev & Web Analyst',
    'projects.tenon.desc': 'Led technical optimization of the WordPress store, analyzed sales and leads databases to shape commercial strategies, provided OS support, and automated invoicing workflows.',

    'projects.orbit.type': 'International Hackathon',
    'projects.orbit.role': 'Frontend & UI Developer',
    'projects.orbit.desc': '100% offline React & TypeScript clinical triage platform (NEWS2), layered anatomy viewer, cabin air monitoring, and private wellness (NASA-STD-3001) connected to FastAPI, SQLite, and SHA-256 queue.',

    'experience.eyebrow': 'Proven Track Record',
    'experience.title': 'Work Experience & Education',
    'experience.job1.date': 'Jul 2026 - Present',
    'experience.job1.role': 'QA Tester, Project Manager & Full-Stack Developer',
    'experience.job1.b1': 'Lead the project development lifecycle, executing technical audits, API debugging, and server error resolution to ensure platform stability.',
    'experience.job1.b2': 'Build dynamic React interfaces and collaborate on back-end logic to seamlessly integrate cloud AI tools.',
    'experience.job2.date': 'Dec 2025 - Mar 2026',
    'experience.job2.role': 'E-commerce Manager, Frontend Dev & Web Analyst',
    'experience.job2.b1': 'Led technical optimization of the WordPress storefront and analyzed sales/leads databases to guide commercial decisions.',
    'experience.job2.b2': 'Delivered operating system technical support and automated billing/invoicing workflows.',
    'experience.job3.date': 'Nov 2024 - Dec 2025',
    'experience.job3.role': 'Project Manager & Process QA',
    'experience.job3.b1': 'Integrated AI tools to streamline internal workflows and oversaw development and technical QA for corporate websites.',
    'experience.job3.b2': 'Implemented CRM tracking metrics to maximize lead conversion from MQL to SQL.',

    'education.tag': 'EDUCATION',
    'education.itm': 'B.S. in Computer Systems Engineering',
    'education.cobay': 'Information & Communication Technology',
    'languages.tag': 'LANGUAGES',
    'languages.es': 'Spanish',
    'languages.esLevel': 'Native',
    'languages.en': 'English',
    'languages.enLevel': 'B2 Level',

    'skills.eyebrow': 'Aligned with CV',
    'skills.title': 'Technical Skills & Toolchain',
    'skills.subtitle': 'Filter by domain to explore my software engineering, QA, database, and project management stack.',
    'skills.tabAll': 'All',
    'skills.tabDev': 'Front / Back / Mobile',
    'skills.tabQa': 'QA Testing',
    'skills.tabData': 'Data & DBs',
    'skills.tabPm': 'PM & AI',
    'skills.catDev': 'Software Development (Front / Back / Mobile)',
    'skills.catQa': 'Quality Assurance (QA Tester)',
    'skills.catData': 'Data Analysis & Databases',
    'skills.catPm': 'Management & Workflows',
    'skills.qa1': 'Software Testing',
    'skills.qa2': 'API Debugging in Swagger',
    'skills.qa3': 'Server Error Tracing',
    'skills.qa4': 'UI Evaluation',
    'skills.data1': 'CRM Analytical Management',
    'skills.data2': 'Lead Conversion (MQL to SQL)',
    'skills.pm1': 'Scrum Methodology',
    'skills.pm2': 'Office Suite',
    'skills.pm3': 'AI Workflow Optimization',

    'tools.eyebrow': 'TOOL ECOSYSTEM',
    'tools.title': 'Tools I Work With Daily',

    'about.eyebrow': 'Professional Profile',
    'about.title': 'Computer Systems Engineering with a Full-Stack Mindset',
    'about.p1': 'Focused on frontend & mobile software development, quality assurance (QA), and data analysis. Trained at <strong>Instituto Tecnológico de Mérida</strong>, I specialize in optimizing web architectures, debugging network flows, and managing databases for data-driven decisions.',
    'about.p2': 'Detail-oriented and committed to excellence, I bridge <strong>Full-Stack</strong> engineering with <strong>Project Management and Scrum</strong> methodologies to deliver clean, scalable solutions to complex challenges.',
    'about.cardTitle': 'Tech Sheet & Contact',
    'about.institution': 'University:',
    'about.languagesLabel': 'Languages:',
    'about.languagesValue': 'Native Spanish | English B2',
    'about.emailLabel': 'Email:',
    'about.phoneLabel': 'Phone:',

    'contact.eyebrow': "Let's Connect",
    'contact.title': 'Start a project or work together',
    'contact.subtitle': 'Pick a quick topic or fill out the form to send your inquiry straight to my WhatsApp.',
    'contact.chipWeb': 'Website',
    'contact.chipMobile': 'Mobile App',
    'contact.chipEcom': 'E-commerce',
    'contact.chipQa': 'QA Audit',
    'contact.chipAuto': 'Automation & AI',
    'contact.chipJob': 'Job / Interview',
    'contact.phName': 'Your name *',
    'contact.phCompany': 'Company / Business',
    'contact.optDefault': 'How can I help you? *',
    'contact.opt1': 'Build a modern website or web platform from scratch',
    'contact.opt2': 'Develop a cross-platform mobile app (Flutter / Firebase)',
    'contact.opt3': 'Build or optimize an online store (E-commerce)',
    'contact.opt4': 'Quality assurance (QA), testing, and API debugging',
    'contact.opt5': 'Process automation, CRM analytics, or AI integration',
    'contact.opt6': 'Hiring talent: Interview for a tech role / position',
    'contact.opt7': 'Other project or general inquiry',
    'contact.phMessage': 'Tell me about your project, goals, or role *',
    'contact.submit': 'Send Inquiry via WhatsApp →',
    'contact.orDirect': 'Prefer another channel?',
    'footer.cv': 'Resume (PDF)',

    typewriter: [
      'Full-Stack Development (Frontend & Backend).',
      'Cross-Platform Mobile Apps (Flutter & Firebase).',
      'Quality Assurance (QA) & API Debugging.',
      'Agile Project Management (Scrum), Data & AI.'
    ],
    toastLang: 'Language switched to English',
    toastCopy: 'Email copied to clipboard',
    toastMatrixOn: 'Binary background resumed',
    toastMatrixOff: 'Binary background paused'
  }
};

let currentLang = localStorage.getItem('portfolio_lang') || 'es';
if (!TRANSLATIONS[currentLang]) currentLang = 'es';

// =========================================================================
// 2. TOAST HELPER
// =========================================================================
const toastEl = document.getElementById('toast');
let toastTimer = null;

function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

// =========================================================================
// 3. APLICAR IDIOMA (I18N)
// =========================================================================
function applyLanguage(lang, notify = false) {
  currentLang = lang;
  localStorage.setItem('portfolio_lang', lang);
  document.documentElement.lang = lang;
  document.title = TRANSLATIONS[lang].pageTitle;

  const dict = TRANSLATIONS[lang];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) el.placeholder = dict[key];
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  resetTypewriter();
  bootTerminal();

  if (notify) showToast(dict.toastLang);
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const selected = btn.dataset.lang;
    if (selected !== currentLang) applyLanguage(selected, true);
  });
});

// =========================================================================
// 4. FONDO BINARIO INTERACTIVO CON PAUSA / PLAY
// =========================================================================
const canvas = document.getElementById('binaryCanvas');
const ctx = canvas.getContext('2d');
const matrixToggle = document.getElementById('matrixToggle');
let drops = [];
const fontSize = window.innerWidth < 768 ? 14 : 16;
const binaryChars = ['0', '1'];
let matrixRunning = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let matrixInterval = null;

function initCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const columns = Math.floor(canvas.width / fontSize);
  drops = Array(columns).fill(1).map(() => Math.floor(Math.random() * 40));
}

function drawBinary() {
  if (!matrixRunning) return;
  ctx.fillStyle = 'rgba(4, 13, 8, 0.09)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.font = `600 ${fontSize}px "Fira Code", monospace`;

  for (let i = 0; i < drops.length; i++) {
    const text = binaryChars[Math.floor(Math.random() * binaryChars.length)];
    const isBright = Math.random() > 0.94;
    ctx.fillStyle = isBright ? '#4ade80' : 'rgba(34, 197, 94, 0.3)';
    ctx.shadowBlur = isBright ? 8 : 0;
    ctx.shadowColor = '#22c55e';
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}

initCanvas();
window.addEventListener('resize', initCanvas);
if (matrixRunning) {
  matrixInterval = setInterval(drawBinary, 48);
} else {
  canvas.classList.add('paused');
}

function updateMatrixIcons() {
  if (!matrixToggle) return;
  const pauseIcon = matrixToggle.querySelector('.icon-pause');
  const playIcon = matrixToggle.querySelector('.icon-play');
  pauseIcon.classList.toggle('oculto', !matrixRunning);
  playIcon.classList.toggle('oculto', matrixRunning);
}
updateMatrixIcons();

if (matrixToggle) {
  matrixToggle.addEventListener('click', () => {
    matrixRunning = !matrixRunning;
    canvas.classList.toggle('paused', !matrixRunning);
    if (matrixRunning && !matrixInterval) {
      matrixInterval = setInterval(drawBinary, 48);
    }
    updateMatrixIcons();
    showToast(matrixRunning ? TRANSLATIONS[currentLang].toastMatrixOn : TRANSLATIONS[currentLang].toastMatrixOff);
  });
}

// =========================================================================
// 5. CURSOR GLOW Y EFECTO 3D TILT EN TARJETAS (DESKTOP)
// =========================================================================
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const cursorGlow = document.getElementById('cursorGlow');

if (!prefersReducedMotion) {
  if (cursorGlow) {
    window.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      cursorGlow.style.opacity = '1';
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    });
    document.addEventListener('mouseleave', () => {
      cursorGlow.style.opacity = '0';
    });
  }

  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'mouse') return;
      card.classList.add('tilt-ready', 'is-tilting');
    });

    card.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      card.classList.add('tilt-ready', 'is-tilting');
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateX = (-y * 10).toFixed(2);
      const rotateY = (x * 10).toFixed(2);
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.01)`;
    });

    card.addEventListener('pointerleave', () => {
      card.classList.remove('is-tilting');
      card.style.transform = '';
    });
  });
}

// =========================================================================
// 6. NAVEGACIÓN, SCROLL PROGRESS, ACTIVE LINK & BACK TO TOP
// =========================================================================
const navbar = document.getElementById('navbar');
const scrollProgress = document.getElementById('scrollProgress');
const backToTop = document.getElementById('backToTop');
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

menuBtn.addEventListener('click', () => {
  const isHidden = mobileMenu.classList.toggle('oculto');
  menuBtn.setAttribute('aria-expanded', String(!isHidden));
});

document.querySelectorAll('.enlace-movil').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('oculto');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

  if (scrollProgress) scrollProgress.style.width = `${pct}%`;
  if (navbar) navbar.classList.toggle('scrolled', scrollTop > 24);
  if (backToTop) backToTop.classList.toggle('oculto', scrollTop < 450);

  let currentId = '';
  sections.forEach(sec => {
    if (scrollTop >= sec.offsetTop - 160) {
      currentId = sec.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });
}, { passive: true });

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// =========================================================================
// 7. REVEAL ON SCROLL + ANIMATED COUNTERS
// =========================================================================
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.dataset.target, 10) || 0;
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 24));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = current;
      }
    }, 35);
    observer.unobserve(el);
  });
}, { threshold: 0.4 });

document.querySelectorAll('.counter').forEach(c => counterObserver.observe(c));

// =========================================================================
// 8. TYPEWRITER BILINGÜE
// =========================================================================
const typedTextSpan = document.querySelector('.typed-text');
const cursorSpan = document.querySelector('.cursor');
let textArrayIndex = 0;
let charIndex = 0;
let typeTimer = null;

function resetTypewriter() {
  clearTimeout(typeTimer);
  textArrayIndex = 0;
  charIndex = 0;
  if (typedTextSpan) typedTextSpan.textContent = '';
  typeTimer = setTimeout(typeLoop, 450);
}

function typeLoop() {
  const list = TRANSLATIONS[currentLang].typewriter;
  const currentPhrase = list[textArrayIndex];
  if (charIndex < currentPhrase.length) {
    cursorSpan.classList.add('typing');
    typedTextSpan.textContent += currentPhrase.charAt(charIndex);
    charIndex++;
    typeTimer = setTimeout(typeLoop, 62);
  } else {
    cursorSpan.classList.remove('typing');
    typeTimer = setTimeout(eraseLoop, 1800);
  }
}

function eraseLoop() {
  const list = TRANSLATIONS[currentLang].typewriter;
  const currentPhrase = list[textArrayIndex];
  if (charIndex > 0) {
    cursorSpan.classList.add('typing');
    typedTextSpan.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
    typeTimer = setTimeout(eraseLoop, 32);
  } else {
    cursorSpan.classList.remove('typing');
    textArrayIndex = (textArrayIndex + 1) % list.length;
    typeTimer = setTimeout(typeLoop, 450);
  }
}

// =========================================================================
// 9. TERMINAL INTERACTIVA EN EL HERO
// =========================================================================
const terminalOutput = document.getElementById('terminalOutput');
const terminalForm = document.getElementById('terminalForm');
const terminalInput = document.getElementById('terminalInput');

function appendTerminal(cmd, htmlOut) {
  if (!terminalOutput) return;
  if (cmd) {
    const cmdLine = document.createElement('div');
    cmdLine.className = 'term-line';
    cmdLine.innerHTML = `<span class="term-cmd">mauwi05$ ${cmd}</span>`;
    terminalOutput.appendChild(cmdLine);
  }
  const outLine = document.createElement('div');
  outLine.className = 'term-line term-out';
  outLine.innerHTML = htmlOut;
  terminalOutput.appendChild(outLine);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

function bootTerminal() {
  if (!terminalOutput) return;
  terminalOutput.innerHTML = '';
  const welcome = currentLang === 'es'
    ? `<span class="term-accent">mauwi05 OS</span> — Consola interactiva lista.\nHaz clic en un botón o escribe <span class="term-cmd">ayuda</span> para explorar mi perfil.`
    : `<span class="term-accent">mauwi05 OS</span> — Interactive console ready.\nClick a command below or type <span class="term-cmd">help</span> to explore my profile.`;
  appendTerminal('', welcome);
}

const TERMINAL_ALIASES = {
  help: 'help', ayuda: 'help',
  about: 'about', 'about-me': 'about', 'sobre-mi': 'about', sobremi: 'about', perfil: 'about', whoami: 'about',
  projects: 'projects', proyectos: 'projects',
  skills: 'skills', habilidades: 'skills', stack: 'skills',
  qa: 'qa', 'test-qa': 'qa', 'qa-check': 'qa',
  contact: 'contact', contacto: 'contact',
  lang: 'lang', idioma: 'lang',
  clear: 'clear', limpiar: 'clear'
};

function runTerminalCommand(rawCmd, displayLabel = null) {
  const normalized = rawCmd.trim().toLowerCase();
  if (!normalized) return;

  const action = TERMINAL_ALIASES[normalized];
  const shown = displayLabel || rawCmd.trim();

  if (action === 'clear') {
    bootTerminal();
    return;
  }

  if (action === 'lang') {
    const next = currentLang === 'es' ? 'en' : 'es';
    applyLanguage(next, true);
    return;
  }

  const responsesEs = {
    help: `Comandos disponibles en mauwi05:\n• <span class="term-accent">sobre-mi</span>    → Perfil, carrera e idioma (Inglés B2)\n• <span class="term-accent">proyectos</span>   → Raíces, M-Commerce, Tenon & ORBIT Health\n• <span class="term-accent">habilidades</span> → Stack Front/Back/Mobile, QA & Herramientas\n• <span class="term-accent">test-qa</span>     → Simular auditoría QA rápida\n• <span class="term-accent">contacto</span>    → GitHub, LinkedIn, Email & WhatsApp\n• <span class="term-accent">idioma</span>      → Cambiar idioma ES / EN\n• <span class="term-accent">limpiar</span>     → Limpiar consola`,
    about: `<span class="term-accent">Mauricio Julián Martínez Rodríguez</span>\nCarrera: Ing. en Sistemas Computacionales (ITM 2022-2027)\nEspecialidad: Full-Stack (Front & Back), Mobile (Flutter), QA & Scrum PM\nIdiomas: Español Nativo | <span class="term-cmd">Inglés B2</span>`,
    projects: `1. <span class="term-accent">Raíces (Techmaleon)</span> → raices.techmaleon.com.mx [React + QA + IA]\n2. <span class="term-accent">M-Commerce</span> → App Flutter + Firebase + Custom Lab 3D [APK listo]\n3. <span class="term-accent">Tenon México</span> → tenon.mx [WordPress + Datos + Automatización]\n4. <span class="term-accent">ORBIT Health</span> → NASA Space Apps [React/TS + FastAPI + Offline]`,
    skills: `Core: TypeScript, React, Tailwind, Vite, Flutter, Dart, Python, Java, Node.js, Spring Boot\nQA & DB: Swagger, Postman, Firebase, PostgreSQL, MySQL, SQLite, Docker\nTools: VS Code / Antigravity, Android Studio, IntelliJ, Figma, Notion`,
    qa: `[OK] API Endpoints Swagger ... <span class="term-cmd">200 OK</span>\n[OK] Responsive UI Audit ..... <span class="term-cmd">PASS</span>\n[OK] Offline Fallback Queue .. <span class="term-cmd">SHA-256 VERIFIED</span>\n[OK] Deploy Readiness ........ <span class="term-accent">100% READY</span>`,
    contact: `GitHub:   <span class="term-accent">github.com/Mauwi05</span>\nLinkedIn: <span class="term-accent">linkedin.com/in/mauwi05</span>\nEmail:    maubeckam05@gmail.com\nWhatsApp: +52 (999)-338-6267`
  };

  const responsesEn = {
    help: `Available commands in mauwi05:\n• <span class="term-accent">about-me</span> → Profile, degree & languages (English B2)\n• <span class="term-accent">projects</span> → Raíces, M-Commerce, Tenon & ORBIT Health\n• <span class="term-accent">skills</span>   → Front/Back/Mobile, QA & Toolchain\n• <span class="term-accent">qa-check</span> → Run quick QA health audit\n• <span class="term-accent">contact</span>  → GitHub, LinkedIn, Email & WhatsApp\n• <span class="term-accent">lang</span>     → Toggle language ES / EN\n• <span class="term-accent">clear</span>    → Clear terminal`,
    about: `<span class="term-accent">Mauricio Julián Martínez Rodríguez</span>\nDegree: Computer Systems Engineering (ITM 2022-2027)\nFocus: Full-Stack (Front & Back), Mobile (Flutter), QA & Scrum PM\nLanguages: Native Spanish | <span class="term-cmd">English B2</span>`,
    projects: `1. <span class="term-accent">Raíces (Techmaleon)</span> → raices.techmaleon.com.mx [React + QA + AI]\n2. <span class="term-accent">M-Commerce</span> → Flutter + Firebase + 3D Custom Lab [APK Ready]\n3. <span class="term-accent">Tenon México</span> → tenon.mx [WordPress + Data + Automation]\n4. <span class="term-accent">ORBIT Health</span> → NASA Space Apps [React/TS + FastAPI + Offline]`,
    skills: `Core: TypeScript, React, Tailwind, Vite, Flutter, Dart, Python, Java, Node.js, Spring Boot\nQA & DB: Swagger, Postman, Firebase, PostgreSQL, MySQL, SQLite, Docker\nTools: VS Code / Antigravity, Android Studio, IntelliJ, Figma, Notion`,
    qa: `[OK] Swagger API Endpoints ... <span class="term-cmd">200 OK</span>\n[OK] Responsive UI Audit ..... <span class="term-cmd">PASS</span>\n[OK] Offline Fallback Queue .. <span class="term-cmd">SHA-256 VERIFIED</span>\n[OK] Deploy Readiness ........ <span class="term-accent">100% READY</span>`,
    contact: `GitHub:   <span class="term-accent">github.com/Mauwi05</span>\nLinkedIn: <span class="term-accent">linkedin.com/in/mauwi05</span>\nEmail:    maubeckam05@gmail.com\nWhatsApp: +52 (999)-338-6267`
  };

  const map = currentLang === 'es' ? responsesEs : responsesEn;
  const fallback = currentLang === 'es'
    ? `<span class="term-warn">Comando no reconocido: '${shown}'.</span> Escribe <span class="term-cmd">ayuda</span> para ver las opciones.`
    : `<span class="term-warn">Unknown command: '${shown}'.</span> Type <span class="term-cmd">help</span> to list options.`;

  appendTerminal(shown, (action && map[action]) || fallback);
}

if (terminalForm) {
  terminalForm.addEventListener('submit', e => {
    e.preventDefault();
    runTerminalCommand(terminalInput.value);
    terminalInput.value = '';
  });
}

document.querySelectorAll('.cmd-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    runTerminalCommand(chip.dataset.cmd, chip.textContent.trim());
  });
});

// =========================================================================
// 10. FILTROS DE PROYECTOS Y HABILIDADES
// =========================================================================
document.querySelectorAll('.filtro-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.proyecto-card').forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !match);
    });
  });
});

document.querySelectorAll('.skill-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.skill-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const cat = tab.dataset.skillCat;
    document.querySelectorAll('.skill-category-card').forEach(card => {
      const match = cat === 'all' || card.dataset.cat === cat;
      card.classList.toggle('is-hidden', !match);
    });
  });
});

// =========================================================================
// 11. MODAL INTERACTIVO DE VISTA PREVIA DE PROYECTOS
// =========================================================================
const modal = document.getElementById('projectModal');
const modalBadge = document.getElementById('modalBadge');
const modalTitle = document.getElementById('modalTitle');
const modalRole = document.getElementById('modalRole');
const modalContent = document.getElementById('modalContent');
const closeModalBtn = document.getElementById('closeModalBtn');

const NOTE_ICONS = {
  info: `<svg class="note-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`,
  mobile: `<svg class="note-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>`,
  orbit: `<svg class="note-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`
};

const PROJECT_DETAILS = {
  raices: {
    type: 'web',
    url: 'https://raices.techmaleon.com.mx',
    img: './imagenes/raices-preview.png',
    es: {
      badge: 'Plataforma Web en Producción',
      title: 'Ecosistema Digital Raíces — Techmaleon',
      role: 'QA Tester, Project Manager & Desarrollador Full-Stack (Jul 2026 - Presente)',
      highlights: [
        'Gestión y QA: Liderazgo del ciclo de desarrollo, auditorías técnicas, depuración de APIs y resolución de errores de servidor.',
        'Desarrollo Full-Stack: Programación de interfaces dinámicas en React y colaboración Back-end para integrar herramientas de IA en la nube.',
        'Estabilidad Continua: Validación de flujos de usuario, contratos API en Swagger/Postman y control de calidad antes de despliegue.'
      ],
      note: 'Puedes alternar entre la captura real del sitio y la vista interactiva en vivo. Si el servidor restringe iframes, usa el botón para abrirlo en una nueva pestaña.',
      openBtn: 'Abrir raices.techmaleon.com.mx ↗',
      tabShot: 'Captura',
      desktop: 'En Vivo (PC)',
      mobile: 'En Vivo (Móvil)'
    },
    en: {
      badge: 'Production Web Platform',
      title: 'Raíces Digital Ecosystem — Techmaleon',
      role: 'QA Tester, Project Manager & Full-Stack Developer (Jul 2026 - Present)',
      highlights: [
        'PM & QA: Lead the full development lifecycle, execute technical audits, debug APIs, and resolve server-side errors.',
        'Full-Stack Development: Build dynamic React interfaces and collaborate on back-end cloud AI integrations.',
        'Release Stability: End-to-end UI validation and API contract checks with Swagger and Postman.'
      ],
      note: 'Switch between the real site screenshot and the live embedded view. If the server restricts iframes, launch it directly in a new tab.',
      openBtn: 'Open raices.techmaleon.com.mx ↗',
      tabShot: 'Screenshot',
      desktop: 'Live (Desktop)',
      mobile: 'Live (Mobile)'
    }
  },
  tenon: {
    type: 'web',
    url: 'https://www.tenon.mx',
    img: './imagenes/tenon-preview.jpg',
    es: {
      badge: 'E-commerce en Producción',
      title: 'Tenon México — E-commerce & Analítica',
      role: 'Gerente E-commerce, Desarrollador Front & Analista Web (Dic 2025 - Mar 2026)',
      highlights: [
        'Optimización técnica y experiencia de compra del sitio web corporativo y tienda en WordPress.',
        'Análisis de bases de datos de ventas y leads para respaldar decisiones y estrategias comerciales.',
        'Soporte técnico de sistemas operativos y automatización del flujo de procesos de facturación.'
      ],
      note: 'Puedes alternar entre la captura real del sitio y la vista interactiva en vivo. Si el servidor restringe iframes, usa el botón para abrirlo en una nueva pestaña.',
      openBtn: 'Abrir www.tenon.mx ↗',
      tabShot: 'Captura',
      desktop: 'En Vivo (PC)',
      mobile: 'En Vivo (Móvil)'
    },
    en: {
      badge: 'Production E-commerce',
      title: 'Tenon México — E-commerce & Analytics',
      role: 'E-commerce Manager, Frontend Dev & Web Analyst (Dec 2025 - Mar 2026)',
      highlights: [
        'Led technical optimization and storefront performance improvements on WordPress.',
        'Analyzed sales and lead databases to drive commercial growth strategies.',
        'Provided operating system technical support and automated billing workflows.'
      ],
      note: 'Switch between the real site screenshot and the live embedded view. If the server restricts iframes, launch it directly in a new tab.',
      openBtn: 'Open www.tenon.mx ↗',
      tabShot: 'Screenshot',
      desktop: 'Live (Desktop)',
      mobile: 'Live (Mobile)'
    }
  },
  mcommerce: {
    type: 'mobile',
    apk: './archivos/app-release.apk',
    img: './imagenes/m-commerce-preview.jpg',
    es: {
      badge: 'App Móvil Flutter & Firebase',
      title: 'M-Commerce — Marketplace Multi-Vendedor & Custom Lab',
      role: 'Desarrollador Mobile Full-Stack (Flutter, Dart & Firebase)',
      features: [
        {
          title: 'Arquitectura Móvil & Backend Serverless',
          desc: 'Construida en Flutter (Dart) con arquitectura por capas (Provider), Firebase Auth con Google Sign-In, Cloud Firestore en tiempo real y gestión de imágenes en Cloudinary.'
        },
        {
          title: 'Custom Lab 3D & Algoritmo Border Flood-Fill',
          desc: 'Personalizador interactivo con mockups 3D, búsqueda visual mediante Serper.dev y algoritmo propio en dart:ui (Border Flood-Fill) para recorte automático de fondos.'
        },
        {
          title: 'Drops en Vivo, Chat & Pagos',
          desc: 'Módulo de lanzamientos exclusivos (Drops) con temporizador en tiempo real, chat directo de pedidos, soporte bilingüe (ES/EN) y checkout integrado con PayPal Sandbox.'
        }
      ],
      apkBtn: 'Descargar APK Android (59 MB) ↓',
      apkHint: 'Archivo compilado listo para instalar en dispositivos Android (habilita "Orígenes desconocidos" si es tu primera instalación manual).'
    },
    en: {
      badge: 'Flutter & Firebase Mobile App',
      title: 'M-Commerce — Multi-Vendor Marketplace & Custom Lab',
      role: 'Full-Stack Mobile Developer (Flutter, Dart & Firebase)',
      features: [
        {
          title: 'Mobile Architecture & Serverless Backend',
          desc: 'Built in Flutter (Dart) using layered Provider architecture, Firebase Auth (Google Sign-In), real-time Cloud Firestore, and Cloudinary image management.'
        },
        {
          title: '3D Custom Lab & Border Flood-Fill Algorithm',
          desc: 'Interactive product customizer with 3D mockups, visual search via Serper.dev, and a custom dart:ui Border Flood-Fill algorithm for automatic background removal.'
        },
        {
          title: 'Live Drops, Order Chat & Payments',
          desc: 'Exclusive Drops module with live countdown timers, real-time order chat, bilingual ES/EN UI, and PayPal Sandbox checkout.'
        }
      ],
      apkBtn: 'Download Android APK (59 MB) ↓',
      apkHint: 'Release APK ready to test on Android devices (enable "Install from unknown sources" if installing manually).'
    }
  },
  orbit: {
    type: 'orbit',
    img: './imagenes/orbit-preview.jpg',
    es: {
      badge: 'NASA Space Apps Challenge • App Web Local Offline',
      title: 'ORBIT Health — Plataforma Clínica 100% Offline',
      role: 'Desarrollador Frontend & UI (React, TypeScript, FastAPI & SQLite)',
      tabShot: 'Interfaz Real',
      tabSim: 'Simulador NEWS2',
      simTitle: 'Simulador Interactivo: Triaje Clínico NEWS2 & Modo Eclipse',
      simSubtitle: 'Ajusta los signos vitales para probar la lógica de evaluación offline alineada a NASA-STD-3001:',
      hrLabel: 'Frecuencia Cardíaca (BPM)',
      spo2Label: 'Saturación O₂ (SpO₂ %)',
      highlights: [
        'Desarrollo Frontend y UX Espacial en React y TypeScript: triaje clínico NEWS2, visualización anatómica por capas, monitoreo del aire en cabina y bienestar psicológico privado (NASA-STD-3001).',
        'Resiliencia 100% Offline: integración con APIs en Python (FastAPI) y SQLite para consola de enlace en Modo Eclipse (retardo Luna/Marte, cola prioritaria con cadena SHA-256).',
        'Asistente bilingüe offline con guardia determinista de IA para decisiones seguras sin conectividad a Tierra.'
      ],
      note: 'Proyecto colaborativo de Hackathon ejecutado localmente con backend FastAPI + SQLite. Explora la captura real de la interfaz y prueba la lógica NEWS2 en el simulador.'
    },
    en: {
      badge: 'NASA Space Apps Challenge • Local Offline Web App',
      title: 'ORBIT Health — 100% Offline Clinical Platform',
      role: 'Frontend & UI Developer (React, TypeScript, FastAPI & SQLite)',
      tabShot: 'Real Interface',
      tabSim: 'NEWS2 Simulator',
      simTitle: 'Interactive Simulator: NEWS2 Clinical Triage & Eclipse Mode',
      simSubtitle: 'Adjust vitals below to test offline risk scoring aligned with NASA-STD-3001:',
      hrLabel: 'Heart Rate (BPM)',
      spo2Label: 'Oxygen Saturation (SpO₂ %)',
      highlights: [
        'Space UX & Frontend in React and TypeScript: NEWS2 clinical triage, layered anatomy viewer, cabin air monitoring, and private psychological wellness (NASA-STD-3001).',
        '100% Offline Resilience: connected with Python (FastAPI) and SQLite for Eclipse Mode telemetry (Moon/Mars delay, SHA-256 chained priority queue).',
        'Offline bilingual assistant with deterministic AI guardrails for safe autonomous decisions without Earth connectivity.'
      ],
      note: 'Collaborative Hackathon web application running locally with a FastAPI + SQLite backend. Inspect the real UI capture and test the NEWS2 triage logic in the simulator.'
    }
  }
};

function openProjectModal(projectId, initialTab = 'screenshot') {
  const proj = PROJECT_DETAILS[projectId];
  if (!proj) return;
  const info = proj[currentLang];

  modalBadge.textContent = info.badge;
  modalTitle.textContent = info.title;
  modalRole.textContent = info.role;

  if (proj.type === 'web') {
    modalContent.innerHTML = `
      <div>
        <div class="iframe-toolbar">
          <span class="browser-url" style="max-width: 300px;">${proj.url}</span>
          <div class="viewport-btns">
            <button type="button" class="vp-btn active" data-vp="shot">${info.tabShot}</button>
            <button type="button" class="vp-btn" data-vp="desktop">${info.desktop}</button>
            <button type="button" class="vp-btn" data-vp="mobile">${info.mobile}</button>
          </div>
        </div>
        <div id="webShotWrap" class="modal-screenshot-wrap">
          <img src="${proj.img}" alt="${info.title}" class="modal-screenshot-img" />
        </div>
        <div id="webIframeWrap" class="iframe-shell oculto">
          <iframe data-src="${proj.url}" class="live-iframe" title="${info.title}" referrerpolicy="no-referrer"></iframe>
        </div>
      </div>
      <p class="modal-note">${NOTE_ICONS.info}<span>${info.note}</span></p>
      <ul class="modal-highlights">
        ${info.highlights.map(h => `<li>▸ ${h}</li>`).join('')}
      </ul>
      <div class="modal-actions-row">
        <a href="${proj.url}" target="_blank" rel="noopener noreferrer" class="boton-primario">${info.openBtn}</a>
      </div>
    `;

    const shotWrap = modalContent.querySelector('#webShotWrap');
    const iframeWrap = modalContent.querySelector('#webIframeWrap');
    const iframe = modalContent.querySelector('.live-iframe');

    modalContent.querySelectorAll('.vp-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        modalContent.querySelectorAll('.vp-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const mode = btn.dataset.vp;
        if (mode === 'shot') {
          shotWrap.classList.remove('oculto');
          iframeWrap.classList.add('oculto');
        } else {
          if (!iframe.src) iframe.src = iframe.dataset.src;
          shotWrap.classList.add('oculto');
          iframeWrap.classList.remove('oculto');
          iframe.classList.toggle('mobile-view', mode === 'mobile');
        }
      });
    });
  } else if (proj.type === 'mobile') {
    modalContent.innerHTML = `
      <div class="app-showcase-grid">
        <div class="phone-large-wrap">
          <div class="phone-large">
            <div class="phone-notch"></div>
            <img src="${proj.img}" alt="${info.title}" />
          </div>
        </div>
        <div>
          <div class="feature-tabs-list">
            ${info.features.map((f, i) => `
              <button type="button" class="app-feat-btn ${i === 0 ? 'active' : ''}">
                <strong>0${i + 1}. ${f.title}</strong>
                <span>${f.desc}</span>
              </button>
            `).join('')}
          </div>
          <div class="modal-actions-row" style="margin-top: 18px;">
            <a href="${proj.apk}" download="M-Commerce-Mauwi05.apk" class="boton-primario">${info.apkBtn}</a>
            <a href="https://github.com/Mauwi05" target="_blank" rel="noopener noreferrer" class="boton-secundario">GitHub ↗</a>
          </div>
          <p class="modal-note" style="margin-top: 14px;">${NOTE_ICONS.mobile}<span>${info.apkHint}</span></p>
        </div>
      </div>
    `;

    modalContent.querySelectorAll('.app-feat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        modalContent.querySelectorAll('.app-feat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  } else if (proj.type === 'orbit') {
    const showSimFirst = initialTab === 'simulator';
    modalContent.innerHTML = `
      <div>
        <div class="iframe-toolbar">
          <span class="browser-url" style="max-width: 300px;">orbit-health://local-offline-app</span>
          <div class="viewport-btns">
            <button type="button" class="vp-btn ${!showSimFirst ? 'active' : ''}" data-orbit-tab="screenshot">${info.tabShot}</button>
            <button type="button" class="vp-btn ${showSimFirst ? 'active' : ''}" data-orbit-tab="simulator">${info.tabSim}</button>
          </div>
        </div>

        <div id="orbitShotWrap" class="modal-screenshot-wrap ${showSimFirst ? 'oculto' : ''}">
          <img src="${proj.img}" alt="${info.title}" class="modal-screenshot-img" />
        </div>

        <div id="orbitSimWrap" class="orbit-sim ${!showSimFirst ? 'oculto' : ''}" style="border-radius: 0 0 14px 14px;">
          <div class="etiqueta-codigo">${info.simTitle}</div>
          <p class="texto-normal" style="font-size: 0.84rem;">${info.simSubtitle}</p>
          <div class="orbit-sim-controls">
            <div class="sim-slider-box">
              <label><span>${info.hrLabel}</span><strong id="simHrVal">72 BPM</strong></label>
              <input type="range" id="simHr" min="35" max="150" value="72" />
            </div>
            <div class="sim-slider-box">
              <label><span>${info.spo2Label}</span><strong id="simSpo2Val">98%</strong></label>
              <input type="range" id="simSpo2" min="88" max="100" value="98" />
            </div>
          </div>
          <div id="orbitResult" class="orbit-result-banner orbit-low">
            <span id="orbitScoreText">NEWS2 SCORE: 0 — LOW RISK</span>
            <span id="orbitHashText">QUEUE SHA-256: 8f4a...c91e • MOON 1.3s</span>
          </div>
        </div>
      </div>

      <ul class="modal-highlights">
        ${info.highlights.map(h => `<li>▸ ${h}</li>`).join('')}
      </ul>
      <p class="modal-note">${NOTE_ICONS.orbit}<span>${info.note}</span></p>
    `;

    const shotWrap = document.getElementById('orbitShotWrap');
    const simWrap = document.getElementById('orbitSimWrap');
    modalContent.querySelectorAll('[data-orbit-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        modalContent.querySelectorAll('[data-orbit-tab]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const isSim = btn.dataset.orbitTab === 'simulator';
        shotWrap.classList.toggle('oculto', isSim);
        simWrap.classList.toggle('oculto', !isSim);
      });
    });

    const hrSlider = document.getElementById('simHr');
    const spo2Slider = document.getElementById('simSpo2');
    const hrVal = document.getElementById('simHrVal');
    const spo2Val = document.getElementById('simSpo2Val');
    const resultBox = document.getElementById('orbitResult');
    const scoreText = document.getElementById('orbitScoreText');
    const hashText = document.getElementById('orbitHashText');

    function updateOrbitSim() {
      const hr = parseInt(hrSlider.value, 10);
      const spo2 = parseInt(spo2Slider.value, 10);
      hrVal.textContent = `${hr} BPM`;
      spo2Val.textContent = `${spo2}%`;

      let score = 0;
      if (hr <= 40 || hr >= 131) score += 3;
      else if (hr >= 111) score += 2;
      else if (hr <= 50 || hr >= 91) score += 1;

      if (spo2 <= 91) score += 3;
      else if (spo2 <= 93) score += 2;
      else if (spo2 <= 95) score += 1;

      resultBox.classList.remove('orbit-low', 'orbit-med', 'orbit-high');
      let tier = '';
      if (score >= 5) {
        resultBox.classList.add('orbit-high');
        tier = currentLang === 'es' ? 'RIESGO ALTO • PRIORIDAD P0' : 'HIGH RISK • P0 PRIORITY';
      } else if (score >= 2) {
        resultBox.classList.add('orbit-med');
        tier = currentLang === 'es' ? 'RIESGO MEDIO • MONITOREO' : 'MEDIUM RISK • MONITOR';
      } else {
        resultBox.classList.add('orbit-low');
        tier = currentLang === 'es' ? 'RIESGO BAJO • ESTABLE' : 'LOW RISK • STABLE';
      }

      const pseudoHash = ((hr * 7919 + spo2 * 104729) >>> 0).toString(16).padStart(8, '0');
      scoreText.textContent = `NEWS2 SCORE: ${score} — ${tier}`;
      hashText.textContent = `SHA-256: ${pseudoHash.slice(0, 4)}...${pseudoHash.slice(-4)} • OFFLINE QUEUE`;
    }

    hrSlider.addEventListener('input', updateOrbitSim);
    spo2Slider.addEventListener('input', updateOrbitSim);
    updateOrbitSim();
  }

  modal.classList.remove('oculto');
  document.body.classList.add('modal-open');
}

function closeProjectModal() {
  modal.classList.add('oculto');
  document.body.classList.remove('modal-open');
  modalContent.innerHTML = '';
}

document.querySelectorAll('.open-project-modal').forEach(btn => {
  btn.addEventListener('click', () => openProjectModal(btn.dataset.project, btn.dataset.tab || 'screenshot'));
});

if (closeModalBtn) closeModalBtn.addEventListener('click', closeProjectModal);
if (modal) {
  modal.addEventListener('click', e => {
    if (e.target === modal) closeProjectModal();
  });
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !modal.classList.contains('oculto')) closeProjectModal();
});

// =========================================================================
// 12. CHIPS RÁPIDOS, COPIAR CORREO & FORMULARIO WHATSAPP BILINGÜE
// =========================================================================
const servicioSelect = document.getElementById('servicio');
const serviceChips = document.querySelectorAll('.service-chip');

serviceChips.forEach(chip => {
  chip.addEventListener('click', () => {
    serviceChips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    const idx = parseInt(chip.dataset.serviceIdx, 10);
    if (servicioSelect && servicioSelect.options[idx]) {
      servicioSelect.selectedIndex = idx;
    }
  });
});

if (servicioSelect) {
  servicioSelect.addEventListener('change', () => {
    const idx = servicioSelect.selectedIndex;
    serviceChips.forEach(c => c.classList.toggle('active', parseInt(c.dataset.serviceIdx, 10) === idx));
  });
}

const copyEmailBtn = document.getElementById('copyEmailBtn');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('maubeckam05@gmail.com');
      showToast(TRANSLATIONS[currentLang].toastCopy);
    } catch {
      showToast('maubeckam05@gmail.com');
    }
  });
}

const quoteForm = document.getElementById('quoteForm');
if (quoteForm) {
  quoteForm.addEventListener('submit', e => {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value.trim();
    const empresa = document.getElementById('empresa').value.trim();
    const selectedText = servicioSelect.options[servicioSelect.selectedIndex]?.text || '';
    const mensaje = document.getElementById('mensaje').value.trim();

    const texto = currentLang === 'es'
      ? `Hola Mauricio, soy ${nombre}${empresa ? ' de ' + empresa : ''}. Me interesa: ${selectedText}. Detalles: ${mensaje}`
      : `Hi Mauricio, I'm ${nombre}${empresa ? ' from ' + empresa : ''}. I'm interested in: ${selectedText}. Details: ${mensaje}`;

    window.open('https://wa.me/529993386267?text=' + encodeURIComponent(texto), '_blank', 'noopener,noreferrer');
  });
}

// Año dinámico en footer
const yearSpan = document.getElementById('currentYear');
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// =========================================================================
// 13. INICIALIZACIÓN
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  applyLanguage(currentLang, false);
});
