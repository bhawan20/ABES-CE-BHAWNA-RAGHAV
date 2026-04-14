import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const App = () => {
  const [show, setShow] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/api/about')
      .then((res) => {
        setShow(res.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []); // Run only once

  return (
    <div>
      <nav>
        <h2>Student List</h2>
      </nav>
      <div id='dv'>
        {show.length > 0 ? (
          show.map((item) => (
            <div key={item.id} id='card'>
              <h3>{item.name}</h3>
              <h3>{item.class}</h3>
            </div>
          ))
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </div>
  );
};

export default App;
