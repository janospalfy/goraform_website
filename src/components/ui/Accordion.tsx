import { useId, type CSSProperties } from 'react';
import { assets } from '../../lib/assets';

interface AccordionProps {
  title: string;
  children: string | string[];
  open: boolean;
  onToggle: () => void;
  order?: number;
}

function Accordion({ title, children, open, onToggle, order }: AccordionProps) {
  const panelId = useId();

  return (
    <article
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
          onClick={onToggle}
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
            {(Array.isArray(children) ? children : [children]).map(
              (paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ),
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default Accordion;
