/**
 * "Show details" toggle built on <details>, so it works without script and
 * screen readers announce it as expandable. The underline carries the action.
 */
export default function Disclosure({label = "Show details", children}) {
  return (
    <details className="disclosure">
      <summary>{label}</summary>
      <div className="disclosure-body">{children}</div>
    </details>
  );
}
