import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowDown, Globe, LockKeyhole, Play, WifiOff } from "lucide-react";
import { OnboardingPreview } from "./OnboardingPreview";
import { useLanguage } from "../LanguageContext";

const APP_STORE_URL = "https://apps.apple.com/us/app/id543646326";
const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=app.alketab";
const WEB_APP_URL = "https://web.alketab.app";

export const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true });
  const { isArabic } = useLanguage();

  return (
    <section
      ref={containerRef}
      className="hero-section"
    >
      <div className="hero-ambient" aria-hidden="true" />
      <div className="hero-noise" aria-hidden="true" />
      <div className="hero-layout">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="hero-badge"><i /> {isArabic ? "تصحيح تلاوة القرآن بالذكاء الاصطناعي · على جهازك" : "AI Quran recitation correction · on-device"}</span>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.15 }}>
            {isArabic ? <>رتّل، والكتاب<br /><em>يصحّح لك.</em></> : <>Recite.<br /><em>Al-Ketab corrects you.</em></>}
          </motion.h1>
          <motion.p className="hero-description" initial={{ opacity: 0, y: 18 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.25 }}>
            {isArabic
              ? "محرّك ذكاء اصطناعي خاص يعمل على جهازك، ويتابع تلاوة القرآن كلمة بكلمة، ويشير إلى ما أتقنته وما يحتاج إلى مراجعة — مجانًا، بلا إنترنت، وبخصوصية كاملة."
              : "A private, on-device AI engine follows your Quran recitation word by word and marks what was confirmed or needs another look — free, offline, and without an account."}
          </motion.p>
          <div className="hero-trust">
            <span><WifiOff size={16} /> {isArabic ? "يعمل دون إنترنت" : "Works without internet"}</span>
            <span><LockKeyhole size={16} /> {isArabic ? "صوتك لا يغادر جهازك" : "Your voice never leaves your device"}</span>
          </div>
          <div className="hero-actions">
            <div className="hero-downloads">
              <a href={APP_STORE_URL} target="_blank" rel="noreferrer" className="app-store-link">
                <img src={isArabic ? "/assets/AppStoreBadge-ar.png" : "/assets/AppStoreBadge-en.png"} alt={isArabic ? "حمّل تطبيق الكتاب من App Store" : "Download Al-Ketab on the App Store"} />
              </a>
              <a href={GOOGLE_PLAY_URL} target="_blank" rel="noreferrer" className="store-badge" aria-label={isArabic ? "حمّل تطبيق الكتاب لأندرويد من Google Play" : "Get Al-Ketab for Android on Google Play"}>
                <Play fill="currentColor" strokeLinejoin="round" aria-hidden="true" />
                <span><small>{isArabic ? "احصل عليه من" : "GET IT ON"}</small><b>Google Play</b></span>
              </a>
              <a href={WEB_APP_URL} target="_blank" rel="noreferrer" className="store-badge" aria-label={isArabic ? "جرّب تطبيق الكتاب على الويب" : "Try Al-Ketab on the web"}>
                <Globe strokeWidth={1.6} aria-hidden="true" />
                <span><small>{isArabic ? "جرّبه على" : "Try it on"}</small><b>{isArabic ? "الويب" : "the Web"}</b></span>
              </a>
            </div>
            <a href="#correction" className="hero-learn-link">{isArabic ? "اكتشف الجديد" : "Discover what’s new"} <ArrowDown size={17} /></a>
          </div>
        </motion.div>
        <motion.div className="hero-onboarding" initial={{ opacity: 0, y: 28, scale: 0.96 }} animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}} transition={{ duration: 0.85, delay: 0.2 }}>
          <OnboardingPreview />
        </motion.div>
      </div>
    </section>
  );
};
