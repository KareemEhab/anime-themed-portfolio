import Link from "next/link";

export default function NotFound() {
  return (
    <main className="lost">
      <h1>This page isn&apos;t on any world line</h1>
      <p>The address may be old or mistyped.</p>
      <Link className="btn" href="/">Go to the home page</Link>
    </main>
  );
}
