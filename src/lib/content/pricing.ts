/**
 * Copy for the pricing page (/pricing). Final copy: change it only with the
 * fees.
 *
 * The fees match dexxify-backend's src/common/constants/fees.constants.ts,
 * which charges flat fees, not percentages:
 * - Naira payout ₦400 (FIAT_WITHDRAWAL_FEE + CC_FIAT_WITHDRAWAL_FEE + NOMBA_FEE)
 * - off-ramp ₦350 (FIAT_WITHDRAWAL_FEE + CC_FIAT_WITHDRAWAL_FEE)
 * - stablecoin withdrawal 2 USDT (STABLECOIN_FEE + CC_STABLECOIN_FEE)
 * Each percentage is the flat fee as a share of the amount next to it, so it
 * is only ever shown together with that amount and the flat fee. If a fee
 * changes there, update it here and in CALCULATOR below.
 */

export type PriceCard = {
  tab: string;
  /** What the card shows, e.g. "0.4%". */
  value: string;
  /** Count-up target, for percentages above 0. */
  count?: { to: number; decimals: number; suffix: string };
  caption: string;
  note?: string;
  image: string;
};

const I = "/illustrations/products/";

export const PRICING = {
  hero: {
    title: ["Pay only when", "money moves."] as const,
    text: "No setup fees and no monthly fees. Dexxify charges nothing to accept payments, and a small flat fee when you move money out.",
    promises: ["No setup fees", "No monthly fees", "No Dexxify fee on payments", "Flat payout fees"],
    cta: "Get started",
  },
  prices: [
    {
      tab: "Accept payments",
      value: "0%",
      caption: "Dexxify fee on checkout, payment links and invoices",
      note: "The payment provider's processing fee and the network fee come out of each payment.",
      image: I + "checkout.svg",
    },
    {
      tab: "Naira payouts",
      value: "0.4%",
      count: { to: 0.4, decimals: 1, suffix: "%" },
      caption: "on a ₦100,000 payout",
      note: "₦400 flat per payout",
      image: I + "batch.svg",
    },
    {
      tab: "Off-ramp",
      value: "0.35%",
      count: { to: 0.35, decimals: 2, suffix: "%" },
      caption: "on ₦100,000 sent to a bank",
      note: "₦350 flat per off-ramp",
      image: I + "bank.svg",
    },
    {
      tab: "Stablecoin withdrawals",
      value: "0.2%",
      count: { to: 0.2, decimals: 1, suffix: "%" },
      caption: "on a 1,000 USDT withdrawal",
      note: "2 USDT flat per withdrawal",
      image: I + "usdt.svg",
    },
    {
      tab: "Swaps",
      value: "0%",
      caption: "Dexxify fee",
      note: "Converted at the quoted rate, locked for 15 seconds",
      image: I + "swapcoins.svg",
    },
    {
      tab: "Refunds",
      value: "Network fee only",
      caption: "You choose whether you or your customer pays it.",
      image: I + "refund.svg",
    },
  ] as PriceCard[],
  math: { label: "Do the math" },
  included: {
    label: "Included at no extra cost",
    items: [
      "Hosted checkout",
      "Payment links",
      "Invoices",
      "Webhooks",
      "Test mode",
      "Dashboard and API keys",
      "Team access",
    ],
  },
  volume: {
    title: ["Processing large volumes?", "Talk to us."] as const,
    cta: "Contact us",
    href: "mailto:hello@dexxify.com",
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      { q: "What does it cost to start?", a: "Nothing. There are no setup or monthly fees." },
      {
        q: "Do you charge to accept payments?",
        a: "Dexxify doesn't. The payment provider's processing fee and the blockchain network fee are deducted from each payment.",
      },
      {
        q: "Why does the percentage drop on bigger payouts?",
        a: "Payout fees are flat, so the larger the payout, the smaller the fee's share of it.",
      },
      {
        q: "Who pays the payout fee?",
        a: "You do. It's added on top of the payout and taken from your balance, so the recipient gets the full amount.",
      },
      { q: "Who pays the network fee on a refund?", a: "You choose for each refund: you or your customer." },
      { q: "Can I try it first?", a: "Yes. Test mode uses test keys, and no real money moves." },
    ],
  },
};

/** The "Do the math" calculator. Fees are flat and added on top. */
export type CalcMode = "payout" | "withdrawal";

export const CALCULATOR: Record<
  CalcMode,
  { label: string; fee: number; defaultAmount: number; unit: "naira" | "usdt"; who: string }
> = {
  payout: { label: "Naira payout", fee: 400, defaultAmount: 100000, unit: "naira", who: "The recipient gets" },
  withdrawal: { label: "USDT withdrawal", fee: 2, defaultAmount: 1000, unit: "usdt", who: "The wallet receives" },
};

export const CALC_PRESETS: { mode: CalcMode; amount: number; label: string }[] = [
  { mode: "payout", amount: 100000, label: "Pay out ₦100,000 to a bank" },
  { mode: "payout", amount: 1000000, label: "Pay out ₦1,000,000 to a bank" },
  { mode: "withdrawal", amount: 1000, label: "Withdraw 1,000 USDT to a wallet" },
];
