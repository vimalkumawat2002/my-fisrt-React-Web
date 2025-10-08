import React, { useState } from 'react'

const Practice = () => {
  const [counter, setCounter] = useState(0)
 const [ fruit,setfruit] = useState("apple")

 
 const handelfruit=()=>{
    setfruit("banana")
 
 }
    const[Display,setDisplay]= useState(true)

  return (
    <div>

        <h2> toggle in react js </h2>
        <button onClick={()=>setDisplay(!Display)}> toggle</button>

        { Display? <h2>anil Sidhu</h2> :null }


      <h1>Increment Counter: {counter}</h1>
      <h1>{fruit}</h1>
      <button onClick={handelfruit}>Change fruit name</button>
      <button onClick={() => setCounter(counter - 1)}>Decrement -1</button>
      <button onClick={() => setCounter(counter + 1)}>Increment +1</button>
    </div>
  )
}

export function Profile() {
    const username ="Vimal";
  return (
    <div>
      <h2>{username}</h2>
    </div>
  )

}

export function Setting() {

    let x= 20
    let y= 10
  return (
    <div>
      <h2>Setting</h2>

      <button onClick={()=>alert("Hello vimal")}> Click me</button>
      <h1>{10+20+30}</h1>
      <h2> {x*y}</h2>
    </div>
  )
}

 export function UserInfo() {
  const userobj = {
    name: "Vimal",
    email: "guddu@gmail",
    age:"29"
  }

  return (
    <h2>{userobj.email}</h2>
  )
}

export default Practice
