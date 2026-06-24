import React, { useEffect, useState } from 'react'
import Greeting from './Greeting';

export default function () {
 const [name, setName] = useState("Sumit");
 const [color, setColor] = useState("Red");
 const [count, setCount] = useState(0);

 useEffect(() => {
  setTimeout(() => {
    setCount((count) => count + 1);
  }, 1000)
});
  return (
    <div>
      <h1>Good evening, {name}!</h1>
      <Greeting name={name}/>
      <button onClick={() => setName("Disha")}>Change a name</button>
      <h2>My fav color is {color}</h2>
      <button onClick={() => setColor("Yello")}>Change a color</button>
      <h2>count {count}</h2>
      <button onClick={() => setCount(count + 1)}>count</button>
      <h1>The time start now {count} !</h1>

    </div>
  )
}
