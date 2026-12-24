"use client";
import { createContext, useContext, useRef, useState } from "react";

const messageLimit = 3500;

function useInquiryState(topic: string) {
  const [interest, choose] = useState(topic);
  const [model, updateModel] = useState("");
  const [message, updateMessage] = useState("");
  const [briefSkipped, setBriefSkipped] = useState(false);
  const lastBrief = useRef("");
  const suggestedModel = useRef("");

  function setModel(tag: string) {
    suggestedModel.current = "";
    updateModel(tag);
  }

  /** Sets or clears a suggested option, but never changes the visitor's own choice. */
  function suggestModel(tag: string) {
    if (model && model !== suggestedModel.current) return;
    suggestedModel.current = tag;
    updateModel(tag);
  }

  function setMessage(text: string) {
    setBriefSkipped(false);
    updateMessage(text);
  }

  /** Adds a brief below typed text, or replaces the last brief if it's unedited. */
  function addBrief(brief: string) {
    const previous = lastBrief.current;
    const typed = (previous ? message.replace(previous, "") : message).trim();
    const next = typed ? typed + "\n\n" + brief : brief;
    const fits = next.length <= messageLimit;
    lastBrief.current = fits ? brief : "";
    setBriefSkipped(!fits);
    updateMessage(fits ? next : typed);
  }

  return {
    interest,
    choose,
    model,
    setModel,
    suggestModel,
    message,
    setMessage,
    addBrief,
    briefSkipped,
    messageLimit,
  };
}

const Inquiry = createContext<ReturnType<typeof useInquiryState> | null>(null);

/** Lets any section of a page pass a topic to the contact form. */
export function InquiryProvider({
  topic = "",
  children,
}: {
  topic?: string;
  children: React.ReactNode;
}) {
  return (
    <Inquiry.Provider value={useInquiryState(topic)}>
      {children}
    </Inquiry.Provider>
  );
}

export function useInquiry() {
  const inquiry = useContext(Inquiry);
  if (!inquiry) throw new Error("Wrap this page in InquiryProvider");
  return inquiry;
}
