import type { Metadata } from "next";
import LegalDocument, {
  B,
  Clause,
  List,
  Mail,
  TextLink,
  type LegalSection,
} from "@/components/legal/LegalDocument";

/**
 * Terms of Use. Layout follows the Anchor terms page; section order follows
 * the CoinCircuit terms. The wording is Dexxify's own, and describes only
 * what the product does (checkout and payment links, invoices, swaps, bank
 * and wallet payouts, POS devices, API keys in test and live mode, webhooks,
 * team roles). Providers are described by role, never named.
 *
 * Sections 9 to 12 (balances, payment issues, refunds, paying a business)
 * follow the CoinCircuit terms, because payments run on that partner and its
 * rules bind Dexxify's merchants. Facts behind them, in dexxify-backend/src:
 * balances are kept in USDT (modules/ledger); a short payment is marked
 * partial and not credited (webhooks, handlePaymentPartial); swap quotes must
 * be executed within 15 seconds (modules/swaps); withdrawals, swaps and
 * off-ramp need a verified identity (KycVerifiedGuard). The off-ramp minimum
 * is in the dashboard (SwapModal). The balance and payout wording, and the
 * missing licence statement, need checking by the business's lawyer.
 */

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms that apply when you use Dexxify's website, dashboard and API.",
  alternates: { canonical: "/terms" },
};

const SECTIONS: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    body: (
      <>
        <Clause n="1.1">
          These Terms of Use are an agreement between you and Dexxify Ltd (&ldquo;Dexxify&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;).
          They apply when you use our website, dashboard, API, and the
          checkout, payment and invoice pages we host.
        </Clause>
        <Clause n="1.2">
          By creating an account or using Dexxify, you accept these terms. If
          you use Dexxify for a business, you confirm you are authorised to
          accept them on its behalf.
        </Clause>
        <Clause n="1.3">
          Dexxify provides crypto payment and settlement software. Dexxify is
          not a bank, and money held through Dexxify is not a bank deposit.
        </Clause>
      </>
    ),
  },
  {
    id: "definitions",
    title: "Definitions",
    body: (
      <>
        <Clause n="2.1">In these terms:</Clause>
        <List
          items={[
            <><B>Service</B> means the Dexxify website, dashboard, API, hosted pages and the features they provide.</>,
            <><B>Account</B> means your Dexxify account and the business profile linked to it.</>,
            <><B>Customer</B> means someone who pays your business, or whom your business pays, through the Service.</>,
            <><B>Transaction</B> means a payment, swap, payout, withdrawal or refund made through the Service.</>,
            <><B>API keys</B> means the test and live credentials you use to call our API.</>,
            <><B>Crypto assets</B> means the digital assets the Service supports.</>,
          ]}
        />
      </>
    ),
  },
  {
    id: "eligibility",
    title: "Eligibility",
    body: (
      <>
        <Clause n="3.1">To use Dexxify, you must:</Clause>
        <List
          items={[
            "be at least 18 years old and able to enter a binding contract;",
            "use Dexxify for a lawful business purpose;",
            <>not be located in, or a resident of, a country we do not serve (see our <TextLink href="/aml">AML Policy</TextLink>);</>,
            "not be the subject of sanctions, or owned or controlled by anyone who is;",
            "not have had a Dexxify account suspended or closed by us before; and",
            "complete the identity and business verification we ask for.",
          ]}
        />
      </>
    ),
  },
  {
    id: "your-account",
    title: "Your account",
    body: (
      <>
        <Clause n="4.1">
          You must give us accurate, complete and current information, and
          keep it up to date.
        </Clause>
        <Clause n="4.2">
          You are responsible for keeping your password, one-time codes and API
          keys secret, and for everything done through your account, including
          by team members you invite and devices you link.
        </Clause>
        <Clause n="4.3">
          Tell us straight away at <Mail to="support@dexxify.com" /> if you
          think your account or API keys have been used without permission.
          You can revoke API keys and remove team members from the dashboard
          at any time.
        </Clause>
        <Clause n="4.4">
          You may not sell or transfer your account. We may refuse to open an
          account, or close one, as set out in section 16.
        </Clause>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <Clause n="5.1">You must use Dexxify lawfully and in line with these terms and our AML Policy. You must not:</Clause>
        <List
          items={[
            "use Dexxify for money laundering, terrorist financing, fraud or any other crime;",
            "accept payments for illegal goods or services, or for any business listed as prohibited in our AML Policy;",
            "process transactions for anyone other than your own business without our written approval;",
            "give false information, or impersonate any person or business;",
            "try to get around our verification, limits or security controls, including rate limits;",
            "probe, scan or test the security of the Service without our written permission;",
            "copy, reverse engineer or build a competing product from the Service;",
            "upload malware or interfere with the Service or other users; or",
            "collect other users' or customers' data except as the Service intends.",
          ]}
        />
      </>
    ),
  },
  {
    id: "kyc-and-aml",
    title: "Verification and anti-money laundering",
    body: (
      <>
        <Clause n="6.1">
          Before you can withdraw, swap or pay out to a bank account, the
          person using your account must verify their identity with their
          BVN, NIN or vNIN. We may also ask your business to verify its CAC
          registration, and to give us any further information we reasonably
          ask for.
        </Clause>
        <Clause n="6.2">
          We may review transactions, ask about their source or purpose, delay
          or refuse them, freeze funds, suspend your account, and report
          activity to the authorities where the law requires. Our{" "}
          <TextLink href="/aml">AML Policy</TextLink> explains this in detail.
        </Clause>
      </>
    ),
  },
  {
    id: "fees",
    title: "Fees and payment terms",
    body: (
      <>
        <Clause n="7.1">
          You agree to pay the fees shown on our{" "}
          <TextLink href="/pricing">pricing page</TextLink> and in your
          dashboard, or otherwise agreed with us in writing.
        </Clause>
        <Clause n="7.2">
          Fees do not include taxes, which you are responsible for. You also
          bear blockchain network fees where they apply.
        </Clause>
        <Clause n="7.3">
          We may deduct fees from your balance. Fees are not refundable unless
          we say otherwise.
        </Clause>
        <Clause n="7.4">
          We will give you at least 30 days&apos; notice, by email or in the
          dashboard, before changing our fees.
        </Clause>
      </>
    ),
  },
  {
    id: "crypto-risks",
    title: "Crypto asset risks",
    body: (
      <>
        <Clause n="8.1">You understand that:</Clause>
        <List
          items={[
            "the value of crypto assets can change quickly, and exchange rates move between quote and settlement;",
            "blockchain transactions cannot be reversed once confirmed, so funds sent to a wrong address or network may be lost;",
            "networks can be congested, delayed or fail, and this is outside our control;",
            "laws and regulations on crypto assets can change and may affect the Service;",
            "stablecoins such as USDT and USDC depend on their issuers, and can lose their link to the currency they track;",
            "your balance is not a bank deposit, is not insured by the Nigeria Deposit Insurance Corporation (NDIC), and does not earn interest.",
          ]}
        />
        <Clause n="8.2">
          You are responsible for checking wallet addresses, networks and bank
          details before you send or withdraw funds. We do not give investment,
          tax or legal advice.
        </Clause>
      </>
    ),
  },
  {
    id: "balances-and-payouts",
    title: "Payments, balances and payouts",
    body: (
      <>
        <Clause n="9.1">
          A payment counts as received once it is confirmed on the blockchain.
          Your balance is credited at that point, and is kept in USDT.
        </Clause>
        <Clause n="9.2">
          Your balance is held through our payment infrastructure partner, and
          Naira payouts are made through our banking partners.
        </Clause>
        <Clause n="9.3">
          When you swap or cash out to Naira, the rate is shown before you
          confirm, and is locked when you ask for a quote. A quote expires if
          it is not used in time, and you will need a new one.
        </Clause>
        <Clause n="9.4">
          You can pay out to the bank accounts and wallet addresses you have
          added. Payouts are subject to the verification, minimum amounts and
          fees shown in your dashboard, and bank payouts may be delayed by our
          banking partners.
        </Clause>
        <Clause n="9.5">
          We, or our partners, may hold any payment, balance or payout for
          compliance review. Held funds are released, returned or kept
          according to the result of that review and the law.
        </Clause>
        <Clause n="9.6">
          We may deduct from your balance any fees, network fees, refunds and
          other amounts you owe us. If funds are credited to your balance by
          mistake, we may reverse the credit.
        </Clause>
        <Clause n="9.7">
          Transactions made in test mode or with test API keys do not move real
          money.
        </Clause>
      </>
    ),
  },
  {
    id: "payment-issues",
    title: "Payment issues",
    body: (
      <>
        <Clause n="10.1">
          <B>Underpayment.</B> If a payer sends less than the amount due, the
          payment is marked as partially paid and is not credited to your
          balance.
        </Clause>
        <Clause n="10.2">
          <B>Late, extra or incorrect payments.</B> Payments sent after a
          payment has expired or been completed, sent more than once, sent for
          more than the amount due, or sent with an asset or network the
          payment does not support, may not be credited automatically.
        </Clause>
        <Clause n="10.3">
          To ask for such a payment to be recovered, email{" "}
          <Mail to="support@dexxify.com" /> with the transaction hash and proof
          that you control the wallet it was sent from. Where recovery is
          technically possible and the payment passes our compliance checks,
          we will return the funds to a verified address, less network fees.
          Some payments cannot be recovered, and we are not responsible for
          funds sent this way.
        </Clause>
      </>
    ),
  },
  {
    id: "refunds",
    title: "Refunds",
    body: (
      <>
        <Clause n="11.1">
          Businesses refund their customers through the dashboard or the API.
          A refund is deducted from your balance, and refund and network fees
          apply.
        </Clause>
        <Clause n="11.2">
          Crypto payments cannot be reversed by the payer or their bank, so
          there are no chargebacks. Disputes about goods or services are
          between the payer and the business.
        </Clause>
      </>
    ),
  },
  {
    id: "paying-a-business",
    title: "Paying a business through Dexxify",
    body: (
      <>
        <Clause n="12.1">If you are paying a business on a page we host:</Clause>
        <List
          items={[
            "Dexxify processes the payment for the business, and is not the seller of what you are paying for;",
            "send the exact amount shown, using the asset and network shown, before the payment expires;",
            "send questions about orders, delivery, cancellations and refunds to the business; and",
            "payments are screened for compliance, and may be held or rejected.",
          ]}
        />
        <Clause n="12.2">
          The Payment issues section applies if you pay too little, too late or
          with the wrong asset or network.
        </Clause>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    body: (
      <>
        <Clause n="13.1">
          We own the Service, including our software, API, documentation,
          designs and brand. We give you a limited, non-exclusive,
          non-transferable licence to use them to run your business while these
          terms apply.
        </Clause>
        <Clause n="13.2">
          You keep ownership of your business content, such as your logo and
          product names, and let us use it to provide the Service, for example
          on checkout pages we host for you.
        </Clause>
        <Clause n="13.3">
          If you send us feedback or suggestions, we may use them without any
          obligation to you.
        </Clause>
      </>
    ),
  },
  {
    id: "privacy",
    title: "Privacy and data protection",
    body: (
      <>
        <Clause n="14.1">
          Our <TextLink href="/privacy">Privacy Policy</TextLink> explains how
          we handle personal data, and forms part of these terms.
        </Clause>
        <Clause n="14.2">
          When you give us your customers&apos; personal data, you confirm you
          have the right to share it and have told them how it will be used,
          as data protection law requires.
        </Clause>
      </>
    ),
  },
  {
    id: "availability",
    title: "Service availability",
    body: (
      <>
        <Clause n="15.1">
          We work to keep Dexxify available, but we do not guarantee it will be
          uninterrupted or error-free. We may carry out maintenance, and we
          will try to give notice of planned downtime.
        </Clause>
        <Clause n="15.2">
          We may change, add or remove features. If a change significantly
          affects how you use Dexxify, we will try to tell you in advance.
        </Clause>
        <Clause n="15.3">
          Use test mode and test API keys to build and test your integration
          before using live mode.
        </Clause>
      </>
    ),
  },
  {
    id: "termination",
    title: "Suspension and termination",
    body: (
      <>
        <Clause n="16.1">
          You can close your account at any time by emailing{" "}
          <Mail to="support@dexxify.com" />, once any pending transactions are
          complete.
        </Clause>
        <Clause n="16.2">We may suspend or close your account, with or without notice, if:</Clause>
        <List
          items={[
            "you break these terms or our AML Policy;",
            "we suspect fraud, money laundering or other illegal activity;",
            "a regulator, court or law enforcement agency requires it;",
            "you do not complete verification or provide information we ask for; or",
            "continuing would expose Dexxify or others to legal, security or financial risk.",
          ]}
        />
        <Clause n="16.3">
          When an account closes, we will pay out any balance you are entitled
          to, after deducting what you owe us and unless the law requires us to
          hold it. Sections that by their nature should survive (such as fees
          owed, intellectual property, liability and indemnity) continue to
          apply.
        </Clause>
      </>
    ),
  },
  {
    id: "disclaimer",
    title: "Disclaimer of warranties",
    body: (
      <Clause n="17.1">
        TO THE EXTENT THE LAW ALLOWS, THE SERVICE IS PROVIDED &ldquo;AS
        IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo;, WITHOUT WARRANTIES OF ANY
        KIND, WHETHER EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF
        MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NON-INFRINGEMENT.
      </Clause>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <>
        <Clause n="18.1">
          TO THE EXTENT THE LAW ALLOWS, DEXXIFY IS NOT LIABLE FOR ANY INDIRECT,
          INCIDENTAL, SPECIAL OR CONSEQUENTIAL LOSS, OR FOR LOST PROFITS,
          REVENUE, DATA OR GOODWILL, INCLUDING LOSS CAUSED BY CHANGES IN CRYPTO
          ASSET VALUES, BLOCKCHAIN NETWORK FAILURES, OR FUNDS SENT TO AN
          ADDRESS OR ACCOUNT YOU GAVE US.
        </Clause>
        
        <Clause n="18.2">
          Nothing in these terms limits liability that cannot be limited by
          law.
        </Clause>
      </>
    ),
  },
  {
    id: "indemnity",
    title: "Indemnity",
    body: (
      <Clause n="19.1">
        You agree to compensate Dexxify for any claims, losses and costs
        (including reasonable legal fees) arising from your use of the Service,
        your breach of these terms or the law, your products or services, or
        disputes between you and your customers.
      </Clause>
    ),
  },
  {
    id: "disputes",
    title: "Governing law and disputes",
    body: (
      <>
        <Clause n="20.1">
          These terms are governed by the laws of the Federal Republic of
          Nigeria.
        </Clause>
        <Clause n="20.2">
          If a dispute arises, contact us first at{" "}
          <Mail to="support@dexxify.com" />, and give us at least 30 days to
          try to resolve it informally before starting formal proceedings.
        </Clause>
        <Clause n="20.3">
          If it is not resolved, it will be settled by binding arbitration
          under the rules of the Lagos Court of Arbitration, seated in Lagos.
        </Clause>
        <Clause n="20.4">
          Any dispute that cannot be settled by arbitration will be heard only
          by the courts in Lagos, Nigeria.
        </Clause>
      </>
    ),
  },
  {
    id: "force-majeure",
    title: "Events beyond our control",
    body: (
      <Clause n="21.1">
        We are not responsible for delays or failures caused by events beyond
        our reasonable control, including blockchain network or banking system
        failures, power or internet outages, natural disasters, strikes, and
        actions by governments or regulators.
      </Clause>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <Clause n="22.1">
        We may update these terms. We will post the new version on this
        page, and tell you by email or in the dashboard about significant
        changes. If you keep using Dexxify after
        the changes take effect, you accept them.
      </Clause>
    ),
  },
  {
    id: "general",
    title: "General",
    body: (
      <>
        <Clause n="23.1">
          These terms, with our Privacy Policy and AML Policy, are the whole
          agreement between you and us about the Service.
        </Clause>
        <Clause n="23.2">
          If any part of these terms cannot be enforced, the rest still
          applies. If we do not enforce a right, we have not given it up.
        </Clause>
        <Clause n="23.3">
          You may not transfer your rights under these terms without our
          consent. We may transfer ours, for example as part of a merger or
          sale.
        </Clause>
        <Clause n="23.4">
          Nothing in these terms makes us partners, agents or employees of
          each other, or gives rights to anyone else.
        </Clause>
      </>
    ),
  },
  {
    id: "contact-us",
    title: "Contact us",
    body: (
      <>
        <Clause n="24.1">For questions about these terms, contact:</Clause>
        <List
          items={[
            <><B>Dexxify Ltd</B></>,
            <>Support: <Mail to="support@dexxify.com" /></>,
            <>General enquiries: <Mail to="hello@dexxify.com" /></>,
            <>Compliance: <Mail to="compliance@dexxify.com" /></>,
          ]}
        />
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalDocument
      title="Our terms of use"
      sections={SECTIONS}
      intro={
        <p>
          These terms explain the rules for using Dexxify, what you can expect
          from us, and what we expect from you. Please read them carefully
          before you create an account.
        </p>
      }
    />
  );
}
