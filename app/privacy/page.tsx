import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import { SITE_URL, SUPPORT_EMAIL } from "@/lib/constants";
import { OG_BASE } from "@/lib/seo";

const DESCRIPTION =
  "How IsoLog handles your data — medication and skin logs, the community, and the AI counselor Iso. Read our full privacy policy.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: DESCRIPTION,
  alternates: { canonical: "/privacy" },
  openGraph: {
    ...OG_BASE,
    type: "website",
    url: `${SITE_URL}/privacy`,
    title: "Privacy Policy | IsoLog",
    description: DESCRIPTION,
  },
};

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" lastUpdated="December 2026">
      <h2>Introduction</h2>
      <p>
        IsoLog (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is
        committed to protecting your privacy. This Privacy Policy explains how
        we handle information when you use our mobile application.
      </p>

      <h2>Information We Collect</h2>
      <p>IsoLog is designed with privacy in mind. We collect:</p>
      <ul>
        <li>
          <strong>Medication Records:</strong> Your daily medication check-ins,
          dosage settings, and skin condition logs. This data is stored locally
          on your device by default.
        </li>
        <li>
          <strong>Account Information (only if you sign in):</strong> If you
          sign in with Google or Apple — to use cloud sync (IsoLog Pro), to
          join a game leaderboard, or to keep your community activity and Iso
          conversations on your account — we collect your email address, name
          (nickname), and a social account identifier used to operate your
          account. You can set or change your nickname inside the app; if you
          appear on a game leaderboard, your nickname is visible to other users.
        </li>
        <li>
          <strong>Game Scores:</strong> Your best scores in the in-app
          mini-games. If you are signed in, your best scores are stored on our
          servers and displayed on the global leaderboard together with your
          nickname. For all other users, game scores are stored only on your
          device.
        </li>
        <li>
          <strong>Purchase History:</strong> If you buy IsoLog Pro, RevenueCat
          receives your App Store or Google Play purchase and subscription
          status so we can unlock Pro features. We do not receive your payment
          card details.
        </li>
        <li>
          <strong>Community Content:</strong> If you use the community boards,
          we collect the content you create — posts, comments, likes, and any
          photos you choose to attach to a post (up to 5 per post) — along with
          your nickname. This content is stored on our servers and is publicly
          visible to other users of the app. Reading the community does not
          require an account. Posting, commenting, and liking work without
          signing in through a guest account (see below). If you report or block
          another user, we store that action to operate our moderation tools.
        </li>
        <li>
          <strong>Guest Account:</strong> If you post in the community or use
          the AI counselor Iso without signing in, we create a guest account
          linked to a random device identifier and an auto-generated nickname
          (for example, user12345). It contains no email or name. If you later
          sign in, your guest activity is moved to your account.
        </li>
        <li>
          <strong>AI Counselor (Iso) Conversations:</strong> If you agree to use
          Iso, we collect the messages you send and Iso&apos;s replies, a
          summary of your recent records prepared on your device, and your own
          community posts and comments. Details are in{" "}
          <a href="#counselor">AI Counselor (Iso)</a> below.
        </li>
        <li>
          <strong>Device Identifier:</strong> The app creates a random ID on
          your device. It is used to restore purchases without an account
          (shared with RevenueCat) and, if you use the community or Iso without
          signing in, as the key of your guest account. It is also sent with
          the usage signal described below. It is not your advertising ID and
          contains no name, email, or contact details.
        </li>
        <li>
          <strong>Usage Signal:</strong> When you log something in the app (a
          dose, a skin entry, or a drinking day), the app sends our server the
          random device identifier and that day&apos;s date, at most once per
          day, whether or not you are signed in. We use it only to understand
          how many people keep using IsoLog. It does not include what you
          logged — no dosage, skin condition, or notes. If you sign in, it is
          linked to your account. You can turn it off at any time in{" "}
          <strong>Settings &gt; Share usage statistics</strong>.
        </li>
      </ul>

      <h2>Information We Do NOT Collect</h2>
      <ul>
        <li>
          Location data (GPS or precise location) — Iso uses only your
          device&apos;s region setting
        </li>
        <li>Health records beyond what you enter in the app</li>
        <li>Contacts</li>
        <li>
          Your photo library — we only access the specific photos you choose to
          attach to a community post
        </li>
        <li>Browsing history</li>
      </ul>

      <h2>Data Storage &amp; Sync</h2>
      <p>
        Your medication tracking data is stored locally on your device by
        default. When an IsoLog Pro subscriber signs in and uses the sync
        feature, your medication and skin condition records are transmitted
        over encrypted connections (HTTPS) and stored on servers managed by
        IsoLog, so that your records can be backed up and restored on other
        devices. Game best scores of signed-in users are also
        stored on our servers to operate the leaderboard. Community posts,
        comments, and attached photos are stored on our servers (including image
        hosting on Cloudflare R2) so they can be shown to other users. If you
        use the AI counselor Iso, a summary of your records and your
        conversations are sent as described in{" "}
        <a href="#counselor">AI Counselor (Iso)</a>. If you never sign in and
        never use Iso, the contents of your medication and skin records never
        leave your device; only the dates on which you used the app to log
        something are sent, as described under Usage Signal above.
      </p>
      <p>
        Our servers are located in Singapore. Iso&apos;s AI provider (OpenAI)
        processes requests in the United States, and the other services listed
        under Third-Party Services may process data in other countries. Your
        data may therefore be processed outside your country of residence,
        always over encrypted connections.
      </p>

      <h2 id="counselor" className="scroll-mt-24">
        AI Counselor (Iso)
      </h2>
      <p>
        Iso is an optional AI chat feature that answers general questions about
        isotretinoin, skin, and skincare, and can explain your own IsoLog
        records. Iso is an AI, not a doctor or pharmacist, and it can make
        mistakes. It does not diagnose, prescribe, or set your dose. Before you
        first use Iso, the app asks for your consent to the data sharing
        described here. If you do not agree, Iso stays off and nothing is sent.
      </p>
      <p>
        <strong>What is sent with each question:</strong>
      </p>
      <ul>
        <li>Your message and recent messages in your conversation with Iso</li>
        <li>
          A summary of your records that the app prepares on your device: your
          medication plan and dose setting, doses logged (mainly the last 8
          weeks, with totals), skin condition logs, drinking days, and up to
          three recent short notes from your skin logs. Your full raw records
          are not sent.
        </li>
        <li>Your five most recent community posts and comments</li>
        <li>
          Your app language, device region (to show the right emergency
          numbers and local rules), and time zone
        </li>
      </ul>
      <p>
        <strong>Who processes it:</strong> Iso&apos;s replies are generated by
        OpenAI (OpenAI, L.L.C.), which acts as our service provider. We send
        requests through OpenAI&apos;s API with storage turned off. Under
        OpenAI&apos;s API terms, this data is not used to train OpenAI&apos;s
        models, and OpenAI may keep it for up to 30 days only to detect abuse,
        then deletes it. We also use OpenAI&apos;s moderation service to check
        messages for signs of self-harm so Iso can show crisis resources. We
        do not sell this data or use it for advertising.
      </p>
      <p>
        <strong>What we store and for how long:</strong> Your conversation with
        Iso is stored on our servers so it appears on your devices and so Iso
        can remember earlier context. Older parts of a conversation are
        condensed into a short summary. We also keep a daily count of your
        questions to apply usage limits. Your conversation is kept until you
        delete it.
      </p>
      <p>
        <strong>How to delete it:</strong> Tap the menu (⋯) in the Iso chat and
        choose <strong>Delete chat</strong> to permanently delete your
        conversation and its summary from our servers. If you reported one of
        Iso&apos;s replies, that reply and the question you asked just before
        it are kept with the report so we can review AI safety, and your daily
        question counts are kept to apply usage limits; both are deleted when
        you delete your account. Deleting your account also deletes your
        conversations. You can stop using Iso at any time.
      </p>
      <p>
        <strong>Legal basis:</strong> Health-related information is sensitive.
        We process it for Iso only with your explicit consent, which you give
        in the app before first use and can withdraw at any time by deleting
        your chat and no longer using Iso.
      </p>

      <h2>Leaderboards</h2>
      <p>
        Game leaderboards are visible to all users of the app. A leaderboard
        entry shows only your nickname and best score — never your email,
        health records, or any other personal information. Your health and
        medication data is never shown to other users. You can change your
        nickname at any time inside the app, and deleting your account removes
        your leaderboard entries.
      </p>

      <h2>Community &amp; User-Generated Content</h2>
      <p>
        Anything you post to the community — text, photos, comments, and your
        nickname — is public and can be seen by other users of the app. Please
        do not include sensitive personal information (such as your full name,
        contact details, or identifiable health information) in community posts.
        Your private medication and skin records are never shared with the
        community.
      </p>
      <p>
        We do not tolerate objectionable content or abusive behavior. You can
        report a post or comment, or block another user, directly inside the
        app. We review reports and remove content or restrict accounts that
        violate our{" "}
        <a href="/terms">Terms of Service</a>. You can delete your own posts and
        comments at any time; deleting your account also removes the community
        content and photos you created.
      </p>

      <h2>Third-Party Services</h2>
      <p>Our app uses the following third-party services:</p>
      <ul>
        <li>
          <strong>RevenueCat:</strong> For payment and subscription
          management. It uses a device identifier, or your account identifier
          when you are signed in.
        </li>
        <li>
          <strong>Google / Apple Sign-In:</strong> For account authentication.
          Their use of your information is governed by their respective
          privacy policies.
        </li>
        <li>
          <strong>OpenAI:</strong> To generate replies from the AI counselor Iso
          and to check messages for self-harm risk when you use Iso (see{" "}
          <a href="#counselor">AI Counselor (Iso)</a>). We also use OpenAI to
          help write community posts and replies: recent public community posts
          and comments, with the nicknames shown next to them, may be sent to
          OpenAI for this. Your private records and Iso conversations are not
          used for this.
        </li>
        <li>
          <strong>Google Cloud Translation:</strong> To detect the language of
          community posts and comments when they are written, and to translate
          them when you tap translate. Only the text of the post or comment is
          sent — no account information.
        </li>
        <li>
          <strong>Sentry:</strong> To collect error reports from our servers so
          we can fix problems. Error reports do not include the content of your
          requests, such as your records or Iso messages.
        </li>
        <li>
          <strong>Google AdMob:</strong> For displaying advertisements to free
          users. We request non-personalized ads only, and the app does not
          ask for permission to track you. AdMob may still collect device
          information (such as IP address and device identifiers) to serve
          ads, measure them, and prevent fraud, as described in Google&apos;s
          privacy policy.
        </li>
      </ul>
      <p>
        Your health records are never sold or shared with third parties for
        marketing or advertising purposes.
      </p>

      <h2>Data Security</h2>
      <p>
        Locally stored data is protected by your device&apos;s security
        settings; we recommend using a device passcode or biometric
        authentication. Synced data is transmitted over encrypted connections
        (HTTPS), and authentication tokens are stored in your device&apos;s
        secure storage.
      </p>

      <h2>Data Deletion</h2>
      <p>
        Uninstalling the app deletes the data stored on your device. If you
        used sync while signed in, data backed up on our servers is retained so
        you can restore it by signing in again. You can permanently delete your
        account and all server data, including synced records, game scores,
        community posts, comments, and photos, and your conversations with Iso,
        at any time in{" "}
        <strong>Settings &gt; Account &gt; Delete Account</strong> inside the
        app. Deletion is immediate and cannot be recovered.
      </p>
      <p>
        Without an account, you can delete your conversation with Iso from the
        chat menu (<strong>Delete chat</strong>) and delete your own community
        posts and comments at any time. Deleting your account also deletes the
        usage signal linked to it. To delete any other data tied to a guest
        account or your device identifier, contact us at the email below.
      </p>

      <h2>Children&apos;s Privacy</h2>
      <p>
        Our app is not intended for children under 13 years of age. We do not
        knowingly collect information from children under 13.
      </p>

      <h2>Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. We will notify you
        of any changes by posting the new Privacy Policy on this page and
        updating the &quot;Last updated&quot; date.
      </p>

      <h2>Contact Us</h2>
      <p>
        If you have any questions about this Privacy Policy, please contact us
        at:
      </p>
      <p>
        <strong>Email:</strong>{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>
    </LegalLayout>
  );
}
