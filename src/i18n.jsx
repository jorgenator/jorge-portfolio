export const translations = {
  en: {
    code: "en",
    nav: [
      { label: "About me", href: "#about" },
      { label: "Experience", href: "#experience" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ],
    ariaLabels: {
      toggleDarkMode: "Toggle dark mode",
      toggleLanguage: "Switch to Spanish",
      openMenu: "Open menu",
      backToTop: "Back to top",
      scrollDown: "Scroll down",
      linkedin: "LinkedIn",
      github: "GitHub",
      email: "Email",
    },
    hero: {
      subtitleLine1: "Systems Engineer",
      subtitleLine2: "Universidad Tecnológica de Panamá",
    },
    stackLabel: "Stack",
    about: {
      title: "About me",
      paragraphs: [
        <>
          👋 Hi, I'm Jorge! I'm a <strong>Systems Engineer</strong> graduate at
          <strong>Universidad Tecnológica de Panamá</strong>.
        </>,
        <>
          🚀 I build things for the web — combining engineering and design. I am
          continuously improving the way I study, plan and built solutions.
        </>,
        <>
          📈 Alongside engineering, I have studied business, which shapes how I
          think about products, users, and the value they create.
        </>,
      ],
    },
    experienceTitle: "Recent Experience",
    experience: [
      {
        role: "IT Tech Support (External Consultant)",
        company: "Banco General",
        period: "July 2026 - Present",
        location: "Panama City, Panama",
        description:
          "Participated in active Directory administration (user accounts, groups, permissions, and group policies), endpoint management across workstations and laptops, software installation and troubleshooting. Respond to user support requests, and keep systems secure, updated, and running smoothly to minimize downtime.",
      },
      {
        role: "IT Tech Support",
        company: "UPS - United Parcel Service",
        period: "August 2024 - May 2026",
        location: "Budapest, Hungary",
        description:
          "Diagnosing and resolving hardware, software, and network issues, including administration with technologies such as Microsoft Intune, RSA multi-factor authentication, Zscaler VPN, and IBM Mainframe, keeping users and systems running smoothly.",
      },
    ],
    projectsTitle: "Projects",
    projects: [
      {
        name: "HunConjugation API",
        tagline:
          "API built from data scraped from Wiktionary to retrieve verb conjugations in Hungarian. #python",
      },
      {
        name: "HunConjugation Practice UI",
        tagline:
          "UI web program built for HunConjugation API to practice random retrieved verbs in Hungarian.\n #react",
      },
      {
        name: "Hungarian Diaspora after Trianon (1920)",
        tagline:
          "Analyzing the migration and territorial loss following the Treaty of Trianon. #data-analytics",
      },
    ],
    contactTitle: "Contact me",
    contacts: [{ tag: "PERSONAL" }, { tag: "ACADEMIC" }],
  },
  es: {
    code: "es",
    nav: [
      { label: "Sobre mí", href: "#about" },
      { label: "Experiencia", href: "#experience" },
      { label: "Proyectos", href: "#projects" },
      { label: "Contacto", href: "#contact" },
    ],
    ariaLabels: {
      toggleDarkMode: "Cambiar modo oscuro",
      toggleLanguage: "Switch to English",
      openMenu: "Abrir menú",
      backToTop: "Volver arriba",
      scrollDown: "Desplázate hacia abajo",
      linkedin: "LinkedIn",
      github: "GitHub",
      email: "Correo",
    },
    hero: {
      subtitleLine1: "Ingeniero de Sistemas",
      subtitleLine2: "Universidad Tecnológica de Panamá",
    },
    stackLabel: "Tecnologías",
    about: {
      title: "Sobre mí",
      paragraphs: [
        <>
          👋 ¡Hola, soy Jorge! Soy graduado de{" "}
          <strong>Ingeniería en Sistemas</strong> en la{" "}
          <strong>Universidad Tecnológica de Panamá</strong>.
        </>,
        <>
          🚀 Construyo cosas para la web — combinando ingeniería y diseño.
          Continuamente mejoro la forma en que estudio, planifico y construyo
          soluciones.
        </>,
        <>
          📈 Además de la ingeniería, he estudiado negocios, lo cual moldea cómo
          pienso en los productos, los usuarios y el valor que generan.
        </>,
      ],
    },
    experienceTitle: "Experiencia Reciente",
    experience: [
      {
        role: "Soporte Técnico de TI (Consultor Externo)",
        company: "Banco General",
        period: "Julio 2026 - Presente",
        location: "Ciudad de Panamá, Panamá",
        description:
          "Participé en la administración de Active Directory (cuentas de usuario, grupos, permisos y políticas de grupo), gestión de endpoints en estaciones de trabajo y laptops, instalación de software y resolución de problemas. Respondo a solicitudes de soporte de los usuarios y mantengo los sistemas seguros, actualizados y funcionando correctamente para minimizar el tiempo de inactividad.",
      },
      {
        role: "Soporte Técnico de TI",
        company: "UPS - United Parcel Service",
        period: "Agosto 2024 - Mayo 2026",
        location: "Budapest, Hungría",
        description:
          "Diagnóstico y resolución de problemas de hardware, software y red, incluyendo administración de tecnologías como Microsoft Intune, autenticación multifactor RSA, VPN Zscaler e IBM Mainframe, manteniendo a los usuarios y sistemas funcionando sin contratiempos.",
      },
    ],
    projectsTitle: "Proyectos",
    projects: [
      {
        name: "HunConjugation API",
        tagline:
          "API construida con datos extraídos de Wiktionary para obtener conjugaciones de verbos en húngaro. #python",
      },
      {
        name: "HunConjugation Practice UI",
        tagline:
          "Programa web con interfaz gráfica construido para HunConjugation API, para practicar verbos aleatorios en húngaro.\n #react",
      },
      {
        name: "Diáspora húngara tras Trianon (1920)",
        tagline:
          "Analizando la migración y la pérdida territorial tras el Tratado de Trianon. #data-analytics",
      },
    ],
    contactTitle: "Contáctame",
    contacts: [{ tag: "PERSONAL" }, { tag: "ACADÉMICO" }],
  },
};
