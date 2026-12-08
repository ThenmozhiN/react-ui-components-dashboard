import { useState } from 'react';


function counter() {
 
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>Counter Dashboard</h2>
      <div style={{ fontSize: '3rem', margin: '20px 0', fontWeight: 'bold' }}>
        {count}
      </div>
      <button 
        onClick={() => setCount(count - 1)}
        className='counter-dec-btn'
      >
        Decrement
      </button>
      <button 
        onClick={() => setCount(count + 1)}
        className='counter-inc-btn'
       >
        Increment
      </button>
    </div>
  );
}

export default counter;