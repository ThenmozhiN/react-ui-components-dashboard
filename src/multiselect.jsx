import { useState,useEffect ,useRef  } from 'react'
import "./App.css";

function multiselect() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState([]);
  const [search, setSearch] = useState("");

   const skills = [
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "Node.js",
    "TypeScript",
  ];

  const dropdownRef = useRef(null);

  // Filter skills based on search input
  const filteredSkills = skills.filter((skill) =>
    skill.toLowerCase().includes(search.toLowerCase())
  );

  // Check whether all visible skills are selected
  const allSelected =
    filteredSkills.length > 0 &&
    filteredSkills.every((skill) => selected.includes(skill));

  // Select or deselect one skill
  const handleSelect = (skill) => {
    setSelected((prev) =>
      prev.includes(skill)
        ? prev.filter((item) => item !== skill)
        : [...prev, skill]
    );
  };

  // Select or deselect all filtered skills
  const handleSelectAll = () => {
    setSelected((prev) => {
      if (allSelected) {
        return prev.filter(
          (skill) => !filteredSkills.includes(skill)
        );
      }

      return [...new Set([...prev, ...filteredSkills])];
    });
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  return (
    <div>
   <div className="multi-select" ref={dropdownRef}>
      <div
        className="multi-select__header"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <div className="selected-tags">
          {selected.length === 0 && "Select skills..."}

          {selected.map((skill) => (
            <span className="selected-tag" key={skill}>
              {skill}

              <button
                type="button"
                className="tag-close"
                aria-label={`Remove ${skill}`}
                onClick={(event) => {
                  event.stopPropagation();
                  handleSelect(skill);
                }}
              >
                &times;
              </button>
            </span>
          ))}
        </div>

        <span>{isOpen ? "▲" : "▼"}</span>
      </div>

      {isOpen && (
        <div className="multi-select__options">
          <input
            type="text"
            className="multi-select__search"
            placeholder="Search skills..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            onClick={(event) => event.stopPropagation()}
          />

          <label className="multi-select__option">
            <input
              type="checkbox"
              checked={allSelected}
              onChange={handleSelectAll}
            />
            Select All
          </label>

          <div className="multi-select__list">
            {filteredSkills.length > 0 ? (
              filteredSkills.map((skill) => (
                <label
                  className="multi-select__option"
                  key={skill}
                >
                  <input
                    type="checkbox"
                    checked={selected.includes(skill)}
                    onChange={() => handleSelect(skill)}
                  />
                  {skill}
                </label>
              ))
            ) : (
              <p className="multi-select__empty">
                No skills found
              </p>
            )}
          </div>

          <button
            type="button"
            className="multi-select__clear"
            onClick={() => setSelected([])}
          >
            Clear All
          </button>
        </div>
      )}

      <p className="multi-select__count">
       No.of.Selected skills: {selected.length}
      </p>
    </div>
 </div>
  );
}

export default multiselect;