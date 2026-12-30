import { nextTick } from 'vue';
import { useRoute, useRouter } from 'vue-router';

export type HomeSection = 'quienesSomos' | 'nuestrosTrabajos' | 'colores' | 'coloresMelamina' | 'contacto';

export function useHomeNavigation() {
    const route = useRoute();
    const router = useRouter();

    async function navigateToHomeSection(section: HomeSection, additionalOffset = 0) {
        const hash = `#${section}`;
        let homeRouteEntered: Promise<void> | undefined;
        let cancelHomeRouteWait = () => {};

        if (route.path !== '/' || route.hash !== hash) {
            if (route.path !== '/') {
                homeRouteEntered = new Promise<void>(resolve => {
                    const onHomeRouteEntered = () => resolve();
                    window.addEventListener('home-route-entered', onHomeRouteEntered, { once: true });
                    cancelHomeRouteWait = () => window.removeEventListener('home-route-entered', onHomeRouteEntered);
                });
            }

            const failure = await router.push({ path: '/', hash });
            if (failure || route.path !== '/') {
                cancelHomeRouteWait();
                return;
            }
        }

        if (homeRouteEntered) await homeRouteEntered;
        await nextTick();
        await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));

        const anchor = document.getElementById(section);
        if (!anchor) {
            throw new Error(`No se encontró la sección de inicio "${section}"`);
        }

        const headerHeight = document.getElementById('site-navbar')?.getBoundingClientRect().height ?? 96;
        const top = anchor.getBoundingClientRect().top + window.scrollY - headerHeight - additionalOffset;
        window.scrollTo({ top, behavior: 'smooth' });
    }

    return { navigateToHomeSection };
}
