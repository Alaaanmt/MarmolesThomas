<template>
    <!--Presentacion-->
    <section>
        <div class="relative pt-24 flex justify-center">
            <div class="w-full h-96 md:h-110 lg:h-120">
                <video class="absolute inset-0 z-10 h-full w-full object-cover object-top" :autoplay="true" muted loop
                    playsinline preload="metadata" aria-hidden="true">
                    <source src="/video/videoCountertop.mp4" type="video/mp4">
                </video>
            </div>

            <div
                class="absolute top-1/3 z-20 w-11/12 max-w-xs md:w-auto md:max-w-xl rounded-xl border border-white/15 bg-neutral-500/60 backdrop-blur-md p-4 md:p-8 text-center text-white shadow-2xl">
                <span class="block text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                    Hechos a medida
                </span>
                <h1 class="mt-1 text-lg md:text-3xl font-bold uppercase tracking-wide text-white">
                    Nuestros Trabajos
                </h1>
                <div class="mx-auto my-2 md:my-3 h-0.5 w-10 rounded-full bg-cyan-500"></div>
                <p class="text-xs md:text-base text-gray-200 leading-relaxed">
                    Mesadas en granito, silestone y mármol
                </p>
                <a href="https://wa.me/5491121666225" target="_blank" rel="noopener noreferrer"
                    class="mt-3 md:mt-4 inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-950/60 px-3 py-1 text-[11px] md:text-xs font-medium text-cyan-200 transition-colors hover:bg-cyan-800/70 hover:text-white">
                    <span>Consultas: 11 2166-6225</span>
                </a>
            </div>
        </div>
    </section>
    <!--Trabajos-->
    <WorksGallery :items="detailsWorks" :loading="isLoading" />

    <!--Boton-->
    <div class="flex pt-6 pb-10 gap-1 justify-center items-center cursor-pointer" @click="goBack()">
        <div class="w-4 h-4">
            <img src="/img/arrow-left.svg" alt="" class="w-full h-full object-cover dark:invert">
        </div>
        <div>Volver</div>
    </div>
</template>

<script setup lang="ts">
// VUE
import { onBeforeMount, ref } from 'vue';
import { useHomeNavigation } from '@/composables/useHomeNavigation';
import WorksGallery from '@/components/WorksGallery.vue';
//AXIOS
import axios from 'axios';

//BaseUrl
import { baseUrl } from '@/utilities';

// DATA
interface WorkImage {
    id: number;
    titulo: string;
    path: string | null;
}

const detailsWorks = ref<WorkImage[]>([]);
const { navigateToHomeSection } = useHomeNavigation();
const isLoading = ref(true);
const base = baseUrl

function goBack() {
    void navigateToHomeSection('nuestrosTrabajos');
}

// LIFECYCLES
onBeforeMount(async () => {
    try {
        const responseDT = await axios.get(base + '/detallestrabajos/1');
        detailsWorks.value = responseDT.data.data;
    } catch (error) {
        console.error('Error fetching details works:', error);
    } finally {
        isLoading.value = false;
    }
});

</script>