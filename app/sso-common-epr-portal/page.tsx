import type { Metadata } from "next";
import { SsoPage } from "@/components/service/SsoPage";
import { sso } from "@/lib/sso";

export const metadata: Metadata = {
  title: sso.metaTitle,
  description: sso.description,
  alternates: { canonical: sso.path },
};

export default function SsoRoute() {
  return <SsoPage />;
}
