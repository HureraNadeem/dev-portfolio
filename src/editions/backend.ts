import type { Edition } from './types';

/** Leads with APIs, data and the serverless infrastructure underneath them. */
const backend: Edition = {
  role: 'Backend Software Engineer',
  keywords: [
    'Hurera Nadeem',
    'Backend Engineer',
    'Software Engineer',
    'Node.js',
    'NestJS',
    'APIs',
    'PostgreSQL',
    'AWS',
    'Serverless',
    'Portfolio',
  ],
  skills: [
    'Node.js',
    'NestJS',
    'Express.js',
    'Fastify',
    'PostgreSQL',
    'MongoDB',
    'DynamoDB',
    'Redis',
    'Prisma',
    'AWS',
    'Docker',
  ],
  cards: ['backend', 'cloud', 'ai', 'frontend'],
  projects: ['pockla-ai', 'brava-crewconnect', 'thanos'],
  copy: {
    en: {
      meta: {
        siteTitle: 'Hurera Nadeem — Backend Engineer',
        siteDescription:
          'Portfolio of Hurera Nadeem, a backend engineer building APIs, data models and serverless infrastructure with Node.js, NestJS, PostgreSQL and AWS. Explore my experience, education and projects.',
      },
      home: {
        greetingSubtitle:
          'A Backend Engineer ⚙️ - APIs, Databases and System Design 🗄️ - Serverless and Cloud Enthusiast ☁️',
        whatIDoLead:
          'I love building the systems behind the screen — APIs, data models and infrastructure that stay fast and correct as they grow. 🤜🤛',
      },
      experience: {
        intro:
          'I’m a backend-focused software engineer who enjoys the parts of a system users never see but always feel. I have built serverless APIs with Fastify on AWS Lambda and DynamoDB, designed a database-driven access-control system and a geographic territory engine, led a data-model migration that moved every read path onto a new identity model while keeping rollback safe, and cut API execution time by 75% through query optimisation. Additionally, I have a strong enthusiasm for fostering tech communities and actively engage in various tech events. Guiding and supporting aspiring developers as they begin their career paths brings me immense joy because we all know the struggle of finding the missing semicolon. 😉',
      },
      projects: {
        intro:
          'With a deep understanding of Node.js, NestJS, Express and Fastify, my expertise lies in the backends of robust, scalable applications: RESTful APIs and services, data modelled in PostgreSQL, MongoDB, DynamoDB and Redis, and infrastructure on AWS defined as code. I care about clear data models, predictable performance and systems that are easy to reason about when something goes wrong. 🫡',
      },
      contact: {
        facts: { roleValue: 'Backend Software Engineer' },
        reachOut: [
          'Designing and building APIs and services — Node.js, NestJS, Express and Fastify, backed by PostgreSQL, MongoDB, DynamoDB or Redis.',
          'Data modelling, migrations and query performance — making a slow system fast without making it fragile.',
          'Serverless and cloud infrastructure on AWS — Lambda, DynamoDB, S3 and ECS, defined as code with the CDK and shipped through CI/CD.',
          'Authentication, role-based access control and multi-tenant architecture.',
          'Speaking at or helping run a tech community event — I have organised plenty.',
        ],
      },
    },
    es: {
      meta: {
        siteTitle: 'Hurera Nadeem — Ingeniero Backend',
        siteDescription:
          'Portafolio de Hurera Nadeem, ingeniero backend que construye APIs, modelos de datos e infraestructura serverless con Node.js, NestJS, PostgreSQL y AWS. Descubre mi experiencia, formación y proyectos.',
      },
      home: {
        greetingSubtitle:
          'Ingeniero backend ⚙️ · APIs, bases de datos y diseño de sistemas 🗄️ · Entusiasta de serverless y la nube ☁️',
        whatIDoLead:
          'Me encanta construir los sistemas que hay detrás de la pantalla: APIs, modelos de datos e infraestructura que siguen siendo rápidos y correctos a medida que crecen. 🤜🤛',
      },
      experience: {
        intro:
          'Soy un ingeniero de software centrado en el backend al que le apasionan las partes de un sistema que los usuarios nunca ven pero siempre notan. He construido APIs serverless con Fastify sobre AWS Lambda y DynamoDB, he diseñado un sistema de control de acceso basado en la base de datos y un motor de territorios geográficos, he dirigido una migración del modelo de datos que trasladó todas las rutas de lectura a un nuevo modelo de identidad sin renunciar a poder revertirla, y he reducido un 75 % el tiempo de ejecución de APIs optimizando consultas. Además, me entusiasma impulsar comunidades tecnológicas y participo activamente en distintos eventos del sector. Orientar y apoyar a quienes empiezan su carrera como desarrolladores me produce una enorme satisfacción, porque todos conocemos la lucha de encontrar el punto y coma que falta. 😉',
      },
      projects: {
        intro:
          'Con un profundo conocimiento de Node.js, NestJS, Express y Fastify, mi especialidad es el backend de aplicaciones sólidas y escalables: APIs RESTful y servicios, datos modelados en PostgreSQL, MongoDB, DynamoDB y Redis, e infraestructura en AWS definida como código. Me importan los modelos de datos claros, el rendimiento predecible y los sistemas fáciles de entender cuando algo falla. 🫡',
      },
      contact: {
        facts: { roleValue: 'Ingeniero de Software Backend' },
        reachOut: [
          'Diseñar y construir APIs y servicios: Node.js, NestJS, Express y Fastify, con PostgreSQL, MongoDB, DynamoDB o Redis por detrás.',
          'Modelado de datos, migraciones y rendimiento de consultas: hacer rápido un sistema lento sin volverlo frágil.',
          'Infraestructura serverless y en la nube sobre AWS: Lambda, DynamoDB, S3 y ECS, definida como código con CDK y desplegada mediante CI/CD.',
          'Autenticación, control de acceso basado en roles y arquitectura multi-tenant.',
          'Participar como ponente o ayudar a organizar un evento de la comunidad tecnológica: he organizado unos cuantos.',
        ],
      },
    },
    fr: {
      meta: {
        siteTitle: 'Hurera Nadeem — Ingénieur Backend',
        siteDescription:
          'Portfolio de Hurera Nadeem, ingénieur backend qui conçoit des APIs, des modèles de données et une infrastructure serverless avec Node.js, NestJS, PostgreSQL et AWS. Découvrez mon expérience, ma formation et mes projets.',
      },
      home: {
        greetingSubtitle:
          'Ingénieur backend ⚙️ · APIs, bases de données et conception de systèmes 🗄️ · Passionné de serverless et de cloud ☁️',
        whatIDoLead:
          'J’adore construire les systèmes qui se cachent derrière l’écran : des APIs, des modèles de données et une infrastructure qui restent rapides et fiables à mesure qu’ils grandissent. 🤜🤛',
      },
      experience: {
        intro:
          'Je suis un ingénieur logiciel orienté backend qui aime les parties d’un système que les utilisateurs ne voient jamais mais ressentent toujours. J’ai construit des APIs serverless avec Fastify sur AWS Lambda et DynamoDB, conçu un système de contrôle d’accès piloté par la base de données et un moteur de territoires géographiques, mené une migration du modèle de données qui a basculé tous les chemins de lecture vers un nouveau modèle d’identité sans renoncer au retour arrière, et réduit de 75 % le temps d’exécution d’APIs en optimisant les requêtes. J’ai également à cœur de faire vivre les communautés tech et je participe activement à de nombreux événements du secteur. Accompagner et soutenir les développeurs qui démarrent leur carrière me procure une immense satisfaction, parce que nous connaissons tous la galère du point-virgule manquant. 😉',
      },
      projects: {
        intro:
          'Fort d’une bonne connaissance de Node.js, NestJS, Express et Fastify, je construis le backend d’applications robustes et évolutives : APIs RESTful et services, données modélisées dans PostgreSQL, MongoDB, DynamoDB et Redis, et infrastructure sur AWS définie en code. Je tiens à des modèles de données clairs, à des performances prévisibles et à des systèmes faciles à comprendre quand quelque chose tourne mal. 🫡',
      },
      contact: {
        facts: { roleValue: 'Ingénieur logiciel backend' },
        reachOut: [
          'Concevoir et construire des APIs et des services — Node.js, NestJS, Express et Fastify, avec PostgreSQL, MongoDB, DynamoDB ou Redis derrière.',
          'Modélisation des données, migrations et performance des requêtes — rendre rapide un système lent sans le rendre fragile.',
          'Infrastructure serverless et cloud sur AWS — Lambda, DynamoDB, S3 et ECS, définie en code avec le CDK et livrée via CI/CD.',
          'Authentification, contrôle d’accès basé sur les rôles et architecture multi-tenant.',
          'Intervenir ou aider à organiser un événement de la communauté tech — j’en ai organisé un certain nombre.',
        ],
      },
    },
    ar: {
      meta: {
        siteTitle: 'حريرة نديم — مهندس الواجهات الخلفية',
        siteDescription:
          'الملف الشخصي لحريرة نديم، مهندس واجهات خلفية يبني واجهات البرمجة ونماذج البيانات والبنية التحتية الخالية من الخوادم باستخدام Node.js وNestJS وPostgreSQL وAWS. تعرّف على خبرتي وتعليمي ومشاريعي.',
      },
      home: {
        greetingSubtitle:
          'مهندس واجهات خلفية ⚙️ · واجهات برمجة وقواعد بيانات وتصميم أنظمة 🗄️ · مهتم بالحوسبة الخالية من الخوادم والسحابة ☁️',
        whatIDoLead:
          'أحبّ بناء الأنظمة التي تعمل خلف الشاشة — واجهات برمجة ونماذج بيانات وبنية تحتية تبقى سريعة ودقيقة مهما نمت. 🤜🤛',
      },
      experience: {
        intro:
          'أنا مهندس برمجيات يركّز على الواجهات الخلفية، وأستمتع بأجزاء النظام التي لا يراها المستخدمون لكنهم يشعرون بها دائمًا. بنيت واجهات برمجة خالية من الخوادم باستخدام Fastify على AWS Lambda وDynamoDB، وصمّمت نظامًا للتحكّم في الصلاحيات قائمًا على قاعدة البيانات ومحرّكًا للمناطق الجغرافية، وقدت ترحيلًا لنموذج البيانات نقل كل مسارات القراءة إلى نموذج هوية جديد مع الحفاظ على إمكانية التراجع، وخفّضت زمن تنفيذ واجهات البرمجة بنسبة ٧٥٪ عبر تحسين الاستعلامات. كما أنني شديد الحماس لدعم المجتمعات التقنية وأشارك بفاعلية في فعاليات تقنية متنوّعة. ويمنحني إرشاد المطوّرين الطموحين ودعمهم في بداية مسيرتهم سعادة كبيرة، فكلّنا نعرف معاناة البحث عن الفاصلة المنقوطة الناقصة. 😉',
      },
      projects: {
        intro:
          'بفضل فهم عميق لـ Node.js وNestJS وExpress وFastify، تتركّز خبرتي في الواجهات الخلفية لتطبيقات متينة وقابلة للتوسّع: واجهات RESTful وخدمات، وبيانات منمذجة في PostgreSQL وMongoDB وDynamoDB وRedis، وبنية تحتية على AWS مكتوبة كشيفرة. يهمّني وضوح نماذج البيانات، والأداء الذي يمكن التنبّؤ به، والأنظمة التي يسهل فهمها حين يتعطّل شيء ما. 🫡',
      },
      contact: {
        facts: { roleValue: 'مهندس برمجيات للواجهات الخلفية' },
        reachOut: [
          'تصميم واجهات البرمجة والخدمات وبناؤها — Node.js وNestJS وExpress وFastify، مدعومة بـ PostgreSQL أو MongoDB أو DynamoDB أو Redis.',
          'نمذجة البيانات وعمليات الترحيل وأداء الاستعلامات — جعل نظام بطيء سريعًا دون أن يصبح هشًّا.',
          'بنية تحتية سحابية وخالية من الخوادم على AWS — Lambda وDynamoDB وS3 وECS، مكتوبة كشيفرة باستخدام CDK ومنشورة عبر CI/CD.',
          'المصادقة، والتحكّم في الصلاحيات بحسب الأدوار، والبنية متعدّدة المستأجرين.',
          'المشاركة بالحديث في فعالية لمجتمع تقني أو المساعدة في تنظيمها — فقد نظّمت الكثير منها.',
        ],
      },
    },
  },
};

export default backend;
