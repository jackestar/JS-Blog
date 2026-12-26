import type {Locale} from './config';

export interface SkillCard {
  title: string;
  icon: string;
  /** Locale-neutral internal path, localized when rendered. */
  href: string;
  text: string;
}

export interface Dictionary {
  site: {
    title: string;
    description: string;
    role: string;
    profileAlt: string;
  };
  header: {
    about: string;
    projects: string;
    blog: string;
    menu: string;
    changeLanguage: string;
    toggleTheme: string;
  };
  showcase: {
    mediaLabel: string;
    showMediaLabel: (index: number) => string;
  };
  skills: SkillCard[];
}

const es: Dictionary = {
  site: {
    title: 'Juan (Jackestar) Galíndez — Portafolio',
    description:
      'Portafolio de Juan (Jackestar) Galíndez: ingeniería electrónica, diseño de hardware y software.',
    role: 'Ingeniero Electrónico · Programador · Diseñador',
    profileAlt: 'Logotipo de Jackestar',
  },
  header: {
    about: 'Acerca de',
    projects: 'Proyectos',
    blog: 'Blog',
    menu: 'Menú',
    changeLanguage: 'Cambiar idioma',
    toggleTheme: 'Cambiar tema',
  },
  showcase: {
    mediaLabel: 'Multimedia',
    showMediaLabel: index => `Mostrar contenido ${index}`,
  },
  skills: [
    {
      title: 'Diseño de Hardware',
      icon: 'tabler:cpu',
      href: '/blog/baremetal/',
      text: 'VHDL, Quartus, Max+Plus II, EPLD, CPLD',
    },
    {
      title: 'Microcontroladores',
      icon: 'tabler:cpu',
      href: '/blog/kicad/',
      text: 'STM32, AVR, ESP32, ASM, Baremetal, Embedded Linux',
    },
    {
      title: 'Diseño Electrónico',
      icon: 'tabler:circuit-transistor-npn',
      href: '/blog/business-field-ops/',
      text: 'Diseño de librerías, KiCad, selección de tecnologías, electrónica industrial, electrónica de potencia, diseño de PCB',
    },
    {
      title: 'Simulación',
      icon: 'tabler:wave-sine',
      href: '/blog/ejercicios-electronica-i/',
      text: 'LTSpice, MATLAB, Scilab, Quartus',
    },
    {
      title: 'Programación',
      icon: 'tabler:terminal-2',
      href: '/blog/ejercicios-electronica-ii/',
      text: 'C/C++, Rust, Python, Bash, JavaScript/TypeScript',
    },
    {
      title: 'Sistemas Linux',
      icon: 'tabler:device-desktop-code',
      href: '/blog/papers/',
      text: 'Kernel personalizado, Arch, Debian, Ubuntu, scripting, headless',
    },
    {
      title: 'Diseño y CAD',
      icon: 'tabler:file-3d',
      href: '/blog/papers/',
      text: 'AutoCAD, GIMP, Inkscape, FreeCAD, Revit, Blender, diseño web, diseño gráfico',
    },
    {
      title: 'Ingeniería Industrial',
      icon: 'tabler:circuit-transformer',
      href: '/blog/papers/',
      text: 'Control de motores, instrumentación, PLC',
    },
    {
      title: 'Documentación e Investigación',
      icon: 'tabler:file-text',
      href: '/blog/papers/',
      text: 'Selección de tecnologías, lectura y creación de planos, automatización, optimización, sistemas de control, dibujo técnico',
    },
  ],
};

const en: Dictionary = {
  site: {
    title: 'Juan (Jackestar) Galíndez — Portfolio',
    description:
      'Portfolio of Juan (Jackestar) Galíndez: electronics engineering, hardware and software design.',
    role: 'Electronics Engineer · Programmer · Designer',
    profileAlt: 'Jackestar logo',
  },
  header: {
    about: 'About',
    projects: 'Projects',
    blog: 'Blog',
    menu: 'Menu',
    changeLanguage: 'Change language',
    toggleTheme: 'Toggle theme',
  },
  showcase: {
    mediaLabel: 'Media',
    showMediaLabel: index => `Show media ${index}`,
  },
  skills: [
    {
      title: 'Hardware Design',
      icon: 'tabler:cpu',
      href: '/blog/baremetal/',
      text: 'VHDL, Quartus, Max+Plus II, EPLD, CPLD',
    },
    {
      title: 'Microcontrollers',
      icon: 'tabler:cpu',
      href: '/blog/kicad/',
      text: 'STM32, AVR, ESP32, ASM, Baremetal, Embedded Linux',
    },
    {
      title: 'Electronic Design',
      icon: 'tabler:circuit-transistor-npn',
      href: '/blog/business-field-ops/',
      text: 'Library design, KiCad, technology selection, industrial electronics, power electronics, PCB design',
    },
    {
      title: 'Simulation',
      icon: 'tabler:wave-sine',
      href: '/blog/ejercicios-electronica-i/',
      text: 'LTSpice, MATLAB, Scilab, Quartus',
    },
    {
      title: 'Programming',
      icon: 'tabler:terminal-2',
      href: '/blog/ejercicios-electronica-ii/',
      text: 'C/C++, Rust, Python, Bash, JavaScript/TypeScript',
    },
    {
      title: 'Linux Systems',
      icon: 'tabler:device-desktop-code',
      href: '/blog/papers/',
      text: 'Custom kernels, Arch, Debian, Ubuntu, scripting, headless',
    },
    {
      title: 'Design & CAD',
      icon: 'tabler:file-3d',
      href: '/blog/papers/',
      text: 'AutoCAD, GIMP, Inkscape, FreeCAD, Revit, Blender, web design, graphic design',
    },
    {
      title: 'Industrial Engineering',
      icon: 'tabler:circuit-transformer',
      href: '/blog/papers/',
      text: 'Motor control, instrumentation, PLC',
    },
    {
      title: 'Documentation & Research',
      icon: 'tabler:file-text',
      href: '/blog/papers/',
      text: 'Technology selection, reading and creating technical drawings, automation, optimization, control systems, technical drafting',
    },
  ],
};

const dictionaries: Record<Locale, Dictionary> = {es, en};

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang];
}
