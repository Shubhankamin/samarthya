import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Pending } from "@/components/ui/Placeholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contact } from "@/lib/site";
import { ContactForm } from "./contact/ContactForm";

const details = [
  { icon: Mail, label: "Email", value: contact.email, href: contact.email ? `mailto:${contact.email}` : null },
  { icon: Phone, label: "Phone", value: contact.phone, href: contact.phone ? `tel:${contact.phone.replace(/\s/g, "")}` : null },
  { icon: MapPin, label: "Address", value: contact.address, href: null },
];

/** Business enquiries. Contact details render as pending until supplied. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative border-t border-line bg-forest-900 py-section">
      <div aria-hidden className="grain absolute inset-0" />
      <Container className="relative grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-12 lg:col-span-5">
          <SectionHeading
            id="contact-title"
            index="07"
            eyebrow="Business enquiries"
            title={
              <>
                Let&rsquo;s create value from <em className="text-metallic">nature.</em>
              </>
            }
            description="For product enquiries, samples or partnerships, send us a message and the Samarthya team will get back to you."
          />

          <ul className="flex flex-col divide-y divide-line border-y border-line">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4 py-5">
                <Icon aria-hidden strokeWidth={1.25} className="size-5 shrink-0 text-gold-400" />
                <span className="w-20 shrink-0 eyebrow text-ink-subtle">{label}</span>
                <span className="text-small text-ivory-100">
                  {value ? href ? <a href={href} className="hover:text-gold-300">{value}</a> : value : <Pending />}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
