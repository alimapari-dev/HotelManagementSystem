import { useEffect, useRef, useState } from "react";
import { Mic } from "lucide-react";

// Optional draft input only. No recording or transcription requests are made by the hotel API.
export default function Dictation({ onText }) {
  const current = useRef(null);
  const [listening, setListening] = useState(false);
  const [message, setMessage] = useState("");
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  function cancel() {
    const recognition = current.current;
    current.current = null;
    recognition?.abort();
  }
  useEffect(() => cancel, []);

  function start() {
    if (current.current) return;
    setMessage("");
    try {
      const recognition = new Recognition();
      current.current = recognition;
      recognition.lang = "en-IN";
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.onresult = (event) => {
        if (current.current !== recognition) return;
        const text = event.results[0]?.[0]?.transcript?.trim();
        if (text) onText(text);
        setMessage(text ? "Review the text before sending." : "No speech detected. Please type your request.");
      };
      recognition.onerror = () => {
        if (current.current === recognition) setMessage("Dictation unavailable. Please type your request.");
      };
      recognition.onend = () => {
        if (current.current !== recognition) return;
        current.current = null;
        setListening(false);
      };
      setListening(true);
      recognition.start();
    } catch {
      current.current = null;
      setListening(false);
      setMessage("Dictation unavailable. Please type your request.");
    }
  }
  if (!Recognition) return null;
  return (
    <details
      onToggle={(event) => {
        if (!event.currentTarget.open) {
          cancel();
          setListening(false);
        }
      }}
    >
      <summary>
        <Mic size={16} /> Dictate a request
      </summary>
      <p>
        English · Your browser may send audio to its speech service. Only the text you confirm goes to the
        hotel.
      </p>
      <button
        type="button"
        className="lr-link"
        onClick={
          listening
            ? () => {
                cancel();
                setListening(false);
              }
            : start
        }
      >
        {listening ? "Cancel dictation" : "Start microphone"}
      </button>
      <small role="status">{listening ? " Listening…" : message}</small>
    </details>
  );
}
