"use client";

/** Last-resort boundary for failures in the root layout itself. */
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", padding: 40, textAlign: "center" }}>
        <h1>Something went wrong / কিছু একটা ভুল হয়েছে</h1>
        <p>Please try again. / আবার চেষ্টা করুন।</p>
        <button type="button" onClick={reset} style={{ minHeight: 44, padding: "10px 22px" }}>
          Try again / আবার চেষ্টা করুন
        </button>
      </body>
    </html>
  );
}
