import ToolPage, { toolMetadata } from "@/components/tools/ToolPage";
import PassportPhoto from "@/components/tools/PassportPhoto";

// Copy, FAQs and links live in this page's entry in lib/tools.js.
const SLUG = "passport-size-photo-maker";

export const metadata = toolMetadata(SLUG);

export default function Page() {
  return (
    <ToolPage slug={SLUG}>
      <PassportPhoto />
    </ToolPage>
  );
}
