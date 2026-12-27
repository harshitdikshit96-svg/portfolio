import ToolPage, { toolMetadata } from "@/components/tools/ToolPage";
import ImageResizer from "@/components/tools/ImageResizer";

// Copy, FAQs and links live in this page's entry in lib/tools.js.
const SLUG = "rrb-signature-resize";

export const metadata = toolMetadata(SLUG);

export default function Page() {
  return (
    <ToolPage slug={SLUG}>
      <ImageResizer targetKb={49} minKb={30} signature toolSlug="rrb-signature-resize" />
    </ToolPage>
  );
}
