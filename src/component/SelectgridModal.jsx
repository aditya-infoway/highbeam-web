import { useState, useMemo } from "react";
import { createPortal } from "react-dom"; // ✅ ADD THIS

export default function SelectGridModal({
  open,
  onClose,
  title = "Select",
  items = [],
  selectedValue,
  onSelect,
  placeholder = "Search...",
}) {
  const [search, setSearch] = useState("");

  const filteredItems = useMemo(() => {
    return items.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, items]);

  if (!open) return null;

  // ✅ PORTAL START
  return createPortal(
    <div
      className="fixed inset-0 z-999999 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-3xl rounded-xl p-6 max-h-[85vh] overflow-hidden flex flex-col animate-[scaleIn_.50s_ease-out] text-black"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="flex justify-between items-center mb-4 mt-2">
          <h2 className="text-xl font-bold">{title}</h2>
          <button onClick={onClose} className="text-xl cursor-pointer">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* SEARCH */}
        <input
          type="text"
          placeholder={placeholder}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4"
        />

        {/* GRID */}
        <div className="overflow-y-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {filteredItems.length ? (
              filteredItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    onSelect(item);
                    setSearch("");
                    onClose();
                  }}
                  className={`flex flex-col items-center p-4 rounded-lg transition
                  ${
                    selectedValue?.name === item.name
                      ? "bg-blue-50"
                      : "hover:bg-gray-100"
                  }`}
                >
                  {(item.logo || item.img) && (
                    <img
                      src={item.logo || item.img}
                      alt={item.name}
                      className="h-14 w-auto mb-2 object-contain"
                    />
                  )}

                  <p className="text-sm font-medium text-center">
                    {item.name}
                  </p>
                </button>
              ))
            ) : (
              <p className="col-span-full text-center text-gray-500">
                No results found
              </p>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body // ✅ VERY IMPORTANT
  );
}