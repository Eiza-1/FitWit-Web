"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Check, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { buttonStyles } from "@/components/ui/button";
import { track } from "@/lib/analytics/track";
import {
  waitlistSchema,
  type WaitlistFormValues,
  type WaitlistInput,
} from "@/lib/validation/waitlist";
import {
  controlStyles,
  describe,
  Field,
  FieldError,
  Honeypot,
  Notice,
  PortfolioNotice,
} from "./field";
import { postJson, serverFieldErrors } from "./post-json";

type Outcome =
  | {
      state:
        "idle" | "duplicate" | "network" | "rate-limited" | "unavailable" | "invalid" | "portfolio";
    }
  | { state: "success"; confirmationSent: boolean };

const fieldNames = ["email", "firstName", "platform", "country", "consent"] as const;

export function WaitlistForm({ source, referral }: { source?: string; referral?: string }) {
  const [outcome, setOutcome] = useState<Outcome>({ state: "idle" });
  const successHeading = useRef<HTMLHeadingElement>(null);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<WaitlistFormValues, unknown, WaitlistInput>({
    resolver: zodResolver(waitlistSchema),
    mode: "onTouched",
    defaultValues: {
      email: "",
      firstName: "",
      platform: "",
      country: "",
      consent: false,
      marketing: false,
      website: "",
    },
  });

  useEffect(() => {
    if (outcome.state === "success") successHeading.current?.focus();
  }, [outcome.state]);

  const submit = async (values: WaitlistInput) => {
    setOutcome({ state: "idle" });
    const result = await postJson("/api/waitlist", { ...values, source, referral });
    if (result.kind === "portfolio") return setOutcome({ state: "portfolio" });
    if (result.kind === "network") return setOutcome({ state: "network" });

    const { status, body } = result;
    // Success needs both the 201 and the server's own confirmation that the record was stored.
    if (status === 201 && body.status === "created") {
      track({
        name: "Waitlist Joined",
        props: { platform: values.platform ?? "unspecified", source: source ?? "direct" },
      });
      return setOutcome({ state: "success", confirmationSent: body.confirmationSent === true });
    }
    if (status === 409) return setOutcome({ state: "duplicate" });
    if (status === 429) return setOutcome({ state: "rate-limited" });
    if (status === 400) {
      for (const [name, message] of serverFieldErrors(body)) {
        const field = fieldNames.find((candidate) => candidate === name);
        if (field) setError(field, { message });
      }
      return setOutcome({ state: "invalid" });
    }
    setOutcome({ state: "unavailable" });
  };

  if (outcome.state === "success") {
    return (
      <div role="status" className="border border-fg p-8 sm:p-12">
        <Check className="size-10" aria-hidden="true" />
        <h2 ref={successHeading} tabIndex={-1} className="headline-sm mt-8 outline-none">
          You&apos;re on the FitWit waitlist.
        </h2>
        <p className="mt-4 text-fg-2">
          {outcome.confirmationSent
            ? "A confirmation email is on its way. It includes a link to remove your details."
            : "Your place is saved. We'll write to you about early access."}
        </p>
        <Link
          href="/product"
          className="mt-6 inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
        >
          See what we&apos;re building
        </Link>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(submit)}
      className="relative space-y-6"
      aria-label="Join the waitlist"
      aria-busy={isSubmitting}
    >
      <Field id="email" label="Email address" error={errors.email?.message}>
        <input
          {...register("email")}
          {...describe("email", errors.email?.message)}
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          className={controlStyles}
        />
      </Field>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="firstName" label="First name" optional error={errors.firstName?.message}>
          <input
            {...register("firstName")}
            {...describe("firstName", errors.firstName?.message)}
            type="text"
            autoComplete="given-name"
            className={controlStyles}
          />
        </Field>
        <Field id="country" label="Country" optional error={errors.country?.message}>
          <input
            {...register("country")}
            {...describe("country", errors.country?.message)}
            type="text"
            autoComplete="country-name"
            className={controlStyles}
          />
        </Field>
      </div>
      <fieldset>
        <legend className="mb-2 flex w-full justify-between font-semibold">
          Platform <span className="font-normal text-fg-2">Optional</span>
        </legend>
        <div className="grid grid-cols-3 border border-control">
          {(
            [
              ["ios", "iOS"],
              ["android", "Android"],
              ["both", "Both"],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="grid min-h-13 cursor-pointer place-items-center border-r border-control font-medium transition-colors last:border-r-0 hover:bg-raised has-checked:bg-fg has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-fg"
            >
              <input {...register("platform")} type="radio" value={value} className="sr-only" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="space-y-4 border-t border-line pt-6">
        <div>
          <label className="flex cursor-pointer items-start gap-4">
            <input
              {...register("consent")}
              {...describe("consent", errors.consent?.message)}
              type="checkbox"
              required
              className="mt-1 size-5 shrink-0 accent-fg"
            />
            <span>
              Email me about early access to FitWit. I have read the{" "}
              <Link href="/privacy" className="underline underline-offset-4">
                draft privacy notice
              </Link>
              .
            </span>
          </label>
          <FieldError id="consent-error" message={errors.consent?.message} />
        </div>
        <label className="flex cursor-pointer items-start gap-4">
          <input
            {...register("marketing")}
            type="checkbox"
            className="mt-1 size-5 shrink-0 accent-fg"
          />
          <span>
            Also send me occasional FitWit news and offers.{" "}
            <span className="text-fg-2">Optional, and separate from early access.</span>
          </span>
        </label>
      </div>
      <Honeypot {...register("website")} />

      {outcome.state === "portfolio" && <PortfolioNotice />}
      {outcome.state === "duplicate" && (
        <Notice tone="info" title="That address is already on the list.">
          Nothing more to do. We&apos;ll write to you about early access.
        </Notice>
      )}
      {outcome.state === "invalid" && (
        <Notice tone="error" title="You have not been registered yet.">
          Check the details above and try again.
        </Notice>
      )}
      {outcome.state === "network" && (
        <Notice tone="error" title="We couldn't confirm your registration.">
          The connection dropped before we got an answer. Check your network and try again. It is
          safe to submit twice.
        </Notice>
      )}
      {outcome.state === "rate-limited" && (
        <Notice tone="error" title="Too many attempts.">
          You have not been registered. Wait an hour, then try again.
        </Notice>
      )}
      {outcome.state === "unavailable" && (
        <Notice tone="error" title="The waitlist is unavailable right now.">
          You have not been registered. Please try again later.
        </Notice>
      )}

      <button type="submit" disabled={isSubmitting} className={`${buttonStyles.primary} w-full`}>
        {isSubmitting && <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />}
        {isSubmitting ? "Joining" : "Join the Waitlist"}
      </button>
    </form>
  );
}
