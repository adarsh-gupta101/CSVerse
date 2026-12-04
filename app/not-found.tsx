import Link from "next/link";
import { SearchButton } from "@/components/search";

export default function NotFound() {
  return (
    <main className="container-narrow page notfound">
      <div className="notfound-code">404</div>
      <h1>This page drifted out of the universe.</h1>
      <p>The lesson may have moved. Try searching for it:</p>
      <SearchButton wide />
      <p>
        <Link href="/">← Back home</Link>
      </p>
    </main>
  );
}
