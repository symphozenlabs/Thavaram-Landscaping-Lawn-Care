import type { Attachment } from 'svelte/attachments';
import { gsap, ScrollTrigger, finePointer, reducedMotion } from './index.ts';

/**
 * Scroll reveal. Elements are fully visible by default (no-JS, reduced motion);
 * the hidden start state only applies once <html data-motion="ready"> is set,
 * so nothing can ever get stuck at opacity 0.
 */
export function reveal(opts: { delay?: number; stagger?: boolean; threshold?: number } = {}): Attachment<HTMLElement> {
	return (node) => {
		node.dataset.reveal = opts.stagger ? 'stagger' : '';
		if (opts.delay) node.style.setProperty('--reveal-delay', `${opts.delay}s`);
		if (opts.stagger) {
			Array.from(node.children).forEach((child, i) => (child as HTMLElement).style.setProperty('--i', String(i)));
		}
		if (reducedMotion()) {
			node.classList.add('is-in');
			return;
		}
		const io = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						node.classList.add('is-in');
						io.disconnect();
					}
				}
			},
			{ threshold: opts.threshold ?? 0.15, rootMargin: '0px 0px -6% 0px' }
		);
		io.observe(node);
		return () => io.disconnect();
	};
}

/** Vertical parallax tied to scroll position. `speed` is a fraction of the element height. */
export function parallax(speed = 0.15, opts: { scale?: number } = {}): Attachment<HTMLElement> {
	return (node) => {
		if (reducedMotion()) return;
		const tween = gsap.fromTo(
			node,
			{ yPercent: -speed * 50, scale: opts.scale ?? 1 },
			{
				yPercent: speed * 50,
				scale: opts.scale ?? 1,
				ease: 'none',
				scrollTrigger: {
					trigger: node.parentElement ?? node,
					start: 'top bottom',
					end: 'bottom top',
					scrub: true
				}
			}
		);
		return () => {
			tween.scrollTrigger?.kill();
			tween.kill();
		};
	};
}

/** Magnetic hover for CTAs (fine pointers only). */
export function magnetic(strength = 0.3): Attachment<HTMLElement> {
	return (node) => {
		if (!finePointer() || reducedMotion()) return;
		const xTo = gsap.quickTo(node, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
		const yTo = gsap.quickTo(node, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
		const move = (e: PointerEvent) => {
			const r = node.getBoundingClientRect();
			xTo((e.clientX - (r.left + r.width / 2)) * strength);
			yTo((e.clientY - (r.top + r.height / 2)) * strength);
		};
		const leave = () => {
			xTo(0);
			yTo(0);
		};
		node.addEventListener('pointermove', move);
		node.addEventListener('pointerleave', leave);
		return () => {
			node.removeEventListener('pointermove', move);
			node.removeEventListener('pointerleave', leave);
		};
	};
}

/** Count a number up from 0 when it scrolls into view. Keeps decimals of the target. */
export function countUp(target: string): Attachment<HTMLElement> {
	return (node) => {
		const match = target.match(/^(\D*)([\d.]+)(.*)$/);
		if (!match || reducedMotion()) return;
		const [, pre, num, post] = match;
		const end = parseFloat(num);
		const decimals = num.includes('.') ? num.split('.')[1].length : 0;
		const state = { v: 0 };
		const render = () => (node.textContent = `${pre}${state.v.toFixed(decimals)}${post}`);
		render();
		const st = ScrollTrigger.create({
			trigger: node,
			start: 'top 90%',
			once: true,
			onEnter: () => gsap.to(state, { v: end, duration: 1.8, ease: 'power3.out', onUpdate: render })
		});
		return () => {
			st.kill();
			node.textContent = target;
		};
	};
}

/**
 * Scroll-linked word fill for the manifesto: each `.w` child moves from muted
 * to full colour in reading order as the block passes through the viewport.
 */
export function wordFill(): Attachment<HTMLElement> {
	return (node) => {
		const words = Array.from(node.querySelectorAll<HTMLElement>('.w'));
		if (reducedMotion() || !words.length) {
			words.forEach((w) => w.style.setProperty('--fill', '1'));
			return;
		}
		const soft = 3;
		const st = ScrollTrigger.create({
			trigger: node,
			start: 'top 78%',
			end: 'bottom 45%',
			scrub: true,
			onUpdate: ({ progress }) => {
				const head = progress * (words.length + soft);
				for (let i = 0; i < words.length; i++) {
					const f = Math.min(1, Math.max(0, (head - i) / soft));
					words[i].style.setProperty('--fill', f.toFixed(3));
				}
			}
		});
		return () => st.kill();
	};
}
