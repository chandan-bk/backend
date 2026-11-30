/*useEffect is a React Hook used to synchronize a component with 
something outside React, such as browser storage, a network 
request, a timer or an event subscription.*/

/*A Hook is a special React function that lets a function 
component use React features such as state and effects. 
Hook names begin with use.*/


import { useState, useEffect } from "react";

// PROPS: the parent passes in `name`
function Greeting({ name }) {
  return <h2>Hello, {name}!</h2>;
}

export default function App() {
  const [likes, setLikes] = useState(0);        // STATE: changes over time
  const [time, setTime] = useState(new Date()); // STATE: the current time

  useEffect(() => {                             // HOOK: runs after the first render
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);             // stops the timer when the component goes away
  }, []);

  return (
    <div>
      <Greeting name="prashanth" />
      <p>Time: {time.toLocaleTimeString()}</p>
      <button onClick={() => setLikes(likes + 1)}>👍 {likes}</button>
    </div>
  );
}