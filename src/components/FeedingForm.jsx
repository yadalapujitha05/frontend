import React, { useState } from "react";
import axios from "axios";

function FeedingForm() {
  const [form, setForm] = useState({
    fishType: "",
    feedType: "",
    quantity: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/feeding", form);
      setMessage("✅ Feeding record saved!");

      // Reset form
      setForm({
        fishType: "",
        feedType: "",
        quantity: ""
      });
    } catch (error) {
      console.error(error);
      setMessage("❌ Error saving data");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: 20 }}>
      <h2>Aquarium Feeding Log</h2>

      <input
        name="fishType"
        placeholder="Fish Type"
        value={form.fishType}
        onChange={handleChange}
        required
      /><br /><br />

      <input
        name="feedType"
        placeholder="Feed Type"
        value={form.feedType}
        onChange={handleChange}
        required
      /><br /><br />

      <input
        name="quantity"
        placeholder="Quantity (grams)"
        type="number"
        value={form.quantity}
        onChange={handleChange}
        required
      /><br /><br />

      <button type="submit">Save Feeding</button>

      {message && (
        <p style={{ marginTop: "10px", fontWeight: "bold" }}>{message}</p>
      )}
    </form>
  );
}

export default FeedingForm;
