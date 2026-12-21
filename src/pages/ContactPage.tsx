import { useState, type FormEvent } from "react";

import { siteConfig, socialLinks } from "../data/site";
import { usePageMetadata } from "../hooks/usePageMetadata";
import { PageHeading } from "../components/ui/PageHeading";

type ContactFormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type ContactFormErrors = Partial<Record<keyof ContactFormState, string>>;

const initialFormState: ContactFormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactPage() {
  usePageMetadata({
    title: "Contact",
    description:
      "Contact Shushil Tiwari about projects, opportunities, and ideas.",
  });

  const [formState, setFormState] = useState<ContactFormState>(initialFormState);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [statusMessage, setStatusMessage] = useState("");

  function validateForm() {
    const nextErrors: ContactFormErrors = {};
    if (!formState.name.trim()) nextErrors.name = "Please enter your name.";
    if (!formState.email.trim()) {
      nextErrors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formState.subject.trim()) nextErrors.subject = "Please enter a subject.";
    if (!formState.message.trim()) nextErrors.message = "Please enter a message.";
    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateForm();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage("Please correct the highlighted fields.");
      return;
    }

    const body = `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`;
    const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      formState.subject,
    )}&body=${encodeURIComponent(body)}`;
    setStatusMessage("Opening your email app. The website has not sent a message.");
    window.location.href = mailto;
  }

  function updateField(field: keyof ContactFormState, value: string) {
    setFormState((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  const fieldClass =
    "mt-2 w-full rounded-sm border border-line bg-paper px-3 py-3 text-sm text-ink";

  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <PageHeading
            eyebrow="Contact"
            title="Have a project, opportunity, or idea you'd like to discuss?"
            description="Let's connect."
          />
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.65fr_1.35fr] lg:px-10">
          <aside>
            <h2 className="text-2xl font-semibold tracking-tight text-ink">Contact details</h2>
            <dl className="mt-6 space-y-5 text-sm">
              <div>
                <dt className="text-muted">Name</dt>
                <dd className="mt-1 font-medium text-ink">{siteConfig.name}</dd>
              </div>
              <div>
                <dt className="text-muted">Email</dt>
                <dd className="mt-1">
                  <a className="text-accent hover:text-accent-dark" href={`mailto:${siteConfig.email}`}>
                    {siteConfig.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-muted">Phone</dt>
                <dd className="mt-1">
                  <a className="text-accent hover:text-accent-dark" href={`tel:${siteConfig.phone}`}>
                    {siteConfig.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-muted">Location</dt>
                <dd className="mt-1 font-medium text-ink">{siteConfig.location}</dd>
              </div>
              <div>
                <dt className="text-muted">LinkedIn</dt>
                <dd className="mt-1">
                  <a
                    className="text-accent hover:text-accent-dark"
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn profile
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-muted">GitHub</dt>
                <dd className="mt-1">
                  <a
                    className="text-accent hover:text-accent-dark"
                    href={socialLinks.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub profile
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-muted">Facebook</dt>
                <dd className="mt-1">
                  <a
                    className="text-accent hover:text-accent-dark"
                    href={socialLinks.facebook}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Facebook profile
                  </a>
                </dd>
              </div>
            </dl>
          </aside>

          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-ink">Send a message</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              This form validates your details and opens your email app. It does not send a
              message from the website.
            </p>
            <form className="mt-8 space-y-6" onSubmit={handleSubmit} noValidate>
              <label className="block text-sm font-medium text-ink">
                Name
                <input
                  className={fieldClass}
                  value={formState.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  required
                />
                {errors.name ? (
                  <span id="name-error" className="mt-2 block text-xs text-red-700">
                    {errors.name}
                  </span>
                ) : null}
              </label>
              <label className="block text-sm font-medium text-ink">
                Email
                <input
                  className={fieldClass}
                  type="email"
                  value={formState.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  required
                />
                {errors.email ? (
                  <span id="email-error" className="mt-2 block text-xs text-red-700">
                    {errors.email}
                  </span>
                ) : null}
              </label>
              <label className="block text-sm font-medium text-ink">
                Subject
                <input
                  className={fieldClass}
                  value={formState.subject}
                  onChange={(event) => updateField("subject", event.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                  required
                />
                {errors.subject ? (
                  <span id="subject-error" className="mt-2 block text-xs text-red-700">
                    {errors.subject}
                  </span>
                ) : null}
              </label>
              <label className="block text-sm font-medium text-ink">
                Message
                <textarea
                  className={fieldClass}
                  rows={7}
                  value={formState.message}
                  onChange={(event) => updateField("message", event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  required
                />
                {errors.message ? (
                  <span id="message-error" className="mt-2 block text-xs text-red-700">
                    {errors.message}
                  </span>
                ) : null}
              </label>
              <button
                type="submit"
                className="rounded-sm border border-accent bg-accent px-5 py-3 text-sm font-medium text-white hover:bg-accent-dark"
              >
                Open email app
              </button>
              <p className="text-sm text-muted" aria-live="polite">
                {statusMessage}
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
