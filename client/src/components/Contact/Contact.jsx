import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormItem } from "../../Data/FormItem";
import { EMAIL } from "../../Data/Links";
import { contactSchema } from "../../schemas/contactSchema";
import { buttonClasses } from "../ui/buttonStyles";
import Reveal from "../ui/Reveal";
import SocialLinks from "../ui/SocialLinks";

const FORM_ENDPOINT = "https://formspree.io/f/xojpavnj";

const fieldClasses =
  "w-full rounded-2xl resize-none border border-ink/10 bg-white px-4 py-3 text-ink placeholder-ink/65 transition-colors " +
  "focus:border-navy focus:bg-white focus:outline-none focus:ring-4 focus:ring-sky/60 disabled:opacity-50 aria-[invalid=true]:border-red-600";

const Contact = () => {
  // idle | submitting | success | error
  const [formState, setFormState] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data) => {
    setFormState("submitting");
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error(`Form service responded with ${response.status}`);
      setFormState("success");
      reset();
    } catch (error) {
      console.error("Submission error:", error);
      setErrorMessage(
        navigator.onLine
          ? "The message could not be sent. Try again, or write to me directly by email."
          : "You appear to be offline. Check your connection and try again."
      );
      setFormState("error");
    }
  };

  const submitting = formState === "submitting";

  return (
    <section
      id="contact"
      name="contact"
      aria-labelledby="contact-title"
      className="section"
    >
      <div className="page-x">
      <div className="stamp stamp-lg relative grid gap-12 px-6 py-14 sm:px-12 sm:py-16 md:px-16 md:py-20 lg:grid-cols-12 lg:gap-10">
        <span aria-hidden="true" className="stamp-clip">
          <span className="glow -left-24 -top-24 h-96 w-96 [--glow:rgb(231_241_168/0.4)]" />
          <span className="glow -bottom-32 right-10 h-96 w-96 [--glow:rgb(149_177_238/0.3)]" />
        </span>
        <Reveal className="relative lg:col-span-5">
          <p className="kicker">Contact</p>
          <h2 id="contact-title" className="display mt-4 text-[2.75rem] sm:text-6xl lg:text-7xl">
            <span className="word" style={{ "--i": 0 }}>
              <span>Let&apos;s work</span>
            </span>{" "}
            <span className="word word-script" style={{ "--i": 1 }}>
              <span className="script text-navy">together</span>
            </span>
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-ink/70 md:text-lg">
            Tell me about your project, a role, or a question about my work. I usually reply within a
            couple of days.
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-6 inline-block break-words py-2.5 text-base font-medium sm:text-lg underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink md:text-xl"
          >
            {EMAIL}
          </a>
          <SocialLinks className="mt-8" />
        </Reveal>

        <Reveal delay={120} className="relative lg:col-span-7">
          <div className="rounded-3xl bg-paper p-5 ring-1 ring-ink/[0.06] sm:p-10">
            {formState === "success" ? (
              <div role="status" className="flex min-h-[24rem] flex-col items-start justify-center gap-5">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-paper text-2xl text-ink ring-1 ring-ink/10" aria-hidden="true">
                  ✓
                </span>
                <h3 className="display text-4xl md:text-5xl">Message sent</h3>
                <p className="text-ink/70">Thank you for reaching out. I&apos;ll get back to you soon.</p>
                <button type="button" onClick={() => setFormState("idle")} className={buttonClasses("outline")}>
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
                {FormItem.map(({ id, name, type, label, autoComplete, categorie }) => {
                  const errorId = `${name}-error`;
                  const common = {
                    id: `contact-${name}`,
                    ...register(name),
                    disabled: submitting,
                    "aria-invalid": errors[name] ? "true" : "false",
                    "aria-describedby": errors[name] ? errorId : undefined,
                    className: fieldClasses,
                  };
                  return (
                    <div key={id} className={categorie === "textarea" || name === "subject" ? "sm:col-span-2" : ""}>
                      <label htmlFor={`contact-${name}`} className="mb-2 block text-sm font-medium">
                        {label}
                      </label>
                      {categorie === "textarea" ? (
                        <textarea rows={5} className="resize-none" {...common} />
                      ) : (
                        <input type={type} autoComplete={autoComplete} {...common} />
                      )}
                      {errors[name] && (
                        <p id={errorId} className="mt-1.5 text-sm text-red-700">
                          {errors[name].message}
                        </p>
                      )}
                    </div>
                  );
                })}

                {formState === "error" && (
                  <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-800 sm:col-span-2">
                    {errorMessage}
                  </p>
                )}

                <div className="sm:col-span-2">
                  <button type="submit" disabled={submitting} className={buttonClasses("solid", "w-full sm:w-auto")}>
                    {submitting ? "Sending…" : "Send message"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
      </div>
    </section>
  );
};

export default Contact;
