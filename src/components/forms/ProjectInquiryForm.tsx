"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FormProgress } from "./FormProgress";
import { Button } from "@/components/ui/Button";
import { activeServices } from "@/data/services";
import { site } from "@/data/site";
import { assetOptions, budgets, emptyInquiry, timelines, validateStep, type Errors, type Inquiry } from "@/lib/inquiry";

const steps = ["About you", "Your project", "Budget", "Timeline", "Review & submit"];
const field = "w-full border-0 border-b border-fg/40 bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-muted/70 focus:border-fg focus-visible:outline-none aria-[invalid=true]:border-[#c0361a]";

function Field({ id, label, error, optional, children }: { id: string; label: string; error?: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="t-meta block text-muted">{label}{optional && <span> (optional)</span>}</label>
      {children}
      {error && <p id={`${id}-err`} role="alert" className="mt-2 text-sm text-[#b02e14]">{error}</p>}
    </div>
  );
}

function Choice({ name, options, value, onChange, error, multi }: { name: string; options: readonly string[]; value: string | string[]; onChange: (v: string) => void; error?: string; multi?: boolean }) {
  const sel = (o: string) => (Array.isArray(value) ? value.includes(o) : value === o);
  return (
    <div>
      <div role={multi ? "group" : "radiogroup"} aria-label={name} className="flex flex-wrap gap-3">
        {options.map((o) => (
          <button key={o} type="button" role={multi ? "checkbox" : "radio"} aria-checked={sel(o)} onClick={() => onChange(o)}
            className={`min-h-12 rounded-full border px-5 py-3 text-left text-base transition-colors ${sel(o) ? "border-fg bg-fg text-bg" : "border-fg/30 hover:border-fg"}`}>
            {o}
          </button>
        ))}
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-[#b02e14]">{error}</p>}
    </div>
  );
}

export function ProjectInquiryForm({ initialService }: { initialService?: string }) {
  const known = activeServices().map((s) => s.title);
  const [data, setData] = useState<Inquiry>({ ...emptyInquiry, services: initialService && known.includes(initialService) ? [initialService] : [] });
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [mode, setMode] = useState<string>("");
  const head = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    head.current?.focus();
  }, [step, status]);

  const set = <K extends keyof Inquiry>(k: K, v: Inquiry[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };
  const toggleService = (s: string) => set("services", data.services.includes(s) ? data.services.filter((x) => x !== s) : [...data.services, s]);

  const next = () => {
    const e = validateStep(step, data);
    setErrors(e);
    if (Object.keys(e).length) {
      const k = Object.keys(e)[0];
      requestAnimationFrame(() => (document.getElementById(`f-${k}`) ?? document.querySelector<HTMLElement>("[role=alert]"))?.focus?.());
      return;
    }
    setStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const submit = async () => {
    setStatus("sending"); setMessage("");
    try {
      const res = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (json.errors) { setErrors(json.errors); setStep(0); }
        setMessage(json.error ?? "Something went wrong. Please try again."); setStatus("error"); return;
      }
      setMode(json.mode); setStatus("done");
    } catch {
      setMessage("Network error. Please check your connection and try again."); setStatus("error");
    }
  };

  const err = (k: keyof Inquiry) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `f-${k}-err` : undefined } as const);

  if (status === "done") {
    return (
      <div role="status" className="py-8">
        <h2 ref={head} tabIndex={-1} className="t-h1 outline-none">Thank you, {data.name.split(" ")[0]}.</h2>
        <p className="t-lead mt-6 max-w-md text-muted">
          {mode === "dev-file"
            ? "Development mode: your inquiry was saved locally to .inquiries/inquiries.jsonl. No email was sent because Resend isn't configured yet."
            : "Your project brief is with us. We'll review it and reply by email soon."}
        </p>
        <div className="mt-10 flex gap-4"><Button href="/works" variant="outline">See our work</Button><Button href="/">Back home</Button></div>
      </div>
    );
  }

  const review: [string, string][] = [
    ["Name", data.name], ["Email", data.email], ["Company", data.company], ["Website", data.website || "-"], ["Country", data.country],
    ["Services", data.services.join(", ")], ["Project", data.details], ["Objectives", data.objectives], ["Existing assets", data.assets],
    ["Budget", data.budget], ["Timeline", data.timeline],
  ];

  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); step === steps.length - 1 ? submit() : next(); }} className="max-w-3xl">
      <FormProgress steps={steps} current={step} />
      <input type="text" name="hp" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" value={data.hp} onChange={(e) => set("hp", e.target.value)} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35 }} className="mt-12 min-h-[22rem]">
          <h2 ref={head} tabIndex={-1} className="t-h1 mb-10 outline-none">{["About you", "Your project", "Your budget", "Your timeline", "Review & submit"][step]}</h2>

          {step === 0 && (
            <div className="grid gap-8 md:grid-cols-2">
              <Field id="f-name" label="Full name" error={errors.name}><input id="f-name" {...err("name")} autoComplete="name" className={field} value={data.name} onChange={(e) => set("name", e.target.value)} placeholder="Jane Doe" /></Field>
              <Field id="f-email" label="Email address" error={errors.email}><input id="f-email" type="email" {...err("email")} autoComplete="email" className={field} value={data.email} onChange={(e) => set("email", e.target.value)} placeholder="jane@company.com" /></Field>
              <Field id="f-company" label="Company name" error={errors.company}><input id="f-company" {...err("company")} autoComplete="organization" className={field} value={data.company} onChange={(e) => set("company", e.target.value)} /></Field>
              <Field id="f-website" label="Website URL" optional error={errors.website}><input id="f-website" inputMode="url" {...err("website")} autoComplete="url" className={field} value={data.website} onChange={(e) => set("website", e.target.value)} placeholder="www.company.com" /></Field>
              <Field id="f-country" label="Country" error={errors.country}><input id="f-country" {...err("country")} autoComplete="country-name" className={field} value={data.country} onChange={(e) => set("country", e.target.value)} /></Field>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-10">
              <div><p className="t-meta mb-4 text-muted" id="svc-l">What service are you interested in?</p>
                <Choice name="Services" multi options={known} value={data.services} onChange={toggleService} error={errors.services} /></div>
              <Field id="f-details" label="Tell us about your project" error={errors.details}><textarea id="f-details" rows={4} {...err("details")} className={`${field} resize-y`} value={data.details} onChange={(e) => set("details", e.target.value)} /></Field>
              <Field id="f-objectives" label="What are your main objectives?" error={errors.objectives}><textarea id="f-objectives" rows={3} {...err("objectives")} className={`${field} resize-y`} value={data.objectives} onChange={(e) => set("objectives", e.target.value)} /></Field>
              <div><p className="t-meta mb-4 text-muted">Do you have existing branding or assets?</p>
                <Choice name="Existing assets" options={assetOptions} value={data.assets} onChange={(v) => set("assets", v)} error={errors.assets} /></div>
            </div>
          )}

          {step === 2 && <Choice name="Budget" options={budgets} value={data.budget} onChange={(v) => set("budget", v)} error={errors.budget} />}
          {step === 3 && <Choice name="Timeline" options={timelines} value={data.timeline} onChange={(v) => set("timeline", v)} error={errors.timeline} />}

          {step === 4 && (
            <div>
              <dl>
                {review.map(([k, v], i) => (
                  <div key={k} className="grid grid-cols-3 gap-4 border-t border-line py-4 last:border-b">
                    <dt className="t-meta text-muted">{k}</dt>
                    <dd className="col-span-2 whitespace-pre-wrap break-words">{v}</dd>
                    {i === 0 && null}
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex gap-6">{[0, 1, 2, 3].map((s) => <button key={s} type="button" onClick={() => setStep(s)} className="t-meta link-u min-h-11">Edit {steps[s].toLowerCase()}</button>)}</div>
              {status === "error" && <p role="alert" className="mt-6 border border-[#b02e14] p-4 text-[#b02e14]">{message}{site.email && <> You can also email <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.</>}</p>}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-12 flex items-center justify-between gap-4 border-t border-line pt-8">
        <Button type="button" variant="outline" onClick={() => setStep((s) => Math.max(0, s - 1))} className={step === 0 ? "invisible" : ""} aria-hidden={step === 0} tabIndex={step === 0 ? -1 : 0}>Back</Button>
        {step < steps.length - 1 ? (
          <Button type="submit" variant="solid">Next</Button>
        ) : (
          <Button type="submit" variant="accent" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Submit inquiry"}</Button>
        )}
      </div>
    </form>
  );
}
