import { useState } from 'react'
import { useEffect } from "react";
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
const [replays, setReplays] = useState([]);

 useEffect(() => {
   fetch("/api/replays")
       .then((res) => res.json())
       .then((data) => {
             setReplays(data);
             console.error(data);
           })
       .catch((err) => console.log(err));
 }, []);
  return (
   <div>
     <h1>Replays</h1>
   </div>
  )
}

export default App
