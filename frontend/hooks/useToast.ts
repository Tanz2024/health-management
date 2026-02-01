import { useState } from "react";

export default function useToast() {
  const [message, setMessage] = useState<string | null>(null);

  const show = (text: string) => {
    setMessage(text);
    setTimeout(() => setMessage(null), 2500);
  };

  return { message, show };
}
