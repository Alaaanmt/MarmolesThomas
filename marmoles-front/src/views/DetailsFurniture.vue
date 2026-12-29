<template>
    <main class="bg-[#0A0C0D]">
        <ChromaticIndex :items="detailsFurniture" category="Melamina" :loading="isLoading" />
    </main>
</template>

<script setup lang="ts">
import { onBeforeMount, ref } from 'vue';
import axios from 'axios';
import ChromaticIndex from '@/components/ChromaticIndex.vue';
import { normalizeMaterialSamples, type MaterialSample } from '@/types/materialSample';
import { baseUrl } from '@/utilities';

const detailsFurniture = ref<MaterialSample[]>([]);
const isLoading = ref(true);

onBeforeMount(async () => {
    try {
        const response = await axios.get<{ data: MaterialSample[] }>(`${baseUrl}/melaminadetalles`);
        detailsFurniture.value = normalizeMaterialSamples(response.data.data);
    } catch (error) {
        console.error('Error fetching details furniture:', error);
    } finally {
        isLoading.value = false;
    }
});
</script>
