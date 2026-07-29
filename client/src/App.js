import { useEffect, useState } from "react";

function App() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({
    lastName: "",
    firstName: "",
    email: "",
    age: ""
  });

  const fetchContacts = async () => {
    const res = await fetch("/api/contacts");
    const data = await res.json();
    setContacts(data);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("/api/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, age: Number(form.age) })
    });
    setForm({ lastName: "", firstName: "", email: "", age: "" });
    fetchContacts();
  };

  const handleDelete = async (id) => {
    await fetch(`/api/contacts/${id}`, { method: "DELETE" });
    fetchContacts();
  };

  return (
    <div style={{ maxWidth: 700, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>📇 MERN Azure Demo — Contacts</h1>

      <form onSubmit={handleSubmit} style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
        <input name="lastName"  placeholder="Last name"  value={form.lastName}  onChange={handleChange} required />
        <input name="firstName" placeholder="First name" value={form.firstName} onChange={handleChange} required />
        <input name="email"     placeholder="Email"      value={form.email}     onChange={handleChange} />
        <input name="age"       placeholder="Age" type="number" value={form.age} onChange={handleChange} />
        <button type="submit">Add</button>
      </form>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={th}>Last</th>
            <th style={th}>First</th>
            <th style={th}>Email</th>
            <th style={th}>Age</th>
            <th style={th}></th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((c) => (
            <tr key={c._id}>
              <td style={td}>{c.lastName}</td>
              <td style={td}>{c.firstName}</td>
              <td style={td}>{c.email}</td>
              <td style={td}>{c.age}</td>
              <td style={td}>
                <button onClick={() => handleDelete(c._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const th = { border: "1px solid #ddd", padding: 8, textAlign: "left" };
const td = { border: "1px solid #ddd", padding: 8 };

export default App;