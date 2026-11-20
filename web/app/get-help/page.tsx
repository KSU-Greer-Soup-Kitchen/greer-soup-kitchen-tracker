import Link from "next/link";
import { PublicPage } from "../components/SiteChrome";
import { HelpForm } from "./HelpForm";

export const metadata = { title: "Get Help" };

export default function GetHelpPage() {
  return (
    <PublicPage current="/get-help">
      <div className="container narrow">
        <HelpForm
          intro={
            <>
              <h1>Ask for help</h1>
              <p className="lead">We would be glad to help. Tell us what you need and how to reach you.</p>
              <div className="note note-big">
                <h2>Just need a meal?</h2>
                <p>You do not need to fill out a form. Come to the Soup Kitchen at 521 E. Poinsett St.</p>
                <p>
                  <strong>Monday to Saturday:</strong> lunch at 11:30 AM
                  <br />
                  <strong>Sunday:</strong> supper at 4:00 PM
                </p>
              </div>
              <div className="note">
                <p>
                  <strong>Experiencing Homelessness?</strong> Greer STEP gives families a place to live for up to two years while they get back on
                  their feet.
                </p>
                <p>
                  <Link className="button" href="/step-application">
                    Apply for the STEP family shelter
                  </Link>
                </p>
              </div>
            </>
          }
        />
      </div>
    </PublicPage>
  );
}
