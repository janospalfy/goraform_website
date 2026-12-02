import { useId, useRef, type CSSProperties } from 'react';
import { flushSync } from 'react-dom';
import { assets } from '../../lib/assets';

const animations = new WeakMap<Element, Animation>();

interface AccordionProps {
  title: string;
  children: string;
  open: boolean;
  onToggle: () => void;
  order?: number;
}

function Accordion({ title, children, open, onToggle, order }: AccordionProps) {
  const panelId = useId();
  const cardRef = useRef<HTMLElement>(null);

  function toggle() {
    const container = cardRef.current?.closest(
      '.technology__layout, .subpage-accordions',
    );
    if (
      !container ||
      !window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    ) {
      onToggle();
      return;
    }

    // Keep text out of the resizing layer while the cards change position.
    const cards = Array.from(
      container.querySelectorAll<HTMLElement>('.accordion'),
    );
    const before = cards.map((card) => {
      const background = card.querySelector<HTMLElement>(
        '.accordion__background',
      );
      return {
        card,
        background,
        top: card.getBoundingClientRect().top,
        height: background?.getBoundingClientRect().height ?? 0,
      };
    });

    for (const { card, background } of before) {
      animations.get(card)?.cancel();
      if (background) animations.get(background)?.cancel();
    }
    flushSync(onToggle);

    for (const { card, background, top, height } of before) {
      const delta = top - card.getBoundingClientRect().top;
      if (delta !== 0) {
        animations.set(
          card,
          card.animate(
            [{ transform: `translateY(${delta}px)` }, { transform: 'none' }],
            { duration: 280, easing: 'ease' },
          ),
        );
      }

      const newHeight = background?.getBoundingClientRect().height ?? 0;
      if (background && height > 0 && newHeight > 0 && height !== newHeight) {
        animations.set(
          background,
          background.animate(
            [{ height: `${height}px` }, { height: `${newHeight}px` }],
            { duration: 280, easing: 'ease' },
          ),
        );
      }
    }
  }

  return (
    <article
      ref={cardRef}
      className={`accordion${open ? ' is-open' : ''}`}
      style={{ '--accordion-index': order } as CSSProperties}
    >
      <div
        className="accordion__background"
        style={
          {
            '--accordion-background-image': `url("${open ? assets.dropdownCardOpen : assets.dropdownCardClosed}")`,
          } as CSSProperties
        }
        aria-hidden="true"
      />
      <h3 className="accordion__heading">
        <button
          className="accordion__trigger"
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={toggle}
        >
          <span>{title}</span>
          <span className="accordion__icon" aria-hidden="true">
            <picture className="accordion__icon-plus">
              <source
                media="(max-width: 800px)"
                srcSet={assets.mobileDropdownIcon}
              />
              <img src={assets.dropdownPlus} alt="" width="23" height="23" />
            </picture>
            <img
              className="accordion__icon-arrow"
              src={assets.dropdownOpen}
              alt=""
              width="23"
              height="23"
            />
          </span>
        </button>
      </h3>
      <div
        className="accordion__content"
        id={panelId}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="accordion__content-inner">
          <div className="accordion__panel">
            <p>{children}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default Accordion;
