import {impactMetrics} from "../portfolio.js";
import {useCountUp} from "../hooks.js";
import "./Metrics.css";

function Metric({value, label, index}) {
  const [ref, text] = useCountUp(value);
  return (
    <div className="metric" ref={ref} style={{"--i": index}}>
      {/* Screen readers get the final value, not every animation frame. */}
      <div className="metric-value" aria-hidden="true">{text}</div>
      <span className="sr-only">{value}</span>
      <div className="metric-label">{label}</div>
    </div>
  );
}

export default function Metrics() {
  return (
    <section className="metrics" aria-label="Impact at a glance">
      <div className="container metrics-grid">
        {impactMetrics.map((m, i) => <Metric key={m.label} index={i} {...m} />)}
      </div>
    </section>
  );
}
