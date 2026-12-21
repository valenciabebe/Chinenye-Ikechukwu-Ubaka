import { useState } from "react";

import { isSupabaseConfigured, supabase } from "../supabaseClient.js";
import { wedding } from "../weddingData.js";

const emptyForm = {
  guestName: "",
  email: "",
  attendance: "Joyfully accepts",
  guestCount: "1",
  message: "",
  website: "",
};

export default function RSVP() {
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setErrorMessage("");

    if (!isSupabaseConfigured) {
      setStatus("error");
      setErrorMessage(
        "The RSVP service has not been connected yet. Please try again later."
      );
      return;
    }

    // Hidden field used as a basic spam honeypot.
    if (formData.website.trim() !== "") {
      setStatus("success");
      return;
    }

    setStatus("sending");

    const submission = {
      guest_name: formData.guestName.trim(),
      email: formData.email.trim(),
      attendance: formData.attendance,
      guest_count: Number(formData.guestCount),
      message: formData.message.trim() || null,
    };

    const { error } = await supabase
      .from("rsvps")
      .insert(submission);

    if (error) {
      console.error("Could not save RSVP:", error);

      setStatus("error");
      setErrorMessage(
        "We could not save your RSVP. Please try again."
      );
      return;
    }

    setStatus("success");
    setFormData(emptyForm);
  }

  return (
    <section className="rsvp-section" id="rsvp">
      <div className="rsvp-inner">
        <div className="rsvp-intro">
          <span className="section-eyebrow">KINDLY RESPOND</span>
          <h2>Will you join us?</h2>
          <p>{wedding.rsvpDeadline}</p>
        </div>

        <form className="rsvp-form" onSubmit={handleSubmit}>
          <label className="honeypot-field" aria-hidden="true">
            Website
            <input
              name="website"
              value={formData.website}
              onChange={handleChange}
              tabIndex="-1"
              autoComplete="off"
            />
          </label>

          <label>
            Your name
            <input
              name="guestName"
              value={formData.guestName}
              onChange={handleChange}
              placeholder="Full name"
              minLength="2"
              maxLength="120"
              required
            />
          </label>

          <label>
            Email address
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              maxLength="254"
              required
            />
          </label>

          <label>
            Will you be attending?
            <select
              name="attendance"
              value={formData.attendance}
              onChange={handleChange}
            >
              <option value="Joyfully accepts">Joyfully accepts</option>
              <option value="Regretfully declines">Regretfully declines</option>
            </select>
          </label>

          <label>
            Number of guests
            <select
              name="guestCount"
              value={formData.guestCount}
              onChange={handleChange}
            >
              <option value="1">1 guest</option>
              <option value="2">2 guests</option>
              <option value="3">3 guests</option>
              <option value="4">4 guests</option>
            </select>
          </label>

          <label className="form-full-width">
            A message for the couple (optional)
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="4"
              maxLength="1000"
              placeholder="Leave Chinenye and Ikechukwu a note..."
            />
          </label>

          <button
            className="gold-button form-full-width"
            type="submit"
            disabled={status === "sending"}
          >
            {status === "sending" ? "SENDING..." : "SEND RSVP"}
          </button>

          {status === "success" && (
            <p className="form-success form-full-width" role="status">
              Thank you! Your RSVP has been received.
            </p>
          )}

          {status === "error" && (
            <p className="form-error form-full-width" role="alert">
              {errorMessage}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
