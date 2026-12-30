"use client";

import { useEffect, useState } from "react";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/language";

export interface A11ySettings {
  textSize: "normal" | "large" | "xlarge";
  reduceMotion: boolean;
  highContrast: boolean;
}

export const A11Y_KEY = "whytrl-a11y";
export const DEFAULT_A11Y: A11ySettings = {
  textSize: "normal",
  reduceMotion: false,
  highContrast: false,
};

export function applyA11y(settings: A11ySettings) {
  const root = document.documentElement;
  root.dataset.textSize = settings.textSize;
  root.dataset.reduceMotion = settings.reduceMotion ? "true" : "false";
  root.dataset.contrast = settings.highContrast ? "high" : "normal";
}

export function readA11y(): A11ySettings {
  try {
    const raw = window.localStorage.getItem(A11Y_KEY);
    if (!raw) return DEFAULT_A11Y;
    return { ...DEFAULT_A11Y, ...(JSON.parse(raw) as Partial<A11ySettings>) };
  } catch {
    return DEFAULT_A11Y;
  }
}

/** Reading customization: text size, reduce motion, high contrast. */
export function AccessibilitySettings() {
  const { lang } = useLang();
  const [settings, setSettings] = useState<A11ySettings>(DEFAULT_A11Y);

  useEffect(() => {
    setSettings(readA11y());
  }, []);

  const update = (next: A11ySettings) => {
    setSettings(next);
    applyA11y(next);
    try {
      window.localStorage.setItem(A11Y_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  return (
    <div className="a11y-settings">
      <fieldset>
        <legend>{t(lang, "Text size", "লেখার আকার")}</legend>
        {(
          [
            ["normal", "Normal", "সাধারণ"],
            ["large", "Large", "বড়"],
            ["xlarge", "Extra large", "অতিরিক্ত বড়"],
          ] as const
        ).map(([value, en, bn]) => (
          <label key={value}>
            <input
              type="radio"
              name="text-size"
              checked={settings.textSize === value}
              onChange={() => update({ ...settings, textSize: value })}
            />{" "}
            {t(lang, en, bn)}
          </label>
        ))}
      </fieldset>
      <label className="a11y-check">
        <input
          type="checkbox"
          checked={settings.reduceMotion}
          onChange={(e) => update({ ...settings, reduceMotion: e.target.checked })}
        />{" "}
        {t(lang, "Reduce motion (stop animations)", "গতি কমান (অ্যানিমেশন বন্ধ)")}
      </label>
      <label className="a11y-check">
        <input
          type="checkbox"
          checked={settings.highContrast}
          onChange={(e) => update({ ...settings, highContrast: e.target.checked })}
        />{" "}
        {t(lang, "High contrast", "উচ্চ কনট্রাস্ট")}
      </label>
      <p className="a11y-note">
        {t(
          lang,
          "Settings are saved on this device and apply across the whole site.",
          "সেটিংস এই ডিভাইসে সংরক্ষিত থাকে এবং পুরো সাইটে প্রযোজ্য হয়।",
        )}
      </p>
    </div>
  );
}
