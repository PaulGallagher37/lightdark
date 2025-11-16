
import './App.css';
import { useState } from 'react';

function App() {

  const [theme, setTheme] = useState("light");


  function toggle() {
    if (theme === "light"){
      setTheme("dark")
    } else {
      setTheme("light")
    }
  };

  return (
    <div className="App">
      <h1 className={theme}>Light Mode / Dark Mode</h1> 
      <button onClick={() => toggle()}>Toggle</button>
    </div>
  );


};

export default App;
