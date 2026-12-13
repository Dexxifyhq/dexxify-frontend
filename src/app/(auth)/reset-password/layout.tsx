import type { Metadata } from "next";

// The page is a client component and can't declare metadata, so it lives here.
export const metadata: Metadata = {
  title: "Reset password",
};

export default function ResetPasswordLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
