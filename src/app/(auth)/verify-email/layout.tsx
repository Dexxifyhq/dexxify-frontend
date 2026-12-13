import type { Metadata } from "next";

// The page is a client component and can't declare metadata, so it lives here.
export const metadata: Metadata = {
  title: "Verify your email",
};

export default function VerifyEmailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
