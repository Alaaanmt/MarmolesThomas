<template>
    <!--Detalles de Melamina-->
   <section class="pt-32 px-12 md:px-24 lg:px-48">
        <template v-if="isLoading">
            <div v-for="n in 4" :key="n" class="w-full flex flex-col lg:flex-row gap-6 lg:gap-10">
                <div class="w-full flex flex-col justify-center gap-4">
                    <div class="skeleton h-7 w-1/3"></div>
                    <div class="skeleton h-4 w-full"></div>
                    <div class="skeleton h-4 w-5/6"></div>
                </div>
                <div class="skeleton w-1/3 lg:w-1/4 aspect-square mx-auto"></div>
            </div>
            <div v-for="n in 3" :key="`separator-${n}`" class="border my-10 border-gray-200 dark:border-gray-600"></div>
        </template>
        <template v-else>
            <div v-for="item in detailsFurniture" :key="item.id">
                <div class="w-full h-full flex flex-col lg:flex-row gap-6 lg:gap-10">
                    <div class="w-full flex flex-col justify-center">
                        <h2 class="md:text-2xl text-xl font-bold text-cyan-600 mb-4">{{ item.color }}</h2>
                        <p class="text-[12px] md:text-sm text-gray-700 dark:text-gray-200 mb-6">{{ item.detalle }}</p>
                    </div>
                    <div
                        class="relative aspect-square w-1/2 md:w-1/3 lg:w-1/4 mx-auto overflow-hidden rounded-md bg-gray-200 dark:bg-neutral-700">
                        <div v-if="!loadedImageIds.has(item.id)" class="skeleton absolute inset-0" aria-hidden="true">
                        </div>
                        <template v-if="item.color.toLowerCase().includes('negra')">
                            <img :src="item.path != null ? item.path : '/img/logo.png'" :alt="item.color"
                                class="absolute inset-0 h-full w-full object-cover rounded-md transition-opacity duration-300 dark:hidden"
                                :class="loadedImageIds.has(item.id) ? 'opacity-100' : 'opacity-0'" loading="lazy"
                                decoding="async" @load="revealImage(item.id, $event)">
                            <img src="/img/furniture/MelaminaNegra.png" :alt="item.color"
                                class="absolute inset-0 hidden h-full w-full object-cover rounded-md transition-opacity duration-300 dark:block"
                                :class="loadedImageIds.has(item.id) ? 'opacity-100' : 'opacity-0'" loading="lazy"
                                decoding="async" @load="revealImage(item.id, $event)">
                        </template>
                        <img v-else :src="item.path != null ? item.path : '/img/logo.png'" :alt="item.color"
                            class="absolute inset-0 h-full w-full object-cover rounded-md transition-opacity duration-300"
                            :class="loadedImageIds.has(item.id) ? 'opacity-100' : 'opacity-0'" loading="lazy"
                            decoding="async" @load="revealImage(item.id, $event)">
                    </div>
                </div>
                <div class="border my-10 border-gray-200 dark:border-gray-600"></div>
            </div>
        </template>
    </section>

    <!--Boton-->
    <div class="flex pt-6 pb-10 gap-1 justify-center items-center cursor-pointer" @click="goBack()">
        <div class="w-4 h-4">
            <img src="/img/arrow-left.svg" class="w-full h-full object-cover dark:invert" alt="">
        </div>
        <div>Volver</div>
    </div>
</template>

<script setup lang="ts">
// VUE
import { onBeforeMount, ref } from 'vue';
import { useHomeNavigation } from '@/composables/useHomeNavigation';

//BaseUrl
import { baseUrl } from '@/utilities';

//AXIOS
import axios from 'axios';

// DATA
const detailsFurniture = ref<any>([]);
const loadedImageIds = ref(new Set<number>());
const { navigateToHomeSection } = useHomeNavigation();
const isLoading = ref(true);
const base = baseUrl

async function revealImage(itemId: number, event: Event) {
    const image = event.currentTarget;
    if (!(image instanceof HTMLImageElement)) return;

    try {
        await image.decode();
        loadedImageIds.value.add(itemId);
    } catch (error) {
        console.error(`Error decoding furniture image ${itemId}:`, error);
    }
}

function goBack() {
    void navigateToHomeSection('coloresMelamina');
}

// LIFECYCLES
onBeforeMount(async () => {
    try {
    const responseDF = await axios.get(base + '/melaminadetalles');
    detailsFurniture.value = responseDF.data.data;
    } catch (error) {
        console.error('Error fetching details furniture:', error);
    } finally {
        isLoading.value = false;
    }
});

</script>
