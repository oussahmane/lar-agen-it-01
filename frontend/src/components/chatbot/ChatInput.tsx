
import { ArrowUp, Loader2 } from "lucide-react";
import { useState } from "react";

interface ChatInputProps {
  onSend: (message: string) => void;
  loading: boolean;
  placeholder: string;
}

export default function ChatInput({
  onSend,
  loading,
  placeholder,
}: ChatInputProps) {
  const [value, setValue] = useState("");

  const handleSubmit = () => {
    const message = value.trim();

    if (!message || loading) return;

    onSend(message);
    setValue("");
  };

  return (
    <div className="dz-chat-input-wrapper">
      <textarea
        value={value}
        placeholder={placeholder}
        rows={1}
        disabled={loading}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
          }
        }}
      />

      <button
        type="button"
        className="dz-chat-send"
        onClick={handleSubmit}
        disabled={!value.trim() || loading}
        aria-label="Send message"
      >
        {loading ? (
          <Loader2 size={19} className="dz-chat-spin" />
        ) : (
          <ArrowUp size={20} />
        )}
      </button>
    </div>
  );
}
