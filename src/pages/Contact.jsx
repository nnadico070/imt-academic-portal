import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (status.type) setStatus({ type: "", text: "" });
  };

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setStatus({
        type: "error",
        text: "Please fill in your name, email and message.",
      });
      return;
    }

    if (!validateEmail(email)) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    setLoading(true);
    setStatus({ type: "", text: "" });

    try {
      await addDoc(collection(db, "contacts"), {
        name,
        email,
        subject,
        message,
        read: false,
        createdAt: serverTimestamp(),
      });

      setStatus({
        type: "success",
        text: "✅ Thanks — your message has been received.",
      });

      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error("Contact submit error:", err);
      setStatus({
        type: "error",
        text: "❌ Error sending message — please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <h2>Contact Us</h2>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="name">Full name</label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Your full name"
          value={form.name}
          onChange={handleChange}
          maxLength={80}
        />

        <label htmlFor="email">Email address</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={handleChange}
          maxLength={120}
        />

        <label htmlFor="subject">Subject (optional)</label>
        <input
          id="subject"
          name="subject"
          type="text"
          placeholder="Short subject"
          value={form.subject}
          onChange={handleChange}
          maxLength={120}
        />

        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          placeholder="How can we help?"
          value={form.message}
          onChange={handleChange}
          rows={6}
          maxLength={2000}
        />

        {status.text && (
          <p className={`message ${status.type === "success" ? "success" : "error"}`}>
            {status.text}
          </p>
        )}

        <div className="btn-row">
          <button type="submit" className="send-btn" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
          </button>
          <button
            type="button"
            className="clear-btn"
            onClick={() => {
              setForm({ name: "", email: "", subject: "", message: "" });
              setStatus({ type: "", text: "" });
            }}
            disabled={loading}
          >
            Clear
          </button>
        </div>
      </form>
    </div>
  );
}
