"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const initialForm = {
  firstName: "",
  lastName: "",
  emailAddress: "",
  phoneNumber: "",
  service: "",
  message: "",
};

const fieldClass = "w-full min-w-0";

const ContactForm = () => {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus("sent");
        setFormData(initialForm);
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <form
      className="flex min-w-0 flex-col gap-5 rounded-2xl border border-white/10 bg-surface p-5 sm:p-8"
      onSubmit={handleSubmit}
    >
      <div>
        <h2 className="font-serif text-3xl text-ink">Send a note</h2>
        <p className="mt-2 text-sm leading-relaxed text-mist">
          Hiring managers and founders can reach me here. I reply directly.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block min-w-0 text-sm text-mist">
          First name
          <Input
            className={`mt-2 ${fieldClass}`}
            type="text"
            name="firstName"
            autoComplete="given-name"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
        </label>
        <label className="block min-w-0 text-sm text-mist">
          Last name
          <Input
            className={`mt-2 ${fieldClass}`}
            type="text"
            name="lastName"
            autoComplete="family-name"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
        </label>
        <label className="block min-w-0 text-sm text-mist">
          Email
          <Input
            className={`mt-2 ${fieldClass}`}
            type="email"
            name="emailAddress"
            autoComplete="email"
            value={formData.emailAddress}
            onChange={handleChange}
            required
          />
        </label>
        <label className="block min-w-0 text-sm text-mist">
          Phone
          <Input
            className={`mt-2 ${fieldClass}`}
            type="tel"
            name="phoneNumber"
            autoComplete="tel"
            value={formData.phoneNumber}
            onChange={handleChange}
          />
        </label>
      </div>
      <label className="block min-w-0 text-sm text-mist">
        Engagement
        <select
          id="service"
          name="service"
          value={formData.service}
          onChange={handleChange}
          required
          className="mt-2 flex h-12 w-full min-w-0 items-center rounded-md border border-[#6d7585] bg-[#1c1f27] px-4 text-base text-ink outline-none focus:border-accent"
        >
          <option value="">Select one</option>
          <option value="full">Full-time</option>
          <option value="part">Part-time</option>
          <option value="temp">Contract</option>
          <option value="others">Other</option>
        </select>
      </label>
      <label className="block min-w-0 text-sm text-mist">
        Message
        <Textarea
          className="mt-2 h-40 w-full min-w-0"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
        />
      </label>
      <Button type="submit" disabled={status === "sending"} className="w-full sm:w-auto">
        {status === "sending" ? "Sending" : "Send message"}
      </Button>
      {status === "sent" ? (
        <p className="text-sm text-ink" role="status">
          Message sent.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="text-sm text-ink" role="status">
          The form could not send. Use the email link instead.
        </p>
      ) : null}
    </form>
  );
};

export default ContactForm;
