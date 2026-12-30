import { createRouter, createWebHistory } from 'vue-router';
import { nextTick } from 'vue';
import { siteUrl } from '@/utilities';
import Home from '../views/Home.vue';
import DetailsGranite from '../views/DetailsGranite.vue';
import DetailsMarble from '../views/DetailsMarble.vue';
import DetailsQuartz from '../views/DetailsQuartz.vue';
import DetailsFurniture from '../views/DetailsFurniture.vue';          
import Countertop from '../views/Countertop.vue';
import Furniture from '../views/Furniture.vue';
import Vanity from '../views/Vanity.vue';
import CreateOrder from '@/views/CreateOrder.vue';
import Color from '@/views/Color.vue';
import Measures from '@/views/Measures.vue';
import Abstract from '@/views/Abstract.vue';

declare module 'vue-router' {
  interface RouteMeta {
    scrollToTopOnBack?: boolean;
  }
}

const routes = [
    { path: '/', component: Home },
    { path: '/detailsGranite', component: DetailsGranite },
    { path: '/detailsMarble', component: DetailsMarble },
    { path: '/detailsQuartz', component: DetailsQuartz },
    { path: '/detailsFurniture', component: DetailsFurniture },
    { path: '/countertop', component: Countertop },
    { path: '/furniture', component: Furniture },
    { path: '/vanity', component: Vanity },
    { path: '/createOrder', component: CreateOrder, meta: { scrollToTopOnBack: true } },
    { path: '/color/:colorId', component: Color, meta: { scrollToTopOnBack: true } },
    { path: '/measures/:medidaId', component: Measures, meta: { scrollToTopOnBack: true } },
    { path: '/abstract/:resumenId', component: Abstract, meta: { scrollToTopOnBack: true } },
];

const detailHomeSections: Record<string, string> = {
  '/detailsGranite': 'colores',
  '/detailsMarble': 'colores',
  '/detailsQuartz': 'colores',
  '/detailsFurniture': 'coloresMelamina',
};

const router = createRouter({
  history: createWebHistory(),
  routes,
  async scrollBehavior(to, from, savedPosition) {
    const homeSection = to.path === '/' && savedPosition ? detailHomeSections[from.path] : undefined;
    if (homeSection) {
      await new Promise<void>(resolve => {
        window.addEventListener('home-route-entered', () => resolve(), { once: true });
      });
      await nextTick();
      await new Promise<void>(resolve => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      });

      const anchor = document.getElementById(homeSection);
      if (!anchor) {
        console.error(`Cannot restore Home position: #${homeSection} was not found`);
        return { top: 0, behavior: 'instant' };
      }

      const headerHeight = document.getElementById('site-navbar')?.getBoundingClientRect().height ?? 96;
      const additionalOffset = homeSection === 'coloresMelamina' ? 8 : 0;
      return {
        top: anchor.getBoundingClientRect().top + window.scrollY - headerHeight - additionalOffset,
        behavior: 'smooth',
      };
    }

    if (savedPosition && !to.meta.scrollToTopOnBack) return savedPosition;

    if (to.hash) {
      return false;
    }

    return {
      top: 0,
      behavior: 'instant'
    };
  },
});

const seoByPath: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Mármoles Thomas | Mesadas y Muebles a Medida',
    description: 'Mesadas de granito, mármol y cuarzo, muebles bajo mesada, alacenas y vanitories a medida en San Justo y Zona Oeste.',
  },
  '/detailsGranite': {
    title: 'Mesadas de Granito a Medida | Mármoles Thomas',
    description: 'Conocé opciones de granito para mesadas resistentes y a medida. Fabricación e instalación en San Justo, La Matanza y Zona Oeste.',
  },
  '/detailsMarble': {
    title: 'Mesadas de Mármol a Medida | Mármoles Thomas',
    description: 'Explorá mármoles y sus vetas naturales para mesadas y revestimientos a medida en San Justo y Zona Oeste.',
  },
  '/detailsQuartz': {
    title: 'Cuarzo y Silestone | Mármoles Thomas',
    description: 'Superficies de cuarzo y Silestone para mesadas a medida. Asesoramiento y trabajos en San Justo, La Matanza y Zona Oeste.',
  },
  '/detailsFurniture': {
    title: 'Muebles Bajo Mesada y Alacenas | Mármoles Thomas',
    description: 'Muebles de melamina bajo mesada y alacenas a medida, diseñados para tu espacio en San Justo y Zona Oeste.',
  },
  '/countertop': {
    title: 'Trabajos de Mesadas | Mármoles Thomas',
    description: 'Mirá trabajos de mesadas de piedra realizados a medida por Mármoles Thomas en San Justo y Zona Oeste.',
  },
  '/furniture': {
    title: 'Trabajos de Muebles a Medida | Mármoles Thomas',
    description: 'Conocé nuestros trabajos de muebles bajo mesada y alacenas de melamina a medida.',
  },
  '/vanity': {
    title: 'Vanitories a Medida | Mármoles Thomas',
    description: 'Mirá vanitories de piedra y muebles diseñados a medida para baños en San Justo y Zona Oeste.',
  },
  '/createOrder': {
    title: 'Armá tu Pedido | Mármoles Thomas',
    description: 'Elegí el tipo de trabajo y los materiales para iniciar tu cotización personalizada con Mármoles Thomas.',
  },
  '/color': {
    title: 'Elegí un Material | Mármoles Thomas',
    description: 'Seleccioná el color y material para tu proyecto a medida.',
  },
  '/measures': {
    title: 'Medidas de tu Proyecto | Mármoles Thomas',
    description: 'Indicá las medidas o solicitá una visita para avanzar con tu cotización.',
  },
  '/abstract': {
    title: 'Resumen de tu Pedido | Mármoles Thomas',
    description: 'Revisá los detalles del pedido antes de solicitar tu cotización.',
  },
};

const noIndexPaths = new Set([
  '/login',
  '/register',
  '/activation',
  '/password',
]);

function setMetaContent(name: string, content: string) {
  let meta = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = name;
    document.head.append(meta);
  }
  meta.content = content;
}

function setMetaProperty(property: string, content: string) {
  let meta = document.head.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('property', property);
    document.head.append(meta);
  }
  meta.content = content;
}

router.afterEach((to) => {
  const seo = seoByPath[to.path]
    ?? (to.path.startsWith('/color/') ? seoByPath['/color'] : undefined)
    ?? (to.path.startsWith('/measures/') ? seoByPath['/measures'] : undefined)
    ?? (to.path.startsWith('/abstract/') ? seoByPath['/abstract'] : undefined)
    ?? {
    title: 'Mármoles Thomas | Mesadas y Muebles a Medida',
    description: 'Mesadas y muebles a medida en San Justo, La Matanza y Zona Oeste de Buenos Aires.',
  };
  const canonicalUrl = new URL(to.path, `${siteUrl}/`).href;
  const isNoIndex = noIndexPaths.has(to.path)
    || to.path.startsWith('/color/')
    || to.path.startsWith('/measures/')
    || to.path.startsWith('/abstract/');

  document.documentElement.lang = 'es';
  document.title = seo.title;
  setMetaContent('description', seo.description);
  setMetaContent('robots', isNoIndex ? 'noindex, nofollow' : 'index, follow');
  setMetaContent('twitter:title', seo.title);
  setMetaContent('twitter:description', seo.description);
  setMetaProperty('og:title', seo.title);
  setMetaProperty('og:description', seo.description);
  setMetaProperty('og:url', canonicalUrl);

  const canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  canonicalLink?.setAttribute('href', canonicalUrl);
});

export default router;
