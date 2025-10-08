import React, { useState } from 'react'

const Wreppar = ({children}) => {

    const [val,setval] = useState("")
    const [name,setname] = useState("")
    const [password,setpassword] = useState("")
    const [email,setemail] = useState("")



  return (
    <>
    <div>
       <div style={{color:"green",border:"5px solid green",width:"300px",margin:'10px'}}> 

{children}
    </div>

    <div> 

        <input type='text' placeholder='enter your name'  value={val} onChange={(event)=>setval(event.target.value)}/>

        <h2> {val}</h2>

        <button onClick={()=>setval("")}> clear value </button>
    </div>


    
    </div>
<div>

    <from>
        <label htmlFor=""> username</label>
<input type='text' value={name} onChange={(event)=>setname(event.target.value)} placeholder='enter value'/>
<br />
<br />
<label htmlFor="">  passsword</label>
<input type='password' value={password} onChange={(event)=>setpassword(event.target.value)} placeholder='enter password'/>
<br />
<br />
<label htmlFor=""> email </label>
<input type='email'   value={email} onChange={(event)=>setemail(event.target.value)} placeholder='email'/>
<br />
<br />
<button> Submit</button>

<button onClick={()=>{setemail('');setname('');setpassword('')}}> clear btn</button>
<h2>{name}</h2>
<h2>{password}</h2>
<h2>{email}</h2>


    </from>
</div>
</>

  )
}

export default Wreppar
