// The "Items we need" lists, one per program. Used on the Needs page and the home page.

import type { Need } from "../../lib/supabase";

function List({ title, eyebrow, items, limit, className }: { title: string; eyebrow: string; items: Need[]; limit?: number; className: string }) {
  const shown = limit ? items.slice(0, limit) : items;
  return (
    <div className={`program ${className}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h3>{title}</h3>
      {shown.length === 0 ? (
        <p>Nothing listed right now. Thank you for thinking of us!</p>
      ) : (
        <ul className="needs-list">
          {shown.map((n) => (
            <li key={n.id}>
              {n.item}
              {n.urgent && <span className="most-needed">Most needed</span>}
            </li>
          ))}
        </ul>
      )}
      {limit && items.length > limit && <p className="muted">And {items.length - limit} more on the full list.</p>}
    </div>
  );
}

// limit: how many items to show per program (the home page shows a few, the Needs page shows all)
export function NeedsLists({ needs, limit }: { needs: { kitchen: Need[]; step: Need[] }; limit?: number }) {
  return (
    <div className="needs-grid">
      <List title="Greer Soup Kitchen" eyebrow="For our daily meals" items={needs.kitchen} limit={limit} className="program-kitchen" />
      <List title="Greer STEP" eyebrow="For families in the program" items={needs.step} limit={limit} className="program-step" />
    </div>
  );
}
