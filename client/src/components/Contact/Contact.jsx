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
  "w-full rounded-2xl border border-ink/15 bg-mist/60 px-4 py-3 text-ink placeholder-ink/40 transition-colors " +
  "focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-50 aria-[invalid=true]:border-red-600";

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
      className="section bg-ink text-white"
    >
      <div className="page-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <h2 id="contact-title" className="display text-[3rem] text-white sm:text-6xl lg:text-[5.5rem]">
            <span className="word" style={{ "--i": 0 }}>
              <span>Let&apos;s work</span>
            </span>{" "}
            <span className="word" style={{ "--i": 1 }}>
              <span className="note text-second">together</span>
            </span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/65">
            Tell me about your project, a role, or a question about my work. I usually reply within a
            couple of days.
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-8 inline-block break-all text-lg font-semibold underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:text-second md:text-xl"
          >
            {EMAIL}
          </a>
          <SocialLinks tone="light" className="mt-8" />
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7">
          <div className="rounded-3xl bg-white p-6 text-ink shadow-[0_40px_100px_-40px_rgba(100,57,191,0.6)] sm:p-10">
            {formState === "success" ? (
              <div role="status" className="flex min-h-[24rem] flex-col items-start justify-center gap-5">
                <span className="icon-dot h-14 w-14 text-2xl" aria-hidden="true">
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
                      <label htmlFor={`contact-${name}`} className="mb-2 block text-sm font-semibold">
                        {label}
                      </label>
                      {categorie === "textarea" ? (
                        <textarea rows={5} className="resize-y" {...common} />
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
                  <button type="submit" disabled={submitting} className={buttonClasses("accent", "w-full sm:w-auto")}>
                    {submitting ? "Sending…" : "Send message"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
