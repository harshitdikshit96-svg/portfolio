import Link from "next/link";
import LeadActions from "@/components/LeadActions";

/**
 * The "you don't have to fix this yourself" box inside a blog post.
 *
 * Posts are written for someone whose website or app is in trouble right
 * now; they are not tutorials. Each one names the problem, says what it is
 * costing, and then hands over to us — this box is that hand-over, placed
 * where the reader is most worried (usually right after the "why it
 * happens" section), so they can call or WhatsApp without scrolling to the
 * end. `landing` is the service page for this exact problem.
 */
export default function PostHelpBox({ title, children, landing, landingLabel, source }) {
  return (
    <aside className="post-help" aria-label="Get help">
      <div className="post-help-title">{title}</div>
      <div className="post-help-text">{children}</div>
      <div className="post-help-actions">
        <LeadActions source={source} />
        {landing && (
          <Link href={`/${landing}`} className="post-help-link">
            {landingLabel} →
          </Link>
        )}
      </div>
    </aside>
  );
}
