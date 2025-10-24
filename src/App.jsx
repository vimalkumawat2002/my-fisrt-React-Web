// import React from 'react'
// // import { Link, Route, Routes } from 'react-router-dom'

// // import Home1 from './Component/Home1'
// // import About from './Component/About'
// // import Login from './Component/Login'
// // import PAgeNotFound from './Component/PAgeNotFound'
// // import College from './Component/College'
// // import TuduList from './Component/TuduList'
// // import ProfileCard from './Component/ProfileCard'
// // import UserInfoCard from './Component/UserInfoCard'
// // import Counterapp from './Component/Counterapp'
// // import LoginToggle from './Component/LoginToggle'

// // import LoginForm from './Component/LoginForm'
// // import JokeApp from './Component/JokeApp'
// // import Timer from './Component/TImer'
// import LIght from './Component/LIght'
// const App = () => {
//   // let collagename = ['let', 'au', 'nit', 'mnit']
// // const user = {
// //     name: "Vimal Kumawat",
// //     age: 24,
// //     email: "vimal@gmail.com",
// //     phone: "+91-9784999703",
// //     address: "Jaipur, Rajasthan, India",
// //     avatar: "https://randomuser.me/api/portraits/men/75.jpg",
// //   };
//   return (
//     <>
//     {/* <div style={{ display: "flex", justifyContent: "center" }}>
//       <UserInfoCard {...user} />
//     </div> */}
//       {/* <nav>
//         <Link to="/Home1">Home1</Link> |{" "}
//         <Link to="/About">About</Link> |{" "}
//         <Link to="/Login">Login</Link>
//         <Link to="/College"> College</Link>

//       </nav> */}

//       {/* <Routes>
//         <Route path="/Home1" element={<Home1 />} />
//         <Route path="/About" element={<About />} />
//         <Route path="/Login" element={<Login />} />
//         <Route path="/College" element={<College />} />
//         <Route path="/*" element={<PAgeNotFound/>} />
//       </Routes> */}

//         {/* <Home/>
//         <Practicepage/>
//         <Profile/>
//         <UserInfo/>
//         <LoginPage/>
//         <Login/>

//         <Jasper names={collagename} />
//         <Wreppar>
//           <h1> Hello everyone</h1>
//         </Wreppar>
//         <Wreppar>
//           <h1> Hello Vimal</h1>
//           <h2 style={{color:'yellow'}}> hii Guddu</h2>
//         </Wreppar>
//         <Skill/>
//         <Map/> */

//         // <TuduList/>
//         // <ProfileCard name="Vimal Kumawat"
//         // age={29}
//         // email="vimal@gmail.com"
//         // image="https://randomuser.me/api/portraits/men/75.jpg"
//         // mob="9784999703"

//         // ></ProfileCard>

//         // <UserInfoCard/>

//       // <Counterapp/>
//       // <LoginToggle/>
//       // <LoginForm/>

//       // <Timer/>
//       // < JokeApp/>
//       <LIght/>
//         }

//     </>
//   )
// }

// src/App.jsx
// 


// import React, { useState, useEffect } from "react";
// import LoginPage from "./Component/LoginPage";
// import RegisterPage from "./Component/RegisterPage";
// import HomePage from "./Component/HomePage";

// function App() {
//   const [user, setUser] = useState(null);
//   const [showRegister, setShowRegister] = useState(false);

//   // ✅ Check if user already logged in (auto-login)
//   useEffect(() => {
//     const savedUser = localStorage.getItem("loggedInUser");
//     if (savedUser) {
//       setUser(savedUser);
//     }
//   }, []);

//   // ✅ Handle login
//   const handleLogin = (username) => {
//     localStorage.setItem("loggedInUser", username); // Save in localStorage
//     setUser(username);
//   };

//   // ✅ Handle logout
//   const handleLogout = () => {
//     localStorage.removeItem("loggedInUser"); // Clear saved user
//     setUser(null);
//   };

//   // ✅ Toggle between Login and Register
//   const handleShowRegister = () => {
//     setShowRegister(true);
//   };

//   const handleShowLogin = () => {
//     setShowRegister(false);
//   };

//   // ✅ Render correct page
//   if (user) {
//     return <HomePage username={user} onLogout={handleLogout} />;
//   }

//   return (
//     <div>
//       {showRegister ? (
//         <RegisterPage onRegister={handleShowLogin} />
//       ) : (
//         <LoginPage onLogin={handleLogin} onShowRegister={handleShowRegister} />
//       )}
//     </div>
//   );
// }

// export default App;




// import React, { useState, useEffect } from "react";
// import { ThemeProvider } from "./Context/ThemeContext";
// import RegisterPage from "./Component/RegisterPage";
// import LoginPage from "./Component/LoginPage";
// import HomePage from "./Component/HomePage";// ✅ Optional - तुम चाहो तो simple Home section भी रख सकते हो

// function App() {
//   const [user, setUser] = useState(null);
//   const [page, setPage] = useState("login"); // "login" | "register" | "home"

//   // ✅ Auto-login if user is already saved
//   useEffect(() => {
//     const savedUser = localStorage.getItem("loggedInUser");
//     if (savedUser) {
//       setUser(savedUser);
//       setPage("home");
//     }
//   }, []);

//   // ✅ Handle login (from LoginPage)
//   const handleLogin = (username) => {
//     localStorage.setItem("loggedInUser", username); // Save login
//     setUser(username);
//     setPage("Home");
//   };

//   // ✅ Handle logout
//   const handleLogout = () => {
//     localStorage.removeItem("loggedInUser");
//     setUser(null);
//     setPage("login");
//   };

//   // ✅ Register page → login redirect
//   const handleRegisterSuccess = () => {
//     setPage("login");
//   };

//   return (
//     <ThemeProvider>
//       <App/>
//       <div className="app-container">
//         {page === "register" && (
//           <RegisterPage onRegister={handleRegisterSuccess} />
//         )}

//         {page === "login" && (
//           <LoginPage
//             onLogin={handleLogin}
//             goToRegister={() => setPage("register")}
//           />
//         )}

//         {page === "Home" && (
//           user ? (
//             <HomePage username={user} onLogout={handleLogout} />
//           ) : (
//             <div className="Home">
//               <h2>Welcome, Guest! 👋</h2>
//               <button onClick={() => setPage("login")}>Login Again</button>
//             </div>
//           )
//         )}
//       </div>
//     </ThemeProvider>
//   );
// }

// export default App;



// import React, { useState, useEffect } from "react";
// import { ThemeProvider } from "./Context/ThemeContext";
// import RegisterPage from "./Component/RegisterPage";
// import LoginPage from "./Component/LoginPage";
// import HomePage from "./Component/HomePage";

// function App() {
//   const [user, setUser] = useState(null);
//   const [page, setPage] = useState("login"); // "login" | "register" | "home"

//   // ✅ Auto-login if user already saved
//   useEffect(() => {
//     const savedUser = localStorage.getItem("loggedInUser");
//     if (savedUser) {
//       setUser(savedUser);
//       setPage("Home");
//     }
//   }, []);

//   // ✅ Handle login (from LoginPage)
//   const handleLogin = (username) => {
//     localStorage.setItem("loggedInUser", username); // Save login
//     setUser(username);
//     setPage("Home");
//   };

//   // ✅ Handle logout
//   const handleLogout = () => {
//     localStorage.removeItem("loggedInUser");
//     setUser(null);
//     setPage("login");
//   };

//   // ✅ Register page → login redirect
//   const handleRegisterSuccess = () => {
//     setPage("login");
//   };

//   return (
//     <ThemeProvider>
//       <div className="app-container">
//         {page === "register" && (
//           <RegisterPage onRegister={handleRegisterSuccess} />
//         )}

//         {page === "login" && (
//           <LoginPage
//             onLogin={handleLogin}
//             onShowRegister={() => setPage("register")}
//           />
//         )}

//         {page === "Home" &&
//           (user ? (
//             <HomePage username={user} onLogout={handleLogout} />
//           ) : (
//             <div className="Home">
//               <h2>Welcome, Guest! 👋</h2>
//               <button onClick={() => setPage("login")}>Login Again</button>
//             </div>
//           ))}
//       </div>
      
//     </ThemeProvider>
    
//   );
// }

// export default App;



// import React, { useState, useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import { ThemeProvider } from "./Context/ThemeContext";

// // 🧱 Pages
// import RegisterPage from "./Component/RegisterPage";
// import LoginPage from "./Component/LoginPage";
// import HomePage from "./Component/HomePage";
// import About from "./Component/About";
// import Skills from "./Component/Skills";
// import Projects from "./Component/Projects";
// import Contact from "./Component/Contact";
// import AdminPage from "./Component/AdminPanel";
// import Navbar from "./Component/Navbar";

// function App() {
//   const [user, setUser] = useState(null);

//   // ✅ Auto-login if user already saved
//   useEffect(() => {
//     const savedUser = localStorage.getItem("loggedInUser");
//     if (savedUser) setUser(savedUser);
//   }, []);

//   // ✅ Handle login (from LoginPage)
//   const handleLogin = (username) => {
//     localStorage.setItem("loggedInUser", username);
//     setUser(username);
//   };

//   // ✅ Handle logout
//   const handleLogout = () => {
//     localStorage.removeItem("loggedInUser");
//     setUser(null);
//   };

//   // ✅ Register page → login redirect
//   const handleRegisterSuccess = () => {
//     window.location.href = "/login";
//   };

//   return (
//     <ThemeProvider>
//       <Router>
//         <div className="app-container">
//           {user && <Navbar onLogout={handleLogout} />}

//           <Routes>
//             {/* ✅ Public Routes */}
//             <Route path="/register" element={<RegisterPage onRegister={handleRegisterSuccess} />} />
//             <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />

//             {/* ✅ Protected Routes */}
//             {user ? (
//               <>
//                 <Route path="/" element={<HomePage username={user} onLogout={handleLogout} />} />
//                 <Route path="/about" element={<About />} />
//                 <Route path="/skills" element={<Skills />} />
//                 <Route path="/projects" element={<Projects />} />
//                 <Route path="/contact" element={<Contact />} />
//                 <Route path="/admin" element={<AdminPage />} />
//               </>
//             ) : (
//               <Route path="*" element={<Navigate to="/login" replace />} />
//             )}
//           </Routes>
//         </div>
//       </Router>
//     </ThemeProvider>
//   );
// }

// export default App;


import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "./Context/ThemeContext";

// Pages
import RegisterPage from "./Component/RegisterPage";
import LoginPage from "./Component/LoginPage";
import HomePage from "./Component/HomePage";
import About from "./Component/About";
import Skills from "./Component/Skills";
import Projects from "./Component/Projects";
import Contact from "./Component/Contact";
import AdminPage from "./Component/AdminPanel";
import Navbar from "./Component/Navbar";

function App() {
  const [user, setUser] = useState(null);

  // ✅ Auto-login if user already saved
  useEffect(() => {
    const savedUser = localStorage.getItem("loggedInUser");
    if (savedUser) setUser(savedUser);
  }, []);

  // ✅ Handle login
  const handleLogin = (username) => {
    localStorage.setItem("loggedInUser", username);
    setUser(username);
  };

  // ✅ Handle logout
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
  };

  // ✅ Handle register success
  const handleRegisterSuccess = () => {
    window.location.href = "/login";
  };

  return (
    <ThemeProvider>
      <Router>
        <div className="app-container">
          {/* ✅ Show Navbar only if logged in */}
          {user && <Navbar  username={user} onLogout={handleLogout} />}

          <Routes>
            {/* Public Routes */}
            <Route path="/register" element={<RegisterPage onRegister={handleRegisterSuccess} />} />
            <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />

            {/* Protected Routes */}
            {user ? (
              <>
                <Route path="/" element={<HomePage username={user} onLogout={handleLogout} />} />
                <Route path="/about" element={<About />} />
                <Route path="/skills" element={<Skills />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/admin" element={<AdminPage />} />
              </>
            ) : (
              // If not logged in, redirect all unknown routes to login
              <Route path="*" element={<Navigate to="/login" replace />} />
            )}
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
