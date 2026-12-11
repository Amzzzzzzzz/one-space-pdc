
import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setStatus("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setStatus("");

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: "393008b1-5d91-4cf9-ac66-bdc6c17ec3d5",
            subject: "New Inquiry - One Space PDC",
            from_name: "One Space PDC Website",
            ...form,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Submission failed"
        );
      }

      setStatus("success");

      setForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        message: "",
      });

    } catch (error) {
      console.error("Submission Error:", error);
      setStatus("error");

    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact">

      <h2>Let's Discuss Your Next Project</h2>

      <p className="contactIntro">
        Whether you're planning a new facility, redesigning an existing
        workspace, or looking to optimize your current environment,
        we'd love to hear from you.
      </p>

      <div className="contactContainer">

        <div className="contactInfo">

          <h3>Get In Touch</h3>

          <p>
            Tell us about your project and we'll get back to you as
            soon as possible.
          </p>

          <div className="infoItem">
            <strong>Email</strong>
            <span>OneSpacePDC@yahoo.com</span>
          </div>

          <div className="infoItem">
            <strong>Phone</strong>
            <span>(214) 960-8498</span>
          </div>

          <div className="infoItem">
            <strong>Location</strong>
            <span>United States</span>
          </div>

        </div>

        <form
          className="contactForm"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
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
            name="company"
            placeholder="Company (Optional)"
            value={form.company}
            onChange={handleChange}
          />

          <select
            name="service"
            value={form.service}
            onChange={handleChange}
            required
          >

            <option value="">
              Select a Service
            </option>

            <option value="Space Audit">
              Space Audit
            </option>

            <option value="Space Planning & Design">
              Space Planning & Design
            </option>

            <option value="Master Planning">
              Master Planning
            </option>

            <option value="Consultation">
              Consultation
            </option>

          </select>

          <textarea
            rows="6"
            name="message"
            placeholder="Tell us about your project..."
            value={form.message}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Sending..."
              : "Send Inquiry"}
          </button>

          <div aria-live="polite">
            {status === "success" && (
              <div className="formSuccess">
                <strong>✓ Thank you for your inquiry!</strong>
                <p>
                  Your message has been sent successfully.
                  Our team will be in touch with you shortly.
                </p>
              </div>
            )}

            {status === "error" && (
              <div className="formError">
                <strong>Unable to send your inquiry.</strong>
                <p>
                  Please try again or contact us directly by email.
                </p>
              </div>
            )}
          </div>

        </form>

      </div>

    </section>
  );
}

export default Contact;

