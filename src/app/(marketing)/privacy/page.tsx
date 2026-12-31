import type { Metadata } from "next";
import LegalDocument, {
  B,
  Clause,
  List,
  Mail,
  TextLink,
  type LegalSection,
} from "@/components/legal/LegalDocument";
import { DOCS_URL } from "@/lib/constants/links";

/**
 * Privacy policy. Layout follows the Anchor legal page; section order follows
 * the CoinCircuit policy. The wording is Dexxify's own.
 *
 * Providers are described by role, never named, on purpose (the business
 * asked for this). For maintainers, the facts behind the wording, checked
 * against dexxify-backend/src and this repo:
 * - Stored fields: database/entities (user, business, customer, bank,
 *   withdrawal-wallet, kyc-verification, payout, pos-device, …).
 * - Identity verification provider: modules/kyc/kyc.service.ts.
 * - Crypto payment infrastructure partner: wallets, payment sessions (payer
 *   email and name), recipients and payouts, swaps (providers/).
 * - Email delivery provider: modules/mail/mail.service.ts.
 * - Passwords: bcrypt; API keys and one-time codes: stored as hashes;
 *   webhooks: HMAC-SHA256; rate limiting: ThrottlerModule.
 * - Cookies: access_token and refresh_token (modules/auth/auth.service.ts).
 * - Analytics: on the website, sign-up and dashboard only, never on hosted
 *   payment pages; replays mask all text and inputs (components/analytics).
 *
 * Retention follows the CoinCircuit policy (7 years for account, KYC and
 * transaction records; up to 24 months for analytics). PostHog's own
 * retention must be set to match. Needs legal review before launch.
 */

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How Dexxify collects, uses, shares and protects personal data, and the rights you have over it.",
  alternates: { canonical: "/privacy" },
};

const PRIVACY_EMAIL = "compliance@dexxify.com";

const SECTIONS: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    body: (
      <>
        <Clause n="1.1">
          Dexxify Ltd (&ldquo;Dexxify&rdquo;, &ldquo;we&rdquo;,
          &ldquo;us&rdquo;) provides crypto payment and settlement software for
          businesses. This policy explains how we collect, use, share and
          protect personal data when you use our website (dexxify.com), our
          dashboard, our API, and the checkout, payment and invoice pages we
          host for businesses.
        </Clause>
        <Clause n="1.2">
          We process personal data in line with the Nigeria Data Protection Act
          2023 and the regulations and guidance of the Nigeria Data Protection
          Commission, and with other data protection laws that apply to us.
        </Clause>
        <Clause n="1.3">
          When a business uses Dexxify to get paid by its own customers, that
          business decides what customer data it gives us, and we process it
          to provide our service to that business. If you paid a business
          through Dexxify, that business&apos;s own privacy policy also applies
          to you.
        </Clause>
        <Clause n="1.4">
          Dexxify is not a bank. Please read this policy together with our{" "}
          <TextLink href="/terms">Terms of Use</TextLink> and{" "}
          <TextLink href="/aml">AML Policy</TextLink>.
        </Clause>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    body: (
      <>
        <Clause n="2.1">
          <B>Information you give us.</B> When you sign up, verify your
          identity or use the dashboard, we collect:
        </Clause>
        <List
          items={[
            <><B>Account details:</B> your first and last name, email address and phone number, and your password, which we store only as a one-way hash.</>,
            <><B>Business details:</B> your business name, email and support email, website and logo.</>,
            <><B>Identity verification:</B> your Bank Verification Number (BVN), National Identification Number (NIN) or virtual NIN, your business&apos;s CAC registration number, and the details returned when we check them.</>,
            <><B>Payout details:</B> the bank accounts (account name, account number and bank) and crypto wallet addresses you add for payouts and withdrawals.</>,
            <><B>Team members:</B> the email addresses and roles of people you invite to your business.</>,
            <><B>Messages:</B> what you send us when you contact support.</>,
          ]}
        />
        <Clause n="2.2">
          <B>Information about a business&apos;s customers.</B> When a business
          creates a payment, invoice or customer record, or when someone pays on
          a page we host, we may process the payer&apos;s name, email address,
          phone number, wallet address, and the amounts and items involved.
        </Clause>
        <Clause n="2.3">
          <B>Information we collect automatically.</B>
        </Clause>
        <List
          items={[
            <><B>Device and usage:</B> your IP address, browser and device type, the pages you visit and the actions you take on our website, sign-up pages and dashboard. When you are signed in to the dashboard, we link this to your account: your user ID, name, email address, role and business.</>,
            <><B>Session recordings:</B> on the same pages, recordings of how the page is used, with all text and everything typed into forms masked before it leaves your browser. We do not record or track our hosted payment pages.</>,
            <><B>API use:</B> which API key made a request and when it was last used.</>,
            <><B>Point-of-sale devices:</B> when you link a device, its name, model, operating system, device identifier and browser details.</>,
          ]}
        />
        <Clause n="2.4">
          <B>Blockchain information.</B> Crypto payments involve wallet
          addresses and transaction hashes. These are recorded on public
          blockchains, where anyone can see them.
        </Clause>
        <Clause n="2.5">
          <B>Information from other sources.</B> We receive identity
          verification results from our verification provider, and the status
          of payments, swaps and payouts from our payment infrastructure
          partner.
        </Clause>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    title: "How we use your information",
    body: (
      <>
        <Clause n="3.1">We use personal data to:</Clause>
        <List
          items={[
            <><B>Provide the service:</B> create and run your account, process payments, swaps, payouts and invoices, and send the webhooks you set up.</>,
            <><B>Verify identity and meet our legal duties:</B> run know-your-customer checks, keep records, and meet anti-money-laundering and other legal obligations.</>,
            <><B>Keep Dexxify secure:</B> send one-time codes, limit request rates, control who on a team can do what, and detect and prevent fraud and misuse.</>,
            <><B>Communicate with you:</B> send verification codes, invitations, receipts and important service notices, and answer your questions.</>,
            <><B>Improve Dexxify:</B> understand how our website and dashboard are used so we can fix problems and make them better.</>,
            <><B>Marketing:</B> send product news, only where you have agreed to receive it. You can opt out at any time.</>,
          ]}
        />
      </>
    ),
  },
  {
    id: "legal-basis",
    title: "Legal basis for processing",
    body: (
      <>
        <Clause n="4.1">We rely on these lawful bases under the Nigeria Data Protection Act:</Clause>
        <List
          items={[
            <><B>Contract:</B> to provide the service you or your business signed up for.</>,
            <><B>Legal obligation:</B> to verify identity, keep records and meet anti-money-laundering and other legal requirements.</>,
            <><B>Legitimate interests:</B> to keep Dexxify secure, prevent fraud and improve our product, where those interests are not outweighed by your rights.</>,
            <><B>Consent:</B> for marketing and for any other processing where we ask for it. You can withdraw consent at any time.</>,
          ]}
        />
      </>
    ),
  },
  {
    id: "how-we-share-information",
    title: "How we share your information",
    body: (
      <>
        <Clause n="5.1">We do not sell personal data.</Clause>
        <Clause n="5.2">
          <B>Service providers.</B> We share personal data only as far as
          each provider needs it to do its job for us:
        </Clause>
        <List
          items={[
            <>An <B>identity verification provider</B>, to check BVN, NIN, vNIN and CAC details.</>,
            <>Our <B>crypto payment infrastructure partner</B>, to create wallets and deposit addresses and to process payments, swaps and payouts. This includes payer names and email addresses on payments, and bank account details for payouts.</>,
            <>An <B>email delivery provider</B>, to send our emails.</>,
            <><B>Analytics providers</B>, for the website and dashboard analytics described in 2.3.</>,
            <>The <B>hosting and infrastructure providers</B> that run our website and servers.</>,
          ]}
        />
        <Clause n="5.3">
          <B>The business you pay.</B> If you pay a business through Dexxify,
          we share the payment and the details you entered with that business.
        </Clause>
        <Clause n="5.4">
          <B>Legal requirements.</B> We disclose personal data where the law
          requires it, for example to regulators, law enforcement or a court,
          or where it is needed to protect the rights and safety of Dexxify,
          our users or others.
        </Clause>
        <Clause n="5.5">
          <B>Business changes.</B> If Dexxify is involved in a merger,
          acquisition or sale of assets, personal data may transfer to the new
          owner under the same protections.
        </Clause>
        <Clause n="5.6">
            <B>Public blockchains.</B> Transactions recorded on a blockchain are
            public and permanent. Neither we nor anyone else can change or delete
            them.
          </Clause>
          <Clause n="5.7">
            <B>With your consent.</B> We share personal data in other ways only
            when you ask us to or agree to it.
          </Clause>
      </>
    ),
  },
  {
    id: "data-security",
    title: "Data security",
    body: (
      <>
        <Clause n="6.1">We protect personal data with measures including:</Clause>
        <List
          items={[
            "Passwords stored only as one-way bcrypt hashes.",
            "API keys and one-time codes stored only as hashes, never in plain text.",
            "Webhooks signed with HMAC-SHA256 using each endpoint's own secret, so you can check they came from us.",
            "Rate limiting, security headers, and requests accepted only from approved origins.",
            "Owner, admin and staff roles that control who on a team can do what.",
            "Encrypted connections (HTTPS) between your browser or server and ours.",
          ]}
        />
        <Clause n="6.2">
          No system is completely secure. If a personal data breach affects
          you, we will tell you and the Nigeria Data Protection Commission
          where the law requires us to.
        </Clause>
      </>
    ),
  },
  {
    id: "data-retention",
    title: "Data retention",
    body: (
      <>
        <Clause n="7.1">
          We keep personal data only as long as we need it for the purposes in
          this policy, or as long as the law requires.
        </Clause>
        <List
          items={[
            <><B>Account and business details:</B> while your account is open, and for 7 years after it closes.</>,
              <><B>Identity verification and transaction records:</B> for at least 7 years after the relationship ends, as anti-money-laundering law requires.</>,
              <><B>Support messages:</B> for as long as we need them to help you, and no longer than 7 years.</>,
              <><B>Marketing:</B> until you opt out, or we no longer need it.</>,
              <><B>Analytics and session recordings:</B> for up to 24 months.</>,
          ]}
        />
        <Clause n="7.2">
          When the period ends, we delete or anonymise the data. Blockchain
          records cannot be deleted (see 5.6).
        </Clause>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your privacy rights",
    body: (
      <>
        <Clause n="8.1">Under the Nigeria Data Protection Act, you have the right to:</Clause>
        <List
          items={[
            <><B>Access</B> the personal data we hold about you.</>,
            <><B>Correct</B> data that is wrong or incomplete.</>,
            <><B>Delete</B> your data, where we are not required to keep it.</>,
            <><B>Restrict</B> or <B>object to</B> how we process it.</>,
            <><B>Receive</B> your data in a portable format.</>,
            <><B>Withdraw consent</B> where we rely on it.</>,
            <><B>Complain</B> to the Nigeria Data Protection Commission.</>,
          ]}
        />
        <Clause n="8.2">
          To use any of these rights, email <Mail to={PRIVACY_EMAIL} />. We may
          ask you to confirm your identity first, and we will respond within
            30 days.
        </Clause>
        <Clause n="8.3">
          If you paid a business through Dexxify, you may need to contact that
          business first, as it controls your customer record. We will help
          it respond.
        </Clause>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and tracking technologies",
    body: (
      <>
        <Clause n="9.1">
          <B>Essential cookies.</B> We use two cookies to keep you signed in
          to the dashboard. They are needed for the service to work.
        </Clause>
        <Clause n="9.2">
          <B>Analytics.</B> Our analytics providers use cookies and similar
          browser storage on our website, sign-up pages and dashboard to
          measure visits and usage, as described in 2.3. They are not used on
          our hosted payment pages.
        </Clause>
        <Clause n="9.3">
          <B>Preferences.</B> The dashboard stores small settings, such as
          whether the sidebar is collapsed, in your browser.
        </Clause>
        <Clause n="9.4">
          You can block or delete cookies in your browser settings. If you
          block essential cookies, you will not be able to sign in.
        </Clause>
      </>
    ),
  },
  {
    id: "international-transfers",
    title: "International data transfers",
    body: (
      <Clause n="10.1">
        Some of our service providers process data outside Nigeria. When we
        transfer personal data abroad, we do so only as the Nigeria Data
        Protection Act allows, for example where the destination gives
        adequate protection or under contractual safeguards.
      </Clause>
    ),
  },
  {
    id: "childrens-privacy",
    title: "Children's privacy",
    body: (
      <Clause n="11.1">
        Dexxify is for businesses and is not meant for anyone under 18. We do
        not knowingly collect data from children. If you think a child has
        given us personal data, email <Mail to={PRIVACY_EMAIL} /> and we will
        delete it.
      </Clause>
    ),
  },
  {
    id: "third-party-sites",
    title: "Third-party websites and services",
    body: (
      <Clause n="12.1">
        Our website and documentation may link to other sites, such as
        blockchain explorers. We are not responsible for how they handle
        personal data, so please read their privacy policies.
      </Clause>
    ),
  },
  {
    id: "do-not-track",
    title: "Do Not Track signals",
    body: (
      <Clause n="13.1">
        Our website does not currently respond to browser &ldquo;Do Not
        Track&rdquo; signals. You can still block analytics cookies as
        described in 9.4.
      </Clause>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <Clause n="14.1">
        We may update this policy from time to time. We will post the new
        version on this page, and tell you by email or in the dashboard about
        significant changes.
      </Clause>
    ),
  },
  {
    id: "contact-us",
    title: "Contact us",
    body: (
      <>
        <Clause n="15.1">
          For questions about this policy or your personal data, contact:
        </Clause>
        <List
          items={[
            <><B>Dexxify Ltd</B></>,
            <>Privacy and data requests: <Mail to={PRIVACY_EMAIL} /></>,
            <>Support: <Mail to="support@dexxify.com" /></>,
            <>General enquiries: <Mail to="hello@dexxify.com" /></>,
            <>Data protection officer: <Mail to={PRIVACY_EMAIL} /></>,
          ]}
        />
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalDocument
      title="Our privacy policy"
      sections={SECTIONS}
      intro={
        <p>
          Your privacy matters to us. This policy sets out what personal data
          Dexxify collects, why we collect it, who we share it with, and the
          choices and rights you have. Developers can find how our API handles
          data in our <TextLink href={DOCS_URL}>documentation</TextLink>.
        </p>
      }
    />
  );
}
