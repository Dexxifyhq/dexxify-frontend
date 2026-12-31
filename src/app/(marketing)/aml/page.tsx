import type { Metadata } from "next";
import Image from "next/image";
import LegalDocument, {
  B,
  Clause,
  List,
  Mail,
  TextLink,
  type LegalSection,
} from "@/components/legal/LegalDocument";

/**
 * AML policy. The top follows the Anchor compliance page (title, tagline,
 * intro, then two illustrated blocks); the policy below uses the shared
 * legal layout, with section order following the CoinCircuit AML policy.
 * The wording is Dexxify's own. Providers are described by role, never named.
 *
 * What the product does today (dexxify-backend/src): identity checks on BVN,
 * NIN and vNIN for individuals and CAC for businesses (modules/kyc), records
 * of every transaction, team roles, and on-chain transaction hashes.
 *
 * Verification is required before withdrawals, swaps and off-ramp
 * (KycVerifiedGuard); CAC checks exist but are not required.
 *
 * Not in the backend: automated sanctions screening and transaction
 * monitoring. The policy commits to the method the business chose: the
 * payment partner screens payments and blocks listed entities, and the
 * compliance team checks new businesses and reviews flagged activity by hand.
 * Someone must actually do this. Restricted clients and countries follow the
 * CoinCircuit AML policy, because that partner will not serve them; check its
 * list when it changes. Record keeping: 7 years, as the partner does. No
 * licence, registration or certification is claimed. Needs legal and
 * compliance review before launch.
 */

export const metadata: Metadata = {
  title: "AML policy",
  description:
    "How Dexxify verifies customers and works to prevent money laundering and terrorist financing.",
  alternates: { canonical: "/aml" },
};

const COMPLIANCE_EMAIL = "compliance@dexxify.com";

// ── Compliance hero (Anchor-style) ───────────────────────────────────────────

function Block({
  heading,
  tagline,
  body,
  image,
  reverse,
}: {
  heading: string;
  tagline: string;
  body: string;
  image: string;
  reverse?: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center gap-10 md:flex-row md:gap-16 ${reverse ? "md:flex-row-reverse" : ""}`}
    >
      <div className="flex-1">
        <h2 className="text-[30px] font-normal tracking-[-0.8px] text-[#0A0A0A] md:text-[40px]">
          {heading}
        </h2>
        <p className="mt-3 text-[17px] font-medium text-[#0A0A0A]">{tagline}</p>
        <p className="mt-4 text-[15px] leading-[1.7] text-[#767676] md:text-[16px]">{body}</p>
      </div>
      <div className="relative aspect-[272/300] w-full max-w-[300px] shrink-0 overflow-hidden rounded-2xl bg-[#F5F5F5]">
        <Image src={image} alt="" fill unoptimized sizes="300px" className="object-cover" />
      </div>
    </div>
  );
}

function ComplianceHero() {
  return (
    <section className="mx-auto max-w-[1100px] px-8 pt-14 md:px-6 md:pt-24">
      <h1 className="text-[40px] font-normal leading-[1.1] tracking-[-1.2px] text-[#0A0A0A] md:text-[58px] md:tracking-[-2px]">
        Compliance
      </h1>
      <p className="mt-4 text-[20px] text-[#0A0A0A] md:text-[24px]">
        Built into how Dexxify works.
      </p>
      <p className="mt-5 max-w-[640px] text-[15px] leading-[1.7] text-[#767676] md:text-[16px]">
        Moving money between crypto and Naira comes with real responsibility.
        We verify who we work with, keep records of every transaction, and
        protect the data our customers trust us with.
      </p>

      <div className="mt-20 flex flex-col gap-20 md:mt-24 md:gap-28">
        <Block
          heading="Verification"
          tagline="We know who we work with."
          body="Before anyone can withdraw, swap or cash out to a bank, they verify their identity with their BVN, NIN or virtual NIN. Businesses can also verify their CAC registration, and we may ask for it, or for more information, at any time."
          image="/illustrations/kyc.svg"
        />
        <Block
          heading="Data"
          tagline="Protected by default."
          body="API keys and one-time codes are stored only as hashes, passwords with bcrypt, and every webhook is signed so you can check it came from us. We handle personal data in line with the Nigeria Data Protection Act."
          image="/illustrations/checkout.svg"
          reverse
        />
      </div>
    </section>
  );
}

// ── Policy ───────────────────────────────────────────────────────────────────

const SECTIONS: LegalSection[] = [
  {
    id: "purpose",
    title: "Purpose and scope",
    body: (
      <>
        <Clause n="1.1">
          This policy sets out how Dexxify Ltd works to prevent
          its services being used for money laundering, terrorist financing,
          sanctions evasion and other financial crime.
        </Clause>
        <Clause n="1.2">
          It applies to every business and person that uses Dexxify, and to
          all Dexxify staff. It forms part of our{" "}
          <TextLink href="/terms">Terms of Use</TextLink>.
        </Clause>
        <Clause n="1.3">
          We aim to meet the requirements of the laws that apply to us,
          including the Money Laundering (Prevention and Prohibition) Act 2022
          the Terrorism (Prevention and Prohibition) Act 2022 and the Central
            Bank of Nigeria&apos;s regulations on virtual assets, and the
            guidance of the relevant Nigerian authorities.
        </Clause>
      </>
    ),
  },
  {
    id: "objectives",
    title: "Our objectives",
    body: (
      <>
        <Clause n="2.1">We aim to:</Clause>
        <List
          items={[
            "verify the identity of the people and businesses we work with before they can move money;",
            "understand the nature and purpose of each business relationship;",
            "watch for unusual or suspicious activity throughout the relationship;",
            "report suspicious activity to the authorities where the law requires;",
            "keep complete records of verification and transactions; and",
            "train our staff to recognise and report financial crime.",
          ]}
        />
      </>
    ),
  },
  {
    id: "customer-due-diligence",
    title: "Customer due diligence",
    body: (
      <>
        <Clause n="3.1">
          <B>Individuals.</B> Before anyone can withdraw, swap or cash out to a
            bank, we verify their identity using their Bank Verification Number
            (BVN), National Identification Number (NIN) or virtual NIN, checked
            through an identity verification provider.
        </Clause>
        <Clause n="3.2">
          <B>Businesses.</B> Businesses can verify their Corporate Affairs
            Commission (CAC) registration, and we may require it, along with
            details of who owns and controls the business.
        </Clause>
        <Clause n="3.3">
          <B>Further information.</B> We may ask for more information at any
          time, such as proof of address, the nature of your business, the
          source of funds, or details of specific transactions.
        </Clause>
        <Clause n="3.4">
          <B>No anonymous accounts.</B> We do not open accounts that are
            anonymous or in false names, and accounts must be used only by the
            business they belong to.
          </Clause>
          <Clause n="3.5">
            <B>No unidentified third parties.</B> Each customer may send and
            receive funds only through its own accounts, bank accounts and
            wallets. We do not accept or send payments for third parties we
            have not identified.
          </Clause>
          <Clause n="3.6">
            <B>Information requests.</B> We may ask you for information about
            the goods or services a payment was for, documents showing where
            funds came from and where they went, and anything else we need. We
            may refuse a transaction at any stage if we suspect money
            laundering or other crime.
          </Clause>
      </>
    ),
  },
  {
    id: "risk-based-approach",
    title: "Risk-based approach",
    body: (
      <>
        <Clause n="4.1">
          We assess the risk each customer presents and apply more checks where
          the risk is higher. We consider:
        </Clause>
        <List
          items={[
            <><B>The customer:</B> who they are, who owns and controls them, and whether they are a politically exposed person.</>,
            <><B>The business:</B> its industry, size and how it uses Dexxify.</>,
            <><B>Geography:</B> where the customer and its counterparties are located.</>,
            <><B>Transactions:</B> their size, frequency, assets and destinations.</>,
          ]}
        />
        <Clause n="4.2">
          <B>Enhanced due diligence.</B> For higher-risk customers, including
          politically exposed persons and their close associates, we may ask
          for more information, require senior approval, apply lower limits or
          decline to work with them.
        </Clause>
      </>
    ),
  },
  {
    id: "sanctions",
    title: "Sanctions",
    body: (
      <>
        <Clause n="5.1">
          We do not work with people or businesses on the sanctions lists of
            the United Nations Security Council, Nigeria, the United States
            Office of Foreign Assets Control (including its Specially Designated
            Nationals list), the European Union or the United Kingdom, or any
            other list that applies to us, or anyone owned or controlled by
            them.
          </Clause>
          <Clause n="5.2">
            Our payment infrastructure partner screens payments and blocks
            deposits from and withdrawals to listed entities. Our compliance
            team checks new businesses against these lists and reviews any
            match. Where we find a match, we will not proceed, and we will
            freeze and report funds where the law requires.
          </Clause>
          <Clause n="5.3">
            We pay particular attention to people and businesses in countries
            the Financial Action Task Force (FATF) names as high-risk or
            non-cooperative.
          </Clause>
      </>
    ),
  },
  {
    id: "prohibited-activities",
    title: "Prohibited businesses and activities",
    body: (
      <>
        <Clause n="6.1">You may not use Dexxify for, or on behalf of:</Clause>
        <List
          items={[
            "illegal goods or services, including drugs, weapons and counterfeit goods;",
            "fraud, scams, Ponzi, pyramid or other investment schemes that promise returns;",
            "unlicensed gambling, lending, money transmission or currency exchange, including forex and binary options dealers;",
              "unlicensed investment or reinsurance services;",
              "trafficking in arms or ammunition;",
              "escort services, or the distribution of pornographic videos or pictures;",
              "cash collection or debt recovery services;",
              "pyramid schemes and multi-level marketing;",
              "telemarketing;",
              "pawnshops;",
              "the distribution of tobacco or alcohol;",
            "shell companies with no real business activity;",
            "anything that hides who is really sending or receiving funds;",
            "terrorist financing, or any person or group linked to terrorism; or",
              "anyone with negative information linking them to crime, money laundering or terrorism, or whose funds have been frozen in connection with suspected crime.",
          ]}
        />
      </>
    ),
  },
  {
    id: "restricted-jurisdictions",
    title: "Restricted jurisdictions",
    body: (
      <>
        <Clause n="7.1">
          We do not serve customers located in, or doing business with,
          countries subject to comprehensive sanctions, or countries identified
          as high-risk for money laundering and terrorist financing.
        </Clause>
        <Clause n="7.2">
            We do not open accounts for, or serve, people or businesses from:
            Afghanistan, Belarus, Bosnia and Herzegovina, the Central African
            Republic, China, Crimea, Cuba, the Democratic Republic of the Congo,
            Eritrea, Guinea, Guinea-Bissau, Haiti, Iran, Iraq, Ivory Coast,
            Laos, Lebanon, Liberia, Libya, Mali, Moldova, Myanmar, Nicaragua,
            North Korea, Pakistan, Russia, Serbia, Somalia, South Sudan, Sri
            Lanka, Sudan, Syria, Trinidad and Tobago, Ukraine, the United
            States, Vanuatu, Venezuela, Yemen and Zimbabwe.
          </Clause>
          <Clause n="7.3">
            We do not serve US persons or entities. We update this list as
            Nigerian and international authorities change their lists of
            high-risk countries.
          </Clause>
      </>
    ),
  },
  {
    id: "monitoring",
    title: "Monitoring and suspicious activity",
    body: (
      <>
        <Clause n="8.1">
          Our compliance team reviews activity on Dexxify for signs of financial
            crime, including activity flagged by our payment infrastructure
            partner&apos;s screening. Signs we look for include:
        </Clause>
        <List
          items={[
            "refusing to give information, or giving information that is false or does not add up;",
            "transactions that do not match the customer's stated business;",
            "unusually large, frequent or round-number transactions with no clear purpose;",
            "splitting payments to stay under limits;",
            "funds moving quickly in and out with no business reason; and",
            "payments to or from parties the customer cannot explain.",
          ]}
        />
        <Clause n="8.2">
          Where we have concerns, we may ask for more information, delay or
          refuse a transaction, freeze funds, or suspend or close the account.
        </Clause>
        <Clause n="8.3">
          We report suspicious transactions to the Nigerian Financial
          Intelligence Unit (NFIU) and other authorities where the law requires
          us to. The law may prevent us from telling you that a report has
          been made.
        </Clause>
      </>
    ),
  },
  {
    id: "record-keeping",
    title: "Record keeping",
    body: (
      <Clause n="9.1">
        We keep records of identity verification, business information and
        every transaction, and keep them for at least 7 years after the business relationship ends,
            or longer where the law requires. We also keep records of staff
            training and of internal reports of suspicious activity.
      </Clause>
    ),
  },
  {
    id: "compliance-officer",
    title: "Compliance officer and training",
    body: (
      <>
        <Clause n="10.1">
          Our compliance officer is responsible for this policy, for reviewing
            suspicious activity and for reporting to the authorities. You can
            reach them at <Mail to={COMPLIANCE_EMAIL} />.
        </Clause>
        <Clause n="10.2">
          Our staff are trained to recognise and report money laundering and
          terrorist financing when they join and at least once a year, and we
            keep records of that training.
        </Clause>
      </>
    ),
  },
  {
    id: "cooperation",
    title: "Cooperation with authorities",
    body: (
      <Clause n="11.1">
        We cooperate with regulators, law enforcement agencies and courts, and
        respond to lawful requests for information.
      </Clause>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <Clause n="12.1">
        We review this policy regularly and may update it. We will post the
        new version on this page.
      </Clause>
    ),
  },
  {
    id: "contact-us",
    title: "Contact us",
    body: (
      <>
        <Clause n="13.1">For questions about this policy, contact:</Clause>
        <List
          items={[
            <><B>Dexxify Ltd</B></>,
            <>Compliance: <Mail to={COMPLIANCE_EMAIL} /></>,
            <>Support: <Mail to="support@dexxify.com" /></>,
          ]}
        />
      </>
    ),
  },
];

export default function AmlPage() {
  return (
    <LegalDocument
      before={<ComplianceHero />}
      title="AML policy"
      sections={SECTIONS}
      intro={
        <p>
          Dexxify is committed to preventing money laundering, terrorist
          financing and other financial crime. This policy explains the checks
          we carry out, what we do not allow, and what happens when we have
          concerns.
        </p>
      }
    />
  );
}
