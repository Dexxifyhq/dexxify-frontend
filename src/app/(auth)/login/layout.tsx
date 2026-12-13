import type { Metadata } from "next";

// The page is a client component and can't declare metadata, so it lives here.
export const metadata: Metadata = {
  title: "Log in",
  alternates: { canonical: "/login" },
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
