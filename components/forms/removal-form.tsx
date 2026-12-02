"use client";

import { useState } from "react";
import { buttonStyles } from "@/components/ui/button";
import { Notice, PortfolioNotice } from "./field";
import { postJson } from "./post-json";

type State = "idle" | "working" | "removed" | "not_found" | "invalid" | "failed" | "portfolio";

export function RemovalForm({ token }: { token: string }) {
  const [state, setState] = useState<State>("idle");

  const remove = async () => {
    setState("working");
    const result = await postJson("/api/waitlist/remove", { token });
    if (result.kind === "portfolio") return setState("portfolio");
    if (result.kind === "network") return setState("failed");
    if (result.status === 200 && result.body.status === "removed") return setState("removed");
    if (result.status === 404) return setState("not_found");
    setState(result.status === 400 ? "invalid" : "failed");
  };

  if (state === "removed") {
    return (
      <Notice tone="info" title="Your details have been deleted.">
        You are no longer on the waitlist.
      </Notice>
    );
  }
  if (state === "not_found") {
    return (
      <Notice tone="info" title="There is nothing left to delete.">
        This registration was already removed.
      </Notice>
    );
  }
  return (
    <div className="space-y-6">
      {state === "portfolio" && <PortfolioNotice />}
      {state === "invalid" && (
        <Notice tone="error" title="This link isn't valid.">
          Open the link from your confirmation email again, making sure all of it was copied.
        </Notice>
      )}
      {state === "failed" && (
        <Notice tone="error" title="Your details were not deleted.">
          Something went wrong on our side. Please try again later.
        </Notice>
      )}
      <button
        type="button"
        className={buttonStyles.primary}
        disabled={state === "working"}
        onClick={remove}
      >
        {state === "working" ? "Deleting" : "Delete my details"}
      </button>
    </div>
  );
}
