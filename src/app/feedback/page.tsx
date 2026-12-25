import ContactForm from "@/components/contact-form";

export default function FeedbackPage() {
  return (
    <main className="page-shell account-page">
      <p className="eyebrow">FEEDBACK</p>
      <h1>We value your feedback.</h1>
      <p className="account-page-intro">
        Tell us about your experience and our team will get back to you.
      </p>
      <ContactForm />
    </main>
  );
}