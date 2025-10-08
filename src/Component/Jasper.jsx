import React from 'react'

const Jasper = ({ names,childern}) => {


  let userobj = {
    username: "vimal",
    age: 29,
    email: "guddu@gmail.com"
  }


 
  return (
    <>
    <div>


      <h1>{ names[0]}</h1>
      <h1>{ names[1]}</h1>
      <h1>{ names[2]}</h1>
      <h1>{ names[3]}</h1>
      <h1>Today</h1>
      <p>Name: {userobj.username}</p>
      <p>Age: {userobj.age}</p>
      <p>Email: {userobj.email}</p>
      <hr />  

      <h1> Name ={userobj.username}</h1>
    </div>  

    <div style={{color:"green",border:"5px solid green",width:"300px"}}> 
{/* <h1> Hello everyone</h1> */}
{childern}
    </div>
    </>
  )

}

export default Jasper
