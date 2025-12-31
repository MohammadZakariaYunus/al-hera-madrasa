import React, { useEffect, useState } from "react";
import { notices as noticeData } from "./notices";

const NoticeMarquee = () => {
  const [text, setText] = useState("");

  useEffect(() => {
    const activeTexts = noticeData.map((n) => n.title);
    setText(activeTexts.join("  ||  "));
  }, []);

  return (
    <div className="bg-white text-blue-400 font-bold text-2xl md:text-base overflow-hidden py-2">
      <div className="animate-marquee whitespace-nowrap"> {text}</div>
    </div>
  );
};

export default NoticeMarquee;
