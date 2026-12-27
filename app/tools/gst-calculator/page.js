import ToolPage, { toolMetadata } from "@/components/tools/ToolPage";
import GstCalculator from "@/components/tools/GstCalculator";

// Copy, FAQs and links live in this page's entry in lib/tools.js.
const SLUG = "gst-calculator";

export const metadata = toolMetadata(SLUG);

export default function Page() {
  return (
    <ToolPage slug={SLUG}>
      <GstCalculator />
    </ToolPage>
  );
}
