import ToolPage, { toolMetadata } from "@/components/tools/ToolPage";
import AmountInWords from "@/components/tools/AmountInWords";

// Copy, FAQs and links live in this page's entry in lib/tools.js.
const SLUG = "amount-in-words";

export const metadata = toolMetadata(SLUG);

export default function Page() {
  return (
    <ToolPage slug={SLUG}>
      <AmountInWords />
    </ToolPage>
  );
}
