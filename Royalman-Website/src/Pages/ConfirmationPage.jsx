import React from "react";
import { Link } from "react-router-dom";
import { PageHeader, Seo } from "../Components/ui";

const ConfirmationPage = () => (
  <>
    <Seo title="Consultation booked" description="Your consultation is booked." path="/consultationconfirmed" />
    <PageHeader title="Thank you" text="Your consultation is booked. We look forward to speaking with you.">
      <Link to="/" className="btn-main">Back to home</Link>
    </PageHeader>
  </>
);

export default ConfirmationPage;
