import Link from "next/link";

interface PaginationProps {
  current: number;
  totalPages: number;
}

function pageHref(page: number) {
  return page <= 1 ? "/blog" : `/blog?page=${page}`;
}

export default function Pagination({
  current,
  totalPages,
}: Readonly<PaginationProps>) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Pagination"
      className="mt-20 flex flex-wrap gap-x-8 font-bold"
    >
      {current > 1 ? (
        <Link href={pageHref(current - 1)} className="link py-2.5">
          Newer posts
        </Link>
      ) : null}
      {current < totalPages ? (
        <Link href={pageHref(current + 1)} className="link py-2.5">
          Older posts
        </Link>
      ) : null}
    </nav>
  );
}
