import type { Metadata } from "next";

import NotFoundContent from "@/src/shared/components/NotFoundContent";
import { SITE_AUTHOR } from "@/src/shared/lib/constants";

import PortfolioLayout from "./(portfolio)/layout";

export const metadata: Metadata = {
  title: `Page not found | ${SITE_AUTHOR}`,
};

/** Addresses that match no route, so the portfolio layout is added by hand. */
export default function NotFound() {
  return (
    <PortfolioLayout>
      <NotFoundContent />
    </PortfolioLayout>
  );
}
