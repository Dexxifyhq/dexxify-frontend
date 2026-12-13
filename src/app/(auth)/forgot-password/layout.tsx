import type { Metadata } from "next";

// The page is a client component and can't declare metadata, so it lives here.
export const metadata: Metadata = {
  title: "Forgot password",
};

export default function ForgotPasswordLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
