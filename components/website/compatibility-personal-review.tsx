"use client"
import { useEffect, useRef, useState, type FormEvent } from "react"
import { customerClient } from "@/lib/jeevansutra/customer-client"
import { PERSONAL_COMPATIBILITY_REPORT_VERSION, type PersonalCompatibilityReport } from "@/lib/jeevansutra/compatibility-personal-report-contract"
import { CompatibilityPersonalReport } from "./compatibility-personal-report"

import { isReviewChoice, reviewChoices, rolesFor } from "@/lib/jeevansutra/compatibility-review-choices"

export function CompatibilityPersonalReview() {
  const [kind, setKind] = useState("Love & Marriage")
  const [relationship, setRelationship] = useState("Considering marriage")
  const [firstRole, setFirstRole] = useState("")
  const roles = rolesFor(relationship)
  const [report, setReport] = useState<PersonalCompatibilityReport | null>(null)
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)
  const pending = useRef<AbortController | null>(null)
  const form = useRef<HTMLFormElement | null>(null)
  const reportTop = useRef<HTMLDivElement | null>(null)
  useEffect(() => {
    const key = "js-compatibility-review-draft-v1"
    const fields = ["firstName", "firstDob", "secondName", "secondDob"] as const
    const element = form.current
    const client = customerClient()
    let owner: string | null = null
    let restored = false
    let edited = false
    let draft: { owner: string | null; at: number; values: Record<string, string> } | null = null
    const remove = () => { try { sessionStorage.removeItem(key) } catch {} }
    try {
      const raw = sessionStorage.getItem(key)
      if (raw) {
        const value = JSON.parse(raw)
        if (value && (value.owner === null || typeof value.owner === "string") && typeof value.at === "number" && value.at <= Date.now() && Date.now() - value.at < 7200000 && value.values && fields.every(field => typeof value.values[field] === "string" && value.values[field].length <= (field.endsWith("Name") ? 120 : 10))) {
          draft = value
          owner = value.owner
        } else remove()
      }
    } catch { remove() }
    const save = () => {
      if (!element) return
      const data = new FormData(element)
      const values = Object.fromEntries(fields.map(field => [field, String(data.get(field) || "")]))
      const k = String(data.get("kind") || "")
      const r = String(data.get("relationship") || "")
      if (isReviewChoice(k, r)) Object.assign(values, {kind:k, relationship:r, firstRole:String(data.get("firstRole") || "")})
      try { sessionStorage.setItem(key, JSON.stringify({ owner, at: Date.now(), values })) } catch {}
    }
    const onInput = () => { edited = true; queueMicrotask(save) }
    const onReset = () => { setKind("Love & Marriage"); setRelationship("Considering marriage"); setFirstRole(""); draft = null; restored = true; remove() }
    element?.addEventListener("input", onInput)
    element?.addEventListener("reset", onReset)
    const subscription = client?.auth.onAuthStateChange((event, session) => {
      const nextOwner = session?.user.id || null
      const changedAccount = owner !== null && owner !== nextOwner
      if (event === "SIGNED_OUT" || changedAccount) {
        pending.current?.abort()
        pending.current = null
        setReport(null)
        setError("")
        setBusy(false)
        element?.reset()
        remove()
        draft = null
        restored = true
      }
      owner = nextOwner
      if (!restored && (event === "INITIAL_SESSION" || event === "SIGNED_IN")) {
        if (draft && !edited && element) {
          const saved = draft.values
          if (isReviewChoice(saved.kind, saved.relationship)) {
            setKind(saved.kind)
            setRelationship(saved.relationship)
            setFirstRole(rolesFor(saved.relationship)?.includes(saved.firstRole) ? saved.firstRole : "")
          }
          for (const field of fields) {
            const input = element.elements.namedItem(field)
            if (input instanceof HTMLInputElement) input.value = draft.values[field]
          }
        }
        restored = true
      }
      if (event !== "SIGNED_OUT" && !changedAccount && restored && !draft) save()
    })
    return () => {
      pending.current?.abort()
      subscription?.data.subscription.unsubscribe()
      element?.removeEventListener("input", onInput)
      element?.removeEventListener("reset", onReset)
    }
  }, [])
  useEffect(() => { if (report) reportTop.current?.focus() }, [report])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending.current) return
    const controller = new AbortController()
    pending.current = controller
    setBusy(true)
    setReport(null)
    setError("")
    const values = new FormData(event.currentTarget)
    const details = {
      kind, relationship, firstRole: values.get("firstRole"),
      self: { name: String(values.get("firstName") || ""), dob: String(values.get("firstDob") || "") },
      other: { name: String(values.get("secondName") || ""), dob: String(values.get("secondDob") || "") },
    }
    const timeout = window.setTimeout(() => controller.abort(), 30000)
    try {
      const client = customerClient()
      if (!client) throw new Error("Customer sign-in is unavailable in this browser.")
      const { data, error: sessionError } = await client.auth.getSession()
      if (controller.signal.aborted) return
      if (sessionError || !data.session) throw new Error("Sign in with your review account, then return to this page.")
      const response = await fetch("/api/website/compatibility-review", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${data.session.access_token}` },
        body: JSON.stringify(details),
        cache: "no-store",
        signal: controller.signal,
      })
      const body = await response.json()
      if (controller.signal.aborted) return
      if (!response.ok) throw new Error(typeof body.error === "string" ? body.error : "Unable to generate the review.")
      if (body.reviewOnly !== true || body.report?.version !== PERSONAL_COMPATIBILITY_REPORT_VERSION || !Array.isArray(body.report.people) || body.report.people.length !== 2) throw new Error("Unexpected review response.")
      setReport(body.report)
    } catch (caught) {
      if (pending.current === controller) setError(controller.signal.aborted ? "The review request timed out. Please try again." : caught instanceof Error ? caught.message : "Unable to generate the review.")
    } finally {
      window.clearTimeout(timeout)
      if (pending.current === controller) { pending.current = null; setBusy(false) }
    }
  }

  return <main className="min-h-screen bg-[#FAF7F0] px-3 py-8 text-[#463B3B] sm:px-6">
    <section className="mx-auto mb-8 max-w-3xl rounded-2xl border border-[#DCC9A8] bg-white p-5 sm:p-8">
      <h1 className="font-serif text-3xl text-[#64263B]">Compatibility design review</h1>
      <p className="mt-3 leading-6">Internal draft. This form generates a review without saving a comparison or using a test allowance.</p>
      <p className="mt-2 text-sm leading-6">Sign in with your authorised review account to try a Jeevan Sutra report.</p>
      <a href="/website/start" className="mt-3 inline-block underline underline-offset-4">Open customer sign-in</a>
      <form ref={form} onSubmit={submit} className="mt-6 space-y-5">
        <fieldset disabled={busy} className="grid gap-4 sm:grid-cols-2">
          <label>Category<select className="block w-full rounded-lg border p-3" name="kind" value={kind} onChange={event => { const next = event.target.value; setKind(next); setFirstRole(""); setRelationship(reviewChoices[next][0]); setReport(null) }}>
            {Object.keys(reviewChoices).map(value => <option key={value}>{value}</option>)}</select></label>
          <label>Relationship<select className="block w-full rounded-lg border p-3" name="relationship" value={relationship} onChange={event => { setRelationship(event.target.value); setFirstRole(""); setReport(null) }}>
            {reviewChoices[kind].map(value => <option key={value}>{value}</option>)}</select></label>
          {roles && <label>First person’s role<select key={relationship} required name="firstRole" value={firstRole} onChange={event => { setFirstRole(event.target.value); setReport(null) }} className="block w-full rounded-lg border p-3">
            <option value="">Choose a role</option>{roles.map(role => <option key={role}>{role}</option>)}</select></label>}
        </fieldset>
        <fieldset disabled={busy} className="grid gap-6 disabled:opacity-60 sm:grid-cols-2">
          <legend className="sr-only">Details for the two people</legend>
          {[{ prefix: "first", label: "First person" }, { prefix: "second", label: "Second person" }].map(person => <div key={person.prefix} className="space-y-3">
            <h2 className="font-semibold text-[#64263B]">{person.label}</h2>
            <label className="block text-sm" htmlFor={`${person.prefix}Name`}>Full name in English</label>
            <input id={`${person.prefix}Name`} name={`${person.prefix}Name`} required maxLength={120} autoComplete="off" className="w-full rounded-lg border border-[#B9A88E] bg-white p-3" />
            <label className="block text-sm" htmlFor={`${person.prefix}Dob`}>Date of birth · DD/MM/YYYY</label>
            <input id={`${person.prefix}Dob`} name={`${person.prefix}Dob`} required maxLength={10} placeholder="DD/MM/YYYY" autoComplete="off" className="w-full rounded-lg border border-[#B9A88E] bg-white p-3" />
          </div>)}
        </fieldset>
        <p role="status" aria-live="polite" className="text-sm">{busy ? "Preparing your review…" : ""}</p>
        {error && <p role="alert" className="text-sm text-[#8B2032]">{error}</p>}
        <div className="flex flex-wrap gap-3">
          <button type="submit" disabled={busy} className="rounded-lg bg-[#64263B] px-5 py-3 font-semibold text-white disabled:opacity-60">Generate review</button>
          <button type="button" disabled={busy} onClick={() => { setReport(null); setError(""); form.current?.reset() }} className="rounded-lg border border-[#B9A88E] px-5 py-3 disabled:opacity-60">Clear details and report</button>
        </div>
      </form>
    </section>
    {report && <div ref={reportTop} tabIndex={-1} aria-label="Generated compatibility review"><CompatibilityPersonalReport report={report} /></div>}
  </main>
}
