import type { Metadata } from "next";
import { CuratorWorkbench } from "@/components/curator/CuratorWorkbench";

export const metadata: Metadata = {
  title: "Curator Ingestion",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CuratorPage() {
  return <CuratorWorkbench />;
}
