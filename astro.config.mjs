// @ts-check
import {defineConfig, fontProviders} from 'astro/config';

import icon from 'astro-icon';

import starlight from '@astrojs/starlight';
import {satteri} from '@astrojs/markdown-satteri';
import starlightImageZoom from 'starlight-image-zoom';
import starlightSidebarTopics from 'starlight-sidebar-topics';

import {mathjaxPlugin} from './src/plugins/mathjax';
import {getMathJaxStylesheet} from './src/plugins/mathjax-render';

/**
 * The blog lives in the `/blog` subfolder, the portfolio is served from the
 * root of the deployment. Both locales are prefixed (`/es`, `/en`).
 */
const site = 'https://jackestar.netlify.app';

// The CSS needed to lay out the MathJax SVG output.
const mathjaxStylesheet = await getMathJaxStylesheet();

/** Sidebar item with a Spanish label and an English translation. */
const item = (es, en, link) => ({
  label: es,
  translations: {en},
  ...(link && {link}),
});

/** Sidebar group with a Spanish label and an English translation. */
const group = (es, en, items) => ({
  label: es,
  translations: {en},
  items,
});

/** Sidebar topic with per-locale labels. */
const topic = (es, en, link, items) => ({
  label: {es, en},
  link,
  items,
});

/**
 * @type {import('@astrojs/starlight').StarlightUserConfig['sidebar']}
 */
const sidebar = [
  topic(
    'Desarrollo Baremetal en Microcontroladores',
    'Baremetal Microcontroller Development',
    '/blog/baremetal/',
    [
      item('Introducción', 'Introduction', '/blog/baremetal/'),
      item(
        'Instalación AVR',
        'AVR Installation',
        '/blog/baremetal/installation_avr/',
      ),
      item(
        'Instalación ESP32',
        'ESP32 Installation',
        '/blog/baremetal/installation_esp32/',
      ),
      item(
        'Instalación ESP8266',
        'ESP8266 Installation',
        '/blog/baremetal/installation_esp8266/',
      ),
      item(
        'Instalación ESP01',
        'ESP01 Installation',
        '/blog/baremetal/installation_esp01/',
      ),
      group('Ejemplos', 'Examples', [
        item('Blink AVR', 'Blink AVR', '/blog/baremetal/blink_avr/'),
        item(
          'Blink ESP01S (ESP8266)',
          'Blink ESP01S (ESP8266)',
          '/blog/baremetal/blink_esp01s/',
        ),
        item('Debouncing', 'Debouncing', '/blog/baremetal/debouncing/'),
      ]),
      group('Librerías (AVR)', 'Libraries (AVR)', [
        item(
          'Encoder Rotatorio (Rotary Encoder)',
          'Rotary Encoder',
          '/blog/baremetal/incremental_encoder/',
        ),
        item('USART', 'USART', '/blog/baremetal/usart/'),
        item('HC-SR04', 'HC-SR04', '/blog/baremetal/ultra_sonic/'),
        item('SLX24C', 'SLX24C', '/blog/baremetal/slx24c/'),
      ]),
      group('Librerías (ESP-IDF)', 'Libraries (ESP-IDF)', [
        item(
          'Stepper Driver',
          'Stepper Driver',
          '/blog/baremetal/stepper-idf/',
        ),
      ]),
      group('Reverse Engineering', 'Reverse Engineering', [
        item(
          'Introducción',
          'Introduction',
          '/blog/baremetal/reverse_engineering/',
        ),
        item(
          'M220 (Display)',
          'M220 (Display)',
          '/blog/baremetal/clover220-ri/',
        ),
        item(
          'LCD Display (Cámara)',
          'LCD Display (Camera)',
          '/blog/baremetal/lcd_camara-ri/',
        ),
      ]),
    ],
  ),
  topic(
    'Ejercicios Electrónica I',
    'Electronics Exercises I',
    '/blog/ejercicios-electronica-i/',
    [
      item('Introducción', 'Introduction', '/blog/ejercicios-electronica-i/'),
      item('Diodos', 'Diodes', '/blog/ejercicios-electronica-i/diodos/'),
      item('BJT', 'BJT', '/blog/ejercicios-electronica-i/bjt/'),
      group('Anexos', 'Appendix', [
        item('Thevenin', 'Thevenin', '/blog/electronica/thevenin-01/'),
        item('Ebers-Moll', 'Ebers-Moll', '/blog/electronica/ebers-moll/'),
        item('Z-Transistor', 'Z-Transistor', '/blog/electronica/z-transistor/'),
      ]),
    ],
  ),
  topic(
    'Ejercicios Electrónica II',
    'Electronics Exercises II',
    '/blog/ejercicios-electronica-ii/',
    [
      item('Introducción', 'Introduction', '/blog/ejercicios-electronica-ii/'),
      group('FET', 'FET', [
        item(
          'Introducción',
          'Introduction',
          '/blog/ejercicios-electronica-ii/fet/',
        ),
        item(
          'Ejercicios',
          'Exercises',
          '/blog/ejercicios-electronica-ii/fet/ejercicios/',
        ),
        item(
          'Prueba Corta',
          'Short Quiz',
          '/blog/ejercicios-electronica-ii/fet/pruebacorta/',
        ),
      ]),
    ],
  ),
  topic('Proyectos KiCad', 'KiCad Projects', '/blog/kicad/', [
    item('Introducción', 'Introduction', '/blog/kicad/'),
    item(
      'Esquemático a SVG',
      'Schematic to SVG',
      '/blog/kicad/schematictosvg/',
    ),
    item('TDA75610', 'TDA75610', '/blog/kicad/tda75610/'),
    item(
      'ESP01S Kitchen Driver',
      'ESP01S Kitchen Driver',
      '/blog/kicad/esp01s-kitchen-driver/',
    ),
    item(
      'ESP32C3 Kitchen Driver',
      'ESP32C3 Kitchen Driver',
      '/blog/kicad/esp32c3-kitchen-driver/',
    ),
    item('Mini Ultrasonico', 'Mini Ultrasonic', '/blog/kicad/ultrasonic/'),
  ]),
  topic('Suite PAC 22', 'PAC 22 Suite', '/blog/pac22/', [
    item('Introducción', 'Introduction', '/blog/pac22/'),
    item(
      'Instalación Arch Linux',
      'Arch Linux Installation',
      '/blog/pac22/installation/',
    ),
  ]),
  topic(
    'Business Field Ops',
    'Business Field Ops',
    '/blog/business-field-ops/',
    [
      item('Descripción general', 'Overview', '/blog/business-field-ops/'),
      item(
        'Operaciones de campo',
        'Field Ops',
        '/blog/business-field-ops/showcase',
      ),
    ],
  ),
  topic('PLD', 'PLD', '/blog/pld/', [
    item('Introducción', 'Introduction', '/blog/pld/'),
    item('EB-136', 'EB-136', '/blog/pld/eb-136/'),
  ]),
  topic('Otros', 'Other', '/blog/papers/', [
    item('Documentos - Papers', 'Documents - Papers', '/blog/papers/'),
    item('PensumJS', 'PensumJS', '/blog/pensum/'),
    item('Acerca de', 'About', '/blog/about/'),
  ]),
];

const excludes = {
  exclude: ['/*/blog/papers*', '/*/blog/pensum*', '/*/blog/about*'],
};

// https://astro.build/config
export default defineConfig({
  site,
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Outfit',
      cssVariable: '--font-outline',
      weights: [300, 400, 600, 700],
    },
  ],
  markdown: {
    processor: satteri({
      features: {math: true},
      hastPlugins: [mathjaxPlugin()],
    }),
  },
  integrations: [
    icon(),
    starlight({
      title: 'Jackestar Blog',
      description: 'Electronics, Web Design and Technology',
      defaultLocale: 'es',
      locales: {
        es: {label: 'Español', lang: 'es'},
        en: {label: 'English', lang: 'en'},
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/jackestar',
        },
      ],
      // sidebar,
      routeMiddleware: './src/routeData.ts',
      head: [
        {
          tag: 'script',
          content: `
        window.addEventListener('load', () => {
          const siteTitle = document.querySelector('.site-title');
          if (siteTitle) {
            siteTitle.href += 'blog/';
          }
        });
      `,
        },
        ...(mathjaxStylesheet
          ? [{tag: 'style', content: mathjaxStylesheet}]
          : []),
      ],
      customCss: [
        './src/styles/custom.css',
        './src/styles/theme.css',
        './src/styles/starlight-bridge.css',
      ],
      components: {
        Header: './src/components/Header.astro',
        Head: './src/components/Head.astro',
        MarkdownContent: './src/components/MarkdownContent.astro',
        FallbackContentNotice: './src/components/NoFallbackNotice.astro',
      },
      plugins: [
        starlightImageZoom(),
        starlightSidebarTopics(sidebar, excludes),
      ],
    }),
  ],
  vite: {
    server: {
      watch: {
        // Explicitly ignore node_modules and heavy icon packages
        ignored: [
          '**/node_modules/**',
          '**/node_modules/@iconify-json/**',
          '**/.git/**',
        ],
      },
    },
  },
});
