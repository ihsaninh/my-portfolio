import Link from "next/link";
import type { ComponentProps } from "react";

const TYPES = ["sim-stack"];

/** A link between portfolio pages: the next page slides up as a SIM card. */
export default function PageLink(
  props: Readonly<ComponentProps<typeof Link>>,
) {
  return <Link {...props} transitionTypes={TYPES} />;
}
