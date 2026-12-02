"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { buttonStyles } from "@/components/ui/button";
import { contactSchema, type ContactInput } from "@/lib/validation/contact";
import { controlStyles, describe, Field, Honeypot, Notice, PortfolioNotice } from "./field";
import { postJson, serverFieldErrors } from "./post-json";

type State = "idle" | "sent" | "invalid" | "network" | "rate-limited" | "unavailable" | "portfolio";

const fieldNames = ["name", "email", "topic", "message"] as const;

export function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", topic: "general", message: "", website: "" },
  });

  const submit = async (values: ContactInput) => {
    setState("idle");
    const result = await postJson("/api/contact", values);
    if (result.kind === "portfolio") return setState("portfolio");
    if (result.kind === "network") return setState("network");
    if (result.status === 200 && result.body.status === "sent") return setState("sent");
    if (result.status === 429) return setState("rate-limited");
    if (result.status === 400) {
      for (const [name, message] of serverFieldErrors(result.body)) {
        const field = fieldNames.find((candidate) => candidate === name);
        if (field) setError(field, { message });
      }
      return setState("invalid");
    }
    setState("unavailable");
  };

  if (state === "sent") {
    return (
      <Notice tone="info" title="Your message has been sent.">
        Thank you. We&apos;ll reply to the address you gave.
      </Notice>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(submit)}
      className="relative space-y-6"
      aria-label="Contact FitWit"
      aria-busy={isSubmitting}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name?.message}>
          <input
            {...register("name")}
            {...describe("name", errors.name?.message)}
            type="text"
            autoComplete="name"
            required
            className={controlStyles}
          />
        </Field>
        <Field id="email" label="Email address" error={errors.email?.message}>
          <input
            {...register("email")}
            {...describe("email", errors.email?.message)}
            type="email"
            autoComplete="email"
            required
            className={controlStyles}
          />
        </Field>
      </div>
      <Field id="topic" label="What is it about?" error={errors.topic?.message}>
        <select
          {...register("topic")}
          {...describe("topic", errors.topic?.message)}
          className={controlStyles}
        >
          <option value="general">A general question</option>
          <option value="partnership">Working together</option>
          <option value="press">Press</option>
          <option value="privacy">Privacy or my data</option>
        </select>
      </Field>
      <Field id="message" label="Message" error={errors.message?.message}>
        <textarea
          {...register("message")}
          {...describe("message", errors.message?.message)}
          rows={7}
          required
          className={controlStyles}
        />
      </Field>
      <Honeypot {...register("website")} />

      {state === "portfolio" && <PortfolioNotice />}
      {state === "invalid" && (
        <Notice tone="error" title="Your message was not sent.">
          Check the details above and try again.
        </Notice>
      )}
      {state === "network" && (
        <Notice tone="error" title="We couldn't confirm your message was sent.">
          The connection dropped before we got an answer. Check your network and try again.
        </Notice>
      )}
      {state === "rate-limited" && (
        <Notice tone="error" title="Too many messages.">
          This one was not sent. Wait an hour, then try again.
        </Notice>
      )}
      {state === "unavailable" && (
        <Notice tone="error" title="Contact is unavailable right now.">
          Your message was not sent. Please try again later.
        </Notice>
      )}

      <button type="submit" disabled={isSubmitting} className={buttonStyles.primary}>
        {isSubmitting && <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />}
        {isSubmitting ? "Sending" : "Send message"}
      </button>
    </form>
  );
}
