import { useEffect, useId, useState, type FormEvent } from "react";
import { useLocation } from "wouter";
import { LoaderCircle, Send } from "lucide-react";
import { trpc } from "@/lib/trpc";
import {
  BUDGET_TIERS,
  PROJECT_TYPES,
  TIMELINE_OPTIONS,
  profile,
  type BudgetTier,
  type ProjectType,
  type TimelineOption,
} from "@shared/portfolio";
import { CalendlyBookingPanel } from "./CalendlyBookingPanel";

type Values = {
  name: string;
  email: string;
  company: string;
  projectType: ProjectType;
  budget: BudgetTier;
  timeline: TimelineOption;
  details: string;
};

const initialValues: Values = {
  name: "",
  email: "",
  company: "",
  projectType: "Full-time GenAI / AI Systems role",
  budget: "Full-time role / Hiring",
  timeline: "Exploring options",
  details: "",
};

export function ProjectInquiryForm({
  projectType = "Full-time GenAI / AI Systems role",
}: {
  projectType?: ProjectType;
}) {
  const [values, setValues] = useState<Values>({
    ...initialValues,
    projectType,
    budget:
      projectType === "Full-time GenAI / AI Systems role"
        ? "Full-time role / Hiring"
        : "Scope-based / Discuss",
  });
  const [startedAt] = useState(() => Date.now());
  const [website, setWebsite] = useState("");
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [, setLocation] = useLocation();
  const id = useId();

  const submit = trpc.projectInquiry.submit.useMutation({
    onSuccess: () => {
      setValues(initialValues);
      setLocation("/thank-you");
    },
  });

  useEffect(() => {
    setValues(current => ({
      ...current,
      projectType,
      budget:
        projectType === "Full-time GenAI / AI Systems role"
          ? "Full-time role / Hiring"
          : current.budget === "Full-time role / Hiring"
            ? "Scope-based / Discuss"
            : current.budget,
    }));
    if (projectType !== "Full-time GenAI / AI Systems role") {
      setDetailsOpen(true);
    }
  }, [projectType]);

  const update = <K extends keyof Values>(field: K, value: Values[K]) =>
    setValues(current => ({ ...current, [field]: value }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!submit.isPending) submit.mutate({ ...values, website, startedAt });
  };

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <div className="inquiry-form-heading">
        <span className="eyebrow">Role or project inquiry</span>
        <h3>Share the role, problem, or system goal.</h3>
        <p>
          Whether you’re hiring a GenAI engineer or scoping a RAG/agent system,
          a few lines of context helps me respond meaningfully.
        </p>
      </div>

      <div className="inquiry-grid">
        <label htmlFor={`${id}-name`}>
          Your name
          <input
            id={`${id}-name`}
            value={values.name}
            onChange={e => update("name", e.target.value)}
            autoComplete="name"
            minLength={2}
            maxLength={120}
            required
          />
        </label>
        <label htmlFor={`${id}-email`}>
          Email
          <input
            id={`${id}-email`}
            type="email"
            value={values.email}
            onChange={e => update("email", e.target.value)}
            autoComplete="email"
            maxLength={320}
            required
          />
        </label>
      </div>

      <label htmlFor={`${id}-brief`}>
        What are you hiring for or hoping to build?
        <textarea
          id={`${id}-brief`}
          value={values.details}
          onChange={e => update("details", e.target.value)}
          placeholder="Team / role scope, or the workflow, data sources, security boundaries, and target outcome…"
          minLength={20}
          maxLength={5000}
          rows={4}
          required
        />
      </label>

      <details
        open={detailsOpen}
        onToggle={e => setDetailsOpen(e.currentTarget.open)}
        className="inquiry-details"
      >
        <summary>
          Add role or project details <span>optional</span>
        </summary>
        <div className="inquiry-grid">
          <label htmlFor={`${id}-company`}>
            Company / Team
            <input
              id={`${id}-company`}
              value={values.company}
              onChange={e => update("company", e.target.value)}
              autoComplete="organization"
              maxLength={160}
            />
          </label>
          <label htmlFor={`${id}-type`}>
            Inquiry type
            <select
              id={`${id}-type`}
              aria-label="Project type"
              value={values.projectType}
              onChange={e =>
                update("projectType", e.target.value as ProjectType)
              }
            >
              {PROJECT_TYPES.map(item => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label htmlFor={`${id}-budget`}>
            Engagement / Budget
            <select
              id={`${id}-budget`}
              aria-label="Estimated budget"
              value={values.budget}
              onChange={e => update("budget", e.target.value as BudgetTier)}
            >
              {BUDGET_TIERS.map(item => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label htmlFor={`${id}-timeline`}>
            Expected timeline
            <select
              id={`${id}-timeline`}
              aria-label="Expected timeline"
              value={values.timeline}
              onChange={e =>
                update("timeline", e.target.value as TimelineOption)
              }
            >
              {TIMELINE_OPTIONS.map(item => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>
      </details>

      <label className="inquiry-honeypot" aria-hidden="true">
        Website
        <input
          value={website}
          onChange={e => setWebsite(e.target.value)}
          autoComplete="off"
          tabIndex={-1}
        />
      </label>

      {submit.error && (
        <p className="inquiry-error" role="alert">
          Your inquiry wasn’t saved. Please try again, or{" "}
          <a href={`mailto:${profile.email}`}>email me directly</a>. Your draft
          is still here.
        </p>
      )}

      <button
        className="button button--primary inquiry-submit"
        disabled={submit.isPending}
        type="submit"
      >
        {submit.isPending ? (
          <>
            <LoaderCircle className="spin" size={17} aria-hidden="true" />{" "}
            Sending…
          </>
        ) : (
          <>
            Send inquiry <Send size={17} aria-hidden="true" />
          </>
        )}
      </button>

      <p className="inquiry-note">
        Your details are used only to respond to this message. Automated spam
        screening protects this form.
      </p>
      <CalendlyBookingPanel />
    </form>
  );
}
