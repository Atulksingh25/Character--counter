   import React from 'react';
   
import CountdownTimer from './CountdownTimer.js'
import './App.css'; // Assuming you have an App.css file for styling
  // Adjust the path as necessary
function App() {
  const name = "React User"; // Example variable

  return (
    <div className="App">
      <CountdownTimer />
    </div>  
  );
} 

export default App;