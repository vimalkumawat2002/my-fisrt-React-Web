import React, { useState, useEffect } from "react";
import "../AdminPanel.css";

const AdminPanel = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    pincode: "",
  });
  const [data, setData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // ✅ Load data from LocalStorage
  useEffect(() => {
    const savedData = localStorage.getItem("adminList");
    if (savedData) setData(JSON.parse(savedData));
  }, []);

  // 💾 Save data to LocalStorage
  useEffect(() => {
    localStorage.setItem("adminList", JSON.stringify(data));
  }, [data]);

  // 📋 Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ➕ Add or ✏️ Edit user
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.address || !form.pincode) {
      alert("Please fill all fields!");
      return;
    }

    if (editIndex !== null) {
      const updated = [...data];
      updated[editIndex] = form;
      setData(updated);
      setEditIndex(null);
    } else {
      setData([...data, form]);
    }

    setForm({ name: "", email: "", phone: "", address: "", pincode: "" });
  };

  // 🗑️ Delete user
  const handleDelete = (index) => {
    const filtered = data.filter((_, i) => i !== index);
    setData(filtered);
  };

  // ✏️ Edit user
  const handleEdit = (index) => {
    setForm(data[index]);
    setEditIndex(index);
  };

  return (
    <div className="admin-panel">
      <h2>🧾 Admin Panel - ToDo List</h2>

      <form onSubmit={handleSubmit} className="admin-form">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
        />
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
        />
        <input
          type="text"
          name="pincode"
          placeholder="Pincode"
          value={form.pincode}
          onChange={handleChange}
        />

        <button type="submit" className="btn-submit">
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </form>

      {/* ================= LIST SECTION ================= */}
      <div className="data-list">
        {data.length === 0 ? (
          <p className="empty">No records yet! Add new entries 👇</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Pincode</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.phone}</td>
                  <td>{item.address}</td>
                  <td>{item.pincode}</td>
                  <td>
                    <button className="btn-edit" onClick={() => handleEdit(index)}>✏️</button>
                    <button className="btn-delete" onClick={() => handleDelete(index)}>🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
