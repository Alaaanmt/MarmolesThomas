<template>
    <div class="bg-[#0A0C0D] text-white">
        <div :style="{ paddingTop: `${headerHeight}px` }">
            <nav ref="indexElement" aria-label="Índice cromático"
                class="sticky top-24 z-20 h-[72px] bg-cyan-800 px-3 py-[9px]"
                :style="{ top: `${headerHeight}px`, height: `${indexHeight}px` }">
                <div class="mx-auto flex h-full max-w-[1180px] items-center gap-1">
                    <span v-if="loading" v-for="placeholder in 8" :key="`index-skeleton-${placeholder}`"
                        aria-hidden="true"
                        class="h-11 min-w-0 flex-1 animate-pulse rounded-[7px] bg-white/15 motion-reduce:animate-none"></span>
                    <button v-else v-for="item in items" :key="item.id" type="button"
                        class="relative h-11 min-w-0 flex-1 overflow-hidden rounded-[7px] bg-cover bg-center text-left opacity-50 transition-[flex-grow,height,opacity] duration-200 hover:opacity-[0.85] active:scale-[0.97] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5BC1D3] motion-reduce:transition-none"
                        :class="activeId === item.id ? 'h-[54px] flex-[2.8] opacity-100' : ''"
                        :style="backgroundStyle(item)" :aria-label="`Ir a ${sampleName(item)}`"
                        :aria-current="activeId === item.id ? 'true' : undefined" @click="scrollToSample(item.id)">
                        <span v-if="activeId === item.id"
                            class="absolute inset-x-0 bottom-0 hidden truncate px-2 pb-1 text-[11px] font-semibold text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.85)] sm:block">
                            {{ sampleName(item) }}
                        </span>
                    </button>
                </div>
            </nav>

            <section v-if="loading" class="flex w-full items-center bg-[#17191A]"
                :style="{ minHeight: `calc(100dvh - ${scrollOffset}px)` }" role="status" aria-label="Cargando muestras">
                <div class="mx-auto w-full max-w-[1180px] space-y-6 px-5 py-10 sm:px-6">
                    <div class="h-5 w-28 animate-pulse bg-white/20 motion-reduce:animate-none"></div>
                    <div class="h-14 w-3/4 max-w-2xl animate-pulse bg-white/20 motion-reduce:animate-none sm:h-24">
                    </div>
                    <div class="h-4 w-full max-w-[44ch] animate-pulse bg-white/15 motion-reduce:animate-none"></div>
                    <div class="h-4 w-5/6 max-w-[38ch] animate-pulse bg-white/15 motion-reduce:animate-none"></div>
                    <div class="h-4 w-2/3 max-w-[32ch] animate-pulse bg-white/15 motion-reduce:animate-none"></div>
                </div>
            </section>

            <p v-else-if="!items.length" class="px-5 py-12 text-center text-lg text-white/85" role="status">
                No hay muestras disponibles.
            </p>

            <TransitionGroup v-else appear tag="div" class="contents"
                enter-active-class="transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-[opacity]"
                enter-from-class="-translate-y-1 opacity-0 motion-reduce:translate-y-0"
                enter-to-class="translate-y-0 opacity-100" @after-enter="clearBandEntryDelay">
                <section v-for="(item, index) in items" :key="item.id" :ref="element => setBandRef(item.id, element)"
                    :data-sample-id="item.id"
                    class="relative flex w-full items-start bg-[#17191A] bg-cover bg-center sm:items-center"
                    :style="bandStyle(item, index)" :aria-label="`${category}: ${sampleName(item)}`">
                    <div aria-hidden="true" class="pointer-events-none absolute inset-0 sm:hidden"
                        :style="gradientStyle(item, 'vertical')"></div>
                    <div aria-hidden="true" class="pointer-events-none absolute inset-0 hidden sm:block"
                        :style="gradientStyle(item, 'horizontal')"></div>
                    <div class="relative w-full px-5 pt-6 pb-10 sm:px-8 sm:py-12">
                        <div class="max-w-[44rem]" :class="palette(item).foreground">
                            <p class="text-base font-medium uppercase tracking-[0.18em] sm:text-lg">
                                {{ category }}
                            </p>
                            <h2
                                class="material-name mt-4 max-w-full text-[clamp(48px,8vw,104px)] font-normal uppercase leading-[0.89] tracking-[0.01em]">
                                {{ sampleName(item) }}
                            </h2>
                            <p v-if="item.detalle"
                                :ref="element => setDetailRef(item.id, element)"
                                class="mt-6 max-w-[44ch] text-base leading-relaxed sm:mt-7 sm:text-xl">
                                {{ displayedDetail(item) }}
                            </p>
                            <div v-if="item.combinaciones?.length"
                                class="mt-6 flex flex-wrap items-center gap-2 sm:mt-7">
                                <span class="mr-1 text-sm font-medium uppercase tracking-wider">
                                    Combina con
                                </span>
                                <span v-for="combination in item.combinaciones" :key="combination"
                                    class="rounded-full px-3 py-1.5 text-[15px] font-medium text-shadow-xs bg-cyan-800 text-white">
                                    {{ combination }}
                                </span>
                            </div>
                        </div>
                    </div>
                </section>
            </TransitionGroup>
            <div v-if="!loading && items.length" class="flex w-full justify-center bg-cyan-800 pt-6 pb-10">
                <button type="button"
                    class="inline-flex cursor-pointer items-center gap-1 text-white transition-colors cursor-pointer hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
                    @click="goBack">
                    <img src="/img/arrow-left.svg" alt="" class="h-4 w-4 invert">
                    <span>Volver</span>
                </button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import {
    computed,
    nextTick,
    onBeforeUnmount,
    onMounted,
    ref,
    watch,
    type ComponentPublicInstance,
    type CSSProperties,
} from 'vue';
import { useHomeNavigation, type HomeSection } from '@/composables/useHomeNavigation';
import type { MaterialSample } from '@/types/materialSample';

const props = defineProps<{
    items: MaterialSample[];
    category: string;
    loading: boolean;
    returnSection: HomeSection;
}>();

const { navigateToHomeSection } = useHomeNavigation();
const activeId = ref<number | null>(props.items[0]?.id ?? null);
const indexElement = ref<HTMLElement | null>(null);
const bandElements = new Map<number, Element>();
const detailElements = new Map<number, HTMLElement>();
const displayedDetails = ref(new Map<number, string>());
const headerHeight = ref(96);
const indexHeight = ref(72);
let observer: IntersectionObserver | null = null;
let resizeObserver: ResizeObserver | null = null;
let scrollFrame = 0;

const scrollOffset = computed(() => headerHeight.value + indexHeight.value);

function sampleName(item: MaterialSample) {
    const color = item.color.trim();
    const prefix = `${props.category.trim()} `;

    return color.toLocaleLowerCase().startsWith(prefix.toLocaleLowerCase())
        ? color.slice(prefix.length).trim()
        : color;
}

function palette(item: MaterialSample): { wash: string; foreground: string } {
    const name = sampleName(item)
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();

    if (/\b(negra|black|boreal|brasil|oscuro|grafito|antracita|orcollano|orcolano)\b/.test(name)) {
        return { wash: 'rgba(17, 20, 22, 0.76)', foreground: 'text-white' };
    }
    if (/\b(verde|green|ubatuba)\b/.test(name)) {
        return { wash: 'rgba(35, 66, 52, 0.85)', foreground: 'text-white' };
    }
    if (/\b(rojo|rosa|dragon|red|pink|sierra)\b/.test(name)) {
        return { wash: 'rgba(104, 55, 53, 0.75)', foreground: 'text-white' };
    }
    if (/\b(azul|blue)\b/.test(name)) {
        return { wash: 'rgba(42, 62, 79, 0.85)', foreground: 'text-white' };
    }
    if (/\bcerezo\b/.test(name)) {
        return { wash: 'rgba(139, 76, 55, 0.70)', foreground: 'text-white' };
    }
    if (/\b(roble)\b/.test(name)) {
        return { wash: 'rgba(174, 143, 107, 0.70)', foreground: 'text-[#0A0C0D]' };
    }
    if (/\b(cedro|madera|wood|nogal)\b/.test(name)) {
        return { wash: 'rgba(111, 79, 55, 0.70)', foreground: 'text-white' };
    }
    if (/\b(dorado|beige|crema|arena|marfil|paraiso)\b/.test(name)) {
        return { wash: 'rgba(207, 183, 145, 0.76)', foreground: 'text-[#0A0C0D]' };
    }
    if (/\b(perla)\b/.test(name)) {
        return { wash: 'rgba(194, 195, 195, 0.89)', foreground: 'text-[#0A0C0D]' };
    }
    if (/\b(san felipe)\b/.test(name)) {
        return { wash: 'rgba(84, 72, 61, 0.85)', foreground: 'text-white' };
    }
    if (/\b(gris mara)\b/.test(name)) {
    return { wash: 'rgba(67, 72, 71, 0.88)', foreground: 'text-white' };
}
    if (/\b(gris veteado)\b/.test(name)) {
        return { wash: 'rgba(202, 202, 202, 0.76)', foreground: 'text-[#0A0C0D]' };
    }
    if (/\b(wengue|wenge)\b/.test(name)) {
        return { wash: 'rgba(46, 29, 20, 0.76)', foreground: 'text-white' };
    }

    return { wash: 'rgba(235, 231, 228, 0.75)', foreground: 'text-[#0A0C0D]' };
}

function gradientStyle(item: MaterialSample, direction: 'vertical' | 'horizontal'): CSSProperties {
    const { wash } = palette(item);
    const backgroundImage = direction === 'vertical'
        ? `linear-gradient(180deg, ${wash} 0%, ${wash} 35%, transparent 70%)`
        : `linear-gradient(90deg, ${wash} 0%, ${wash} 35%, transparent 58%)`;

    return { backgroundImage };
}

function backgroundStyle(item: MaterialSample): CSSProperties {
    return item.path ? { backgroundImage: `url("${item.path}")` } : {};
}

function displayedDetail(item: MaterialSample) {
    return displayedDetails.value.get(item.id) ?? item.detalle ?? '';
}

function setDetailRef(id: number, element: Element | ComponentPublicInstance | null) {
    if (element instanceof HTMLElement) {
        detailElements.set(id, element);
    } else {
        detailElements.delete(id);
    }
}

function createDetailMeasurer(element: HTMLElement, text: string) {
    const measurer = element.cloneNode(false) as HTMLElement;
    const style = getComputedStyle(element);

    measurer.textContent = text;
    measurer.style.position = 'fixed';
    measurer.style.left = '-10000px';
    measurer.style.top = '0';
    measurer.style.width = `${element.clientWidth}px`;
    measurer.style.maxWidth = 'none';
    measurer.style.height = 'auto';
    measurer.style.maxHeight = 'none';
    measurer.style.overflow = 'visible';
    measurer.style.visibility = 'hidden';
    measurer.style.webkitLineClamp = 'unset';
    measurer.style.whiteSpace = style.whiteSpace;
    document.body.append(measurer);

    return measurer;
}

function countDetailLines(element: HTMLElement) {
    const textNode = element.firstChild;
    if (!textNode || textNode.nodeType !== Node.TEXT_NODE) return 0;

    const words = [...(textNode.textContent ?? '').matchAll(/\S+/g)];
    if (!words.length) return 0;

    const range = document.createRange();
    const lineTops = new Set<number>();
    for (const word of words) {
        const start = word.index;
        if (start === undefined) continue;

        range.setStart(textNode, start);
        range.setEnd(textNode, start + word[0].length);
        const top = range.getBoundingClientRect().top;
        lineTops.add(Math.round(top));
    }

    range.detach();
    return lineTops.size;
}

function truncateDetailToFiveLines(element: HTMLElement, source: string) {
    const measurer = createDetailMeasurer(element, source);
    const textNode = measurer.firstChild;
    if (!textNode || textNode.nodeType !== Node.TEXT_NODE) {
        measurer.remove();
        return source;
    }

    const words = [...source.matchAll(/\S+/g)];
    const style = getComputedStyle(measurer);
    const lineHeight = Number.parseFloat(style.lineHeight);
    const range = document.createRange();
    const wordLines: Array<{ word: RegExpMatchArray; line: number }> = [];
    let firstLineTop: number | undefined;

    for (const word of words) {
        const start = word.index;
        if (start === undefined) continue;

        range.setStart(textNode, start);
        range.setEnd(textNode, start + word[0].length);
        const top = range.getBoundingClientRect().top;
        firstLineTop ??= top;

        if (lineHeight > 0) {
            wordLines.push({ word, line: Math.round((top - firstLineTop) / lineHeight) });
        }
    }

    if (wordLines.length === words.length && wordLines.every(({ line }) => line < 5)) {
        range.detach();
        measurer.remove();
        return source;
    }

    const sentenceCandidates = new Map<number, string[]>();
    for (const ending of source.matchAll(/[.!?…]+(?=\s|$)/g)) {
        const endingStart = ending.index;
        if (endingStart === undefined || firstLineTop === undefined || lineHeight <= 0) continue;

        range.setStart(textNode, endingStart + ending[0].length - 1);
        range.setEnd(textNode, endingStart + ending[0].length);
        const line = Math.round((range.getBoundingClientRect().top - firstLineTop) / lineHeight);
        if (line < 0 || line >= 5) continue;

        const sentence = source.slice(0, endingStart + ending[0].length)
            .trimEnd()
            .replace(/[.!?…]+$/, '.');
        const candidates = sentenceCandidates.get(line) ?? [];
        candidates.push(sentence);
        sentenceCandidates.set(line, candidates);
    }

    range.detach();
    for (const line of [4, 3, 2]) {
        const candidates = sentenceCandidates.get(line) ?? [];
        for (let index = candidates.length - 1; index >= 0; index -= 1) {
            const candidate = candidates[index];
            if (!candidate) continue;

            measurer.textContent = candidate;
            if (countDetailLines(measurer) <= 5) {
                measurer.remove();
                return candidate;
            }
        }
    }

    let candidate = '';
    for (let index = wordLines.length - 1; index >= 0; index -= 1) {
        const entry = wordLines[index];
        if (!entry || entry.line > 2 || entry.line < 0) continue;

        const start = entry.word.index;
        if (start === undefined) continue;
        candidate = source.slice(0, start + entry.word[0].length)
            .trimEnd()
            .replace(/[.!?…]+$/, '') + '.';
        measurer.textContent = candidate;
        if (countDetailLines(measurer) <= 5) break;
        candidate = '';
    }

    measurer.remove();
    return candidate || source;
}

async function updateDisplayedDetails() {
    await nextTick();

    const isMobile = window.matchMedia('(max-width: 639px)').matches;
    const nextDetails = new Map<number, string>();

    for (const item of props.items) {
        const detail = item.detalle ?? '';
        const element = detailElements.get(item.id);
        nextDetails.set(
            item.id,
            isMobile && element ? truncateDetailToFiveLines(element, detail) : detail,
        );
    }

    displayedDetails.value = nextDetails;
}

function goBack() {
    const additionalOffset = props.returnSection === 'coloresMelamina' ? 8 : 0;
    void navigateToHomeSection(props.returnSection, additionalOffset);
}

function bandStyle(item: MaterialSample, index: number): CSSProperties {
    return {
        ...backgroundStyle(item),
        minHeight: `calc(100dvh - ${scrollOffset.value}px)`,
        scrollMarginTop: `${scrollOffset.value}px`,
        transitionDelay: `${Math.min(index, 4) * 35}ms`,
    };
}

function clearBandEntryDelay(element: Element) {
    if (element instanceof HTMLElement) element.style.transitionDelay = '';
}

function setBandRef(id: number, element: Element | ComponentPublicInstance | null) {
    if (element instanceof Element) {
        bandElements.set(id, element);
    } else {
        bandElements.delete(id);
    }
}

function observeBands() {
    observer?.disconnect();
    if (!observer) return;

    bandElements.forEach(element => observer?.observe(element));
}

async function updateBands() {
    await nextTick();
    observeBands();
    activeId.value = props.items[0]?.id ?? null;
}

function updateScrollOffset() {
    const header = document.getElementById('site-navbar');
    headerHeight.value = header?.getBoundingClientRect().height ?? 96;
    indexHeight.value = indexElement.value?.getBoundingClientRect().height ?? 72;
}

function scrollToSample(id: number) {
    const band = bandElements.get(id);
    if (!band) return;

    const top = band.getBoundingClientRect().top + window.scrollY - scrollOffset.value;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
        top,
        behavior: prefersReducedMotion ? 'instant' : 'smooth',
    });
}

watch(() => props.items, async () => {
    await updateBands();
    await updateDisplayedDetails();
}, { immediate: true });

function updateActiveBand() {
    const activeLine = Math.max(scrollOffset.value, window.innerHeight / 2);
    let activeElement: Element | undefined;
    let nearestDistance = Number.POSITIVE_INFINITY;

    bandElements.forEach(element => {
        const bounds = element.getBoundingClientRect();
        const distance = activeLine < bounds.top
            ? bounds.top - activeLine
            : activeLine > bounds.bottom
                ? activeLine - bounds.bottom
                : 0;

        if (distance < nearestDistance) {
            nearestDistance = distance;
            activeElement = element;
        }
    });

    const sampleId = activeElement?.getAttribute('data-sample-id');
    if (sampleId !== null && sampleId !== undefined) {
        const id = Number(sampleId);
        if (Number.isFinite(id)) activeId.value = id;
    }
}

function handleScroll() {
    if (scrollFrame) return;

    scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = 0;
        updateActiveBand();
    });
}

onMounted(() => {
    observer = new IntersectionObserver(
        entries => {
            if (entries.some(entry => entry.isIntersecting)) updateActiveBand();
        },
        { rootMargin: '-45% 0px -45% 0px' },
    );

    updateScrollOffset();
    window.addEventListener('resize', updateScrollOffset);
    window.addEventListener('resize', updateDisplayedDetails);
    window.addEventListener('scroll', handleScroll, { passive: true });
    observeBands();
    resizeObserver = new ResizeObserver(updateScrollOffset);
    const header = document.getElementById('site-navbar');
    if (header) resizeObserver.observe(header);
    if (indexElement.value) resizeObserver.observe(indexElement.value);
});

onBeforeUnmount(() => {
    observer?.disconnect();
    resizeObserver?.disconnect();
    window.removeEventListener('resize', updateScrollOffset);
    window.removeEventListener('resize', updateDisplayedDetails);
    window.removeEventListener('scroll', handleScroll);
    if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
});
</script>
