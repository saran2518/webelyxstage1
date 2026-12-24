import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { LegalDocHero, LegalContents, DocSection, P, UL, LI, A } from "@/components/legal/LegalDoc";

const contents = [
  { id: "adults-only", title: "Elyxer is for adults only" },
  { id: "never-allowed", title: "What is never allowed" },
  { id: "report", title: "How to report a concern" },
  { id: "what-we-do", title: "What we do when we receive a report" },
  { id: "legal-obligations", title: "Our legal obligations" },
  { id: "contact", title: "Child safety contact" },
];

const ChildSafety = () => (
  <Layout>
    <LegalDocHero eyebrow="Legal · Child Safety" title="Child Safety Standards" updated="December 24, 2026" />
    <article className="pb-20 md:pb-32">
      <div className="container mx-auto px-5 sm:px-6 max-w-3xl">
        <div className="pt-10 md:pt-16 space-y-4 md:space-y-5 font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
          <P>Elyxer is a dating app for adults, made by ProApex Innovations Private Limited. We have zero tolerance for child sexual abuse and exploitation (CSAE) of any kind. This page explains our standards, how to report a concern, and what we do when we receive one.</P>
          <P>A child safety report option is available in every area of the app where members interact.</P>
        </div>
        <LegalContents items={contents} />
        <DocSection id="adults-only" title={"Elyxer is for adults only"}>
          <UL>
            <LI>You must be 18 or older to use Elyxer. We check your date of birth when you sign up, in the app and on our servers.</LI>
            <LI>Photos are screened automatically when uploaded, including for images that may show someone under 18.</LI>
            <LI>If we believe an account belongs to someone under 18, we remove it.</LI>
          </UL>
        </DocSection>
        <DocSection id="never-allowed" title={"What is never allowed"}>
          <UL>
            <LI>Child sexual abuse material (CSAM), in any form, including drawn or AI-generated images.</LI>
            <LI>Sexualising a minor, or any content, message or profile that does so.</LI>
            <LI>Grooming, or trying to contact, meet or exchange images with a minor.</LI>
            <LI>Sextortion, child trafficking, or promoting any form of harm to children.</LI>
          </UL>
        </DocSection>
        <DocSection id="report" title={"How to report a concern"}>
          <P><strong>In the app:</strong> You can report a child safety concern from every place in Elyxer where members can see or contact each other: profiles, Moments, Vibes and Invites, and chats, including Virtual Dates. Tap Report and choose &quot;They may be under 18&quot;, or the reason that fits best. Reports are confidential: the other member is not told who reported them.</P>
          <P><strong>Without the app:</strong> email our Grievance Officer at <A href="mailto:grievance@elyxer.co?subject=Child%20safety">grievance@elyxer.co</A> with the subject &quot;Child safety&quot;. These emails are handled before all others.</P>
          <div className="child-safety-emergency rounded-lg border-l-4 border-destructive bg-card p-5 sm:p-6 shadow-soft space-y-3 break-words">
            <style>{`.child-safety-emergency { --card: 0 0% 100%; --destructive: 5 54% 43%; }`}</style>
            <P><strong>If a child is in immediate danger, contact the authorities first:</strong></P>
            <P>Emergency: <strong>112</strong> · Childline: <strong>1098</strong> · Cyber crime helpline: <strong>1930</strong> · <A href="https://cybercrime.gov.in" ext>cybercrime.gov.in</A></P>
          </div>
        </DocSection>
        <DocSection id="what-we-do" title={"What we do when we receive a report"}>
          <UL>
            <LI>Our team reviews child safety reports as a priority.</LI>
            <LI>When you report a profile, it is hidden from you straight away. Our team takes immediate action against potential threats. Where a report indicates a serious risk, the profile is also hidden from all members while our team reviews it.</LI>
            <LI>We remove material that breaks these standards and permanently ban the account.</LI>
            <LI>We keep the evidence securely, as the law requires, and never share or forward the material.</LI>
            <LI>We report child sexual abuse material and exploitation to Indian law enforcement, including through the National Cyber Crime Reporting Portal (cybercrime.gov.in), as required by the Protection of Children from Sexual Offences (POCSO) Act, 2012.</LI>
            <LI>We cooperate fully with law enforcement requests.</LI>
          </UL>
        </DocSection>
        <DocSection id="legal-obligations" title={"Our legal obligations"}>
          <P>We comply with the child safety laws that apply to us, including the POCSO Act, 2012, the Information Technology Act, 2000 and the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021.</P>
        </DocSection>
        <DocSection id="contact" title={"Child safety contact"}>
          <P>Our designated child safety contact can answer questions about these standards and how we enforce them.</P>
          <P>Contact: Sarankumar K, Grievance Officer, ProApex Innovations Private Limited</P>
          <P>Email: <A href="mailto:grievance@elyxer.co?subject=Child%20safety">grievance@elyxer.co</A> (subject &quot;Child safety&quot;)</P>
          <div className="pt-2">
            <Button asChild className="btn-glow h-auto rounded-lg px-7 py-3.5 font-sans text-sm font-medium shadow-soft max-w-full whitespace-normal break-words">
              <a href="mailto:grievance@elyxer.co?subject=Child%20safety">
                Email grievance@elyxer.co
              </a>
            </Button>
          </div>
        </DocSection>
      </div>
    </article>
  </Layout>
);

export default ChildSafety;
