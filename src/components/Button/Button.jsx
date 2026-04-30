import React, { useState } from 'react';

export default function Button() {
  const [boxColor, setBoxColor] = useState('');

  return (
    <div style={{ textAlign: 'center' }}>
      {/* Heading */}
      <h1 style={{ textAlign: "center" }}>
        Color
      </h1>

      
      {/* Color Box */}
      <div
        style={{
          width: '200px',
          height: '210px',
          backgroundColor: boxColor,
          margin: '0 auto 20px auto',
          border: '2px solid black',
        }}
      ></div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
        <button
          onClick={() => setBoxColor('pink')}
          className="btn btn-danger"
        >
          Pink
        </button>

        <button
          onClick={() => setBoxColor('lightblue')}
          className="btn btn-primary"
        >
          Blue
        </button>
      </div>

    </div>
  );
}