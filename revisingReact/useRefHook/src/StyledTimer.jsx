import React, { useState, useRef } from 'react';

function StyledTimer() {
  const [count, setCount] = useState(0);
  const timerRef = useRef(null); // to store timer ID

  const startTimer = () => {
    if (timerRef.current !== null) return; // prevent multiple intervals

    timerRef.current = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);
  };

  const stopTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const resetTimer = () => {
    stopTimer(); // stop interval
    setCount(0); // reset count
  };

  // 🎨 Inline styling
  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: '50px',
    fontFamily: 'Arial',
  };

  const boxStyle = {
    fontSize: '48px',
    fontWeight: 'bold',
    padding: '20px 40px',
    backgroundColor: '#f2f2f2',
    borderRadius: '12px',
    marginBottom: '20px',
    boxShadow: '0 0 8px rgba(0,0,0,0.1)',
  };

  const buttonStyle = {
    padding: '10px 20px',
    margin: '5px',
    fontSize: '16px',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
  };

  return (
    <div style={containerStyle}>
      <div style={boxStyle}>{count} sec</div>

      <div>
        <button
          style={{ ...buttonStyle, backgroundColor: '#4CAF50', color: 'white' }}
          onClick={startTimer}
        >
          Start
        </button>

        <button
          style={{ ...buttonStyle, backgroundColor: '#f44336', color: 'white' }}
          onClick={stopTimer}
        >
          Stop
        </button>

        <button
          style={{ ...buttonStyle, backgroundColor: '#2196F3', color: 'white' }}
          onClick={resetTimer}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default StyledTimer;
