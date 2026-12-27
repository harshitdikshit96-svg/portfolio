import ToolPage, { toolMetadata } from "@/components/tools/ToolPage";
import ReceiptMaker from "@/components/tools/ReceiptMaker";

// Copy, FAQs and links live in this page's entry in lib/tools.js.
const SLUG = "donation-receipt-format";

export const metadata = toolMetadata(SLUG);

export default function Page() {
  return (
    <ToolPage slug={SLUG}>
      <ReceiptMaker kind="donation" />
    </ToolPage>
  );
}
