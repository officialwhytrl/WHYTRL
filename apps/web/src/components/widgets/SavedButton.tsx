"use client";

import { t } from "@/lib/i18n";
import { useLang } from "@/lib/language";
import { useSaved, type SavedItem } from "@/lib/saved";

/** Bookmark toggle for a course or product (localStorage). */
export function SavedButton({ item }: { item: Omit<SavedItem, "savedAt"> }) {
  const { lang } = useLang();
  const { isSaved, toggle } = useSaved();
  const saved = isSaved(item.kind, item.id);
  return (
    <button
      type="button"
      className={`saved-btn${saved ? " on" : ""}`}
      aria-pressed={saved}
      aria-label={
        saved
          ? t(lang, `Remove ${item.title} from saved`, `${item.title} সেভ থেকে সরান`)
          : t(lang, `Save ${item.title}`, `${item.title} সেভ করুন`)
      }
      onClick={(e) => {
        e.stopPropagation();
        toggle(item);
      }}
    >
      {saved ? "★" : "☆"}
    </button>
  );
}
