import React, { Suspense, lazy, useState } from "react";
import { HiChatAlt2 } from "react-icons/hi";

// The chat itself is only downloaded when someone opens it.
const ChatPanel = lazy(() => import("./ChatPanel"));

const ChatButton = () => {
  const [open, setOpen] = useState(false);
  if (open) return <Suspense fallback={null}><ChatPanel onClose={() => setOpen(false)} /></Suspense>;
  return (
    <button type="button" onClick={() => setOpen(true)} className="btn-main fixed bottom-4 right-4 z-40 shadow-xl">
      <HiChatAlt2 aria-hidden="true" className="text-2xl" /> Ask us
    </button>
  );
};

export default ChatButton;
