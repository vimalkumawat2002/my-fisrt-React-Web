// import React, { useState } from "react";
// import { useTheme } from "../Context/ThemeContext";

// const RegisterPage = ({ onRegister }) => {
//   const { theme } = useTheme();
//   const [form, setForm] = useState({
//     username: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setSuccess("");

//     if (!form.username || !form.email || !form.password || !form.confirmPassword) {
//       setError("All fields are required!");
//       return;
//     }

//     if (form.password !== form.confirmPassword) {
//       setError("Passwords do not match!");
//       return;
//     }

//     setLoading(true);
//     await new Promise((res) => setTimeout(res, 1000));
//     setLoading(false);
//     setSuccess("Registration successful! 🎉");

//     setTimeout(() => {
//       onRegister(); // back to login
//     }, 1200);
//   };

//   return (
//     <div className={`register-wrapper ${theme}`}>
//       <div className="register-card">
//         <h2>Create Account ✨</h2>
//         <p className="subtitle">Join our awesome community!</p>

//         <form onSubmit={handleSubmit}>
//           {error && <p className="error-msg">{error}</p>}
//           {success && <p className="success-msg">{success}</p>}

//           <div className="input-group">
//             <label>Username</label>
//             <input
//               type="text"
//               name="username"
//               placeholder="Enter your username"
//               value={form.username}
//               onChange={handleChange}
//               disabled={loading}
//             />
//           </div>

//           <div className="input-group">
//             <label>Email</label>
//             <input
//               type="email"
//               name="email"
//               placeholder="Enter your email"
//               value={form.email}
//               onChange={handleChange}
//               disabled={loading}
//             />
//           </div>

//           <div className="input-group">
//             <label>Password</label>
//             <input
//               type="password"
//               name="password"
//               placeholder="Create password"
//               value={form.password}
//               onChange={handleChange}
//               disabled={loading}
//             />
//           </div>

//           <div className="input-group">
//             <label>Confirm Password</label>
//             <input
//               type="password"
//               name="confirmPassword"
//               placeholder="Confirm password"
//               value={form.confirmPassword}
//               onChange={handleChange}
//               disabled={loading}
//             />
//           </div>

//           <button type="submit" className="register-btn" disabled={loading}>
//             {loading ? "Registering..." : "Register"}
//           </button>
//         </form>

//         <div className="footer">
//           <p>
//             Already have an account?{" "}
//             <span className="link-text" onClick={onRegister}>
//               Back to Login
//             </span>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default RegisterPage;





import React, { useState } from "react";
import { useTheme } from "../Context/ThemeContext";
import { FaEye, FaEyeSlash } from "react-icons/fa"; // 👀 icon

const RegisterPage = ({ onRegister }) => {
  const { theme } = useTheme();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ✅ Show/hide password state
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!form.username || !form.email || !form.password || !form.confirmPassword) {
      setError("All fields are required!");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const existingUser = users.find((u) => u.username === form.username);
    if (existingUser) {
      setError("Username already exists! Try another one.");
      return;
    }

    users.push({
      username: form.username,
      email: form.email,
      password: form.password,
    });

    localStorage.setItem("users", JSON.stringify(users));

    setLoading(true);
    await new Promise((res) => setTimeout(res, 1000));
    setLoading(false);
    setSuccess("Registration successful! 🎉");

    setTimeout(() => {
      onRegister(); // back to login
    }, 1200);
  };

  return (
    <div className={`register-wrapper ${theme}`}>
      <div className="register-card">
        <h2>Create Account ✨</h2>
        <p className="subtitle">Join our awesome community!</p>

        <form onSubmit={handleSubmit}>
          {error && <p className="error-msg">{error}</p>}
          {success && <p className="success-msg">{success}</p>}

          <div className="input-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              placeholder="Enter your username"
              value={form.username}
              onChange={handleChange}
              disabled={loading}
            />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              disabled={loading}
            />
          </div>

          <div className="input-group password-group">
            <label>Password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Create password"
              value={form.password}
              onChange={handleChange}
              disabled={loading}
            />
            <span
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <div className="input-group password-group">
            <label>Confirm Password</label>
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm password"
              value={form.confirmPassword}
              onChange={handleChange}
              disabled={loading}
            />
            <span
              className="password-toggle"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <button type="submit" className="register-btn" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <div className="footer">
          <p>
            Already have an account?{" "}
            <span className="link-text" onClick={onRegister}>
              Back to Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
