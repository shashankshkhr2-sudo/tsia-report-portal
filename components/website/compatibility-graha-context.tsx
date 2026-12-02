import { NUMBER_RULES } from "@/lib/numerology/numberrules"
import type { NumerologyDigit } from "@/lib/numerology/types"

// Parashari natural relationships, BPHS chapter 3, verses 55–58.
// Rows are directional. Other distinct classical Grahas are neutral.
const natural: Partial<Record<NumerologyDigit, { friends: number[]; tense: number[] }>> = {
  1: { friends: [2, 3, 9], tense: [6, 8] },
  2: { friends: [1, 5], tense: [] },
  3: { friends: [1, 2, 9], tense: [5, 6] },
  5: { friends: [1, 6], tense: [2] },
  6: { friends: [5, 8], tense: [1, 2] },
  8: { friends: [5, 6], tense: [1, 2, 9] },
  9: { friends: [1, 2, 3], tense: [5] },
}

function direction(row: { friends: number[]; tense: number[] }, to: number) {
  if (row.friends.includes(to)) return "friendly"
  if (row.tense.includes(to)) return "tense"
  return "neutral"
}

function isDigit(n: number): n is NumerologyDigit {
  return Number.isInteger(n) && n >= 1 && n <= 9
}

export function GrahaContext({ first, second }: { first: number; second: number }) {
  if (!isDigit(first) || !isDigit(second)) return null
  const a = NUMBER_RULES[first].graha
  const b = NUMBER_RULES[second].graha
  const left = natural[first]
  const right = natural[second]
  let label: string
  let explanation: string
  if (first === second) {
    label = "Shared " + a
    explanation = "Both numbers have the same ruling Graha."
  } else if (!left || !right) {
    label = "Unclassified Graha relationship"
    explanation = a + " and " + b + " form a pair involving Rahu or Ketu, outside this seven-Graha table."
  } else {
    const forward = direction(left, second)
    const reverse = direction(right, first)
    const mutual = { friendly: "Mutual friendship", neutral: "Mutual neutrality", tense: "Mutual tension" }
    label = forward === reverse ? mutual[forward] : "Mixed Graha relationship"
    explanation = a + " towards " + b + " is " + forward + ". " + b + " towards " + a + " is " + reverse + "."
  }
  return <details className="mt-4 text-sm leading-6">
    <summary className="cursor-pointer font-semibold text-[#69574E]">What shaped this reading</summary>
    <p className="mt-2 font-semibold">How your Grahas relate · {label}</p>
    <p>{explanation}</p>
    <p className="mt-1 text-[#69574E]">Jeevan Sutra uses this traditional Graha relationship as context for this number comparison.</p>
  </details>
}
