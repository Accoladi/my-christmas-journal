import Link from "next/link";
import PrivateNoteLink from "@/components/PrivateNoteLink";

export default function JournalHeader() {
  return (
    <header className="site-header journal-header">
      <Link className="brand" href="/" aria-label="My Christmas Journal home">
        <span className="brand-tree" aria-hidden="true">
          <svg className="tree-icon" viewBox="0 0 32 42">
            <path d="M16 1 7 14h5L4 25h7L2 37h11v4h6v-4h11l-9-12h7L20 14h5z" />
          </svg>
        </span>
        <span>My Christmas Journal</span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        <Link href="/">Home</Link>
        <Link href="/story">My Story</Link>
        <Link href="/preface">Preface</Link>
        <Link className="active" href="/journal">The Journal</Link>
      </nav>
      <PrivateNoteLink />
    </header>
  );
}
