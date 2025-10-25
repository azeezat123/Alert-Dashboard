// MonthFilter
import { useState } from "react"; 
import { FiChevronDown } from "react-icons/fi";

export const MonthFilter = ({ data, selectedMonth, onChange }) => {
  const [open, setOpen] = useState(false);

  // Abbreviate month names
  const shortMonths = data.map((d) => d.month.slice(0, 3));

  return (
    <div className="dropdown">
      <button
        className="dropdown-btn"
        onClick={() => setOpen((prev) => !prev)}
      >
        {selectedMonth.slice(0, 3)}
        <FiChevronDown
          className={`arrow-icon ${open ? "rotated" : ""}`}
        />
      </button>

      {open && (
        <ul className="dropdown-menu">
          {shortMonths.map((m) => (
            <li
              key={m}
              onClick={() => {
                onChange(data.find((d) => d.month.startsWith(m)).month);
                setOpen(false);
              }}
            >
              {m}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

