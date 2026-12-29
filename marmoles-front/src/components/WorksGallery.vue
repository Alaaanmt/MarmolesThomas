<template>
  <section
    :inert="selectedIndex !== null || isClosing"
    :class="selectedIndex !== null || isClosing ? 'pointer-events-none' : ''"
    class="px-6 pb-20 pt-24 md:px-12 lg:px-20"
  >
    <div
      ref="galleryGrid"
      class="grid grid-cols-2 items-start gap-x-4 gap-y-6 md:grid-cols-3 md:gap-x-5 md:gap-y-8 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10"
    >
      <template v-if="loading">
        <div v-for="index in 8" :key="`loading-${index}`" class="w-full" :class="tileOffsetClass(index)">
          <div class="skeleton aspect-[4/3] w-full rounded-md"></div>
        </div>
      </template>

      <button
        v-for="(item, index) in loading ? [] : items"
        :key="item.id"
        :ref="element => setTileRef(element, index)"
        type="button"
        class="group w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-700"
        :class="[tileOffsetClass(index), originIndex === index ? 'pointer-events-none opacity-0' : '']"
        :tabindex="originIndex === index ? -1 : 0"
        :aria-label="`Ampliar trabajo: ${item.titulo}`"
        @click="openGallery(index)"
      >
        <span
          data-gallery-image-frame
          class="relative block w-full overflow-hidden rounded-md bg-gray-200 dark:bg-neutral-700"
          :class="tileAspectClass(index)"
        >
          <span v-if="!loadedImageIds.has(item.id)" class="skeleton absolute inset-0" aria-hidden="true"></span>
          <img
            :src="item.path ?? '/img/logo.png'"
            :alt="item.titulo"
            class="gallery-tile-img absolute inset-0 h-full w-full object-cover"
            :class="loadedImageIds.has(item.id) ? 'opacity-100' : 'opacity-0'"
            loading="lazy"
            decoding="async"
            @load="revealImage(item.id, $event)"
          >
        </span>
      </button>
    </div>
  </section>

  <Teleport to="body">
    <div
      v-if="selectedIndex !== null && selectedItem"
      ref="dialogElement"
      role="dialog"
      aria-modal="true"
      aria-labelledby="works-gallery-title"
      tabindex="-1"
      class="fixed inset-0 z-[100] overflow-hidden overscroll-none outline-none"
      @keydown="handleDialogKeydown"
    >
      <!-- Backdrop -->
      <div
        ref="backdropElement"
        class="absolute inset-0 z-0 bg-neutral-950/80 transition-opacity duration-300 motion-reduce:transition-none"
        :class="backdropVisible ? 'opacity-100' : 'opacity-0'"
        aria-hidden="true"
        @click="closeGallery"
      ></div>

      <!-- Título: entra desde la izquierda hacia el centro (estilo AOS fade-right) -->
      <div
        class="pointer-events-none fixed inset-x-0 top-5 z-40 flex justify-center px-16 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none"
        :class="detailsVisible ? 'translate-x-0 opacity-100' : '-translate-x-24 opacity-0'"
        :style="titlePositionStyle"
      >
        <h2
          id="works-gallery-title"
          class="rounded-full bg-cyan-800/90 px-5 py-2 text-center text-base font-semibold tracking-wide text-white shadow-lg backdrop-blur-sm dark:bg-cyan-700/90 sm:text-lg"
        >
          {{ selectedItem.titulo }}
        </h2>
      </div>

      <!-- Imagen ampliada (deslizable con dedo o mouse) -->
      <img
        ref="expandedImage"
        :src="selectedItem.path ?? '/img/logo.png'"
        :alt="selectedItem.titulo"
        draggable="false"
        class="fixed z-20 select-none rounded-md object-cover shadow-2xl touch-none"
        :class="[
          isDragging ? 'cursor-grabbing' : 'cursor-grab',
          isDragging ? '' : 'transition-transform duration-200 ease-out',
        ]"
        :style="overlayImageStyle"
        @pointerdown="handleImagePointerDown"
        @pointermove="handleImagePointerMove"
        @pointerup="handleImagePointerUp"
        @pointercancel="handleImagePointerUp"
      >

      <!-- Tira de miniaturas: entra desde la derecha hacia el centro (estilo AOS fade-left) -->
      <div
        ref="thumbnailsBar"
        class="fixed inset-x-0 bottom-5 z-30 flex justify-center px-4 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none"
        :class="detailsVisible ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-24 opacity-0'"
        :style="thumbnailsPositionStyle"
      >
        <div
          class="no-scrollbar flex max-w-full touch-pan-x gap-2.5 overflow-x-auto rounded-xl bg-neutral-900/75 p-2 shadow-xl backdrop-blur-sm"
          aria-label="Otros trabajos"
        >
          <button
            v-for="(item, index) in items"
            :key="item.id"
            type="button"
            class="h-14 w-14 shrink-0 overflow-hidden rounded-md bg-neutral-700 transition-[opacity,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:h-16 sm:w-16"
            :class="selectedIndex === index ? 'scale-105 opacity-100 ring-2 ring-cyan-400' : 'opacity-65 hover:opacity-100'"
            :aria-label="`Ver trabajo: ${item.titulo}`"
            :aria-current="selectedIndex === index ? 'true' : undefined"
            @click="switchWork(index)"
          >
            <img
              :src="item.path ?? '/img/logo.png'"
              alt=""
              loading="lazy"
              decoding="async"
              class="h-full w-full object-cover"
            >
          </button>
        </div>
      </div>

      <!-- Botón cerrar (X circular arriba a la derecha) -->
      <button
        ref="closeButton"
        type="button"
        aria-label="Cerrar galería"
        class="fixed right-4 top-4 z-50 grid h-10 w-10 place-items-center rounded-full bg-white text-neutral-900 shadow-lg transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
        @click="closeGallery"
      >
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      </button>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import type { CSSProperties } from 'vue';

interface WorkImage {
  id: number;
  titulo: string;
  path: string | null;
}

interface ImageRect {
  left: number;
  top: number;
  width: number;
  height: number;
  rotation: number;
}

const props = defineProps<{
  items: WorkImage[];
  loading: boolean;
}>();

const galleryGrid = ref<HTMLElement | null>(null);
const dialogElement = ref<HTMLElement | null>(null);
const backdropElement = ref<HTMLElement | null>(null);
const expandedImage = ref<HTMLImageElement | null>(null);
const thumbnailsBar = ref<HTMLElement | null>(null);
const closeButton = ref<HTMLButtonElement | null>(null);
const tileButtons = ref<(HTMLButtonElement | null)[]>([]);
const loadedImageIds = ref(new Set<number>());
const selectedIndex = ref<number | null>(null);
const originIndex = ref<number | null>(null);
const overlayRect = ref<ImageRect | null>(null);
const targetRect = ref<ImageRect | null>(null);
const isCompactViewport = ref(false);
const backdropVisible = ref(false);
const detailsVisible = ref(false);
const isClosing = ref(false);
const prefersReducedMotion = ref(false);

// Estado del swipe / drag en la imagen ampliada
const isDragging = ref(false);
const dragOffsetX = ref(0);
let activePointerId: number | null = null;
let dragStartX = 0;

const selectedItem = computed(() => {
  if (selectedIndex.value === null) return null;
  return props.items[selectedIndex.value] ?? null;
});

const overlayImageStyle = computed<CSSProperties>(() => {
  const rect = overlayRect.value;
  if (!rect) return {};
  return {
    left: `${rect.left}px`,
    top: `${rect.top}px`,
    width: `${rect.width}px`,
    height: `${rect.height}px`,
    transform: `translate3d(${dragOffsetX.value}px, 0, 0) rotate(${rect.rotation}deg)`,
  };
});

const titlePositionStyle = computed<CSSProperties>(() => {
  if (!isCompactViewport.value || !targetRect.value) return {};
  return {
    top: 'auto',
    bottom: `${Math.max(16, window.innerHeight - targetRect.value.top + 24)}px`,
  };
});

const thumbnailsPositionStyle = computed<CSSProperties>(() => {
  if (!isCompactViewport.value || !targetRect.value) return {};
  return {
    bottom: 'auto',
    top: `${targetRect.value.top + targetRect.value.height + 24}px`,
  };
});

let operationToken = 0;
let previousBodyOverflow = '';
let previousHtmlOverflow = '';
let scrollIsLocked = false;
let detailsTimer: number | undefined;
let entranceObserver: IntersectionObserver | undefined;
const animations = new Map<Element, Animation>();

function clearDetailsTimer() {
  if (detailsTimer !== undefined) {
    window.clearTimeout(detailsTimer);
    detailsTimer = undefined;
  }
}

function resetDragState() {
  isDragging.value = false;
  dragOffsetX.value = 0;
  activePointerId = null;
}

function handleImagePointerDown(event: PointerEvent) {
  if (selectedIndex.value === null || isClosing.value || props.items.length < 2) return;
  if (event.pointerType === 'mouse' && event.button !== 0) return;

  activePointerId = event.pointerId;
  dragStartX = event.clientX;
  dragOffsetX.value = 0;
  isDragging.value = true;

  if (event.currentTarget instanceof HTMLElement) {
    event.currentTarget.setPointerCapture(event.pointerId);
  }
}

function handleImagePointerMove(event: PointerEvent) {
  if (!isDragging.value || event.pointerId !== activePointerId) return;
  dragOffsetX.value = event.clientX - dragStartX;
}

function handleImagePointerUp(event: PointerEvent) {
  if (!isDragging.value || event.pointerId !== activePointerId) return;

  const deltaX = dragOffsetX.value;
  const threshold = Math.min(60, window.innerWidth * 0.15);

  if (event.currentTarget instanceof HTMLElement && event.currentTarget.hasPointerCapture(event.pointerId)) {
    event.currentTarget.releasePointerCapture(event.pointerId);
  }

  resetDragState();

  if (selectedIndex.value === null || props.items.length < 2) return;

  if (deltaX <= -threshold) {
    const nextIndex = (selectedIndex.value + 1) % props.items.length;
    void switchWork(nextIndex);
  } else if (deltaX >= threshold) {
    const prevIndex = (selectedIndex.value - 1 + props.items.length) % props.items.length;
    void switchWork(prevIndex);
  }
}

function preventBackgroundScroll(event: Event) {
  if (
    event.target instanceof Node &&
    thumbnailsBar.value?.contains(event.target)
  ) {
    return;
  }
  event.preventDefault();
}

function lockPageScroll() {
  if (scrollIsLocked) return;
  previousBodyOverflow = document.body.style.overflow;
  previousHtmlOverflow = document.documentElement.style.overflow;
  document.body.style.overflow = 'hidden';
  document.documentElement.style.overflow = 'hidden';
  document.body.classList.add('gallery-open');
  window.addEventListener('wheel', preventBackgroundScroll, { passive: false });
  window.addEventListener('touchmove', preventBackgroundScroll, { passive: false });
  scrollIsLocked = true;
}

function unlockPageScroll() {
  if (!scrollIsLocked) return;
  document.body.style.overflow = previousBodyOverflow;
  document.documentElement.style.overflow = previousHtmlOverflow;
  document.body.classList.remove('gallery-open');
  window.removeEventListener('wheel', preventBackgroundScroll);
  window.removeEventListener('touchmove', preventBackgroundScroll);
  scrollIsLocked = false;
}

function tileOffsetClass(index: number) {
  const offsets = [
    'lg:translate-y-0',
    'lg:translate-y-5',
    'lg:-translate-y-2',
    'lg:translate-y-4',
    'lg:-translate-y-2',
    'lg:translate-y-5',
    'lg:translate-y-1',
    'lg:-translate-y-3',
  ];
  return offsets[index % offsets.length];
}

function tileAspectClass(index: number) {
  const aspects = [
    'aspect-[4/3]',
    'aspect-[5/4]',
    'aspect-[4/3]',
    'aspect-[5/4]',
  ];
  return aspects[index % aspects.length];
}

function setTileRef(element: unknown, index: number) {
  tileButtons.value[index] = element instanceof HTMLButtonElement ? element : null;
}

function measureTile(index: number): ImageRect | null {
  const frame = tileButtons.value[index]?.querySelector<HTMLElement>('[data-gallery-image-frame]');
  if (!frame) return null;
  const rect = frame.getBoundingClientRect();
  return {
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
    rotation: 0,
  };
}

function rectFromElement(element: HTMLElement): ImageRect {
  const rect = element.getBoundingClientRect();
  return {
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
    rotation: 0,
  };
}

function fittedRect(image: HTMLImageElement): ImageRect {
  const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
  const viewportHeight = window.innerHeight;
  const maxWidth = Math.max(160, Math.min(viewportWidth - 32, 1100));
  const maxHeight = Math.max(160, viewportHeight - 188);
  const aspectRatio = image.naturalWidth > 0 && image.naturalHeight > 0
    ? image.naturalWidth / image.naturalHeight
    : 4 / 3;

  let width = maxWidth;
  let height = width / aspectRatio;

  if (height > maxHeight) {
    height = maxHeight;
    width = height * aspectRatio;
  }

  return {
    left: (viewportWidth - width) / 2,
    top: Math.max(72, (viewportHeight - height - 24) / 2),
    width,
    height,
    rotation: 0,
  };
}

function cancelMotion(element: Element) {
  const animation = animations.get(element);
  if (!animation) return;
  animations.delete(element);
  animation.cancel();
}

function startMotion(element: Element, keyframes: Keyframe[], options: KeyframeAnimationOptions) {
  cancelMotion(element);
  if (prefersReducedMotion.value || typeof element.animate !== 'function') return null;
  const animation = element.animate(keyframes, options);
  animations.set(element, animation);
  void animation.finished.catch(() => undefined);
  return animation;
}

function finishMotion(element: Element, animation: Animation) {
  if (animations.get(element) !== animation) return;
  animations.delete(element);
  animation.cancel();
}

function tileTransform(button: HTMLButtonElement, x: number, y: number, duration: number) {
  const currentTransform = getComputedStyle(button).transform;
  return startMotion(
    button,
    [
      { transform: currentTransform === 'none' ? 'translate(0px, 0px)' : currentTransform },
      { transform: `translate(${x}px, ${y}px)` },
    ],
    {
      duration,
      easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
      fill: 'forwards',
    },
  );
}

function moveTilesFrom(index: number, origin: ImageRect) {
  tileButtons.value.forEach((button, tileIndex) => {
    if (!button || tileIndex === index) return;

    const rect = measureTile(tileIndex);
    if (!rect) return;
    const deltaX = rect.left + rect.width / 2 - (origin.left + origin.width / 2);
    const deltaY = rect.top + rect.height / 2 - (origin.top + origin.height / 2);
    const distance = Math.hypot(deltaX, deltaY) || 1;
    tileTransform(button, (deltaX / distance) * 44, (deltaY / distance) * 44, 420);
  });
}

function moveTilesHome(excludedIndex: number | null) {
  const motions: { element: HTMLButtonElement; animation: Animation }[] = [];
  tileButtons.value.forEach((button, index) => {
    if (!button || index === excludedIndex) return;
    const animation = tileTransform(button, 0, 0, 420);
    if (animation) motions.push({ element: button, animation });
  });
  return motions;
}

function animateTileEntrance(button: HTMLButtonElement, index: number) {
  const animation = startMotion(
    button,
    [
      { opacity: 0, transform: 'translateY(18px)' },
      { opacity: 1, transform: 'translateY(0px)' },
    ],
    {
      duration: 420,
      delay: (index % 8) * 50,
      easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
      fill: 'both',
    },
  );
  if (!animation) return;
  void animation.finished.then(
    () => finishMotion(button, animation),
    () => undefined,
  );
}

async function animateTilesOnView() {
  await nextTick();
  entranceObserver?.disconnect();
  entranceObserver = undefined;
  if (prefersReducedMotion.value) return;

  const tiles = tileButtons.value
    .map((button, index) => ({ button, index }))
    .filter((entry): entry is { button: HTMLButtonElement; index: number } => entry.button !== null);

  if (!('IntersectionObserver' in window)) {
    tiles.forEach(({ button, index }) => animateTileEntrance(button, index));
    return;
  }

  entranceObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || !(entry.target instanceof HTMLButtonElement)) return;
      const index = tileButtons.value.indexOf(entry.target);
      entranceObserver?.unobserve(entry.target);
      animateTileEntrance(entry.target, Math.max(0, index));
    });
  }, { rootMargin: '80px 0px' });

  tiles.forEach(({ button }) => entranceObserver?.observe(button));
}

async function revealImage(itemId: number, event: Event) {
  const image = event.currentTarget;
  if (!(image instanceof HTMLImageElement)) return;
  try {
    await image.decode();
    loadedImageIds.value = new Set(loadedImageIds.value).add(itemId);
  } catch (error) {
    console.error(`Error decoding work image ${itemId}:`, error);
  }
}

async function openGallery(index: number) {
  if (selectedIndex.value !== null || isClosing.value || !props.items[index]) return;

  clearDetailsTimer();
  resetDragState();
  const token = ++operationToken;
  const sourceImage = tileButtons.value[index]?.querySelector('img');
  if (sourceImage) {
    try {
      await sourceImage.decode();
    } catch (error) {
      console.error(`Error decoding work image ${props.items[index].id}:`, error);
    }
  }
  if (token !== operationToken) return;

  const sourceRect = measureTile(index);
  if (!sourceRect) return;

  lockPageScroll();
  selectedIndex.value = index;
  originIndex.value = index;
  overlayRect.value = sourceRect;
  backdropVisible.value = false;
  detailsVisible.value = false;

  await nextTick();
  closeButton.value?.focus({ preventScroll: true });

  const image = expandedImage.value;
  if (!image) {
    await closeGallery();
    return;
  }
  try {
    await image.decode();
  } catch (error) {
    console.error(`Error decoding expanded work image ${props.items[index].id}:`, error);
  }
  if (token !== operationToken) return;

  const destination = fittedRect(image);
  isCompactViewport.value = window.innerWidth < 1024;
  targetRect.value = destination;
  backdropVisible.value = true;
  moveTilesFrom(index, sourceRect);

  if (prefersReducedMotion.value) {
    overlayRect.value = destination;
    detailsVisible.value = true;
    return;
  }

  // Dispara la entrada lateral (izquierda/derecha) a los 150ms
  detailsTimer = window.setTimeout(() => {
    if (token === operationToken && !isClosing.value) {
      detailsVisible.value = true;
    }
  }, 150);

  const animation = startMotion(
    image,
    [
      {
        left: `${sourceRect.left}px`,
        top: `${sourceRect.top}px`,
        width: `${sourceRect.width}px`,
        height: `${sourceRect.height}px`,
        transform: `rotate(${sourceRect.rotation}deg)`,
      },
      {
        left: `${destination.left}px`,
        top: `${destination.top}px`,
        width: `${destination.width}px`,
        height: `${destination.height}px`,
        transform: `rotate(${destination.rotation}deg)`,
      },
    ],
    {
      duration: 950,
      easing: 'cubic-bezier(.19,1,.22,1)',
      fill: 'forwards',
    },
  );
  if (!animation) {
    overlayRect.value = destination;
    detailsVisible.value = true;
    return;
  }

  const completed = await animation.finished.then(() => true, () => false);
  if (!completed || token !== operationToken) return;
  overlayRect.value = destination;
  await nextTick();
  finishMotion(image, animation);
  detailsVisible.value = true;
}

async function switchWork(index: number) {
  if (selectedIndex.value === null || isClosing.value || index === selectedIndex.value || !props.items[index]) return;

  resetDragState();
  const token = ++operationToken;
  const item = props.items[index];
  const preloadedImage = new Image();
  preloadedImage.src = item.path ?? '/img/logo.png';
  try {
    await preloadedImage.decode();
  } catch (error) {
    console.error(`Error decoding work image ${item.id}:`, error);
  }
  if (token !== operationToken) return;

  const sourceButton = tileButtons.value[index];
  if (sourceButton) {
    cancelMotion(sourceButton);
    sourceButton.style.removeProperty('transform');
  }

  originIndex.value = index;
  selectedIndex.value = index;
  await nextTick();

  const image = expandedImage.value;
  if (!image) return;
  try {
    await image.decode();
  } catch (error) {
    console.error(`Error decoding expanded work image ${item.id}:`, error);
  }
  if (token !== operationToken) return;

  const destination = fittedRect(image);
  isCompactViewport.value = window.innerWidth < 1024;
  targetRect.value = destination;
  overlayRect.value = destination;

  const originRect = measureTile(index);
  if (originRect) {
    moveTilesFrom(index, originRect);
  }

  if (prefersReducedMotion.value) return;

  const animation = startMotion(
    image,
    [{ opacity: 0.65 }, { opacity: 1 }],
    { duration: 220, easing: 'ease-out', fill: 'forwards' },
  );
  if (!animation) return;
  const completed = await animation.finished.then(() => true, () => false);
  if (completed && token === operationToken) finishMotion(image, animation);
}

async function closeGallery() {
  if (selectedIndex.value === null || isClosing.value) return;
  clearDetailsTimer();
  resetDragState();
  isClosing.value = true;

  const token = ++operationToken;
  const image = expandedImage.value;
  const returnIndex = originIndex.value;
  const returnButton = returnIndex === null ? null : tileButtons.value[returnIndex];

  if (returnButton) {
    cancelMotion(returnButton);
    returnButton.style.removeProperty('transform');
  }

  const returnRect = returnIndex === null ? null : measureTile(returnIndex);
  backdropVisible.value = false;
  detailsVisible.value = false;
  const tileMotions = moveTilesHome(returnIndex);

  if (!image || !returnRect || prefersReducedMotion.value) {
    if (returnRect) overlayRect.value = returnRect;
    await finishClose(token, returnButton, tileMotions);
    return;
  }

  const currentRect = rectFromElement(image);
  cancelMotion(image);
  overlayRect.value = currentRect;
  await nextTick();
  if (token !== operationToken) return;

  const animation = startMotion(
    image,
    [
      {
        left: `${currentRect.left}px`,
        top: `${currentRect.top}px`,
        width: `${currentRect.width}px`,
        height: `${currentRect.height}px`,
        transform: `rotate(${currentRect.rotation}deg)`,
      },
      {
        left: `${returnRect.left}px`,
        top: `${returnRect.top}px`,
        width: `${returnRect.width}px`,
        height: `${returnRect.height}px`,
        transform: `rotate(${returnRect.rotation}deg)`,
      },
    ],
    {
      duration: 850,
      easing: 'cubic-bezier(.19,1,.22,1)',
      fill: 'forwards',
    },
  );
  if (!animation) {
    overlayRect.value = returnRect;
    await finishClose(token, returnButton, tileMotions);
    return;
  }

  const completed = await animation.finished.then(() => true, () => false);
  if (!completed || token !== operationToken) return;
  overlayRect.value = returnRect;
  await nextTick();
  finishMotion(image, animation);
  await finishClose(token, returnButton, tileMotions);
}

async function finishClose(
  token: number,
  returnButton: HTMLButtonElement | null | undefined,
  tileMotions: { element: HTMLButtonElement; animation: Animation }[],
) {
  if (token !== operationToken) return;
  await Promise.all(tileMotions.map(({ animation }) => animation.finished.then(() => undefined, () => undefined)));
  if (token !== operationToken) return;
  tileMotions.forEach(({ element, animation }) => finishMotion(element, animation));
  selectedIndex.value = null;
  originIndex.value = null;
  overlayRect.value = null;
  targetRect.value = null;
  backdropVisible.value = false;
  detailsVisible.value = false;
  isClosing.value = false;
  unlockPageScroll();
  await nextTick();
  returnButton?.focus({ preventScroll: true });
}

function handleDialogKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.preventDefault();
    void closeGallery();
    return;
  }

  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    if (selectedIndex.value === null || props.items.length < 2) return;
    event.preventDefault();
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (selectedIndex.value + direction + props.items.length) % props.items.length;
    void switchWork(nextIndex);
    return;
  }

  if (event.key !== 'Tab' || !dialogElement.value) return;
  const focusable = Array.from(dialogElement.value.querySelectorAll<HTMLButtonElement>('button:not([disabled])'));
  if (focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (!first || !last) return;
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function cancelAllMotions() {
  animations.forEach(animation => animation.cancel());
  animations.clear();
}

onMounted(() => {
  prefersReducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!props.loading) void animateTilesOnView();
});

watch(() => props.loading, loading => {
  if (!loading) void animateTilesOnView();
});

onBeforeUnmount(() => {
  operationToken += 1;
  clearDetailsTimer();
  resetDragState();
  entranceObserver?.disconnect();
  cancelAllMotions();
  unlockPageScroll();
});
</script>

<style scoped>
.gallery-tile-img {
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease-out;
  will-change: transform, opacity;
}

.group:hover .gallery-tile-img,
.group:focus-visible .gallery-tile-img {
  transform: scale(1.06);
}

.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.no-scrollbar::-webkit-scrollbar {
  display: none;
}
</style>