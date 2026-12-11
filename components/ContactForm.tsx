"use client";

import { useState } from "react";
import { contactDetails } from "@/lib/site-content";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
  const whatsappMessage = [
    "Hello Akin Construction, I would like to make an enquiry.",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Service: ${service}`,
    `Project details: ${message}`,
  ].join("\n");
  const whatsappNumber = contactDetails.phone.replace(/\D/g, "");
  const emailHref = `mailto:${contactDetails.email}?subject=${encodeURIComponent(
    "Website enquiry",
  )}&body=${encodeURIComponent(whatsappMessage)}`;

  return (
    <form
      className="contact-form"
      action={`https://wa.me/${whatsappNumber}`}
      method="get"
      target="_blank"
    >
      <input type="hidden" name="text" value={whatsappMessage} />
      <label htmlFor="enquiry-name">Your name</label>
      <input
        id="enquiry-name"
        type="text"
        autoComplete="name"
        maxLength={100}
        required
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <label htmlFor="enquiry-phone">Phone number</label>
      <input
        id="enquiry-phone"
        type="tel"
        autoComplete="tel"
        maxLength={30}
        required
        value={phone}
        onChange={(event) => setPhone(event.target.value)}
      />

      <label htmlFor="enquiry-service">Service you are interested in</label>
      <select
        id="enquiry-service"
        required
        value={service}
        onChange={(event) => setService(event.target.value)}
      >
        <option value="" disabled>
          Select a service
        </option>
        <option>Construction</option>
        <option>Engineering consultancy</option>
        <option>Architectural design</option>
        <option>Interior design</option>
        <option>Renovation</option>
        <option>Other</option>
      </select>

      <label htmlFor="enquiry-message">Project details</label>
      <textarea
        id="enquiry-message"
        maxLength={1000}
        required
        value={message}
        onChange={(event) => setMessage(event.target.value)}
      />

      <div className="contact-form-actions">
        <button type="submit">Continue to WhatsApp</button>
        <a className="contact-form-email" href={emailHref}>
          Send by email
        </a>
      </div>
      <p className="contact-form-note">
        Choose WhatsApp or email to send your enquiry with the details above.
      </p>
    </form>
  );
}
