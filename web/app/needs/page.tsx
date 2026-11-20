import Link from "next/link";
import { listNeeds, type Need } from "../../lib/supabase";
import { NeedsLists } from "../components/NeedsLists";
import { PublicPage } from "../components/SiteChrome";

export const metadata = { title: "Items We Need" };
// Staff change this list often, so build the page fresh each time
export const dynamic = "force-dynamic";

export default async function NeedsPage() {
  let needs: { kitchen: Need[]; step: Need[] } | null = null;
  try {
    needs = await listNeeds();
  } catch (err) {
    console.error("Needs page:", err instanceof Error ? err.message : err);
  }

  return (
    <PublicPage current="/needs">
      <div className="container">
        <h1>Items we need</h1>
        <p className="lead">
          Besides money, you can help by giving food, clothes, and supplies. These are the items the Soup Kitchen and STEP need most right now.
        </p>
        <div className="note">
          <p>
            <strong>Before you drop off items,</strong> please call so we can make sure someone is there to receive them. Soup Kitchen:{" "}
            <a href="tel:+18649680323">864-968-0323</a>. STEP: <a href="tel:+18643345265">864-334-5265</a>.
          </p>
        </div>
        {needs ? (
          <NeedsLists needs={needs} />
        ) : (
          <p className="alert alert-error">We could not load the list right now. Please refresh the page, or call us and ask what is needed.</p>
        )}
        <p style={{ marginTop: "2rem" }}>
          <Link className="button" href="/donate">
            Give money instead
          </Link>
        </p>
      </div>
    </PublicPage>
  );
}
