import ToolPage, { toolMetadata } from "@/components/tools/ToolPage";
import SalarySlip from "@/components/tools/SalarySlip";

// Copy, FAQs and links live in this page's entry in lib/tools.js.
const SLUG = "salary-slip-format";

export const metadata = toolMetadata(SLUG);

export default function Page() {
  return (
    <ToolPage slug={SLUG}>
      <SalarySlip />
    </ToolPage>
  );
}
