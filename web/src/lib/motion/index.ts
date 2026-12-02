import { browser } from '$app/env';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import Lenis from 'lenis';

if (browser) gsap.registerPlugin(ScrollTrigger, Flip);

export { gsap, ScrollTrigger, Flip };

/** Shared easing tokens. */
export const EASE = {
	out: 'expo.out',
	inOut: 'power3.inOut',
	soft: 'power2.out',
	css: 'cubic-bezier(0.16, 1, 0.3, 1)'
};

export function reducedMotion(): boolean {
	return browser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function finePointer(): boolean {
	return browser && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

let lenis: Lenis | null = null;

/** Smooth scrolling (Lenis) driven by GSAP's ticker so ScrollTrigger stays in sync. */
export function startSmoothScroll(): () => void {
	if (!browser || reducedMotion()) return () => {};
	lenis = new Lenis({ lerp: 0.11, smoothWheel: true, wheelMultiplier: 0.95, touchMultiplier: 1.4 });
	lenis.on('scroll', ScrollTrigger.update);
	const tick = (time: number) => lenis?.raf(time * 1000);
	gsap.ticker.add(tick);
	gsap.ticker.lagSmoothing(0);
	return () => {
		gsap.ticker.remove(tick);
		lenis?.destroy();
		lenis = null;
	};
}

export function scrollToTop(immediate = false) {
	if (lenis) lenis.scrollTo(0, { immediate, force: true });
	else window.scrollTo({ top: 0, behavior: immediate ? 'instant' : 'smooth' });
}

export function scrollToTarget(target: string | HTMLElement, offset = -80) {
	if (lenis) lenis.scrollTo(target, { offset, duration: 1.4 });
	else {
		const el = typeof target === 'string' ? document.querySelector(target) : target;
		el?.scrollIntoView({ behavior: reducedMotion() ? 'instant' : 'smooth' });
	}
}

export function lockScroll(locked: boolean) {
	if (lenis) {
		if (locked) lenis.stop();
		else lenis.start();
	}
	document.documentElement.classList.toggle('scroll-locked', locked);
}

export function resetScroll() {
	lenis?.resize();
	ScrollTrigger.refresh();
}
