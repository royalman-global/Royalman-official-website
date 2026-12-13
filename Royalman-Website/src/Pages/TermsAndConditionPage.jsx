import React from "react";
import TermsAndCondition from "../Components/TermsOfService/TermsAndCondition";
import { PageHeader, Seo } from "../Components/ui";

const TermsAndConditionPage = () => (
  <>
    <Seo title="Terms of service" description="Terms and conditions of Royalman Digital Concept." path="/termsofservice" />
    <PageHeader title="Terms of service" />
    <div className="legal wrap py-12"><TermsAndCondition /></div>
  </>
);

export default TermsAndConditionPage;
