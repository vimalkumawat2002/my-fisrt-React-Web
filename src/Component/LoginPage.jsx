
// import React, { useState } from "react";
// import { useTheme } from "../Context/ThemeContext";
// import { useNavigate } from "react-router";

// const LoginPage = ({ onLogin, onShowRegister }) => {
//   const { theme } = useTheme();
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate ()

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setError("");

//     if (!username || !password) {
//       setError("Please fill all fields!");
//       return;
//     }

//     // ✅ Check if user exists in localStorage
//     const users = JSON.parse(localStorage.getItem("users") || "[]");
//     const foundUser = users.find(
//       (u) => u.username === username && u.password === password
//     );

//     if (foundUser) {
//       onLogin(foundUser.username); // login success
// navigate('/')
      
//     } else {
//       setError("Invalid username or password!");
//     }
//   };

//   return (
//     <div className={`login-wrapper ${theme}`}>
//       <div className="register-card">
//         <h2>Welcome Back 👋</h2>
//         <p className="subtitle">Login to your account</p>

//         <form onSubmit={handleSubmit}>
//           {error && <p className="error-msg">{error}</p>}

//           <div className="input-group">
//             <label>Username</label>
//             <input
//               type="text"
//               placeholder="Enter username"
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//             />
//           </div>

//           <div className="input-group">
//             <label>Password</label>
//             <input
//               type="password"
//               placeholder="Enter password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//             />
//           </div>

//           <button type="submit" className="register-btn">
//             Login
//           </button>
//         </form>

//         <div className="footer">
//           <p>
//             Don’t have an account?{" "}
//             <span className="link-text" onClick={onShowRegister}>
//               Register
//             </span>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;


import React, { useState } from "react";
import { useTheme } from "../Context/ThemeContext";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa"; // 👀 icon

const LoginPage = ({ onLogin }) => {
  const { theme } = useTheme();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false); // ✅ show/hide state
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Please fill all fields!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const foundUser = users.find(
      (u) => u.username === username && u.password === password
    );

    if (foundUser) {
      onLogin(foundUser.username);
      navigate("/"); // redirect to home
    } else {
      setError("Invalid username or password!");
    }
  };

  const handleRegisterClick = () => {
    navigate("/register");
  };

  return (
    <div className={`login-wrapper ${theme}`}>
      <div className="register-card">
        <h2>Welcome Back 👋</h2>
        <p className="subtitle">Login to your account</p>

        <form onSubmit={handleSubmit}>
          {error && <p className="error-msg">{error}</p>}

          <div className="input-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="input-group password-group">
            <label>Password</label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <span
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <button type="submit" className="register-btn">
            Login
          </button>
        </form>

        <div className="footer">
          <p>
            Don’t have an account?{" "}
            <span className="link-text" onClick={handleRegisterClick}>
              Register
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

