import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Support — Mivo" };

const h2 = "pt-4 font-display text-2xl italic text-ink";

export default function SupportPage() {
  return (
    <LegalPage title="Support">
      <p>
        Running into an issue, have feedback, or just want to say hi? We read every
        message ourselves.
      </p>
      <p>
        Email us and we&apos;ll get back to you as soon as we can — usually within a
        day or two.
      </p>

      <h2 className={h2}>Planning your week</h2>
      <p>
        Go to Home → Tools → Smart Study Planner to find an open time. To include
        classes or other events, open Settings → Connected calendars and select
        your calendars. Enable calendar study blocks for reminders and app pauses.
      </p>
      <h2 className={h2}>Why did my study timer stop?</h2>
      <p>
        Locking your iPhone or leaving Mivo interrupts camera study. Tap the Live
        Activity to return and save the session. Keep Mivo open and your screen
        unlocked while recording. You can also use the <a className="underline" href="/study">web timer</a> without a camera.
      </p>
      <h2 className={h2}>Questions about Mivo Plus</h2>
      <p>
        If prices don’t load, tap Retry App Store prices. If you already bought
        Plus, sign in with the same Apple ID and tap Restore purchases.
      </p>
      <p>
        Plus is billed by Apple. You can manage or cancel it in Settings &gt; Apple ID &gt;
        Subscriptions on your iPhone, and ask for a refund at reportaproblem.apple.com.
      </p>
    </LegalPage>
  );
}
