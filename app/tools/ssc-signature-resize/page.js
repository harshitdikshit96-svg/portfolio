import ToolPage, { toolMetadata } from "@/components/tools/ToolPage";
import ImageResizer from "@/components/tools/ImageResizer";

// Copy, FAQs and links live in this page's entry in lib/tools.js.
const SLUG = "ssc-signature-resize";

export const metadata = toolMetadata(SLUG);

export default function Page() {
  return (
    <ToolPage slug={SLUG}>
      <ImageResizer targetKb={20} minKb={10} signature toolSlug="ssc-signature-resize" />
    </ToolPage>
  );
}
