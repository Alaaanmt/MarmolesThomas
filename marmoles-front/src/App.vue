<template>
  <section class="bg-gray-100 dark:bg-neutral-800 dark:text-white transition-all duration-300">
    <!--Header-->
    <section id="site-navbar" v-if="!['/login', '/register', '/activation', '/password'].includes($route.path)"
      class="w-full h-24 flex items-center justify-between gap-3 px-4 text-white fixed z-30 bg-cyan-800">

      <router-link to="/" class="flex items-center shrink-0 h-16 lg:h-24" @click.prevent="handleLogoClick">
        <img src="/img/logoSinFondo.png" alt="Mármoles Thomas" class="h-full w-auto object-contain">
      </router-link>

      <nav
        class="hidden md:flex items-center gap-4 lg:gap-8 text-xs lg:text-base text-white font-semibold uppercase whitespace-nowrap">
        <a href="/#quienesSomos" @click.prevent="navigateToSection('quienesSomos')"
          class="py-1 transition-all duration-150 hover:border-b-4 hover:border-white">Quienes somos</a>
        <a href="/#nuestrosTrabajos" @click.prevent="navigateToSection('nuestrosTrabajos')"
          class="py-1 transition-all duration-150 hover:border-b-4 hover:border-white">Nuestros Trabajos</a>
        <a href="/#colores" @click.prevent="navigateToSection('colores')"
          class="py-1 transition-all duration-150 hover:border-b-4 hover:border-white">Colores</a>
        <a href="/#contacto" @click.prevent="navigateToSection('contacto')"
          class="py-1 transition-all duration-150 hover:border-b-4 hover:border-white">Contacto</a>
      </nav>

      <div class="shrink-0 flex gap-4 items-center">

        <router-link
          v-if="!($route.path.startsWith('/createOrder/') || $route.path.startsWith('/measures/') || $route.path.startsWith('/abstract/') || $route.path.startsWith('/color/') || ['/buildOrder', '/color', '/measures', '/abstract', '/createOrder'].includes($route.path))"
          to="/createOrder"
          class="whitespace-nowrap bg-white text-cyan-600 hover:bg-cyan-600 hover:text-white dark:bg-cyan-950 dark:text-white dark:hover:bg-cyan-900 transition-colors duration-300 font-semibold text-xs lg:text-[14px] px-3 py-2 rounded-lg uppercase cursor-pointer">
          Armar Pedido
        </router-link>

        <button @click="burger = !burger" class="md:hidden cursor-pointer flex items-center">
          <img v-if="!burger" src="/img/hamburger-button.svg" alt="" class="w-6 h-6" />
          <img v-else src="/img/x1.svg" alt="" class="w-6 h-6">
        </button>
        <nav
          class="md:hidden fixed top-24 inset-x-0 z-20 overflow-hidden bg-cyan-950 text-white shadow-xl transition-all duration-300"
          :class="burger ? 'max-h-72 border-t border-white/15 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'">
          <div
            class="flex flex-col divide-y divide-white/10 px-6 text-left text-sm font-semibold uppercase tracking-wider">
            <a href="/#quienesSomos" @click.prevent="navigateToSection('quienesSomos')"
              class="py-3.5 transition-colors hover:text-cyan-300">
              Quienes somos
            </a>
            <a href="/#nuestrosTrabajos" @click.prevent="navigateToSection('nuestrosTrabajos')"
              class="py-3.5 transition-colors hover:text-cyan-300">
              Nuestros Trabajos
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
      </div>

    </section>

    <div class="flex gap-2 w-fit p-2 dark:bg-cyan-700 bg-gray-300 rounded-full fixed bottom-4 right-4 z-50">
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
    <footer v-if="!['/login', '/register', '/activation', '/password'].includes($route.path)" id="contacto"
      class="arreglo-scroll bg-cyan-800 text-white mt-12">
      <div class="pt-12 pb-6">
        <div class="flex items-center justify-center">
          <div class="space-y-4">
            <div class="h-20">
              <img src="/img/logoSinFondo.png" alt="" class="w-full h-full object-contain">
            </div>
            <p class="text-sm text-center">
              Contactate y hacé tu pedido
            </p>
            <div class="flex items-center justify-center gap-4">
              <div v-for="item in social" :key="item.id">
                <a :href=item.link class="h-10 w-10 flex" target="_blank">
                  <img :src="item.img" alt=""
                    class="w-full h-full object-cover object-center transition-all duration-500 hover:scale-125">
                </a>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-10 pt-6 border-t border-gray-700 text-center">
          <p class="text-xs text-gray-400">
            © 2025 MarmolesThomas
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
import { useHomeNavigation, type HomeSection } from '@/composables/useHomeNavigation';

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
