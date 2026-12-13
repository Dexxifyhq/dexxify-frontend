import type { Metadata } from "next";

// The page is a client component and can't declare metadata, so it lives here.
export const metadata: Metadata = {
  title: "Create your account",
  alternates: { canonical: "/register" },
};

export default function RegisterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
