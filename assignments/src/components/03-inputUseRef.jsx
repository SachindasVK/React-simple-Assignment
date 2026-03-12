
import React, { useRef, useState } from 'react'

const InputUser = () => {
    const inputRef = useRef(null)
    const [value, setValue] = useState("")
    const inputDetails = () => {
        setValue(inputRef.current.value)
        console.log(inputRef.current.value)
    }
  return (
    <div>
        <h1>{value}</h1>
      <input type="text" ref={inputRef} />
      <button onClick={inputDetails}>click</button>
    </div>
  )
}

export default InputUser
