import { useEffect, useId, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { assets } from '../../lib/assets';
import { getLanguage } from '../../lib/language';

gsap.registerPlugin(ScrollTrigger);

function SlipformAnimation() {
  const isEnglish = getLanguage(window.location.pathname) === 'en';
  const isVietnamese = getLanguage(window.location.pathname) === 'vi';
  const clipId = useId();
  const productRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const coreRevealRef = useRef<SVGRectElement>(null);
  const freshConcreteRef = useRef<SVGRectElement>(null);
  const formworkRef = useRef<SVGImageElement>(null);

  useEffect(() => {
    const product = productRef.current;
    const stage = stageRef.current;
    const coreReveal = coreRevealRef.current;
    const freshConcrete = freshConcreteRef.current;
    const formwork = formworkRef.current;
    if (!product || !stage || !coreReveal || !freshConcrete || !formwork) {
      return;
    }

    const media = gsap.matchMedia();
    media.add('(min-width: 901px)', () => {
      const section = product.closest('.technology');
      const partners = section?.parentElement?.querySelector('.partners');
      const team = section?.parentElement?.querySelector('.team');
      const photo = section?.parentElement?.querySelector('.team-photo');
      // Keep the start reachable even when the viewport is very tall.
      const stickyTop = () =>
        Math.min(
          Math.max(
            0,
            window.innerHeight - 770 + (943 - stage.offsetWidth) * 0.375,
          ),
          Math.max(
            0,
            product.getBoundingClientRect().top + window.scrollY - 400,
          ),
        );
      const targetScrollDistance = () => {
        if (!partners) return product.offsetHeight - stage.offsetHeight;
        const start =
          product.getBoundingClientRect().top + window.scrollY - stickyTop();
        const partnersEnter =
          partners.getBoundingClientRect().top +
          window.scrollY -
          window.innerHeight;
        return Math.max(900, partnersEnter - start);
      };

      const measureScrollDistance = () => {
        const maxDistance = product.offsetHeight - stage.offsetHeight;
        return Math.min(maxDistance, targetScrollDistance());
      };
      let scrollDistance = measureScrollDistance();
      const finalY = () =>
        Math.max(
          -600,
          Math.min(250, ((100 - stickyTop()) * 1600) / stage.offsetWidth),
        );
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: product,
          start: () => `top ${stickyTop()}px`,
          end: () => `+=${scrollDistance}`,
          scrub: true,
          invalidateOnRefresh: true,
        },
        defaults: { ease: 'none', duration: 1 },
      });

      timeline
        .fromTo(formwork, { attr: { y: 300 } }, { attr: { y: finalY } }, 0)
        .fromTo(
          coreReveal,
          { attr: { y: 650, height: 550 } },
          { attr: { y: () => 350 + finalY(), height: () => 850 - finalY() } },
          0,
        )
        .fromTo(
          freshConcrete,
          { attr: { y: 650 } },
          { attr: { y: () => 350 + finalY() } },
          0,
        );

      if (photo && partners) {
        gsap.fromTo(
          stage,
          { opacity: 1 },
          {
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: photo,
              start: 'top bottom',
              endTrigger: partners,
              end: 'top bottom',
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      const refresh = gsap
        .delayedCall(0.15, () => {
          // Accordion expansion must not change the animation's scroll range.
          if (!section?.querySelector('.accordion.is-open')) {
            scrollDistance = measureScrollDistance();
          }
          ScrollTrigger.refresh();
        })
        .pause();
      const updateStickyTop = () => {
        stage.style.setProperty('--slipform-sticky-top', `${stickyTop()}px`);
        product.style.setProperty(
          '--slipform-min-height',
          `${Math.ceil(targetScrollDistance() + stage.offsetHeight)}px`,
        );
        refresh.restart(true);
      };
      window.addEventListener('resize', updateStickyTop);
      const revealContainer = product.closest<HTMLElement>('.container');
      const refreshAfterReveal = (event: TransitionEvent) => {
        if (
          event.target === revealContainer &&
          event.propertyName === 'transform'
        ) {
          refresh.restart(true);
        }
      };
      revealContainer?.addEventListener('transitionend', refreshAfterReveal);
      const stageObserver =
        typeof ResizeObserver !== 'undefined'
          ? new ResizeObserver(updateStickyTop)
          : null;
      const sectionObserver =
        section && typeof ResizeObserver !== 'undefined'
          ? new ResizeObserver(() => {
              if (!section.querySelector('.accordion.is-open')) {
                updateStickyTop();
              }
            })
          : null;
      if (section) sectionObserver?.observe(section);
      if (team) sectionObserver?.observe(team);
      if (photo) sectionObserver?.observe(photo);
      stageObserver?.observe(stage);
      updateStickyTop();

      return () => {
        window.removeEventListener('resize', updateStickyTop);
        revealContainer?.removeEventListener(
          'transitionend',
          refreshAfterReveal,
        );
        sectionObserver?.disconnect();
        stageObserver?.disconnect();
        stage.style.removeProperty('--slipform-sticky-top');
        product.style.removeProperty('--slipform-min-height');
        refresh.kill();
      };
    });

    return () => media.revert();
  }, []);

  return (
    <div className="technology__product" ref={productRef}>
      <div className="technology__product-stage" ref={stageRef}>
        <svg
          className="technology__product-art"
          viewBox="0 0 1600 1800"
          role="img"
          aria-label={
            isVietnamese
              ? 'Hệ thống cốp pha trượt bằng thép mô-đun GORAFORM trên công trình đang xây dựng'
              : isEnglish
                ? 'GORAFORM modular steel slipform system on a building under construction'
                : 'A Goraform moduláris acél csúszózsalu-rendszere az épülő betonszerkezeten'
          }
        >
          <defs>
            <pattern
              id={`${clipId}-concrete`}
              patternUnits="userSpaceOnUse"
              width="200"
              height="200"
            >
              <image
                href={assets.concreteTexture}
                width="200"
                height="200"
                preserveAspectRatio="none"
              />
            </pattern>
            <clipPath id={clipId}>
              <rect
                ref={coreRevealRef}
                x="740"
                y="650"
                width="101"
                height="550"
              />
            </clipPath>
          </defs>
          <g clipPath={`url(#${clipId})`}>
            <rect
              x="767"
              y="-250"
              width="66"
              height="1450"
              fill={`url(#${clipId}-concrete)`}
            />
            <path
              d="M767 100h66M767 350h66M767 600h66M767 850h66M767 1100h66"
              fill="none"
              stroke="#667770"
              strokeOpacity=".22"
              strokeWidth="2"
            />
            <path
              d="M745 50h14M751 150h8M745 250h14M751 350h8M745 450h14M751 550h8M745 650h14M751 750h8M745 850h14M751 950h8M745 1050h14M751 1150h8"
              fill="none"
              stroke="#0e4243"
              strokeOpacity=".45"
              strokeWidth="2"
            />
            <rect
              ref={freshConcreteRef}
              x="767"
              y="650"
              width="66"
              height="70"
              fill="#e1eee7"
              fillOpacity=".45"
            />
          </g>
          <path
            d="M742 1200h116"
            fill="none"
            stroke="#0e4243"
            strokeOpacity=".45"
            strokeWidth="2"
          />
          <image
            ref={formworkRef}
            href={assets.goraformSlipform}
            x="0"
            y="300"
            width="1600"
            height="900"
          />
        </svg>
      </div>
    </div>
  );
}

export default SlipformAnimation;
