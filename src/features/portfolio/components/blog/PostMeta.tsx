import { formatDateUTC } from "@/src/shared/lib/utils/date";

interface PostMetaProps {
  date?: string;
  readingTime?: string;
}

export default function PostMeta({
  date,
  readingTime,
}: Readonly<PostMetaProps>) {
  return (
    <>
      {date ? (
        <time dateTime={new Date(date).toISOString()}>
          {formatDateUTC(date)}
        </time>
      ) : null}
      {date && readingTime ? ", " : null}
      {readingTime}
    </>
  );
}
