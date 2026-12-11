import {impactMetrics} from "../portfolio.js";
import "./Metrics.css";

export default function Metrics() {
  return (
    <section className="metrics" aria-label="Impact at a glance">
      <div className="container metrics-grid">
        {impactMetrics.map(m => (
          <div className="metric" key={m.label}>
            <div className="metric-value">{m.value}</div>
            <div className="metric-label">{m.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
