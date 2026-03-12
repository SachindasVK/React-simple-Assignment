import { useEffect, useState } from "react";
import React from 'react'


const Counter = () => {
    const [count, setCount] = useState(1)
    const [user, setUser] = useState("")
    useEffect(()=>{
        fetch(`https://jsonplaceholder.typicode.com/users/${count}`)
        .then((res)=>res.json())
        .then((data)=>setUser(data));
    },[count])
  return (
    <div>
      <h1>Count: {count}</h1>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
      <button onClick={()=>setCount(count + 1)}>+</button> 
      <button onClick={()=>setCount(count - 1)}>-</button>
    </div>
  )
}

export default Counter
