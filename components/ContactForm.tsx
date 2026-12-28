"use client";

import { useState } from "react";
import { contactEmail } from "@/data/site";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();
    const message = String(data.get("message")).trim().replace(/\r?\n/g, "\r\n");

    const subject = `Message de ${name} depuis le portfolio`;
    const body = `${message}\r\n\r\n${name}\r\n${email}`;

    // Ouvre la messagerie du visiteur avec un email prérempli : c'est lui qui l'envoie.
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(
      `Votre messagerie va s'ouvrir : il ne reste qu'à envoyer l'email. Si rien ne s'ouvre, écrivez-moi à ${contactEmail}.`,
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="form-row">
        <label htmlFor="name">Nom</label>
        <input type="text" id="name" name="name" required />
      </div>
      <div className="form-row">
        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" required />
      </div>
      <div className="form-row">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={5} required></textarea>
      </div>
      <button type="submit" className="btn btn-primary">
        Envoyer le message
      </button>
      <p className="form-status" role="status">
        {status}
      </p>
    </form>
  );
}
