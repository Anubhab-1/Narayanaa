import type { Metadata } from "next";
import AdminInbox from "@/components/AdminInbox";

export const metadata: Metadata = {
  title: "Admin RFQ Inbox",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <AdminInbox />;
}
