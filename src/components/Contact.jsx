
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

function Contact() {
  const form = useRef();

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const sendEmail = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setStatus("Message sent successfully!");
      form.current.reset();

    } catch (error) {
      console.error(error);
      setStatus("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <h2>Contact <span>Me</span></h2>
          <p>Let's work together on something great!</p>
        </div>

        <div className="contact-content">

          <div className="contact-info">
            <h3>Let's Connect</h3>
            <p>
              I am looking for opportunities as a
              Java Full Stack Developer.
              Feel free to contact me.
            </p>

            <div className="contact-item">
              <span>📧</span>
              <div>
                <h4>Email</h4>
                <p>gademahesh0506@gmail.com</p>
              </div>
            </div>

            <div className="contact-item">
              <span>📱</span>
              <div>
                <h4>Phone</h4>
                <p>7028541625</p>
              </div>
            </div>

            <div className="contact-item">
              <span>📍</span>
              <div>
                <h4>Location</h4>
                <p>Pune, Maharashtra, India</p>
              </div>
            </div>

            <div className="social-links">
              <a href="https://github.com/MaheshGade7"
                target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href="https://www.linkedin.com/"
                target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>

          <form
            ref={form}
            className="contact-form"
            onSubmit={sendEmail}
          >
            <input
              type="text"
              name="user_name"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              name="user_email"
              placeholder="Your Email"
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
            />

            <textarea
              name="message"
              rows="6"
              placeholder="Your Message"
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send Message →"}
            </button>

            {status && (
              <p role="status">{status}</p>
            )}
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
