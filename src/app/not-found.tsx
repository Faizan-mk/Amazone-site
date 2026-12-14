import type { Metadata } from "next";
import { NotFoundPage } from "@/site-pages/NotFoundPage";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn't exist on NestSorted.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <NotFoundPage />;
}
