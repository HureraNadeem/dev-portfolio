import type { Edition } from './types';

/**
 * The primary edition: served at the main domain and the only one search
 * engines index. Leads with ownership — taking a product from idea to launch —
 * and the AI products that show it.
 */
const product: Edition = {
  role: 'Product Engineer',
  keywords: [
    'Hurera Nadeem',
    'Product Engineer',
    'Software Engineer',
    'AI Products',
    'Full-Stack',
    'React',
    'Next.js',
    'Node.js',
    'TypeScript',
    'Portfolio',
  ],
  skills: ['AI Engineering', 'Next.js', 'React', 'TypeScript', 'Node.js'],
  cards: ['ai', 'frontend', 'backend', 'cloud'],
  projects: ['brilio-ai', 'pockla-ai', 'prgrss-ai', 'brava-crewconnect'],
  copy: {
    en: {
      meta: {
        siteTitle: 'Hurera Nadeem — Product Engineer',
        siteDescription:
          'Portfolio of Hurera Nadeem, a product engineer who takes products from first idea to launch — AI-powered SaaS, web apps and the platforms behind them. Explore my experience, education and projects.',
      },
      home: {
        greetingSubtitle:
          'A Product Engineer 🚀 - Full-stack, from idea to launch 💻 - AI Products Enthusiast 🤖',
        whatIDoLead:
          'I love owning a product end to end — shaping the idea, building it across the stack and shipping it to real users. 🤜🤛',
      },
      experience: {
        intro:
          'I’m a product engineer who cares as much about why something gets built as how. As the founding product engineer at Brilio, I owned the product lifecycle from concept validation to launch and delivered four GenAI products in nine months, while leading a team of four frontend engineers. Today I build agent-first infrastructure at Pockla. Additionally, I have a strong enthusiasm for fostering tech communities and actively engage in various tech events. Guiding and supporting aspiring developers as they begin their career paths brings me immense joy because we all know the struggle of finding the missing semicolon. 😉',
      },
      projects: {
        intro:
          'I build products, not just features. I work across the whole stack — React and Next.js interfaces, Node.js and NestJS services, infrastructure on AWS and LLM-powered features — and I judge the work by what it changes for the people using it, not by the stack it was built with. 🫡',
      },
      contact: {
        facts: { roleValue: 'Product Engineer' },
        reachOut: [
          'Taking a product from idea to launch — scoping the first version, building it end to end and iterating on what users actually do.',
          'AI-powered products: LLM features, agents and the workflows around them, built on models from Anthropic, OpenAI and others.',
          'Taking an existing product further: new features, UX improvements, or untangling a codebase that has grown faster than its structure.',
          'Web applications end to end — React, Next.js, Node.js and NestJS, deployed on AWS.',
          'Speaking at or helping run a tech community event — I have organised plenty.',
        ],
      },
    },
    es: {
      meta: {
        siteTitle: 'Hurera Nadeem — Ingeniero de Producto',
        siteDescription:
          'Portafolio de Hurera Nadeem, ingeniero de producto que lleva productos de la primera idea al lanzamiento: SaaS con IA, aplicaciones web y las plataformas que las sostienen. Descubre mi experiencia, formación y proyectos.',
      },
      home: {
        greetingSubtitle:
          'Ingeniero de producto 🚀 · Full-stack, de la idea al lanzamiento 💻 · Entusiasta de los productos con IA 🤖',
        whatIDoLead:
          'Me encanta hacerme cargo de un producto de principio a fin: darle forma a la idea, construirlo en todo el stack y ponerlo en manos de usuarios reales. 🤜🤛',
      },
      experience: {
        intro:
          'Soy un ingeniero de producto al que le importa tanto por qué se construye algo como la forma de construirlo. Como ingeniero de producto fundador en Brilio, me hice cargo del ciclo de vida del producto, desde la validación del concepto hasta el lanzamiento, y entregué cuatro productos de IA generativa en nueve meses mientras lideraba un equipo de cuatro ingenieros frontend. Hoy construyo en Pockla infraestructura pensada para agentes de IA. Además, me entusiasma impulsar comunidades tecnológicas y participo activamente en distintos eventos del sector. Orientar y apoyar a quienes empiezan su carrera como desarrolladores me produce una enorme satisfacción, porque todos conocemos la lucha de encontrar el punto y coma que falta. 😉',
      },
      projects: {
        intro:
          'Construyo productos, no solo funcionalidades. Trabajo en todo el stack —interfaces con React y Next.js, servicios con Node.js y NestJS, infraestructura en AWS y funcionalidades basadas en LLMs— y mido el trabajo por lo que cambia para quienes lo usan, no por la tecnología con la que se construyó. 🫡',
      },
      contact: {
        facts: { roleValue: 'Ingeniero de Producto' },
        reachOut: [
          'Llevar un producto de la idea al lanzamiento: definir la primera versión, construirla de principio a fin e iterar según lo que de verdad hacen los usuarios.',
          'Productos con IA: funcionalidades basadas en LLMs, agentes y los flujos de trabajo que los rodean, sobre modelos de Anthropic, OpenAI y otros.',
          'Llevar más lejos un producto existente: nuevas funcionalidades, mejoras de UX o desenredar una base de código que ha crecido más rápido que su estructura.',
          'Aplicaciones web de principio a fin: React, Next.js, Node.js y NestJS, desplegadas en AWS.',
          'Participar como ponente o ayudar a organizar un evento de la comunidad tecnológica: he organizado unos cuantos.',
        ],
      },
    },
    fr: {
      meta: {
        siteTitle: 'Hurera Nadeem — Ingénieur Produit',
        siteDescription:
          'Portfolio de Hurera Nadeem, ingénieur produit qui mène des produits de la première idée au lancement — SaaS propulsés par l’IA, applications web et les plateformes qui les portent. Découvrez mon expérience, ma formation et mes projets.',
      },
      home: {
        greetingSubtitle:
          'Ingénieur produit 🚀 · Full-stack, de l’idée au lancement 💻 · Passionné de produits IA 🤖',
        whatIDoLead:
          'J’adore porter un produit de bout en bout : façonner l’idée, le construire sur toute la stack et le livrer à de vrais utilisateurs. 🤜🤛',
      },
      experience: {
        intro:
          'Je suis un ingénieur produit qui accorde autant d’importance au pourquoi qu’au comment. En tant qu’ingénieur produit fondateur chez Brilio, j’ai porté le cycle de vie du produit, de la validation du concept jusqu’au lancement, et livré quatre produits d’IA générative en neuf mois tout en dirigeant une équipe de quatre ingénieurs frontend. Aujourd’hui, je construis chez Pockla une infrastructure pensée pour les agents IA. J’ai également à cœur de faire vivre les communautés tech et je participe activement à de nombreux événements du secteur. Accompagner et soutenir les développeurs qui démarrent leur carrière me procure une immense satisfaction, parce que nous connaissons tous la galère du point-virgule manquant. 😉',
      },
      projects: {
        intro:
          'Je construis des produits, pas seulement des fonctionnalités. Je travaille sur toute la stack — interfaces React et Next.js, services Node.js et NestJS, infrastructure sur AWS et fonctionnalités propulsées par des LLM — et je juge mon travail à ce qu’il change pour ceux qui l’utilisent, pas à la stack avec laquelle il a été construit. 🫡',
      },
      contact: {
        facts: { roleValue: 'Ingénieur produit' },
        reachOut: [
          'Mener un produit de l’idée au lancement : cadrer la première version, la construire de bout en bout et itérer selon ce que font réellement les utilisateurs.',
          'Produits propulsés par l’IA : fonctionnalités à base de LLM, agents et les workflows qui les entourent, sur des modèles d’Anthropic, d’OpenAI et d’autres.',
          'Faire avancer un produit existant : nouvelles fonctionnalités, améliorations UX, ou remise à plat d’un code qui a grandi plus vite que sa structure.',
          'Applications web de bout en bout — React, Next.js, Node.js et NestJS, déployées sur AWS.',
          'Intervenir ou aider à organiser un événement de la communauté tech — j’en ai organisé un certain nombre.',
        ],
      },
    },
    ar: {
      meta: {
        siteTitle: 'حريرة نديم — مهندس منتجات',
        siteDescription:
          'الملف الشخصي لحريرة نديم، مهندس منتجات يأخذ المنتجات من الفكرة الأولى حتى الإطلاق — منصّات SaaS مدعومة بالذكاء الاصطناعي وتطبيقات ويب والمنصّات التي تقوم عليها. تعرّف على خبرتي وتعليمي ومشاريعي.',
      },
      home: {
        greetingSubtitle:
          'مهندس منتجات 🚀 · متكامل، من الفكرة إلى الإطلاق 💻 · شغوف بمنتجات الذكاء الاصطناعي 🤖',
        whatIDoLead:
          'أحبّ أن أتولّى المنتج من البداية إلى النهاية — أصوغ الفكرة، وأبنيه عبر الحزمة كلّها، وأوصله إلى مستخدمين حقيقيين. 🤜🤛',
      },
      experience: {
        intro:
          'أنا مهندس منتجات يهتمّ بسبب بناء الشيء بقدر اهتمامه بطريقة بنائه. بصفتي مهندس المنتج المؤسِّس في Brilio، تولّيت دورة حياة المنتج من التحقّق من الفكرة حتى الإطلاق، وسلّمت أربعة منتجات للذكاء الاصطناعي التوليدي خلال تسعة أشهر، بينما كنت أقود فريقًا من أربعة مهندسي واجهات أمامية. واليوم أبني في Pockla بنية تحتية مصمّمة لوكلاء الذكاء الاصطناعي. كما أنني شديد الحماس لدعم المجتمعات التقنية وأشارك بفاعلية في فعاليات تقنية متنوّعة. ويمنحني إرشاد المطوّرين الطموحين ودعمهم في بداية مسيرتهم سعادة كبيرة، فكلّنا نعرف معاناة البحث عن الفاصلة المنقوطة الناقصة. 😉',
      },
      projects: {
        intro:
          'أبني منتجات، لا مجرّد ميزات. أعمل عبر الحزمة كلّها — واجهات بـ React وNext.js، وخدمات بـ Node.js وNestJS، وبنية تحتية على AWS، وميزات مدعومة بالنماذج اللغوية الكبيرة — وأقيس عملي بما يغيّره لمن يستخدمه، لا بالتقنيات التي بُني بها. 🫡',
      },
      contact: {
        facts: { roleValue: 'مهندس منتجات' },
        reachOut: [
          'أخذ منتج من الفكرة إلى الإطلاق: تحديد نطاق النسخة الأولى، وبناؤها من البداية إلى النهاية، ثم تطويرها بحسب ما يفعله المستخدمون فعلًا.',
          'منتجات مدعومة بالذكاء الاصطناعي: ميزات قائمة على النماذج اللغوية، ووكلاء ذكيون، ومسارات العمل المحيطة بها، على نماذج من Anthropic وOpenAI وغيرهما.',
          'المضيّ بمنتج قائم إلى أبعد: ميزات جديدة، أو تحسينات في تجربة المستخدم، أو ترتيب شيفرة نمت أسرع من بنيتها.',
          'تطبيقات ويب متكاملة من البداية إلى النهاية — React وNext.js وNode.js وNestJS، منشورة على AWS.',
          'المشاركة بالحديث في فعالية لمجتمع تقني أو المساعدة في تنظيمها — فقد نظّمت الكثير منها.',
        ],
      },
    },
  },
};

export default product;
