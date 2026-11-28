import React, { useEffect, useRef, useState } from "react";
import { Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const SHARE_TITLE = "Join the Brotherhood — King Fitness";
const SHARE_TEXT =
  "Come train with me Saturday morning — King Fitness. Faith · Fitness · Leadership.";
const SHARE_URL = "https://kingfitness2717.com";
const COPY_MESSAGE = `${SHARE_TEXT} Join the brotherhood: ${SHARE_URL}`;

export default function InviteBrotherButton({ className = "" }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(COPY_MESSAGE);
    } catch {
      const area = document.createElement("textarea");
      area.value = COPY_MESSAGE;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 5000);
  };

  const handleClick = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: SHARE_TITLE, text: SHARE_TEXT, url: SHARE_URL });
        return;
      } catch (error) {
        if (error?.name === "AbortError") return;
      }
    }
    await copyMessage();
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      onClick={handleClick}
      className={`font-heading border-white text-white hover:bg-white hover:text-black uppercase tracking-widest font-bold ${
        copied
          ? "text-sm normal-case tracking-normal whitespace-normal text-center h-auto min-h-12 py-3 px-6"
          : "text-2xl h-12 px-8"
      } ${className}`}
    >
      {copied ? (
        "Copied — paste it into a text or WhatsApp message."
      ) : (
        <>
          <Share2 className="w-5 h-5 mr-2" />
          Invite a Brother
        </>
      )}
    </Button>
  );
}