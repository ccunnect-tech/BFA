import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { Section } from "./Section";
import { ContactForm } from "./ContactForm";

// React topic: Objects as lookups. Each contact type points to an icon component.
const icons = { email: FiMail, github: FiGithub, linkedin: FiLinkedin };

// This component renders the contact links and the message form.
export function Contact({ links, email }) {
  return (
    <Section id="contact" title="Contact" note="Say hello, or find me here.">
      <div className="contact-links">
        {links.map((link) => {
          // A component stored in a variable must start with a capital letter to use it as <Icon />.
          const Icon = icons[link.type];
          const isEmail = link.type === "email";
          return (
            <a
              key={link.url}
              href={link.url}
              // undefined means: leave this attribute out.
              target={isEmail ? undefined : "_blank"}
              rel={isEmail ? undefined : "noopener noreferrer"}
            >
              {Icon && <Icon aria-hidden="true" />}
              {link.label}
            </a>
          );
        })}
      </div>

      <ContactForm email={email} />
    </Section>
  );
}
