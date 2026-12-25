import ToolPage, { toolMetadata } from "@/components/tools/ToolPage";
import UpiQr from "@/components/tools/UpiQr";

// Copy, FAQs and links live in this page's entry in lib/tools.js.
const SLUG = "upi-qr-code-generator";

export const metadata = toolMetadata(SLUG);

export default function Page() {
  return (
    <ToolPage slug={SLUG}>
      <UpiQr />
    </ToolPage>
  );
}
