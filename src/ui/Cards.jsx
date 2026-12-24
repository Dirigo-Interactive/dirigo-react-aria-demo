import { useId } from "react";
import { Checkbox, CheckboxGroup, Label, Link, Radio, RadioGroup, Text } from "react-aria-components";
import { IconTile } from "./Layout.jsx";

/* Cards are list items, so put them in a CardGrid: screen readers then announce how many
   there are.

   variant: outline (default), raised, tint, brand
   href: makes the whole card one link, named by its title. Don't put other links inside.
   footer: for cards that need their own link or button instead. */
export function Card({ variant = "outline", layout, icon, tone, image, meta, title, level = 3, href, badge, footer, children }) {
  const H = `h${level}`;
  return (
    <li className="di-card" data-variant={variant} data-surface={variant === "brand" ? "brand" : undefined} data-layout={layout} data-link={href ? "" : undefined}>
      {image && <img className="di-card-image" src={image.src} alt={image.alt ?? ""} loading="lazy" />}
      <div className="di-card-body">
        {icon && <IconTile name={icon} tone={tone} />}
        <div className="di-card-text">
          <H className="di-card-title">
            {href ? <Link href={href} className="di-card-link">{title}</Link> : title}
          </H>
          {(meta || badge) && <p className="di-card-meta">{badge}{meta}</p>}
          {typeof children === "string" ? <p>{children}</p> : children}
          {footer && <div className="di-card-footer">{footer}</div>}
        </div>
      </div>
    </li>
  );
}

/* min: narrowest a card may get before the grid drops a column. */
export function CardGrid({ children, min = "260px", ...props }) {
  return <ul {...props} className="di-card-grid" style={{ "--di-card-min": min }}>{children}</ul>;
}

/* Compact links to other pages: related services, next reads. */
export function LinkGrid({ items, ...props }) {
  return (
    <ul {...props} className="di-link-grid">
      {items.map(([href, text]) => (
        <li key={href}>
          <Link href={href} className="di-link-tile">
            <span>{text}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function ChoiceText({ id, title, text }) {
  return (
    <span className="di-choice-text">
      <span id={`${id}-t`} className="di-choice-title">{title}</span>
      {text && <span id={`${id}-d`} className="di-choice-desc">{text}</span>}
    </span>
  );
}
const names = (id, text) => ({ "aria-labelledby": `${id}-t`, "aria-describedby": text ? `${id}-d` : undefined });

/* Cards you choose from. Built on React Aria RadioGroup, or CheckboxGroup with multiple.
   The title is each option's name and the text is its description. */
export function ChoiceCards({ label, description, options, multiple, ...props }) {
  const base = useId();
  const Group = multiple ? CheckboxGroup : RadioGroup;
  return (
    <Group {...props} className={`${multiple ? "react-aria-CheckboxGroup" : "react-aria-RadioGroup"} di-choices`}>
      <Label>{label}</Label>
      {description && <Text slot="description">{description}</Text>}
      <div className="di-choices-grid">
        {options.map(({ value, title, text }) => {
          const id = `${base}-${value}`;
          return multiple ? (
            <Checkbox key={value} value={value} {...names(id, text)} className="react-aria-Checkbox di-choice">
              <span className="checkbox" aria-hidden="true"><svg viewBox="0 0 18 18"><polyline points="1 9 7 14 15 4" /></svg></span>
              <ChoiceText id={id} title={title} text={text} />
            </Checkbox>
          ) : (
            <Radio key={value} value={value} {...names(id, text)} className="react-aria-Radio di-choice">
              <ChoiceText id={id} title={title} text={text} />
            </Radio>
          );
        })}
      </div>
    </Group>
  );
}
