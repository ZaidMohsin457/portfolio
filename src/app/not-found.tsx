import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 px-5 text-center">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="text-muted-foreground">This page could not be found.</p>
      <Link className="rounded-md bg-primary text-primary-foreground px-5 py-3" href="/">Back to portfolio</Link>
    </main>
  );
}
