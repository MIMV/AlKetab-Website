import React, { useState } from "react";
import { Play } from "lucide-react";
import { useLanguage } from "../LanguageContext";

const VIDEOS = {
  ar: { id: "FkY6Fn5w00o", title: "الكتاب - معلم القرآن الذكي | اقرأ بصوتك ويصحّح لك كلمة كلمة" },
  en: { id: "hlc4bNO4moY", title: "AlKetab - Smart Quran Tutor | Recite aloud, corrected word by word" },
};

export const VideoSection: React.FC = () => {
  const { isArabic } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const video = isArabic ? VIDEOS.ar : VIDEOS.en;

  return (
    <section className="feature-section video-section" id="video">
      <div className="section-heading video-heading">
        <p className="section-kicker">{isArabic ? "شاهد الفيديو" : "Watch the video"}</p>
        <h2>{isArabic ? <em className="video-title-white">ميزة الشيخ الافتراضي</em> : <>See Al-Ketab<br /><em>in action.</em></>}</h2>
      </div>
      <div className="video-player">
        {isPlaying ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" className="video-poster" onClick={() => setIsPlaying(true)} aria-label={isArabic ? `تشغيل الفيديو: ${video.title}` : `Play video: ${video.title}`}>
            <img src={`https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`} alt="" loading="lazy" />
            <span className="video-play" aria-hidden="true"><Play fill="currentColor" /></span>
          </button>
        )}
      </div>
    </section>
  );
};
