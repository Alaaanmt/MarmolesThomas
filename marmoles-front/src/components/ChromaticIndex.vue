<template>
    <div class="bg-[#0A0C0D] text-white">
        <div :style="{ paddingTop: `${headerHeight}px` }">
            <nav
                ref="indexElement"
                aria-label="Índice cromático"
                class="sticky top-24 z-20 h-[72px] border-b border-white/[0.06] bg-[rgba(10,12,13,0.82)] px-3 py-[9px] backdrop-blur-md"
                :style="{ top: `${headerHeight}px`, height: `${indexHeight}px` }"
            >
                <div class="mx-auto flex h-full max-w-[1180px] items-center gap-1">
                    <span
                        v-if="loading"
                        v-for="placeholder in 8"
                        :key="`index-skeleton-${placeholder}`"
                        aria-hidden="true"
                        class="h-11 min-w-0 flex-1 animate-pulse rounded-[7px] bg-white/15 motion-reduce:animate-none"
                    ></span>
                    <button
                        v-else
                        v-for="item in items"
                        :key="item.id"
                        type="button"
                        class="relative h-11 min-w-0 flex-1 overflow-hidden rounded-[7px] bg-cover bg-center text-left opacity-50 transition-[flex-grow,height,opacity] duration-200 hover:opacity-[0.85] active:scale-[0.97] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5BC1D3] motion-reduce:transition-none"
                        :class="activeId === item.id ? 'h-[54px] flex-[2.8] opacity-100' : ''"
                        :style="backgroundStyle(item)"
                        :aria-label="`Ir a ${sampleName(item)}`"
                        :aria-current="activeId === item.id ? 'true' : undefined"
                        @click="scrollToSample(item.id)"
                    >
                        <span
                            v-if="activeId === item.id"
                            class="absolute inset-x-0 bottom-0 hidden truncate px-2 pb-1 text-[11px] font-semibold text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.85)] sm:block"
                        >
                            {{ sampleName(item) }}
                        </span>
                    </button>
                </div>
            </nav>

            <section
                v-if="loading"
                class="flex w-full items-center bg-[#17191A]"
                :style="{ minHeight: `calc(100svh - ${scrollOffset}px)` }"
                role="status"
                aria-label="Cargando muestras"
            >
                <div
                    class="mx-auto w-full max-w-[1180px] space-y-6 px-5 py-10 sm:px-6"
                >
                    <div class="h-5 w-28 animate-pulse bg-white/20 motion-reduce:animate-none"></div>
                    <div class="h-14 w-3/4 max-w-2xl animate-pulse bg-white/20 motion-reduce:animate-none sm:h-24"></div>
                    <div class="h-4 w-full max-w-[44ch] animate-pulse bg-white/15 motion-reduce:animate-none"></div>
                    <div class="h-4 w-5/6 max-w-[38ch] animate-pulse bg-white/15 motion-reduce:animate-none"></div>
                    <div class="h-4 w-2/3 max-w-[32ch] animate-pulse bg-white/15 motion-reduce:animate-none"></div>
                </div>
            </section>

            <p v-else-if="!items.length" class="px-5 py-12 text-center text-lg text-white/85" role="status">
                No hay muestras disponibles.
            </p>

            <TransitionGroup
                v-else
                tag="div"
                class="contents"
                enter-active-class="transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
                enter-from-class="-translate-y-3 opacity-0"
                enter-to-class="translate-y-0 opacity-100"
            >
                <section
                    v-for="item in items"
                    :key="item.id"
                    :ref="element => setBandRef(item.id, element)"
                    :data-sample-id="item.id"
                    class="flex w-full items-center bg-[#17191A] bg-cover bg-center"
                    :style="bandStyle(item)"
                    :aria-label="`${category}: ${sampleName(item)}`"
                >
                    <div
                        class="mx-auto w-full max-w-[1180px] px-5 py-10 sm:px-6"
                        :style="textStyle(item)"
                    >
                        <p class="text-base font-medium uppercase tracking-[0.18em] opacity-90 sm:text-lg">
                            {{ category }}
                        </p>
                        <h2 class="mt-4 max-w-full break-words text-[clamp(48px,10vw,107px)] font-bold uppercase leading-[0.9] tracking-tight">
                            {{ sampleName(item) }}
                        </h2>
                        <p
                            v-if="item.detalle"
                            class="mt-6 max-w-[44ch] text-lg leading-relaxed opacity-100 sm:mt-7 sm:text-xl"
                        >
                            {{ item.detalle }}
                        </p>
                        <div
                            v-if="item.combinaciones?.length"
                            class="mt-6 flex flex-wrap items-center gap-2 sm:mt-7"
                        >
                            <span class="mr-1 text-sm font-medium uppercase tracking-wider opacity-85">
                                Combina con
                            </span>
                            <span
                                v-for="combination in item.combinaciones"
                                :key="combination"
                                class="rounded-full  px-3 py-1.5 text-[15px] font-medium text-shadow-xs bg-cyan-800 text-white"
                               
                            >
                                {{ combination }}
                            </span>
                        </div>
                    </div>
                </section>
            </TransitionGroup>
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
import type { MaterialSample } from '@/types/materialSample';

const props = defineProps<{
    items: MaterialSample[];
    category: string;
    loading: boolean;
}>();

const activeId = ref<number | null>(props.items[0]?.id ?? null);
const indexElement = ref<HTMLElement | null>(null);
const bandElements = new Map<number, Element>();
const headerHeight = ref(96);
const indexHeight = ref(72);
const textTones = ref(new Map<number, 'dark' | 'light'>());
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

function textTone(item: MaterialSample) {
    return textTones.value.get(item.id) ?? 'light';
}

function backgroundStyle(item: MaterialSample): CSSProperties {
    return item.path ? { backgroundImage: `url("${item.path}")` } : {};
}

function textStyle(item: MaterialSample): CSSProperties {
    const isDark = textTone(item) === 'dark';

    return {
        color: isDark ? '#0A0C0D' : '#FFFFFF',
        textShadow: isDark
            ? '0 1px 3px rgba(255,255,255,0.72), 0 0 7px rgba(255,255,255,0.28)'
            : '0 1px 3px rgba(0,0,0,0.8), 0 0 7px rgba(0,0,0,0.35)',
    };
}

function bandStyle(item: MaterialSample): CSSProperties {
    return {
        ...backgroundStyle(item),
        minHeight: `calc(100svh - ${scrollOffset.value}px)`,
        scrollMarginTop: `${scrollOffset.value}px`,
    };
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

async function updateTextTones() {
    const results = await Promise.all(props.items.map(async item => {
        if (!item.path) return [item.id, 'light'] as const;

        const image = new Image();
        image.crossOrigin = 'anonymous';
        image.src = item.path;

        try {
            await image.decode();
            const canvas = document.createElement('canvas');
            canvas.width = 16;
            canvas.height = 16;
            const context = canvas.getContext('2d');
            if (!context) throw new Error('Canvas 2D context is unavailable');

            context.drawImage(image, 0, 0, canvas.width, canvas.height);
            const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
            let luminance = 0;

            for (let index = 0; index < pixels.length; index += 4) {
                const red = pixels[index] ?? 0;
                const green = pixels[index + 1] ?? 0;
                const blue = pixels[index + 2] ?? 0;
                luminance += (
                    red * 0.2126
                    + green * 0.7152
                    + blue * 0.0722
                ) / 255;
            }

            return [item.id, luminance / (pixels.length / 4) > 0.52 ? 'dark' : 'light'] as const;
        } catch (error) {
            console.error(`Error determining text contrast for sample ${item.id}:`, error);
            return [item.id, 'light'] as const;
        }
    }));

    textTones.value = new Map(results);
}

watch(() => props.items, async () => {
    await updateBands();
    await updateTextTones();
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
    window.removeEventListener('scroll', handleScroll);
    if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
});
</script>
