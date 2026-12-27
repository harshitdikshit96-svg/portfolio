import ToolPage, { toolMetadata } from "@/components/tools/ToolPage";
import Letterhead from "@/components/tools/Letterhead";

// Copy, FAQs and links live in this page's entry in lib/tools.js.
const SLUG = "letterhead-format";

export const metadata = toolMetadata(SLUG);

export default function Page() {
  return (
    <ToolPage slug={SLUG}>
      <Letterhead />
    </ToolPage>
  );
}
