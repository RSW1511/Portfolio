import Icon from "./Icon.jsx";

/**
 * "Show details" toggle built on <details>, so it works without script and
 * screen readers announce it as expandable. Keeps each card to its headline
 * facts until the visitor asks for more.
 */
export default function Disclosure({label = "Show details", children}) {
  return (
    <details className="disclosure">
      <summary>
        <span>{label}</span>
        <span className="disclosure-chevron" aria-hidden="true"><Icon name="chevron" size={14} /></span>
      </summary>
      <div className="disclosure-body">{children}</div>
    </details>
  );
}
