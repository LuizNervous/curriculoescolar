import { animate } from 'motion';

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Lightweight celebratory confetti burst in cobalt & lime
 */
export function burstConfetti(originX: number, originY: number, count = 28) {
  if (prefersReducedMotion()) return;

  const colors = ['#0047FF', '#C8FF2E', '#2E8BFF', '#FFFFFF', '#0B1B3B'];
  const container = document.createElement('div');
  container.className = 'confetti-layer';
  document.body.appendChild(container);

  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
    const distance = 60 + Math.random() * 140;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance - 55 - Math.random() * 60;
    const rot = (Math.random() - 0.5) * 720;
    const size = 6 + Math.random() * 6;

    piece.style.left = `${originX}px`;
    piece.style.top = `${originY}px`;
    piece.style.width = `${size}px`;
    piece.style.height = `${size * (Math.random() > 0.5 ? 1.5 : 0.7)}px`;
    piece.style.background = colors[i % colors.length];
    piece.style.borderRadius = Math.random() > 0.5 ? '999px' : '2px';
    container.appendChild(piece);

    animate(
      piece,
      {
        x: [0, tx * 0.75, tx],
        y: [0, ty, ty + 110],
        rotate: [0, rot],
        opacity: [1, 1, 0],
        scale: [0.4, 1.15, 0.7],
      },
      {
        duration: 0.85 + Math.random() * 0.45,
        ease: [0.22, 1, 0.36, 1],
      }
    );
  }

  window.setTimeout(() => container.remove(), 1450);
}

/**
 * Initializes all global micro-interactions and scroll reveals.
 * Returns a cleanup function for Astro View Transitions.
 */
export function initGlobalInteractions(): () => void {
  const cleanups: Array<() => void> = [];
  const reduced = prefersReducedMotion();

  // 1. Scroll-triggered reveals ([data-reveal])
  const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (reduced) {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
  } else if (revealEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.add('is-revealed');

          // Also stagger child items if present
          const items = el.querySelectorAll<HTMLElement>('[data-reveal-item]');
          items.forEach((item, idx) => {
            item.style.setProperty('--stagger-delay', `${idx * 65}ms`);
            item.classList.add('is-revealed');
          });

          observer.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
    );

    revealEls.forEach((el) => {
      // Immediately reveal anything already in viewport on load
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94) {
        el.classList.add('is-revealed');
        el.querySelectorAll<HTMLElement>('[data-reveal-item]').forEach((item, idx) => {
          item.style.setProperty('--stagger-delay', `${idx * 55}ms`);
          item.classList.add('is-revealed');
        });
      } else {
        observer.observe(el);
      }
    });

    cleanups.push(() => observer.disconnect());
  }

  // 2. Animated numeric counters on scroll ([data-count-up])
  const counters = Array.from(document.querySelectorAll<HTMLElement>('[data-count-up]'));
  if (counters.length > 0) {
    const runCounter = (el: HTMLElement) => {
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';
      const target = Number(el.dataset.target ?? el.textContent?.replace(/\D/g, '') ?? 0);
      const suffix = el.dataset.suffix ?? '';
      if (reduced || Number.isNaN(target)) {
        el.textContent = `${target}${suffix}`;
        return;
      }

      const duration = 950;
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if (reduced) {
      counters.forEach(runCounter);
    } else {
      const counterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            runCounter(entry.target as HTMLElement);
            counterObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.35 }
      );
      counters.forEach((el) => counterObserver.observe(el));
      cleanups.push(() => counterObserver.disconnect());
    }
  }

  // 3. Cursor-following spotlight on .card-interactive
  if (!reduced) {
    const onPointerMove = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      const card = target?.closest<HTMLElement>('.card-interactive');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
      card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    cleanups.push(() => document.removeEventListener('pointermove', onPointerMove));
  }

  // 4. Magnetic hover effect ([data-magnetic])
  if (!reduced && window.matchMedia('(pointer: fine)').matches) {
    const magnetics = Array.from(document.querySelectorAll<HTMLElement>('[data-magnetic]'));
    magnetics.forEach((el) => {
      const strength = Number(el.dataset.magneticStrength ?? 0.24);

      const onMove = (event: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        const dx = (event.clientX - (rect.left + rect.width / 2)) * strength;
        const dy = (event.clientY - (rect.top + rect.height / 2)) * strength;
        el.style.setProperty('--mag-x', `${dx.toFixed(2)}px`);
        el.style.setProperty('--mag-y', `${dy.toFixed(2)}px`);
      };

      const onLeave = () => {
        el.style.setProperty('--mag-x', '0px');
        el.style.setProperty('--mag-y', '0px');
      };

      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', onLeave);
      cleanups.push(() => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
      });
    });
  }

  // 5. Subtle 3D tilt ([data-tilt-subtle])
  if (!reduced && window.matchMedia('(pointer: fine)').matches) {
    const tiltEls = Array.from(document.querySelectorAll<HTMLElement>('[data-tilt-subtle]'));
    tiltEls.forEach((el) => {
      const maxDeg = Number(el.dataset.tiltMax ?? 5);

      const onMove = (event: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-y * maxDeg).toFixed(2)}deg) rotateY(${(x * maxDeg).toFixed(2)}deg) translateY(-3px)`;
      };

      const onLeave = () => {
        el.style.transform = '';
      };

      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', onLeave);
      cleanups.push(() => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
      });
    });
  }

  return () => {
    cleanups.forEach((fn) => fn());
  };
}
