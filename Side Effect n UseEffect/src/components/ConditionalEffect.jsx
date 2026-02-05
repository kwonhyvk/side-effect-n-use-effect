import React, { useState, useEffect } from 'react';

function ConditionalEffect() {
  const [isOn, setIsOn] = useState(false);

  useEffect(() => {
    if (isOn) {
      console.log("Effect is running");
    }
  }, [isOn]); 

  return (
    <div>
      <p>{isOn ? 'Effect is ON' : 'Effect is OFF'}</p>
      <button onClick={() => setIsOn(!isOn)}>Toggle Effect</button>
    </div>
  );
}

export default ConditionalEffect;