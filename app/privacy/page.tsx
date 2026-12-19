import type { Metadata } from "next"
import { PrivacyPolicyClient } from "./privacy-client"

export const metadata: Metadata = {
  title: "Privacy & Cookie Policy | Villa Maria Pia",
  description: "How Villa Maria Pia handles personal data and cookies.",
  robots: { index: true, follow: true },
}

export default function PrivacyPage() {
  return <PrivacyPolicyClient />
}
