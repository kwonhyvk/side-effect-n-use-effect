import React, { useState, useEffect } from 'react';

function DebugInfiniteLoop() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(count + 1);
  }, [count]);

  return <div>Count: {count}</div>;
}

export default DebugInfiniteLoop;