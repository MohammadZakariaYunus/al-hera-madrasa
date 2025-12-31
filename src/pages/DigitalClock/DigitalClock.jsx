import { useEffect, useState } from "react";

/* ---------- বাংলা সন calculation ---------- */
const getBanglaDate = (date) => {
  const banglaMonths = [
    "বৈশাখ",
    "জ্যৈষ্ঠ",
    "আষাঢ়",
    "শ্রাবণ",
    "ভাদ্র",
    "আশ্বিন",
    "কার্তিক",
    "অগ্রহায়ণ",
    "পৌষ",
    "মাঘ",
    "ফাল্গুন",
    "চৈত্র",
  ];

  const banglaWeekdays = [
    "রবিবার",
    "সোমবার",
    "মঙ্গলবার",
    "বুধবার",
    "বৃহস্পতিবার",
    "শুক্রবার",
    "শনিবার",
  ];

  const engYear = date.getFullYear();

  // 🔑 Determine correct Bangla year start
  let banglaYear = engYear - 593;
  let banglaYearStart = new Date(engYear, 3, 14); // 14 April

  if (date < banglaYearStart) {
    banglaYear -= 1;
    banglaYearStart = new Date(engYear - 1, 3, 14);
  }

  const diffDays = Math.floor((date - banglaYearStart) / (1000 * 60 * 60 * 24));

  const monthLengths = [31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 30, 30];

  let monthIndex = 0;
  let dayCount = diffDays;

  while (dayCount >= monthLengths[monthIndex]) {
    dayCount -= monthLengths[monthIndex];
    monthIndex++;
  }

  const banglaDay = dayCount + 1;

  const toBanglaNumber = (num) =>
    num.toString().replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);

  return `${banglaWeekdays[date.getDay()]}, ${toBanglaNumber(banglaDay)} ${
    banglaMonths[monthIndex]
  } ${toBanglaNumber(banglaYear)}`;
};

const DigitalClock = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  /* ---------- Time ---------- */
  const time = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  /* ---------- English Date ---------- */
  const englishDate = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(now);

  /* ---------- Bangla Date ---------- */
  const banglaDate = getBanglaDate(now);

  /* ---------- Hijri Date ---------- */
  const hijriRaw = new Intl.DateTimeFormat("en-TN-u-ca-islamic", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(now);

  // convert to Bangla number
  const hijriFormatter = new Intl.DateTimeFormat("en-TN-u-ca-islamic", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const hijriParts = hijriFormatter.formatToParts(now);

  const hijriDay = hijriParts.find((p) => p.type === "day").value;
  const hijriMonthEn = hijriParts.find((p) => p.type === "month").value;
  const hijriYear = hijriParts.find((p) => p.type === "year").value;

  // English → Bangla Hijri month map
  const hijriMonthMap = {
    Muharram: "মুহাররম",
    Safar: "সফর",
    "Rabiʻ I": "রবিউল আউয়াল",
    "Rabiʻ II": "রবিউস সানি",
    "Jumada I": "জমাদিউল আউয়াল",
    "Jumada II": "জমাদিউস সানি",
    Rajab: "রজব",
    Shaʻban: "শাবান",
    Ramadan: "রমজান",
    Shawwal: "শাওয়াল",
    "Dhuʻl-Qiʻdah": "জিলকদ",
    "Dhuʻl-Hijjah": "জিলহজ",
  };

  // number → Bangla
  const toBanglaNumber = (num) =>
    num.toString().replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);

  const hijriDate = `${toBanglaNumber(hijriDay)} ${
    hijriMonthMap[hijriMonthEn]
  } ${toBanglaNumber(hijriYear)} হিজরি`;

  return (
    <div className="text-left space-y-2 text-black">
      <p className="text-xl font-bold">
        <span>{time} </span> ||
        <span className="text-red-500"> {englishDate} </span>||
        <span className="text-blue-500"> {banglaDate} </span> ||
        <span className="text-green-500"> {hijriDate} </span>
      </p>

      <p className="text-lg"></p>
    </div>
  );
};

export default DigitalClock;
