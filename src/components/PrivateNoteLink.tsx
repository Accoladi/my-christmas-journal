import Link from "next/link";

export default function PrivateNoteLink() {
  return (
    <Link className="header-note" href="/private-note/">
      <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
      <span>Send a Private Note</span>
    </Link>
  );
}
