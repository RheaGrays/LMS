import type { Metadata } from "next";
import AdminReportsInteractive from "./components/AdminReportsInteractive";

export const metadata: Metadata = {
  title: "Admin Reports - LibraryOS",
  description: "Generate comprehensive library usage reports by department, program, and section with advanced filtering and export functionality.",
};

export default function AdminReportsPage() {
  return <AdminReportsInteractive />;
}
