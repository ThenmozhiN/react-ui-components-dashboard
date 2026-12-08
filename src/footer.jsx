import { useState } from 'react'
import './App.css'

function footer() {
     const [count, setCount] = useState(0)

   return (
  <div>
    <div className="app-footer">
      <p>
application version details
        </p>
    </div>
  </div>
);
      
}


export default footer;