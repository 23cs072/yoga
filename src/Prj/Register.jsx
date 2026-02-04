import { useState, useEffect } from "react";

export const Registration = () => {
  const emptyForm = {
    id: null,
    name: "",
    age: "",
    phone: "",
    yogaClass: "",
    membership: "",
  };

  const [form, setForm] = useState(emptyForm);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("members")) || [];
    setUsers(saved);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let updated;
    if (form.id) {
      updated = users.map((u) => (u.id === form.id ? form : u));
      alert("Updated successfully");
    } else {
      updated = [...users, { ...form, id: Date.now() }];
      alert("Registered successfully");
    }

    setUsers(updated);
    localStorage.setItem("members", JSON.stringify(updated));
    setForm(emptyForm);
  };

  return (
    <div className="form-container">
      <h2>{form.id ? "Update Registration" : "New Registration"}</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <input name="age" placeholder="Age" value={form.age} onChange={handleChange} />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
        <input name="yogaClass" placeholder="Yoga Class" value={form.yogaClass} onChange={handleChange} />

        <select name="membership" value={form.membership} onChange={handleChange}>
          <option value="">Select Membership</option>
          <option>Bronze</option>
          <option>Silver</option>
          <option>Gold</option>
        </select>

        <button type="submit">
          {form.id ? "Update" : "Register"}
        </button>
      </form>
    </div>
  );
};
