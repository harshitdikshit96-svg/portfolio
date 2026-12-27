import ToolPage, { toolMetadata } from "@/components/tools/ToolPage";
import DocumentMaker from "@/components/tools/DocumentMaker";

// Copy, FAQs and links live in this page's entry in lib/tools.js.
const SLUG = "transport-bill-format";

export const metadata = toolMetadata(SLUG);

export default function Page() {
  return (
    <ToolPage slug={SLUG}>
      <DocumentMaker docType="transport-bill" />
    </ToolPage>
  );
}
