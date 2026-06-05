import React from "react";
import ContactUs from "../../Components/UserComponents/ContactUsComponents/ContactUs";
import PageTransition from "../../Components/UserComponents/PageTransition";

function ContactUsPage() {
  return (
    <PageTransition>
      <div>
        <ContactUs />
      </div>
    </PageTransition>
  );
}

export default ContactUsPage;
