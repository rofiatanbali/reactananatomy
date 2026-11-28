// Annotated — a wrapper used all over this project.
//
// It renders the REAL HTML element you ask for (header, main, aside…) via the `as` prop.
// When Teaching mode is ON it also draws a dashed outline and a small label, so students
// can SEE where each component and HTML tag starts and ends.
//
// Concepts shown here: props, default values, `children`, conditional rendering, context.
import { useTeaching } from '../TeachingContext.jsx';

export default function Annotated({
  as: Tag = 'div', // which HTML element to render
  label, // component name, e.g. "Header"
  tag, // HTML tag text, e.g. "<header>"
  file, // which file the code lives in
  note, // one-sentence explanation shown on hover
  color = 'indigo',
  align = 'left', // put the label on the left or right corner
  className = '',
  children,
  ...rest // any other props (id, aria-label…) are passed straight to the element
}) {
  const { teaching } = useTeaching();
  const classes = [className, teaching ? 'annotated' : ''].filter(Boolean).join(' ');

  return (
    <Tag className={classes || undefined} data-color={color} {...rest}>
      {teaching && (
        <span className={`badge badge-${align}`} tabIndex={0}>
          <strong>{label}</strong>
          <code>{tag}</code>
          <span className="badge-note" role="tooltip">
            {note}
            <em>📁 src/components/{file}</em>
          </span>
        </span>
      )}
      {children}
    </Tag>
  );
}
