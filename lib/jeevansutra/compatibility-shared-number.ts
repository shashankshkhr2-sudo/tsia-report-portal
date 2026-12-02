import type { NumerologyCalculationResult, NumerologyDigit } from "@/lib/numerology/types"
import { marriageBirthDay } from "./compatibility-birth-day"
import type { PersonalPairRule } from "./compatibility-personal-pair-rules"

type Role = PersonalPairRule["role"]
const labels = { mulank: "Mulank", bhagyank: "Bhagyank", name: "Communication Number" }
const supportingRoles: Record<Role, readonly Role[]> = {
  mulank: ["name", "bhagyank"],
  bhagyank: ["mulank", "name"],
  name: ["mulank", "bhagyank"],
}

// Examples by card and supporting digit, based on the existing nine number themes.
const examples: Record<Role, Record<NumerologyDigit, string>> = {
  mulank: {
    1: "When a plan affects you, you may want a chance to say what you would choose.",
    2: "You may notice how a suggestion lands and ask what the other person would prefer.",
    3: "You may bring an idea home simply because you would enjoy talking it through.",
    4: "You may feel more at ease once you know who is coming and what time to leave.",
    5: "You may like leaving part of the day open in case something interesting comes up.",
    6: "You may think first about who needs a lift or a hand getting ready.",
    7: "You may want a quiet minute to consider an invitation before you answer.",
    8: "Before promising your time, you may check what you have already agreed to do.",
    9: "If something matters to you, you may want to take the first practical step that day.",
  },
  bhagyank: {
    1: "When choosing a future home or a job, having a real say in the decision may matter to you.",
    2: "When weighing a move, you may want time to hear how it would feel for each of you.",
    3: "A chance to study, teach or develop an idea may shape which opportunity feels worth pursuing.",
    4: "A long-term plan may feel within reach once you can see its first few steps.",
    5: "When comparing two jobs, the freedom to try something new may weigh heavily for you.",
    6: "Being close enough to help family may influence where you would like to settle.",
    7: "You may want time to think through an opportunity before discussing it with the wider family.",
    8: "Before taking up a new commitment, you may want to see how it fits around the ones you already carry.",
    9: "You may put more energy into a shared goal once you can say why it matters to you.",
  },
  name: {
    1: "Once you know what you want, you may prefer to put your suggestion on the table directly.",
    2: "You may notice a change in tone and pause to ask whether something is worrying your partner.",
    3: "When you bring up an idea, you may want to finish explaining what caught your interest before the conversation moves on.",
    4: "Asking about a time, a place or a cost may be your way of taking an idea seriously.",
    5: "When your partner suggests an outing, another possibility may spring to mind. Adding it can be your way of showing enthusiasm.",
    6: "When your partner describes a hard day, offering to take something off their hands may be your first response.",
    7: "A short pause may help you find the words you want for a sensitive reply.",
    8: "After a conversation, following up on what you agreed may be how you show you listened.",
    9: "When an issue matters to you, you may want to explain the reason behind your view before discussing solutions.",
  },
}

function numberFor(person: NumerologyCalculationResult, role: Role) {
  return role === "name" ? person.nameNumber.finalNumber : person[role].final
}

function repeatedDigit(person: NumerologyCalculationResult) {
  let highest = 1
  let unique: NumerologyDigit | undefined
  for (const key of Object.keys(person.loShu.counts)) {
    const digit = Number(key) as NumerologyDigit
    const count = person.loShu.counts[digit]
    if (count > highest) { highest = count; unique = digit }
    else if (count === highest) unique = undefined
  }
  return unique
}

export function sharedNumberReading(role: Role, people: readonly [NumerologyCalculationResult, NumerologyCalculationResult], shared: string) {
  const [a, b] = people
  const notes = (x: string, y: string) => ({ sharedReading: shared, firstPerspective: x, secondPerspective: y })
  for (const support of supportingRoles[role]) {
    const x = numberFor(a, support), y = numberFor(b, support)
    if (x !== y) {
      const describe = (n: NumerologyDigit) => labels[support] + " " + n + " · " + examples[role][n]
      return notes(describe(x), describe(y))
    }
  }
  if (a.mulank.compound !== b.mulank.compound) {
    // Mulank already renders these notes from the birthDays field.
    if (role === "mulank") return notes("", "")
    const describe = (p: NumerologyCalculationResult) => {
      const { day, reading } = marriageBirthDay(p.mulank.compound)
      return reading ? "Birth day " + day + " · " + reading : ""
    }
    return notes(describe(a), describe(b))
  }
  const x = repeatedDigit(a), y = repeatedDigit(b)
  if (x !== y) {
    const describe = (n?: NumerologyDigit) => n ? "Personal Lo Shu · repeated " + n + ". " + examples[role][n] : ""
    return notes(describe(x), describe(y))
  }
  return notes("", "")
}
