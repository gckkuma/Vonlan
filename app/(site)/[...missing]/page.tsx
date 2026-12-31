import { notFound } from 'next/navigation';

export const dynamic = 'force-static';

/** Shows the site's own "not found" page for unknown addresses. */
export default function MissingPage() {
  notFound();
}
