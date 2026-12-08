import { useState } from 'react'
import { NavLink } from 'react-router-dom';
import './App.css'

function SideNav() {
     const [count, setCount] = useState(0)

   return (
  <div>
    <div id="side-nav">
     <ul>
        
            <li>
                 <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
                 TodoList
                 </NavLink>
         </li>
          
        
        <li>
          <NavLink to="/counter" className={({ isActive }) => isActive ? 'active' : ''}>
            counter
          </NavLink>
        </li>
     
      <li>
          <NavLink to="/multiselect" className={({ isActive }) => isActive ? 'active' : ''}>
         Multiselect
          </NavLink>
        </li>
         </ul>
    </div>
  </div>
);
      
}


export default SideNav