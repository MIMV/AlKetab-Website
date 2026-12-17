import React, { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Globe, Play, Star } from "lucide-react";
import { useLanguage } from "../LanguageContext";

const KIDS_APP_STORE_URL = "https://apps.apple.com/app/apple-store/id6846604170";
const KIDS_GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=app.alketab.kids";
const KIDS_WEB_URL = "https://kids.alketab.app";
// Set to true the day the Android app is live: the badge stops saying "soon".
const IS_ANDROID_OUT = false;

// The drawings are tiny, so the build puts them inside the page's code: they never wait on the network.
const STICKER_ART = import.meta.glob<string>("../assets/kids/*.svg", { eager: true, query: "?inline", import: "default" });

// The Kids app's own stickers: drawing, name, disc colour and tilt, clockwise from the top.
const STICKERS = [
  { art: "sticker_105", ar: "الفيل الصغير", en: "The Little Elephant", disc: "#E3F6F1", tilt: 5 },
  { art: "gift_1", ar: "قوس قزح", en: "The Rainbow", disc: "#E4F1FF", tilt: 3 },
  { art: "gift_6", ar: "صاروخ النجوم", en: "The Star Rocket", disc: "#ECE4FF", tilt: 6 },
  { art: "sticker_91", ar: "الشمس المشرقة", en: "The Shining Sun", disc: "#FFE9C7", tilt: 4 },
  { art: "gift_0", ar: "بالونات الفرح", en: "Balloons of Joy", disc: "#FFE9E2", tilt: -4 },
  { art: "sticker_104", ar: "صندوق الكنز", en: "The Treasure Chest", disc: "#F1E6D2", tilt: -5 },
  { art: "sticker_97", ar: "فانوس ليلة القدر", en: "The Lantern of Laylat al-Qadr", disc: "#ECE4FF", tilt: 3 },
  { art: "sticker_94", ar: "القلب المنشرح", en: "The Open Heart", disc: "#FFE1E8", tilt: -4 },
  { art: "gift_7", ar: "طائرتي الورقية", en: "My Kite", disc: "#E4F1FF", tilt: -4 },
  { art: "sticker_84", ar: "هلال بين الغيوم", en: "A Crescent in the Clouds", disc: "#E1EDFF", tilt: -3 },
  { art: "gift_4", ar: "تاج البطل", en: "The Champion's Crown", disc: "#FFF3C9", tilt: -5 },
  { art: "sticker_112", ar: "نجمة الإخلاص", en: "The Star of Sincerity", disc: "#E1EDFF", tilt: -3 },
];

// Every sticker sits on one exact circle around the Sheikh, evenly spaced (% of the stage).
const RING_RADIUS = 40;
const ringPosition = (index: number) => {
  const angle = (index / STICKERS.length) * 2 * Math.PI;
  return { left: `${50 + RING_RADIUS * Math.sin(angle)}%`, top: `${50 - RING_RADIUS * Math.cos(angle)}%` };
};

// The mouse pushes a sticker a little, away from where it came in, and the sticker springs back.
const nudgeSticker = (event: React.PointerEvent<HTMLButtonElement>) => {
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = event.currentTarget.getBoundingClientRect();
  const dx = box.left + box.width / 2 - event.clientX;
  const dy = box.top + box.height / 2 - event.clientY;
  const distance = Math.hypot(dx, dy) || 1;
  const x = (dx / distance) * box.width * 0.24;
  const y = (dy / distance) * box.width * 0.24;
  const spin = dx < 0 ? -12 : 12;
  const at = (amount: number) => ({ translate: `${x * amount}px ${y * amount}px`, rotate: `${spin * amount}deg` });
  event.currentTarget.querySelector(".kids-disc")?.animate(
    [{ ...at(0), offset: 0 }, { ...at(1), offset: 0.22 }, { ...at(-0.4), offset: 0.48 }, { ...at(0.18), offset: 0.7 }, { ...at(-0.06), offset: 0.87 }, { ...at(0), offset: 1 }],
    { duration: 900, easing: "ease-in-out" },
  );
};

export const KidsSection: React.FC = () => {
  const { isArabic } = useLanguage();
  const stageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(stageRef, { once: true, amount: 0.3 });
  const [tapped, setTapped] = useState<{ index: number; count: number } | null>(null);
  const tappedSticker = tapped ? STICKERS[tapped.index] : null;

  return (
    <section className="kids-section" id="kids" aria-labelledby="kids-title">
      <div className="kids-head">
        <p className="kids-name">{isArabic ? "الكتاب للأطفال" : "AlKetab Kids"}</p>
        <h2 id="kids-title">{isArabic ? <>والآن، إصدار<br /><em>مخصص للأطفال</em></> : <>And now, one<br /><em>just for kids</em></>}</h2>
        <p className="kids-text">
          {isArabic
            ? "جزء عمّ سورةً سورة، مع شيخ يسمع طفلك ويصحّح له بلطف. وكلما أتمّ سورة، فاز بملصق جديد."
            : "Juz Amma, surah by surah, with a Sheikh who listens and gently corrects. Every surah they finish wins a new sticker."}
        </p>
      </div>

      <div className={`kids-stage${isInView ? " is-stuck" : ""}`} ref={stageRef}>
        <div className="kids-rays" aria-hidden="true" />
        <img className="kids-sheikh" src="/assets/kids/sheikh.webp" width="512" height="512" loading="lazy" alt={isArabic ? "شيخ الكتاب للأطفال مبتسمًا" : "The smiling Sheikh of AlKetab Kids"} />
        {STICKERS.map((sticker, index) => {
          const isTapped = tapped?.index === index;
          return (
            <button
              key={sticker.art}
              type="button"
              className="kids-sticker"
              style={{ ...ringPosition(index), "--tilt": `${sticker.tilt}deg`, "--i": index } as React.CSSProperties}
              onPointerEnter={nudgeSticker}
              onClick={() => setTapped((last) => ({ index, count: (last?.count ?? 0) + 1 }))}
              aria-label={isArabic ? sticker.ar : sticker.en}
            >
              <span key={isTapped ? tapped.count : "rest"} className={`kids-disc${isTapped ? " is-popping" : ""}`} style={{ backgroundColor: sticker.disc }}>
                <img src={STICKER_ART[`../assets/kids/${sticker.art}.svg`]} alt="" />
                {isTapped && [0, 1, 2, 3, 4, 5].map((ray) => (
                  <i key={ray} className="kids-spark" style={{ "--angle": `${ray * 60}deg` } as React.CSSProperties}><Star fill="currentColor" strokeWidth={0} /></i>
                ))}
              </span>
            </button>
          );
        })}
        <p className="kids-says" aria-live="polite">
          <span key={tapped?.count ?? 0}>{tappedSticker ? (isArabic ? tappedSticker.ar : tappedSticker.en) : isArabic ? "اضغط على ملصق!" : "Tap a sticker!"}</span>
        </p>
      </div>

      <div className="kids-downloads">
        <a href={KIDS_APP_STORE_URL} target="_blank" rel="noreferrer" className="app-store-link">
          <img src={isArabic ? "/assets/AppStoreBadge-ar.png" : "/assets/AppStoreBadge-en.png"} alt={isArabic ? "حمّل الكتاب للأطفال من App Store" : "Download AlKetab Kids on the App Store"} />
        </a>
        <a href={KIDS_GOOGLE_PLAY_URL} target="_blank" rel="noreferrer" className="store-badge">
          <Play fill="currentColor" strokeLinejoin="round" aria-hidden="true" />
          <span><small>{IS_ANDROID_OUT ? (isArabic ? "احصل عليه من" : "GET IT ON") : isArabic ? "قريبًا على" : "COMING SOON TO"}</small><b>Google Play</b></span>
        </a>
        <a href={KIDS_WEB_URL} target="_blank" rel="noreferrer" className="store-badge" aria-label={isArabic ? "جرّب الكتاب للأطفال على الويب" : "Try AlKetab Kids on the web"}>
          <Globe strokeWidth={1.6} aria-hidden="true" />
          <span><small>{isArabic ? "جرّبه على" : "Try it on"}</small><b>{isArabic ? "الويب" : "the Web"}</b></span>
        </a>
      </div>
    </section>
  );
};
