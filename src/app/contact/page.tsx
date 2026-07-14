import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Darshan Deshmukh for AI/ML engineering opportunities and collaborations.",
};

export default function ContactPage() {
  return <ContactSection />;
}
