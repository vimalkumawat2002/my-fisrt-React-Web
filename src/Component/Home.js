import React from 'react'  

import MyImage from '../Assest/download (1).jpeg'
import MyImage1 from '../Assest/download.jpeg'
import { FaBeer } from "react-icons/fa";
import { MdHome } from "react-icons/md";





export const Home = () => {
  return (
    <>


    
    <div>
         <nav className="navbar">
      <h2 className="logo">MyProfile</h2>
      <ul className="nav-links">
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
    </nav>

        <h1> Vimal</h1>
         <h1> GUddu</h1>
<p style={{color:"pink"}}> Vimal Kumawat</p>

<img src={MyImage} /> 

<img src={MyImage1}/>

 <p>Cheers! <FaBeer color="orange" size={40} /></p>
      <p>Home Page <MdHome color="blue" size={40} /></p>

      <button class="main"> Click Me</button>



    </div>

     <div className="profile-container">
      <img
        src="https://via.placeholder.com/150"
        alt="profile"
        className="profile-pic"
      />
      <h1>Vimal Kumawat</h1>
      <p>React.js Developer | JavaScript Enthusiast</p>
      <button className="edit-btn">Edit Profile</button>

      <label> Name   </label>
      <input type='text' placeholder='enter your Name'/>
      <br></br>


 <label>   Password  </label>
      <input type='password' placeholder='enter your password'/>

      <p> Fruit Name</p>
<ol type='i'>

  <li>
    mango
  </li>
<li>
    apple
  </li>
<li>
  orange
  </li>

<li>
  graps
  </li>

  <li>
    mango
  </li>


</ol>

<ul>
<li> vimal</li>
<li> GUddu</li>
<li> Neha</li>
<li> vimal</li>




</ul>

<table border={2}>
<tr>
<th>

  Name
</th>

<th>

Father Name
</th>

<th>

mother Name
</th>
<th>
  Sister Name
  </th>

</tr>

<tr>


  <td> Vimal </td>
  <td> BAbu lal  </td>
  <td> Anita   </td>
  <td> Neha</td>
</tr>



  


</table>
{/* <video src='6332464-uhd_4096_2160_25fps.mp4' controls autoPlay/>  


<video src='/6332464-uhd_4096_2160_25fps.mp4' controls autoPlay  muted loop/>

<video src='C:\Users\guddu\Downloads\2.mp4' controls autoPlay  loop/> */}

<video  controls autoPlay height= "300px" height= "300px"> 
  <source src='9216735-uhd_3840_2160_24fps.mp4'/>
</video>


{/* <audio controls autoPlay loop>
  <source src='mixkit-crickets-and-insects-in-the-wild-ambience-39.wav'/>
</audio> */}

{/* 
<audio controls autoPlay>
  <source src="horse.ogg" type="audio/ogg">
 
</audio> */}


{/* <audio controls autoPlay  loop >
  <source src=" C:\Users\guddu\Downloads\mixkit-crickets-and-insects-in-the-wild-ambience-39.wav"/>
</audio> */}
{/* <audio controls autoPlay loop>
  <source src="/public/audio.wav" type="audio/wav" />
  Your browser does not support the audio element.
</audio> */}


<audio controls autoPlay loop>
  <source src='/public/audio.wav'/>


</audio>

    </div>
    
    </>
  )
}

