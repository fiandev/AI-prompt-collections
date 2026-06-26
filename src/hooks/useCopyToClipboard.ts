import { useState, useCallback, useRef } from "react";

interface CopyState {
  copied: boolean;
  error: string | null;
}

export function useCopyToClipboard(): [CopyState, (text: string) => Promise<void>] {
  const [state, setState] = useState<CopyState>({ copied: false, error: null });
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copy = useCallback(async (text: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    try {
      await navigator.clipboard.writeText(text);
      setState({ copied: true, error: null });
    } catch {
      // Fallback for older browsers
      try {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        setState({ copied: true, error: null });
      } catch (err) {
        setState({ copied: false, error: "Failed to copy" });
      }
    }

    timeoutRef.current = setTimeout(() => {
      setState({ copied: false, error: null });
    }, 2000);
  }, []);

  return [state, copy];
}
