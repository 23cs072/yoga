import { useState } from "react";

export const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! We will contact you soon.");
    setFormData({ name: "", email: "", phone: "" });
  };

  return (
    <div style={{ padding: 20, backgroundColor: "#fce4ec", margin: 20, borderRadius: 10 }}>
      <h2>Contact Details</h2>

      <p>Email: yoga@peace.com</p>
      <p>Phone: +91 8778476855</p>
      <p>Location: Pushpii Nagar</p>

      <h3>Working Hours</h3>
      <p>Weekdays: 6:00 AM – 8:00 PM</p>
      <p>Weekends: 7:00 AM – 5:00 PM</p>

      <h3>Send Request</h3>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} />
        <br /><br />

        <input name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} />
        <br /><br />

        <input name="phone" placeholder="Contact Number" value={formData.phone} onChange={handleChange} />
        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};
