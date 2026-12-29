<template>
    <main class="bg-[#0A0C0D]">
        <ChromaticIndex
            :items="detailsFurniture"
            category="Melamina"
            :loading="isLoading"
            return-section="coloresMelamina"
        />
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
        const samples = normalizeMaterialSamples(response.data.data);
        const whiteMelamineIndex = samples.findIndex(
            sample => sample.color.trim().replace(/^melamina\s+/i, '').toLowerCase() === 'blanca',
        );

        if (whiteMelamineIndex > 0) {
            const whiteMelamine = samples[whiteMelamineIndex];
            if (whiteMelamine) {
                samples.splice(whiteMelamineIndex, 1);
                samples.unshift(whiteMelamine);
            }
        }

        detailsFurniture.value = samples;
    } catch (error) {
        console.error('Error fetching details furniture:', error);
    } finally {
        isLoading.value = false;
    }
});
</script>
