import Layout from "@/components/Layout";
import { LegalDocHero, LegalContents, DocSection, P, UL, LI, A } from "@/components/legal/LegalDoc";

const contents = [
  { id: "section-1", title: "1. What we use" },
  { id: "section-2", title: "2. Why we use them" },
  { id: "section-3", title: "3. What we do not do" },
  { id: "section-4", title: "4. Your choices" },
  { id: "section-5", title: "5. More information" },
];

const CookiePolicy = () => (
  <Layout>
    <LegalDocHero eyebrow="Legal · Cookies" title="Cookie Policy" updated="December 24, 2026" />
    <article className="pb-20 md:pb-32">
      <div className="container mx-auto px-5 sm:px-6 max-w-3xl">
        <LegalContents items={contents} />
        <DocSection id="section-1" title={"1. What we use"}>
          <P>Elyxer and its service providers use cookies on our website, and similar technologies such as software development kits (SDKs), device identifiers and local storage in our app.</P>
        </DocSection>
        <DocSection id="section-2" title={"2. Why we use them"}>
          <UL>
            <LI><strong>Essential:</strong> to keep you signed in, remember your settings, keep accounts secure and recognise devices used by banned accounts.</LI>
            <LI><strong>App performance and analytics:</strong> to find and fix crashes and errors, and understand how features are used.</LI>
            <LI><strong>Notifications:</strong> to deliver the notifications you allow.</LI>
            <LI><strong>Advertising measurement:</strong> to measure our own advertising, through a pixel on our website and an SDK in the app. On iOS, the advertising identifier is used only with your permission.</LI>
          </UL>
        </DocSection>
        <DocSection id="section-3" title={"3. What we do not do"}>
          <P>We do not sell this information. We do not send profile information, messages or sensitive data to advertising providers.</P>
        </DocSection>
        <DocSection id="section-4" title={"4. Your choices"}>
          <P>You can manage cookies in your browser, and tracking, location, camera, microphone and notification permissions in your device settings. Blocking essential technologies may stop some features working.</P>
        </DocSection>
        <DocSection id="section-5" title={"5. More information"}>
          <P>See our <A href="/privacy">Privacy Policy</A> for the categories of providers we use and how long we keep information. Questions: <A href="mailto:support@elyxer.co">support@elyxer.co</A>. Complaints: <A href="mailto:grievance@elyxer.co">grievance@elyxer.co</A>.</P>
        </DocSection>
      </div>
    </article>
  </Layout>
);

export default CookiePolicy;
