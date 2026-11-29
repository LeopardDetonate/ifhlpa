// free signals: https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard";

export const metadata: Metadata = { title: "Command Center" };

export default function Page() {
  return <DashboardPage page="command" />;
}
