import { useState } from "react";

export default function ServiceFeatures({ items, limit = 4 }) {
  const [showAll, setShowAll] = useState(false);

  const visibleItems = showAll ? items : items.slice(0, limit);
  const remaining = items.length - limit;

  return (
    <div>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4 text-sm">
        {visibleItems.map((item, i) => (
          <li key={i} className="flex items-center gap-2">
            <span className="text-green-600"><i className="fa-solid fa-circle-check"></i></span>
            {item}
          </li>
        ))}
      </ul>

      {items.length > limit && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="mt-2 text-green-600 text-sm font-medium hover:underline"
        >
          {showAll ? "Show Less" : `+ ${remaining} more · View All`}
        </button>
      )}
    </div>
  );
}
