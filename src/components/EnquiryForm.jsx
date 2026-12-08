import { WhatsAppIcon } from "./WhatsApp";
import React, { useState } from "react";
export default function EnquiryForm() {
  const params = new URLSearchParams(
    typeof window === "undefined" ? "" : window.location.search,
  );
  const initial = params.get("topic");
  const [topic, setTopic] = useState(
    [
      "Elder care",
      "Patient care",
      "Daily assistance",
      "Equipment",
      "General enquiry",
    ].includes(initial)
      ? initial
      : "",
  );
  const care = ["Elder care", "Patient care", "Daily assistance"].includes(
    topic,
  );
  const initialMessage =
    params.get("service") && initial === topic && topic !== "Equipment"
      ? "I would like to enquire about " +
        params.get("service").slice(0, 100) +
        "."
      : "";
  const date = new Date();
  const today = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
  function validateMobile(event) {
    const mobile = event.target;
    const number = mobile.value.replace(/[\s().-]/g, "");
    const valid =
      /^(?:[6-9]\d{9}|0[6-9]\d{9}|91[6-9]\d{9}|\+91[6-9]\d{9})$/.test(number) ||
      (/^\+[1-9]\d{6,14}$/.test(number) && !number.startsWith("+91"));
    mobile.setCustomValidity(
      mobile.value && !valid
        ? "Enter a valid Indian mobile number or an international number starting with + and its country code."
        : "",
    );
  }

  function submit(event) {
    const enquiry = event.currentTarget;
    event.preventDefault();
    for (const input of [enquiry.elements.name, enquiry.elements.area])
      input.value = input.value.trim();
    validateMobile({ target: enquiry.elements.mobile });
    if (!enquiry.reportValidity()) return;

    const fields = new FormData(enquiry);
    const labels = {
      name: "Name",
      mobile: "Callback number",
      area: "Locality",
      topic: "Topic",
      schedule: "Preferred schedule",
      item: "Equipment needed",
      start: "Preferred start date",
      callback: "Best time to call",
      message: "Additional details",
    };
    const lines = ["Hello Om Shiv, I would like to make an enquiry."];
    for (const [key, value] of fields) {
      if (value.trim()) lines.push(labels[key] + ": " + value.trim());
    }
    const destination = new URL("https://wa.me/916397828328");
    destination.searchParams.set("text", lines.join("\n"));
    window.location.assign(destination);
  }
  return (
    <form id="care-enquiry" onSubmit={submit}>
      <fieldset>
        <legend>Your contact details</legend>
        <label>
          Your name
          <input name="name" autoComplete="name" maxLength="80" required />
        </label>
        <label>
          Mobile number
          <input
            name="mobile"
            onInput={validateMobile}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength="32"
            aria-describedby="mobile-hint"
            required
          />
        </label>
        <small id="mobile-hint">
          Enter a 10-digit Indian number, or include the country code for an
          international number.
        </small>
        <label>
          Locality
          <input
            name="area"
            defaultValue={params.get("area")?.slice(0, 120)}
            maxLength="120"
            placeholder="Where is support needed?"
            required
          />
        </label>
      </fieldset>
      <fieldset>
        <legend>What do you need?</legend>
        <label>
          Enquiry topic
          <select
            name="topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            required
          >
            <option value="">Choose a topic</option>
            <option>Elder care</option>
            <option>Patient care</option>
            <option>Daily assistance</option>
            <option>Equipment</option>
            <option>General enquiry</option>
          </select>
        </label>
        <label data-branch="care" hidden={!care}>
          Preferred schedule (optional)
          <select name="schedule" disabled={!care}>
            <option value="">Choose a schedule</option>
            <option>One visit</option>
            <option>Daytime support</option>
            <option>Overnight support</option>
            <option>Still deciding</option>
          </select>
        </label>
        <label data-branch="equipment" hidden={topic !== "Equipment"}>
          Equipment needed (optional)
          <input
            name="item"
            defaultValue={params.get("item")?.slice(0, 120)}
            disabled={topic !== "Equipment"}
            maxLength="120"
            placeholder="For example, a folding wheelchair"
          />
        </label>
        <label>
          Preferred start date (optional)
          <input type="date" name="start" min={today} />
        </label>
        <label>
          Best time to call (optional)
          <select name="callback">
            <option value="">No preference</option>
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Evening</option>
          </select>
        </label>
        <label>
          Anything else? (optional)
          <textarea
            name="message"
            defaultValue={initialMessage}
            rows="3"
            maxLength="600"
            placeholder="Tell us what would help your family."
          ></textarea>
        </label>
      </fieldset>
      <button className="button" type="submit">
        <WhatsAppIcon /> Review in WhatsApp
      </button>
    </form>
  );
}
