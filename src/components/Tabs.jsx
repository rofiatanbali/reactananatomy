// TABS — a reusable component with STATE (which tab is active) and a LIST (.map).
import { useState } from 'react';

export default function Tabs({ items }) {
  const [activeId, setActiveId] = useState(items[0].id);
  const active = items.find((item) => item.id === activeId);

  return (
    <div className="tabs">
      <div className="tab-list" role="tablist">
        {items.map((item) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={item.id === activeId}
            className={item.id === activeId ? 'tab active' : 'tab'}
            onClick={() => setActiveId(item.id)}
          >
            {item.title}
          </button>
        ))}
      </div>

      <div className="tab-panel" role="tabpanel">
        <p>{active.text}</p>
        <pre>
          <code>{active.code}</code>
        </pre>
      </div>
    </div>
  );
}
