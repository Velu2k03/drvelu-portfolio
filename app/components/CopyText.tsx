"use client";
import { useRef, useState } from "react";
import { Copy } from "lucide-react";
export function CopyText({
  text,
  label,
  children,
}: {
  text: string;
  label: string;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLPreElement>(null);
  const [notice, setNotice] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setNotice("Copied.");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(ref.current);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      setNotice("Text selected. Use your device’s Copy command.");
    }
  }
  return (
    <>
      <pre ref={ref}>{text}</pre>
      <button type="button" className="btn clip" onClick={copy}>
        <Copy />
        {label}
      </button>
      {children}
      <output>{notice}</output>
    </>
  );
}
