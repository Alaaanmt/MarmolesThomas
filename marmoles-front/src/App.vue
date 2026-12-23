<template>
  <section class="bg-gray-100 dark:bg-neutral-800 dark:text-white transition-colors duration-300">
    <!--Header-->
    <header id="site-navbar"
      class="sticky top-0 -mb-24 inset-x-0 z-30 flex h-24 w-full transform-gpu items-center justify-between gap-3 bg-cyan-800 px-4 text-white transition-[opacity,transform] duration-300 ease-out">

      <router-link to="/" class="flex items-center shrink-0 h-16 lg:h-24" @click.prevent="handleLogoClick">
        <img src="/img/logoSinFondo.png" alt="Mármoles Thomas" class="h-full w-auto object-contain">
      </router-link>

      <nav
        class="hidden lg:flex items-center gap-6 xl:gap-8 text-sm xl:text-base text-white font-semibold uppercase whitespace-nowrap">
        <a href="/#quienesSomos" @click.prevent="navigateToSection('quienesSomos')"
          class="py-1 transition-all duration-150 hover:border-b-4 hover:border-white">Quienes somos</a>
        <a href="/#nuestrosTrabajos" @click.prevent="navigateToSection('nuestrosTrabajos')"
          class="py-1 transition-all duration-150 hover:border-b-4 hover:border-white">Nuestros Trabajos</a>
        <a href="/#servicios" @click.prevent="navigateToSection('servicios')"
          class="py-1 transition-all duration-150 hover:border-b-4 hover:border-white">Servicios</a>
        <a href="/#colores" @click.prevent="navigateToSection('colores')"
          class="py-1 transition-all duration-150 hover:border-b-4 hover:border-white">Colores</a>
        <a href="/#contacto" @click.prevent="navigateToSection('contacto')"
          class="py-1 transition-all duration-150 hover:border-b-4 hover:border-white">Contacto</a>
      </nav>

      <div class="shrink-0 flex gap-4 items-center">
        <router-link
          v-if="!($route.path.startsWith('/createOrder/') || $route.path.startsWith('/measures/') || $route.path.startsWith('/abstract/') || $route.path.startsWith('/color/') || ['/buildOrder', '/color', '/measures', '/abstract', '/createOrder'].includes($route.path))"
          to="/createOrder"
          class="whitespace-nowrap bg-white text-cyan-800 hover:bg-cyan-600 hover:text-white dark:bg-cyan-950 dark:text-white dark:hover:bg-cyan-900 transition-colors duration-300 font-semibold text-sm lg:text-base px-3 py-2 rounded-lg uppercase cursor-pointer">
          Armar Pedido
        </router-link>

        <button @click="burger = !burger" aria-label="Abrir menú" class="lg:hidden cursor-pointer flex items-center">
          <img v-if="!burger" src="/img/hamburger-button.svg" alt="" class="w-6 h-6" />
          <img v-else src="/img/x1.svg" alt="" class="w-6 h-6">
        </button>
      </div>
    </header>

    <!--Menú desplegable Mobile y Tablet-->
    <nav
      class="lg:hidden fixed top-24 inset-x-0 z-20 overflow-hidden bg-cyan-950 text-white shadow-xl transition-all duration-300"
      :class="burger ? 'max-h-72 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'">
      <div class="flex flex-col px-6 text-left text-sm font-semibold uppercase tracking-wider">
        <a href="/#quienesSomos" @click.prevent="navigateToSection('quienesSomos')"
          class="py-3.5 transition-colors hover:text-cyan-300">
          Quienes somos
        </a>
        <a href="/#nuestrosTrabajos" @click.prevent="navigateToSection('nuestrosTrabajos')"
          class="py-3.5 transition-colors hover:text-cyan-300">
          Nuestros Trabajos
        </a>
        <a href="/#servicios" @click.prevent="navigateToSection('servicios')"
          class="py-3.5 transition-colors hover:text-cyan-300">
          Servicios
        </a>
        <a href="/#colores" @click.prevent="navigateToSection('colores')"
          class="py-3.5 transition-colors hover:text-cyan-300">
          Colores
        </a>
        <a href="/#contacto" @click.prevent="navigateToSection('contacto')"
          class="py-3.5 transition-colors hover:text-cyan-300">
          Contacto
        </a>
      </div>
    </nav>

    <!--Switch Modo Oscuro-->
    <div class="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 flex w-fit gap-2 rounded-full bg-gray-300 p-2 dark:bg-cyan-700">
      <div class="w-5">
        <img src='/img/moonWhite.svg' alt="" class="w-full h-full object-cover">
      </div>
      <label class="relative inline-flex items-center cursor-pointer">
        <input type="checkbox" class="toggle" :checked="darkMode" @change="dark()" />
      </label>
    </div>

    <RouterView v-slot="{ Component }">
      <Transition :name="transitionName" mode="out-in" @after-enter="handleRouteAfterEnter">
        <div :key="route.path" :class="{ 'home-scroll-fade': isHomeFading }">
          <component :is="Component" />
        </div>
      </Transition>
    </RouterView>

    <!--Footer-->
    <footer id="contacto" class="arreglo-scroll bg-cyan-800 text-white">
      <div class="pt-12 pb-[calc(1.5rem+env(safe-area-inset-bottom))] px-6">
        <div class="flex items-center justify-center">
          <div class="space-y-4">
            <div class="h-20 flex justify-center">
              <img src="/img/logoSinFondo.png" alt="Mármoles Thomas" class="h-full w-auto object-contain">
            </div>
            <p class="text-sm text-center">
              Contactate y hacé tu pedido
            </p>
            <div class="flex items-center justify-center gap-4">
              <div v-for="item in social" :key="item.id">
                <a :href="item.link" class="h-10 w-10 flex shrink-0" target="_blank" rel="noopener noreferrer">
                  <img :src="item.img" alt=""
                    class="w-full h-full object-contain object-center transition-all duration-500 hover:scale-125">
                </a>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-10 pt-6 border-t border-cyan-700 text-center">
          <p class="text-sm text-gray-300">
            © 2026 MarmolesThomas
          </p>
        </div>
      </div>
    </footer>
  </section>
</template>
<script setup lang="ts">
// VUE
import { computed, ref } from 'vue';
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router';
import { useHomeNavigation, type HomeSection as BaseHomeSection } from '@/composables/useHomeNavigation';

type HomeSection = BaseHomeSection | 'servicios';

//DATA
const darkMode = ref(localStorage.getItem('theme') === 'dark');
document.documentElement.classList.toggle('dark', darkMode.value);
const burger = ref(false);
const isHomeFading = ref(false);
const route = useRoute();
const router = useRouter();
const { navigateToHomeSection } = useHomeNavigation();
const previousRoutePath = ref(route.path);
const transitionName = computed(() => {
  if (route.path === '/' && previousRoutePath.value === '/createOrder') {
    return 'page-no-transition';
  }

  return typeof route.meta.transition === 'string'
    ? route.meta.transition
    : 'page-fade-up';
});

router.afterEach((_to, from) => {
  previousRoutePath.value = from.path;
});

function handleRouteAfterEnter() {
  if (route.path === '/') {
    window.dispatchEvent(new Event('home-route-entered'));
  }
}

const social = [
  {
    id: 1,
    img: '/img/Facebook-logo.png',
    link: 'https://www.facebook.com/marketplace/profile/100035472392683/?locale=es_LA'
  },
  {
    id: 2,
    img: '/img/instagram-logo.png',
    link: mandarMensaje()
  },
  {
    id: 3,
    img: '/img/whatsapplogo.webp',
    link: mandarMensaje()
  },

]


//FUNCTIONS

function dark() {
  darkMode.value = !darkMode.value;
  document.documentElement.classList.toggle('dark', darkMode.value);
  localStorage.setItem('theme', darkMode.value ? 'dark' : 'light');
}

function mandarMensaje(): string {
  let mensaje = "Quiero hacerle una consulta";
  return ("https://wa.me/5491121666225?text=" + encodeURI(mensaje))
}

async function navigateToSection(id: HomeSection) {
  burger.value = false;
  if (id === 'servicios') {
    if (route.path !== '/') {
      await router.push('/');
    }
    document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' });
    return;
  }
  await navigateToHomeSection(id);
}

function handleLogoClick() {
  if (route.path !== '/') {
    void router.push('/');
    return;
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
  isHomeFading.value = false;
  requestAnimationFrame(() => {
    isHomeFading.value = true;
  });
  window.setTimeout(() => {
    isHomeFading.value = false;
  }, 500);
}

</script>


<style>

body.gallery-open #site-navbar {
  opacity: 0;
  transform: translateY(-100%);
  pointer-events: none;
}

body.gallery-open #contacto {
  opacity: 0;
  transform: translateY(16px);
  pointer-events: none;
}

#contacto {
  transition: opacity 0.35s ease-out, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
</style>