<template>
  <!--Carrousel-->
  <section id="home-hero" class="pt-24" aria-label="Trabajos destacados">
    <div class="swiper mesadas">
      <div class="swiper-wrapper">
        <div v-for="item in imagesCarrousel" :key="item.id" class="swiper-slide w-full">
          <div class="grid h-full grid-cols-1 bg-cyan-950 text-white md:grid-cols-[0.8fr_1.2fr]">
            <div
              class="flex min-h-24 items-center justify-center px-6 py-5 text-center md:min-h-0 md:px-10 md:py-7 lg:px-16">
              <h2
                class="text-2xl font-semibold uppercase leading-tight tracking-wide sm:text-4xl md:text-5xl lg:text-6xl">{{ item.text }}
              </h2>
            </div>
            <div class="h-64 overflow-hidden sm:h-80 md:h-[38rem]">
              <img :src="item.img" :alt="item.alt" class="hero-slide-image h-full w-full object-cover">
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!--Separador-->
  <div class="py-10 bg-[url('/img/quartz/calacattaGold.jpg')] bg-cover bg-center dark:bg-none dark:bg-neutral-800">
    <div id="quienesSomos" class="arreglo-scroll   dark:border-gray-600"></div>

    <section class="px-6 py-10 md:px-12 md:py-16 lg:px-24" data-aos="fade-up" data-aos-duration="1500">
      <div class="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-20">
        <div class="space-y-6 text-center md:text-left">
          <div class="space-y-3">
            <h2 class="text-3xl font-semibold leading-tight md:text-4xl lg:text-5xl">
              Oficio familiar que perdura.
            </h2>
          </div>
          <div class="space-y-4 text-base leading-relaxed text-gray-700 dark:text-gray-200 md:text-lg">
            <p>En Mármoles Thomas trabajamos desde hace más de 32 años en la fabricación e instalación de mesadas,
              vanitorys, pisos y revestimientos en mármol, granito y silestone.</p>
            <p>Somos una empresa familiar que combina la experiencia artesanal con materiales de primera calidad para
              lograr resultados únicos y duraderos. También realizamos bajomesadas y alacenas en melamina de 18 mm,
              adaptadas a cada espacio y estilo. Nuestro compromiso es ofrecer excelencia en cada detalle, para que cada
              proyecto refleje la calidad y dedicación que nos caracteriza.</p>
          </div>
        </div>
        <div class="relative h-72 overflow-hidden md:h-[28rem]">
          <img src="/img/granite/mesadaYalzada.png" alt="Mesada de granito instalada en una cocina"
            class="h-full w-full object-cover object-center">
        </div>
      </div>
    </section>
  </div>

  <!--NuestrosTrabajos-->
  <section id="nuestrosTrabajos" class="arreglo-scroll px-6 py-10 dark:bg-neutral-800 md:px-12 md:py-16 lg:px-24"
    data-aos="fade-up" data-aos-duration="1000">
    <div class="mx-auto max-w-6xl">
      <div class="mb-10 md:mb-12">
        <div>
          <span class="mb-4 hidden h-1 w-12 bg-cyan-400 dark:block" aria-hidden="true"></span>
          <h2 class="text-3xl font-semibold md:text-4xl">Nuestros trabajos</h2>
          <p class="mt-3 max-w-2xl text-base leading-relaxed text-gray-700 dark:text-gray-200 md:text-lg">
            Mesadas, muebles y vanitorys pensados para cada espacio.
          </p>
        </div>
      </div>
      <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:auto-rows-[13rem] lg:grid-cols-12 lg:gap-6">
        <RouterLink v-for="(item, index) in works" :key="item.id" :to="item.ruta"
          class="group relative block h-56 overflow-hidden bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-600 lg:h-full"
          :class="index === 0 ? 'sm:col-span-2 lg:col-span-7 lg:row-span-2' : index === 1 || index === 2 ? 'lg:col-span-5' : 'lg:col-span-4'"
          :aria-label="`Ver trabajos de ${item.titulo}`">
          <img :src="item.path" :alt="item.alt" loading="lazy" decoding="async"
            class="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105">
          <div
            class="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-neutral-950/75 px-4 py-3 text-white md:px-5 md:py-4">
            <p class="text-lg font-semibold md:text-xl">{{ item.titulo }}</p>
            <span
              class="shrink-0 bg-cyan-700 px-3 py-2 text-sm font-semibold transition-colors group-hover:bg-cyan-600">
              Ver trabajos
            </span>
          </div>
        </RouterLink>
      </div>
    </div>
  </section>

  <!--NuestrosServicios-->
  <section id="servicios" aria-labelledby="servicios-title"
    class="arreglo-scroll bg-[url('/img/quartz/calacattaGold.jpg')] bg-cover bg-center px-4 py-16 dark:bg-none dark:bg-neutral-800 sm:px-6 md:px-12 md:py-16 lg:px-24">
    <div class="mx-auto max-w-7xl">
      <header class="mx-auto mb-10 max-w-3xl text-center md:mb-1">
        <span class="mx-auto mb-5 block h-1 w-16 bg-cyan-600 dark:bg-cyan-400" aria-hidden="true"></span>
        <h2 id="servicios-title" class="text-3xl font-semibold leading-tight md:text-4xl">
          Nuestros servicios
        </h2>
        <p class="mt-4 text-base leading-relaxed text-gray-700 dark:text-gray-200 md:text-lg">
          Te acompañamos en cada etapa de tu proyecto, desde la elección de los materiales hasta la instalación final.
        </p>
      </header>

      <div class="relative">
        <div ref="servicesSwiperElement" class="swiper" aria-label="Carrusel de nuestros servicios">
          <div class="swiper-wrapper items-stretch py-6">
            <article v-for="(service, index) in carouselServices" :key="`${service.title}-${index}`"
              class="swiper-slide relative h-auto">
              <div
                class="grid h-auto min-h-[23rem] grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-lg transition-shadow duration-300 motion-reduce:transition-none  sm:h-[23rem] sm:grid-cols-[0.95fr_1.05fr] md:h-[25rem]"
                :class="activeServiceIndex === index % services.length ? 'shadow-2xl' : ''">
                <div class="h-48 w-full sm:h-full sm:[clip-path:polygon(0_0,100%_0,74%_100%,0_100%)]">
                  <img v-if="loadedServiceImages.has(index % services.length)" :src="service.image" :alt="service.alt"
                    loading="eager" decoding="async" class="h-full w-full object-cover">
                </div>
                <div class="flex min-w-0 flex-col justify-center p-5 md:p-6">
                  <h3 class="text-lg font-semibold leading-snug text-gray-900 sm:text-xl md:text-2xl">
                    {{ service.title }}
                  </h3>
                  <p class="mt-3 text-sm leading-relaxed text-gray-700 sm:text-base">
                    {{ service.description }}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>

        <button ref="servicesPreviousButton" type="button" aria-label="Ver servicio anterior"
          class="absolute left-2 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white text-cyan-800 shadow-md transition-colors hover:bg-cyan-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 dark:bg-neutral-700 dark:text-cyan-300 dark:hover:bg-cyan-700 dark:hover:text-white sm:left-0 sm:h-11 sm:w-11">
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <button ref="servicesNextButton" type="button" aria-label="Ver siguiente servicio"
          class="absolute right-2 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white text-cyan-800 shadow-md transition-colors hover:bg-cyan-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 dark:bg-neutral-700 dark:text-cyan-300 dark:hover:bg-cyan-700 dark:hover:text-white sm:right-0 sm:h-11 sm:w-11">
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      <div class="mt-5 flex justify-center gap-3" aria-label="Paginación de servicios">
        <button v-for="(service, index) in services" :key="`service-page-${service.title}`" type="button"
          class="h-3 w-3 rounded-full bg-gray-400 transition-[transform,background-color] duration-200 hover:bg-cyan-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 dark:bg-gray-600 dark:hover:bg-cyan-400"
          :class="activeServiceIndex === index ? 'scale-125 bg-cyan-700 dark:bg-cyan-400' : ''"
          :aria-label="`Ir al servicio ${index + 1}: ${service.title}`"
          :aria-current="activeServiceIndex === index ? 'true' : undefined" @click="goToService(index)"></button>
      </div>
    </div>
  </section>

  <!--Separador-->
  <div id="colores" class="arreglo-scroll "></div>

  <!--Materiales-->
  <section aria-labelledby="materiales-title" class="px-6 py-12 dark:bg-neutral-800 md:px-12 md:py-16 lg:px-24">
    <div class="mx-auto max-w-6xl">
      <div class="mb-12 md:mb-20" data-aos="fade-up">
        <span class="mb-4 hidden h-1 w-12 bg-cyan-400 dark:block" aria-hidden="true"></span>
        <h2 id="materiales-title" class="text-3xl font-semibold md:text-4xl">Colores y materiales</h2>
        <p class="mt-3 max-w-2xl text-base leading-relaxed text-gray-700 dark:text-gray-200 md:text-lg">
          Granitos, mármoles, cuarzos y melaminas para darle forma a tu proyecto.
        </p>
      </div>

      <div class="space-y-16 md:space-y-24">
        <!-- Granito: Foto -> Texto -->
        <article class="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-20">
          <div class="aspect-[4/3] overflow-hidden" data-aos="fade-right">
            <img src="/img/granite/grisMara.jpg" alt="Granito Gris Mara"
              class="h-full w-full object-cover transition-transform duration-700 hover:scale-105">
          </div>
          <div class="space-y-5" data-aos="fade-left">
            <h3 class="text-2xl font-semibold md:text-3xl">Granito: fortaleza y belleza sobria</h3>
            <p class="leading-relaxed text-gray-700 dark:text-gray-200 md:text-lg">
              Los granitos combinan porte y dureza con una gran belleza sobria. Su elegancia atemporal y su resistencia
              son grandes ventajas que los convierten en un material perfecto para exteriores e interiores. Esta piedra
              milenaria es versátil y se adapta a todo tipo de superficies.
            </p>
            <RouterLink to="/detailsGranite"
              class="inline-flex border-b-2 border-cyan-600 pb-1 font-semibold text-cyan-700 transition-colors hover:text-cyan-900 dark:text-cyan-400 dark:hover:text-cyan-200">
              Ver granitos
            </RouterLink>
          </div>
        </article>

        <!-- Silestone: Foto -> Texto en Mobile | Texto -> Foto en Desktop -->
        <article class="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-20">
          <div class="order-1 aspect-[4/3] overflow-hidden md:order-2" data-aos="fade-left">
            <img src="/img/quartz/blanconorte.jpg" alt="Superficie de cuarzo Blanco Norte"
              class="h-full w-full object-cover transition-transform duration-700 hover:scale-105">
          </div>
          <div class="order-2 space-y-5 md:order-1" data-aos="fade-right">
            <h3 class="text-2xl font-semibold md:text-3xl">Cuarzo y Silestone a medida</h3>
            <p class="leading-relaxed text-gray-700 dark:text-gray-200 md:text-lg">
              Líder en superficies de cuarzo desde hace 30 años, Silestone ha marcado tendencias y transformado el mundo
              de las mesadas de cocina, convirtiéndose en un referente del diseño interior. Sus superficies ofrecen
              ventajas y propiedades únicas a nivel estético, funcional y técnico.
            </p>
            <p class="leading-relaxed text-gray-700 dark:text-gray-200 md:text-lg">
              ¡Disfrutá del placer de crear tu hogar!
            </p>
            <RouterLink to="/detailsQuartz"
              class="inline-flex border-b-2 border-cyan-600 pb-1 font-semibold text-cyan-700 transition-colors hover:text-cyan-900 dark:text-cyan-400 dark:hover:text-cyan-200">
              Ver silestones
            </RouterLink>
          </div>
        </article>

        <!-- Mármol: Foto -> Texto -->
        <article class="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-20">
          <div class="aspect-[4/3] overflow-hidden" data-aos="fade-right">
            <img src="/img/marble/carrara.jpg" alt="Mármol Carrara con vetas naturales"
              class="h-full w-full object-cover transition-transform duration-700 hover:scale-105">
          </div>
          <div class="space-y-5" data-aos="fade-left">
            <h3 class="text-2xl font-semibold md:text-3xl">Mármol: elegancia y atemporalidad</h3>
            <p class="leading-relaxed text-gray-700 dark:text-gray-200 md:text-lg">
              Pasado y presente se funden en un mismo material. Sus extraordinarias texturas naturales, variedad y
              riqueza cromática son algunas de las características que han hecho del mármol uno de los materiales
              preferidos por interioristas y arquitectos. Sus posibilidades decorativas son tan variadas como se pueda
              imaginar.
            </p>
            <RouterLink to="/detailsMarble"
              class="inline-flex border-b-2 border-cyan-600 pb-1 font-semibold text-cyan-700 transition-colors hover:text-cyan-900 dark:text-cyan-400 dark:hover:text-cyan-200">
              Ver mármoles
            </RouterLink>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!--Trayectoria-->
  <section ref="trajectorySection" aria-labelledby="trayectoria-title"
    class="relative isolate overflow-hidden bg-neutral-950 text-white">
    <video class="absolute inset-0 -z-20 h-full w-full object-cover" :autoplay="!prefersReducedMotion" muted loop
      playsinline preload="metadata" poster="/img/image.jpg" aria-hidden="true">
      <source src="/video/videoMarmoles.mp4" type="video/mp4">
    </video>
    <div class="absolute inset-0 -z-10 bg-neutral-800/75"></div>
    <div class="mx-auto max-w-6xl px-6 py-36 md:px-12 md:py-44">
      <h2 id="trayectoria-title" class="mb-12 text-center text-3xl font-semibold md:mb-16 md:text-4xl"
        data-aos="fade-up">
        Experiencia que se nota en cada detalle
      </h2>
      <div class="grid grid-cols-1 gap-10 text-center md:grid-cols-3 md:gap-8">
        <div v-for="(metric, index) in metrics" :key="metric.label" class="space-y-2" data-aos="fade-up"
          :data-aos-delay="index * 100">
          <p class="text-5xl font-semibold tabular-nums text-cyan-500 md:text-6xl">
            {{ metric.current }}{{ metric.suffix }}
          </p>
          <p class="text-lg md:text-xl">{{ metric.label }}</p>
        </div>
      </div>
    </div>
  </section>

  <!--Colores Melamina-->
  <section aria-labelledby="melamina-title" class="px-6 py-16 dark:bg-neutral-800 md:px-12 md:py-24 lg:px-24">
    <div id="coloresMelamina" class="arreglo-scroll"></div>
    <div class="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <div class="space-y-6 lg:col-span-4" data-aos="fade-right">
        <span class="mb-4 hidden h-1 w-12 bg-cyan-400 dark:block" aria-hidden="true"></span>
        <h2 id="melamina-title" class="text-3xl font-semibold md:text-4xl">Colores de melamina</h2>
        <p class="leading-relaxed text-gray-700 dark:text-gray-200 md:text-lg">
          Tonos y vetas para dar forma a muebles que se integran a tu casa y a tu manera de vivir.
        </p>
        <RouterLink to="/detailsFurniture"
          class="inline-flex items-center gap-2 border-b-2 border-cyan-600 pb-1 font-semibold text-cyan-700 transition-colors hover:text-cyan-900 dark:text-cyan-400 dark:hover:text-cyan-200">
          Explorar melaminas <span aria-hidden="true">→</span>
        </RouterLink>
      </div>
      <div class="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-8">
        <div v-for="item in melamineColors" :key="item.id" class="group">
          <div class="aspect-[4/3] overflow-hidden bg-gray-200 dark:bg-neutral-700">
            <img :src="item.path" :alt="item.color"
              class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105">
          </div>
          <p
            class="pt-3 text-base font-semibold transition-colors group-hover:text-cyan-700 dark:group-hover:text-cyan-400 md:text-lg">
            {{ item.color }}
          </p>
        </div>
      </div>
    </div>
  </section>

  <!--Reseñas-->
  <section id="resenas" aria-labelledby="resenas-title"
    class="arreglo-scroll bg-[url('/img/quartz/calacattaGold.jpg')] bg-cover bg-center px-6 py-16 dark:bg-none dark:bg-neutral-800 md:px-12 md:py-24 lg:px-24">
    <div class="mx-auto max-w-6xl">
      <div class="mb-10 max-w-3xl md:mb-14">
        <span class="mb-4 hidden h-1 w-12 bg-cyan-400 dark:block" aria-hidden="true"></span>
        <h2 id="resenas-title" class="text-3xl font-semibold leading-tight md:text-4xl">
          Opiniones de nuestros clientes
        </h2>
        <p class="mt-4 text-base leading-relaxed text-gray-700 dark:text-gray-200 md:text-lg">
          Cada proyecto tiene su historia. Estas son algunas de las experiencias que compartieron con nosotros.
        </p>
        <div v-if="reviewCount > 0" class="mt-5 flex items-center gap-2 text-cyan-800 dark:text-cyan-300"
          aria-live="polite">
          <svg class="h-6 w-6 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="m12 2.4 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.4Z" />
          </svg>
          <p class="text-lg font-semibold">
            {{ averageRating.toFixed(1) }} de 5 · {{ reviewCount }} {{ reviewCount === 1 ? 'opinión' : 'opiniones' }}
          </p>
        </div>
      </div>

      <div v-if="reviewsLoading" class="rounded-2xl bg-white px-6 py-12 text-center dark:bg-neutral-800 md:px-12">
        <p class="text-gray-700 dark:text-gray-200" role="status">Estamos buscando las opiniones...</p>
      </div>
      <div v-else-if="reviewsError" class="rounded-2xl bg-white px-6 py-12 text-center dark:bg-neutral-800 md:px-12">
        <p class="text-gray-700 dark:text-gray-200" role="status">{{ reviewsError }}</p>
        <button type="button"
          class="mt-4 font-semibold text-cyan-800 underline underline-offset-4 transition-colors hover:text-cyan-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-700 dark:text-cyan-300"
          @click="loadReviews">
          Volver a intentar
        </button>
      </div>
      <div v-else-if="reviews.length === 0"
        class="rounded-2xl bg-white px-6 py-12 text-center dark:bg-white md:px-12">
        <p class="text-xl font-semibold text-black">Todavía no hay opiniones para mostrar.</p>
        <p class="mt-2 text-gray-700">Si ya hicimos un trabajo para vos, nos encantaría conocer tu experiencia.</p>
      </div>
      <div v-else>
        <div ref="reviewsSwiperElement" class="swiper reviews-swiper" aria-label="Opiniones de nuestros clientes">
          <div class="swiper-wrapper">
            <article v-for="review in reviews" :key="review.id" class="swiper-slide">
              <div
                class="flex h-full min-h-64 flex-col justify-between gap-8 rounded-2xl bg-white p-6 dark:bg-neutral-800 md:min-h-72 md:p-8">
                <div>
                  <p class="mb-5 flex gap-1 text-cyan-800 dark:text-cyan-300" role="img"
                    :aria-label="`${review.estrellas} de 5 estrellas`">
                    <svg v-for="star in 5" :key="star" class="h-7 w-7 md:h-8 md:w-8"
                      :class="star <= review.estrellas ? 'fill-current' : 'fill-none stroke-current'"
                      viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m12 2.4 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.4Z" />
                    </svg>
                  </p>
                  <blockquote class="text-xl leading-relaxed text-gray-900 dark:text-gray-100 md:text-2xl">
                    {{ review.comentario || 'Dejó su calificación y quiso compartirla con nosotros.' }}
                  </blockquote>
                  <p v-if="review.trabajos.length > 0" class="mt-4 text-gray-700 dark:text-white">
                    Trabajo: {{ review.trabajos.join(' · ') }}
                  </p>
                </div>
                <p class="shrink-0 text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {{ review.nombre }}
                </p>
              </div>
            </article>
          </div>
        </div>

        <div v-if="reviews.length > 1" class="mt-8 flex items-center justify-between gap-4">
          <button ref="reviewsPreviousButton" type="button" aria-label="Ver opinión anterior"
            class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cyan-700 text-2xl text-white transition-colors hover:bg-cyan-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-700">
            <span aria-hidden="true">←</span>
          </button>
          <button v-if="!prefersReducedMotion" type="button"
            class="text-sm font-semibold text-cyan-800 underline underline-offset-4 transition-colors hover:text-cyan-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-700 dark:text-cyan-300"
            :aria-label="reviewsAutoplayPaused ? 'Reanudar avance automático' : 'Pausar avance automático'"
            @click="toggleReviewsAutoplay">
            {{ reviewsAutoplayPaused ? 'Reanudar' : 'Pausar' }}
          </button>
          <button ref="reviewsNextButton" type="button" aria-label="Ver opinión siguiente"
            class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cyan-700 text-2xl text-white transition-colors hover:bg-cyan-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-700">
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <div class="mt-16 bg-cyan-950 px-6 py-8 text-white md:mt-20 md:px-12 md:py-12">
        <div class="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div class="max-w-md">
            <h3 class="text-2xl font-semibold leading-tight md:text-3xl">¿Cómo quedó tu espacio?</h3>
            <p class="mt-4 leading-relaxed text-cyan-50">
              Contanos qué trabajo hicimos y cómo fue la experiencia. Nos ayuda un montón, y a quienes están pensando su
              próximo proyecto también.
            </p>
            <div class="mt-8 hidden lg:block">
              <p class="mb-3 text-cyan-100">¿Preferís contarlo por chat?</p>
              <a href="https://wa.me/5491121666225?text=Quiero%20compartir%20mi%20opini%C3%B3n" target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center bg-white px-5 py-3 font-semibold text-cyan-900 transition-colors hover:bg-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                Escribinos por WhatsApp
              </a>
            </div>
          </div>

          <form class="space-y-6" @submit.prevent="submitReview">
            <div class="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
              <label for="review-website">Dejá este campo vacío</label>
              <input id="review-website" v-model="reviewForm.website" type="text" name="website" tabindex="-1"
                autocomplete="off">
            </div>

            <div class="grid gap-6 sm:grid-cols-2">
              <label class="block">
                <span class="mb-2 block font-semibold">¿Cómo te llamás?</span>
                <input v-model="reviewForm.nombre" type="text" name="nombre" maxlength="100" autocomplete="name"
                  required
                  class="w-full rounded-none border-0 border-b-2 border-cyan-200 bg-white px-4 py-3 text-gray-900 outline-none transition-colors placeholder:text-gray-500 focus:border-cyan-400"
                  placeholder="Tu nombre">
              </label>

              <fieldset>
                <legend class="mb-2 font-semibold">¿Qué nota nos ponés?</legend>
                <div class="flex items-center gap-1" role="radiogroup" aria-label="Calificación de 1 a 5 estrellas">
                  <label v-for="rating in 5" :key="rating"
                    class="cursor-pointer rounded-sm p-1 text-3xl transition-transform hover:scale-110 focus-within:outline-2 focus-within:outline-cyan-300">
                    <input v-model="reviewForm.estrellas" class="sr-only" type="radio" name="estrellas" :value="rating"
                      :required="rating === 1" :aria-label="`${rating} ${rating === 1 ? 'estrella' : 'estrellas'}`">
                    <svg class="h-8 w-8"
                      :class="rating <= (reviewForm.estrellas ?? 0) ? 'fill-amber-300' : 'fill-none stroke-cyan-200'"
                      viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m12 2.4 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.4Z" />
                    </svg>
                  </label>
                </div>
              </fieldset>
            </div>

            <fieldset>
              <legend class="mb-3 font-semibold">¿Qué hicimos para vos?</legend>
              <div class="flex flex-wrap gap-3">
                <label v-for="workType in reviewWorkTypes" :key="workType"
                  class="cursor-pointer rounded-full bg-cyan-900 px-4 py-2 transition-colors hover:bg-cyan-800 has-[:checked]:bg-cyan-100 has-[:checked]:text-cyan-950 focus-within:outline-2 focus-within:outline-offset-2 focus-visible:outline-cyan-300">
                  <input v-model="reviewForm.trabajos" class="sr-only" type="checkbox" name="trabajos"
                    :value="workType">
                  {{ workType }}
                </label>
              </div>
            </fieldset>

            <label class="block">
              <span class="mb-2 block font-semibold">Si querés, dejanos un comentario</span>
              <textarea v-model="reviewForm.comentario" name="comentario" rows="3"
                class="w-full resize-y rounded-none border-0 border-b-2 border-cyan-200 bg-white px-4 py-3 text-gray-900 outline-none transition-colors placeholder:text-gray-500 focus:border-cyan-400"
                placeholder="¿Qué fue lo que más te gustó?"></textarea>
            </label>

            <div class="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p v-if="reviewSubmitMessage" :class="reviewSubmitError ? 'text-rose-200' : 'text-cyan-100'" role="status"
                aria-live="polite">
                {{ reviewSubmitMessage }}
              </p>
              <button type="submit" :disabled="isSubmittingReview"
                class="inline-flex min-h-12 items-center justify-center bg-cyan-800 px-6 py-3 font-semibold text-white transition-colors hover:bg-cyan-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200 disabled:cursor-wait disabled:opacity-70 sm:ml-auto">
                {{ isSubmittingReview ? 'Enviando...' : 'Compartir mi opinión' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// VUE
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { useOrderStore } from '@/stores/Order';
import axios from 'axios';
import { baseUrl } from '@/utilities';

// SWIPER
import Swiper from 'swiper';
import { A11y, Autoplay, EffectCoverflow, Keyboard, Navigation } from 'swiper/modules';
import 'swiper/swiper-bundle.css';
Swiper.use([A11y, Autoplay, EffectCoverflow, Keyboard, Navigation]);

// AOS
import AOS from 'aos';
import 'aos/dist/aos.css';

// DATA
const imagesCarrousel = [
  { id: 1, img: '/img/granite/image.png', text: 'Mesadas', alt: 'Mesada de piedra instalada en una cocina' },
  { id: 2, img: '/img/furniture/melaminaAzul.jpeg', text: 'Muebles', alt: 'Mueble a medida realizado en el taller' },
  { id: 3, img: '/img/Portada-vanitory.jpg', text: 'Vanitorys', alt: 'Vanitory de piedra y mueble a medida' },
];

const works = [
  { id: 1, titulo: 'Mesadas', alt: 'Mesada de piedra a medida instalada en una cocina', ruta: '/countertop', path: '/img/UsWorks/UsWork1.jpeg' },
  { id: 2, titulo: 'Muebles', alt: 'Mueble de melamina a medida para una cocina', ruta: '/furniture', path: '/img/UsWorks/UsWork2.jpeg' },
  { id: 3, titulo: 'Vanitorys', alt: 'Vanitory a medida con mesada de piedra', ruta: '/vanity', path: '/img/UsWorks/UsWork3.jpeg' },
] as const;

interface Service {
  title: string;
  description: string;
  image: string;
  alt: string;
}

const services: Service[] = [
  {
    title: 'Medición a domicilio',
    description: 'Visitamos tu obra o vivienda para tomar dimensiones exactas con precisión milimétrica, asegurando que cada pieza encaje a la perfección.',
    image: '/img/UsServices/Medicion.png',
    alt: 'Profesional midiendo una mesada de piedra con cinta métrica',
  },
  {
    title: 'Cortes y fabricación a medida',
    description: 'Cortes a medida, regruesos, ingletes, zócalos y molduras en granito, mármol y cuarzo, además de amoblamientos de melamina de 18 mm.',
    image: '/img/UsServices/Cortes.jpeg',
    alt: 'Corte profesional de una placa de piedra en el taller',
  },
  {
    title: 'Pegado de bachas y calados',
    description: 'Instalación y sellado prolijo de bachas bajo mesada, piletas de acero inoxidable y calados exactos para anafes y grifería.',
    image: '/img/UsServices/Calado.jpeg',
    alt: 'Mesada de piedra con bacha de acero inoxidable instalada',
  },
  {
    title: 'Envío e instalación en AMBA',
    description: 'Traslado seguro e instalación profesional en San Justo, Zona Oeste y todo el Área Metropolitana de Buenos Aires.',
    image: '/img/UsServices/Envio.jpeg',
    alt: 'Instalación profesional de una mesada de piedra en una cocina',
  },
  {
    title: 'Asesoramiento en materiales y colores',
    description: 'Te guiamos en la elección del material, los colores y las terminaciones.',
    image: '/img/UsServices/Colores.jpeg',
    alt: 'Muestras de granito, mármol y cuarzo en distintas tonalidades',
  },
];

const carouselServices: Service[] = [...services, ...services];

interface MelamineColor {
  id: number;
  color: string;
  path: string;
}

type ReviewWorkType = 'Mesada' | 'Bajo y alacena' | 'Vanitory';

interface Review {
  id: number;
  nombre: string;
  estrellas: number;
  trabajos: ReviewWorkType[];
  comentario: string | null;
  created_at: string;
}

interface ReviewsResponse {
  status: string;
  data: Review[];
  promedioEstrellas: number;
  cantidad: number;
}

interface ReviewForm {
  nombre: string;
  estrellas: number | null;
  trabajos: ReviewWorkType[];
  comentario: string;
  website: string;
}

const melamineColors: MelamineColor[] = [
  { id: 1, color: 'Paraiso', path: '/img/furniture/melaminaParaiso.jpg' },
  { id: 2, color: 'Wengue', path: '/img/furniture/melaminaWengue.jpg' },
  { id: 3, color: 'Gris veteado oscuro', path: '/img/furniture/melaminaGrisVeteadoOscuro.jpg' },
  { id: 4, color: 'Cerezo', path: '/img/furniture/melaminaCerezo.jpg' },
];

const orderStore = useOrderStore();
const prefersReducedMotion = ref(false);
const trajectorySection = ref<HTMLElement | null>(null);
const servicesSwiperElement = ref<HTMLElement | null>(null);
const servicesPreviousButton = ref<HTMLButtonElement | null>(null);
const servicesNextButton = ref<HTMLButtonElement | null>(null);
const activeServiceIndex = ref(0);
const loadedServiceImages = ref(new Set<number>());
const serviceImageQueue: number[] = [];
const queuedServiceImages = new Set<number>();
const reviewsSwiperElement = ref<HTMLElement | null>(null);
const reviewsPreviousButton = ref<HTMLButtonElement | null>(null);
const reviewsNextButton = ref<HTMLButtonElement | null>(null);
const reviews = ref<Review[]>([]);
const averageRating = ref(0);
const reviewCount = ref(0);
const reviewsLoading = ref(true);
const reviewsError = ref('');
const reviewsAutoplayPaused = ref(false);
const isSubmittingReview = ref(false);
const reviewSubmitMessage = ref('');
const reviewSubmitError = ref(false);
const reviewWorkTypes: ReviewWorkType[] = ['Mesada', 'Bajo y alacena', 'Vanitory'];
const reviewForm = ref<ReviewForm>({
  nombre: '',
  estrellas: null,
  trabajos: [],
  comentario: '',
  website: '',
});

const metrics = ref([
  { label: 'años de experiencia', target: 32, current: 0, suffix: '+' },
  { label: 'clientes satisfechos', target: 200, current: 0, suffix: '+' },
  { label: 'soluciones a medida', target: 3, current: 0, suffix: '' },
]);

let metricsObserver: IntersectionObserver | undefined;
let metricsAnimationFrame = 0;
let heroSwiper: Swiper | undefined;
let servicesSwiper: Swiper | undefined;
let reviewsSwiper: Swiper | undefined;
let isLoadingServiceImage = false;

async function loadReviews() {
  reviewsLoading.value = true;
  reviewsError.value = '';
  reviewsSwiper?.destroy(true, true);
  reviewsSwiper = undefined;

  try {
    const response = await axios.get<ReviewsResponse>(`${baseUrl}/api/resenas`);
    reviews.value = response.data.data;
    averageRating.value = response.data.promedioEstrellas;
    reviewCount.value = response.data.cantidad;

    reviewsLoading.value = false;
    await nextTick();
    if (reviews.value.length > 1 && reviewsSwiperElement.value) {
      reviewsSwiper = new Swiper(reviewsSwiperElement.value, {
        slidesPerView: 1,
        slidesPerGroup: 1,
        spaceBetween: 20,
        loop: reviews.value.length > 3,
        speed: prefersReducedMotion.value ? 0 : 650,
        grabCursor: true,
        breakpoints: {
          768: { slidesPerView: Math.min(2, reviews.value.length) },
          1024: { slidesPerView: Math.min(3, reviews.value.length) },
        },
        keyboard: { enabled: true, onlyInViewport: true },
        navigation: {
          prevEl: reviewsPreviousButton.value,
          nextEl: reviewsNextButton.value,
        },
        autoplay: prefersReducedMotion.value
          ? false
          : { delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true },
      });
    }
  } catch (error) {
    console.error('Error fetching approved reviews:', error);
    reviewsError.value = 'No pudimos cargar las opiniones por ahora.';
  } finally {
    reviewsLoading.value = false;
  }
}

function toggleReviewsAutoplay() {
  if (!reviewsSwiper) return;

  if (reviewsAutoplayPaused.value) {
    reviewsSwiper.autoplay.start();
  } else {
    reviewsSwiper.autoplay.stop();
  }
  reviewsAutoplayPaused.value = !reviewsAutoplayPaused.value;
}

async function submitReview() {
  if (isSubmittingReview.value) return;

  reviewSubmitMessage.value = '';
  reviewSubmitError.value = false;

  if (!reviewForm.value.nombre.trim()) {
    reviewSubmitError.value = true;
    reviewSubmitMessage.value = 'Contanos tu nombre antes de enviar.';
    return;
  }

  if (reviewForm.value.estrellas === null) {
    reviewSubmitError.value = true;
    reviewSubmitMessage.value = 'Elegí una calificación para enviar tu opinión.';
    return;
  }

  isSubmittingReview.value = true;

  try {
    await axios.post(`${baseUrl}/api/resenas`, {
      nombre: reviewForm.value.nombre.trim(),
      estrellas: reviewForm.value.estrellas,
      trabajos: reviewForm.value.trabajos,
      comentario: reviewForm.value.comentario.trim() || undefined,
      website: reviewForm.value.website,
    });

    reviewForm.value = {
      nombre: '',
      estrellas: null,
      trabajos: [],
      comentario: '',
      website: '',
    };
    reviewSubmitMessage.value = '¡Gracias! Tu opinión quedó enviada y aparecerá cuando la revisemos.';
  } catch (error) {
    console.error('Error submitting review:', error);
    reviewSubmitError.value = true;
    reviewSubmitMessage.value = 'No pudimos enviar tu opinión. Probá de nuevo en un ratito.';
  } finally {
    isSubmittingReview.value = false;
  }
}

function goToService(index: number) {
  servicesSwiper?.slideToLoop(index);
}

function loadNextServiceImage() {
  if (isLoadingServiceImage) return;

  const serviceIndex = serviceImageQueue.shift();
  if (serviceIndex === undefined) return;

  queuedServiceImages.delete(serviceIndex);
  const service = services[serviceIndex];
  if (!service) {
    console.error(`Unable to find service image at index ${serviceIndex}.`);
    loadNextServiceImage();
    return;
  }

  if (loadedServiceImages.value.has(serviceIndex)) {
    loadNextServiceImage();
    return;
  }

  isLoadingServiceImage = true;
  const image = new Image();
  image.onload = () => {
    loadedServiceImages.value = new Set([...loadedServiceImages.value, serviceIndex]);
    isLoadingServiceImage = false;
    loadNextServiceImage();
  };
  image.onerror = () => {
    console.error(`Unable to load service image: ${service.image}`);
    isLoadingServiceImage = false;
    loadNextServiceImage();
  };
  image.src = service.image;
}

function enqueueVisibleServiceImages(swiper: Swiper) {
  const visibleSlideCount = Math.max(1, Math.ceil(Number(swiper.params.slidesPerView) || 1));
  const serviceIndexes = [swiper.realIndex % services.length];

  for (let distance = 1; serviceIndexes.length < visibleSlideCount; distance += 1) {
    serviceIndexes.push((swiper.realIndex - distance + services.length) % services.length);
    if (serviceIndexes.length < visibleSlideCount) {
      serviceIndexes.push((swiper.realIndex + distance) % services.length);
    }
  }

  for (const serviceIndex of serviceIndexes) {
    if (loadedServiceImages.value.has(serviceIndex) || queuedServiceImages.has(serviceIndex)) continue;
    serviceImageQueue.push(serviceIndex);
    queuedServiceImages.add(serviceIndex);
  }

  loadNextServiceImage();
}

function animateMetrics() {
  if (prefersReducedMotion.value) {
    metrics.value.forEach(metric => {
      metric.current = metric.target;
    });
    return;
  }

  const startedAt = performance.now();
  const duration = 1400;

  const update = (now: number) => {
    const progress = Math.min((now - startedAt) / duration, 1);
    const easedProgress = 1 - Math.pow(1 - progress, 4);

    metrics.value.forEach(metric => {
      metric.current = Math.round(metric.target * easedProgress);
    });

    if (progress < 1) {
      metricsAnimationFrame = requestAnimationFrame(update);
    }
  };

  metricsAnimationFrame = requestAnimationFrame(update);
}

// LIFECYCLES
onMounted(() => {
  void orderStore.fetchColors().catch(error => {
    console.error('Error prefetching order materials:', error);
  });

  prefersReducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  void loadReviews();

  if (prefersReducedMotion.value || !('IntersectionObserver' in window)) {
    animateMetrics();
  } else if (trajectorySection.value) {
    metricsObserver = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      animateMetrics();
      metricsObserver?.disconnect();
    }, { threshold: 0.35 });

    metricsObserver.observe(trajectorySection.value);
  }

  heroSwiper = new Swiper('.mesadas', {
    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
    },
    speed: 1000,
    loop: true,
  });

  if (servicesSwiperElement.value) {
    servicesSwiper = new Swiper(servicesSwiperElement.value, {
      effect: 'coverflow',
      slidesPerView: 1,
      slidesPerGroup: 1,
      centeredSlides: true,
      loop: true,
      watchOverflow: false,
      observer: true,
      observeParents: true,
      speed: prefersReducedMotion.value ? 0 : 600,
      grabCursor: true,
      coverflowEffect: {
        rotate: 22,
        stretch: 0,
        depth: 180,
        modifier: 1,
        slideShadows: false,
      },
      keyboard: { enabled: true, onlyInViewport: true },
      navigation: {
        prevEl: servicesPreviousButton.value,
        nextEl: servicesNextButton.value,
      },
      a11y: {
        prevSlideMessage: 'Ver servicio anterior',
        nextSlideMessage: 'Ver siguiente servicio',
      },
      autoplay: prefersReducedMotion.value
        ? false
        : { delay: 2750, disableOnInteraction: false, pauseOnMouseEnter: true },
      breakpoints: {
        1024: { slidesPerView: 2.2 },
      },
    });
    activeServiceIndex.value = servicesSwiper.realIndex % services.length;
    servicesSwiper.on('realIndexChange', swiper => {
      activeServiceIndex.value = swiper.realIndex % services.length;
      enqueueVisibleServiceImages(swiper);
    });
    enqueueVisibleServiceImages(servicesSwiper);
  }

  AOS.init({ once: true, duration: 800, offset: 100 });
});

onBeforeUnmount(() => {
  heroSwiper?.destroy(true, true);
  servicesSwiper?.destroy(true, true);
  reviewsSwiper?.destroy(true, true);
  serviceImageQueue.length = 0;
  queuedServiceImages.clear();
  metricsObserver?.disconnect();
  cancelAnimationFrame(metricsAnimationFrame);
});
</script>