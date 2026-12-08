import { useState } from 'react'
import './App.css'

function header() {
     const [count, setCount] = useState(0)

   return (
    <div className="app-header">
    <h2>
         Application Name
        </h2> 
    </div>
);
      
}


export default header;