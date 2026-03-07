import type { Metadata } from "next";
import AnalyticsDashboardInteractive from "./components/AnalyticsDashboardInteractive";

export const metadata: Metadata = {
  title: "Analytics Dashboard - LibraryOS",
  description: "View peak-hour entry analysis, daily attendance trends, and department-based entry distribution for the Cor Jesu College library.",
};

export default function AnalyticsDashboardPage() {
  return <AnalyticsDashboardInteractive />;
}