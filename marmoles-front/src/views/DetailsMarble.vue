<template>
    <main class="bg-[#0A0C0D]">
        <ChromaticIndex
            :items="detailsMarble"
            category="Mármol"
            :loading="isLoading"
            return-section="colores"
        />
    </main>
</template>

<script setup lang="ts">
import { onBeforeMount, ref } from 'vue';
import axios from 'axios';
import ChromaticIndex from '@/components/ChromaticIndex.vue';
import { normalizeMaterialSamples, type MaterialSample } from '@/types/materialSample';
import { baseUrl } from '@/utilities';

const detailsMarble = ref<MaterialSample[]>([]);
const isLoading = ref(true);

onBeforeMount(async () => {
    try {
        const response = await axios.get<{ data: MaterialSample[] }>(`${baseUrl}/marmoldetalles`);
        detailsMarble.value = normalizeMaterialSamples(response.data.data);
    } catch (error) {
        console.error('Error fetching details marble:', error);
    } finally {
        isLoading.value = false;
    }
});
</script>
