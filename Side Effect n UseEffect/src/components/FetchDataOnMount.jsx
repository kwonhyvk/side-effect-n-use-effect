import React, { useState, useEffect } from 'react';

function FetchDataOnMount() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.example.com/data')
      .then(response => response.json())
      .then(data => {
        setData(data);
        setLoading(false);
      });
  }, []); 

  if (loading) return <p>Loading...</p>;

  return <div>Data: {JSON.stringify(data)}</div>;
}

export default FetchDataOnMount;