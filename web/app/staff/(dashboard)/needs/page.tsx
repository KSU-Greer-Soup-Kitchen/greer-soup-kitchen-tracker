import Link from "next/link";
import { listNeeds, type Need } from "../../../../lib/supabase";
import { PageHead } from "../bits";
import { AddNeedForm, NeedRow } from "../StaffForms";

export const metadata = { title: "Items We Need" };

function NeedRows({ items }: { items: Need[] }) {
  if (items.length === 0) return <p className="empty">Nothing on this list. Add an item above.</p>;
  return (
    <div>
      {items.map((n) => (
        <NeedRow need={n} key={n.id} />
      ))}
    </div>
  );
}

export default async function NeedsPage() {
  const needs = await listNeeds();
  return (
    <>
      <PageHead
        title="Items we need"
        intro="The list of items people can donate. Changes show on the website right away. Use Edit to fix the wording, and Remove once you have enough."
      >
        <Link className="button button-secondary" href="/needs" target="_blank">
          See it on the website
        </Link>
      </PageHead>

      <section className="panel" aria-labelledby="add-heading">
        <h2 id="add-heading" style={{ fontSize: "1.3rem" }}>
          Add an item
        </h2>
        <AddNeedForm />
      </section>

      <section className="panel" aria-labelledby="kitchen-heading">
        <h2 id="kitchen-heading" style={{ fontSize: "1.3rem" }}>
          Greer Soup Kitchen ({needs.kitchen.length})
        </h2>
        <NeedRows items={needs.kitchen} />
      </section>

      <section className="panel" aria-labelledby="step-heading">
        <h2 id="step-heading" style={{ fontSize: "1.3rem" }}>
          Greer STEP ({needs.step.length})
        </h2>
        <NeedRows items={needs.step} />
      </section>
    </>
  );
}
