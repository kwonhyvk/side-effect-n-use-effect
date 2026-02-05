import React, { useState, useEffect } from 'react';

function FetchDataOnStateChange() {
  const [category, setCategory] = useState('tech');
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(`https://api.example.com/data?category=${category}`)
      .then(response => response.json())
      .then(data => setData(data));
  }, [category]); 
  return (
    <div>
      <select onChange={(e) => setCategory(e.target.value)} value={category}>
        <option value="tech">Tech</option>
        <option value="sports">Sports</option>
        <option value="health">Health</option>
      </select>
      <div>{data ? JSON.stringify(data) : 'Loading data...'}</div>
    </div>
  );
}

export default FetchDataOnStateChange;