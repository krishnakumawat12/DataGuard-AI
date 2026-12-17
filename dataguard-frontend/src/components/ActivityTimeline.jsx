import { pick } from "../utils/constants";

export default function ActivityTimeline({ items = [] }) {
  if (!items.length) return <div className="muted-block">No activity recorded.</div>;
  return (
    <div className="timeline">
      {items.map((item, index) => (
        <div className="timeline-item" key={item.id ?? index}>
          <div className="timeline-dot" />
          <div>
            <strong>{pick(item, ["action", "event_type", "title"], "Activity")}</strong>
            <p>{pick(item, ["description", "details", "message"], "Security activity recorded.")}</p>
            <small>{pick(item, ["timestamp", "created_at", "date"], "—")}</small>
          </div>
        </div>
      ))}
    </div>
  );
}
