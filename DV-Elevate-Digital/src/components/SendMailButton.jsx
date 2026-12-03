import { useRef, useState } from "react";

export default function SendMailButton({ fields }) {
  const busy = useRef(false);
  const [status, setStatus] = useState("ready");

  async function send() {
    if (busy.current) return;
    busy.current = true;
    setStatus("sending");
    try {
      const response = await fetch("/api/send-mail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const result = await response.json();
      if (response.ok && result.ok === true) {
        setStatus("sent");
        return;
      }
      setStatus(response.status === 429 ? "limited" : "error");
    } catch {
      setStatus("unconfirmed");
    }
    busy.current = false;
  }

  const messages = {
    sent: "Your enquiry has been sent to Deepak954807@gmail.com.",
    error: "We couldn’t send your enquiry. Try again or use WhatsApp.",
    limited: "Please wait 10 minutes before sending another email, or use WhatsApp.",
    unconfirmed: "We couldn’t confirm that your email was sent. Your brief is still available.",
  };
  return (
    <span>
      <button type="button" className="btn-primary" onClick={send}
        disabled={status === "sending" || status === "sent"} aria-busy={status === "sending"}>
        {status === "sending" ? "Sending…" : status === "sent" ? "Mail sent" : "Send mail"}
      </button>
      {messages[status] && <small className="block mt-2" role="status">{messages[status]}</small>}
    </span>
  );
}
