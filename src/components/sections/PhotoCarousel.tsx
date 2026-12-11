import { useEffect, useRef } from 'react';
import { assets } from '../../lib/assets';

const slides = [
  {
    src: assets.strabag045,
    style: {
      height: '130.39%',
      left: '-15.84%',
      top: '-15.42%',
      width: '122.26%',
    },
  },
  {
    src: assets.strabag01Right,
    style: { height: '117.99%', left: '-19.64%', top: '-9%', width: '148.36%' },
  },
  {
    src: assets.strabag01Left,
    style: {
      height: '120.86%',
      left: '-59.44%',
      top: '-10.51%',
      width: '236.65%',
    },
  },
  {
    src: assets.strabag046,
    style: {
      height: '116.27%',
      left: '-23.13%',
      top: '-8.14%',
      width: '146.26%',
    },
  },
  {
    src: assets.strabag02,
    style: {
      height: '114.99%',
      left: '-22.32%',
      top: '-7.49%',
      width: '144.65%',
    },
  },
];

const AUTO_SPEED = 40;

function PhotoCarousel() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    let offset = 0;
    let velocity = 0;
    let dragging = false;
    let hovered = false;
    let lastX = 0;
    let lastTime = performance.now();
    let frame = 0;

    const loopWidth = () => {
      const second = track.children[slides.length] as HTMLElement | undefined;
      return second ? second.offsetLeft : 0;
    };

    const render = () => {
      const width = loopWidth();
      if (width > 0) offset = ((offset % width) + width) % width;
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!dragging) {
        const auto = reduceMotion || hovered ? 0 : AUTO_SPEED;
        velocity += (auto - velocity) * Math.min(dt * 3, 1);
        offset += velocity * dt;
      }
      render();
      frame = requestAnimationFrame(tick);
    };

    const onDown = (event: PointerEvent) => {
      dragging = true;
      lastX = event.clientX;
      lastTime = performance.now();
      velocity = 0;
      root.setPointerCapture(event.pointerId);
      root.classList.add('is-dragging');
    };

    const onMove = (event: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      const dx = event.clientX - lastX;
      const dt = Math.max((now - lastTime) / 1000, 0.001);
      offset -= dx;
      velocity = velocity * 0.6 + (-dx / dt) * 0.4;
      lastX = event.clientX;
      lastTime = now;
    };

    const onUp = (event: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      lastTime = performance.now();
      if (root.hasPointerCapture(event.pointerId)) {
        root.releasePointerCapture(event.pointerId);
      }
      root.classList.remove('is-dragging');
    };

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') hovered = true;
    };
    const onLeave = () => {
      hovered = false;
    };

    root.addEventListener('pointerdown', onDown);
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerup', onUp);
    root.addEventListener('pointercancel', onUp);
    root.addEventListener('pointerenter', onEnter);
    root.addEventListener('pointerleave', onLeave);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener('pointerdown', onDown);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerup', onUp);
      root.removeEventListener('pointercancel', onUp);
      root.removeEventListener('pointerenter', onEnter);
      root.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <section ref={rootRef} className="photo-carousel" aria-hidden="true">
      <div ref={trackRef} className="photo-carousel__track">
        {[...slides, ...slides].map((slide, index) => (
          <div key={index} className="photo-carousel__slide">
            <img
              src={slide.src}
              alt=""
              draggable={false}
              loading="lazy"
              style={slide.style}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default PhotoCarousel;
