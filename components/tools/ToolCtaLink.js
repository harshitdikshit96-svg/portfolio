"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics";

// The "talk to us" link at the end of a tool page: the step from free tool to
// enquiry, so it is tracked as tool_cta_click with the tool it came from.
export default function ToolCtaLink({ tool, href, children, ...rest }) {
  return (
    <Link href={href} {...rest} onClick={() => trackEvent("tool_cta_click", { tool })}>
      {children}
    </Link>
  );
}
