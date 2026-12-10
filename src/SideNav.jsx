
import { NavLink } from 'react-router-dom';
import './App.css'

function SideNav({ isOpen, onNavigate }) {
  return (
    <aside
      id="side-nav"
      className={isOpen ? "open" : ""}
    >
      <ul>
        <li>
          <NavLink
            to="/"
            end
            onClick={onNavigate}
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >
            TodoList
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/counter"
            onClick={onNavigate}
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >
            Counter
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/multiselect"
            onClick={onNavigate}
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >
            Multiselect
          </NavLink>
        </li>
      </ul>
    </aside>
  );
}

export default SideNav