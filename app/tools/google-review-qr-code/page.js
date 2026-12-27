import ToolPage, { toolMetadata } from "@/components/tools/ToolPage";
import ReviewQr from "@/components/tools/ReviewQr";

// Copy, FAQs and links live in this page's entry in lib/tools.js.
const SLUG = "google-review-qr-code";

export const metadata = toolMetadata(SLUG);

export default function Page() {
  return (
    <ToolPage slug={SLUG}>
      <ReviewQr />
    </ToolPage>
  );
}
