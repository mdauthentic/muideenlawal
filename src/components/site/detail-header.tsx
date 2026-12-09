import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { pillSmall, quiet } from "./styles";

/** “Crumb / Title” heading with a back-to-Home pill, shared by every inner page. */
export function DetailHeader({ crumb, title }: { crumb: string; title: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h1 className="font-medium">
        <Link href="/" className="opacity-50 transition-opacity duration-500 hover:opacity-100">
          {crumb} /
        </Link>{" "}
        <span>{title}</span>
      </h1>
      <Link
        href="/"
        className={`inline-flex shrink-0 items-center gap-1 ${quiet} ${pillSmall}`}
      >
        <ArrowLeft aria-hidden="true" strokeWidth={1.5} className="size-3" />
        Home
      </Link>
    </div>
  );
}
