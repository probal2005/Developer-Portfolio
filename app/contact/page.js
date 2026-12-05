import Image from "next/image";
import { personalData } from "@/utils/data/personal-data";
import ContactForm from "../ui/contact-form";

export const metadata = {
  title: "Contact",
  description: "Contact Probal Dhali about AI/ML internships, software development opportunities, or project collaborations.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="shell section contact-page" aria-labelledby="contact-heading">
      <div className="page-intro">
        <h1 id="contact-heading">Let’s talk.</h1>
        <p>Get in touch about AI/ML internships, software development opportunities, or project collaborations.</p>
      </div>
      <div className="contact-grid">
        <div className="skills-panel contact-card">
          <div className="about-profile"><Image src="/profile.jpeg" alt="" width={54} height={54} /><h2>Probal Dhali</h2></div>
          <dl>
            <div><dt>Email</dt><dd><a href={`mailto:${personalData.email}`}>{personalData.email}</a></dd></div>
            <div><dt>Professional profiles</dt><dd><a href={personalData.linkedIn}>LinkedIn</a> · <a href={personalData.github}>GitHub</a></dd></div>
          </dl>
        </div>
        <div className="contact-band message-panel"><h2>Send a message</h2><ContactForm /></div>
      </div>
    </section>
  );
}
