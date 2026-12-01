import { useId, useState } from 'react';
import { assets } from '../../lib/assets';

interface AccordionProps {
  title: string;
  children: string;
  defaultOpen?: boolean;
}

function Accordion({ title, children, defaultOpen = false }: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <article className={`accordion${open ? ' is-open' : ''}`}>
      <img
        className="accordion__background"
        src={open ? assets.dropdownCardOpen : assets.dropdownCardClosed}
        alt=""
        width="615"
        height={open ? '246' : '126'}
        aria-hidden="true"
      />
      <h3 className="accordion__heading">
        <button
          className="accordion__trigger"
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((current) => !current)}
        >
          <span>{title}</span>
          <picture className="accordion__icon" aria-hidden="true">
            <source
              media="(max-width: 800px)"
              srcSet={assets.mobileDropdownIcon}
            />
            <img
              src={open ? assets.dropdownOpen : assets.dropdownPlus}
              alt=""
              width="23"
              height="23"
            />
          </picture>
        </button>
      </h3>
      <div className="accordion__panel" id={panelId} hidden={!open}>
        <p>{children}</p>
      </div>
    </article>
  );
}

export default Accordion;
