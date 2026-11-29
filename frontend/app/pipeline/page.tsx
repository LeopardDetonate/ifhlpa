// free signals: https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard";
export const metadata: Metadata = { title: "Pipeline" };
export default function Page() { return <DashboardPage page="pipeline" />; }
