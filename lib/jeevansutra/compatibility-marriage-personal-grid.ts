import type { PersonalCompatibilityEvidence } from "./compatibility-personal-evidence"
import type { MarriageComparisonCard } from "./compatibility-personal-report-contract"
import type { NumerologyDigit } from "@/lib/numerology/types"

type Topic = {
  options: { digit: NumerologyDigit; reading: string }[]
  question: string
}

// Draft marriage examples. A personal line supplies context only.
const topics: Record<string, Topic> = {
  "Temper and patience": {
    "options": [
      {
        "digit": 3,
        "reading": "When something upsets you, you may want enough time to finish explaining what happened. Being heard can make it easier to listen in turn."
      },
      {
        "digit": 2,
        "reading": "In a tense moment, you may notice the tone of a reply before you take in the words. A gentle acknowledgement may help you stay in the conversation."
      },
      {
        "digit": 9,
        "reading": "When something feels important, you may want it dealt with straight away. Naming the one thing that upset you can help your partner understand the urgency."
      }
    ],
    "question": "When you are beginning to lose patience, what could I do in that moment that would help?"
  },
  "Handling pressure and uncertainty": {
    "options": [
      {
        "digit": 5,
        "reading": "When a plan falls through, you may settle more easily once you can see another workable option."
      },
      {
        "digit": 4,
        "reading": "When several things change at once, knowing the next time, place or task may help you regain your footing."
      },
      {
        "digit": 7,
        "reading": "When news comes suddenly, you may want a quiet moment to understand it before discussing what to do."
      }
    ],
    "question": "Think of a difficult day you had recently. What kind of help actually made it easier?"
  },
  "Affection and closeness": {
    "options": [
      {
        "digit": 2,
        "reading": "You may notice a small change in your partner’s mood and show affection by asking about it later, when there is time to talk."
      },
      {
        "digit": 6,
        "reading": "You may show affection by remembering what would make an ordinary day easier, such as keeping dinner ready after a late journey."
      },
      {
        "digit": 3,
        "reading": "Sharing a story, a joke or something you saw during the day may be one of your ways of saying you were thinking of your partner."
      }
    ],
    "question": "Which small gesture of mine has made you feel particularly cared for?"
  },
  "Communication and disagreements": {
    "options": [
      {
        "digit": 3,
        "reading": "Saying an idea aloud may help you decide what you mean. During a disagreement, a little time to finish the thought may matter."
      },
      {
        "digit": 7,
        "reading": "You may prefer to think before answering a sensitive point. Telling your partner when you will come back to it can make the pause easier."
      },
      {
        "digit": 1,
        "reading": "Once your view is clear, you may want to say it directly. Leaving a little space after that can help the other person explain their side."
      }
    ],
    "question": "How can I tell when you are still thinking aloud and when you have reached a decision?"
  },
  "Ambition and life priorities": {
    "options": [
      {
        "digit": 1,
        "reading": "When a new opportunity comes up, being able to choose your own direction may matter. Bringing your partner in early can give both of you a say."
      },
      {
        "digit": 3,
        "reading": "Time to learn, practise an interest or share an idea may be an important part of the future you picture."
      },
      {
        "digit": 8,
        "reading": "You may look at a long-term opportunity by asking what it would take to carry it through alongside your existing responsibilities."
      }
    ],
    "question": "Which goal would you want us to make room for during our first year together?"
  },
  "Decisions and independence": {
    "options": [
      {
        "digit": 1,
        "reading": "You may be comfortable making a start when everyone is waiting for an answer. It can help to check whose time your answer also commits."
      },
      {
        "digit": 7,
        "reading": "You may want to form your own view before hearing what everyone else thinks, especially on a family decision."
      },
      {
        "digit": 2,
        "reading": "You may listen carefully to what others want before speaking. Having a private moment together may make your own preference easier to express."
      }
    ],
    "question": "Which decision would you always want us to discuss before either person says yes?"
  },
  "Responsibility and follow-through": {
    "options": [
      {
        "digit": 8,
        "reading": "Taking a task from beginning to end may be a familiar way for you to show commitment. Being clear about what you have taken on can prevent duplicated effort."
      },
      {
        "digit": 6,
        "reading": "You may notice when someone needs help and offer to step in. Checking your own week first can make the promise easier to keep."
      },
      {
        "digit": 4,
        "reading": "You may like a responsibility to have a clear owner and time. Knowing who will book, remember and follow up can help you relax."
      }
    ],
    "question": "Which task would you like me to own completely, including remembering when it is due?"
  },
  "Routine and openness to change": {
    "options": [
      {
        "digit": 5,
        "reading": "A change of plan may be easier to welcome when you can see another enjoyable possibility."
      },
      {
        "digit": 4,
        "reading": "A settled arrangement may help you organise the rest of your day. An early message can make a change easier to accommodate."
      },
      {
        "digit": 1,
        "reading": "Having a choice in how you spend your time may matter as much as the change itself. You may appreciate being asked before a new plan is confirmed."
      }
    ],
    "question": "Which hobby, routine or time with friends would you like me to check before changing our plans?"
  },
  "Romance and physical intimacy": {
    "options": [
      {
        "digit": 3,
        "reading": "Talking privately may be one way for you to open a conversation about closeness and hear what feels comfortable for each of you."
      },
      {
        "digit": 2,
        "reading": "You may pay close attention to how a personal conversation feels. A warm invitation to speak can make it easier to share your preference."
      },
      {
        "digit": 7,
        "reading": "You may value time to find the words for a private subject. Being able to return to it later can make an honest answer easier."
      }
    ],
    "question": "What helps you feel comfortable saying what you would like, or asking me to pause?"
  },
  "Family involvement and boundaries": {
    "options": [
      {
        "digit": 6,
        "reading": "When a relative needs support, you may first think about what the family needs. Checking what both partners can manage can help you make a realistic offer."
      },
      {
        "digit": 2,
        "reading": "You may pick up on family expectations even when nobody says them directly. Talking privately can give your own wishes a place in the decision."
      },
      {
        "digit": 1,
        "reading": "You may want to give relatives a clear answer. It can help to agree together on what either of you can promise on the spot."
      }
    ],
    "question": "Which family commitment matters most to you, and what would you like us to decide privately?"
  },
  "Money and security": {
    "options": [
      {
        "digit": 8,
        "reading": "When discussing a shared expense, you may focus on whether both of you can keep up the commitment month after month."
      },
      {
        "digit": 4,
        "reading": "A clear figure and due date may make a money discussion easier for you than a general promise to manage somehow."
      },
      {
        "digit": 1,
        "reading": "Having a say in shared spending and some freedom over personal spending may be worth discussing early."
      }
    ],
    "question": "After family commitments and shared expenses, what amount would each of us feel comfortable keeping for personal use?"
  },
  "Apology and rebuilding trust": {
    "options": [
      {
        "digit": 2,
        "reading": "Hearing someone acknowledge how the incident felt may make it easier for you to talk about putting it right."
      },
      {
        "digit": 8,
        "reading": "After an apology, seeing an agreed change carried through may be especially meaningful to you."
      },
      {
        "digit": 3,
        "reading": "Talking through what happened may help you reconnect. Naming the impact first can make your explanation easier to hear."
      }
    ],
    "question": "After an apology, what small action helps you feel that I really understood you?"
  }
}

const temperBlends: Record<string, string> = {
  "2-3": "You may start explaining what upset you, then lose your train of thought if the reply sounds sharp. A softer tone can help you finish what you wanted to say.",
  "2-9": "When something goes wrong, you may want to fix it quickly. Even a sensible suggestion can be hard to hear if it sounds like blame.",
  "3-9": "You may want to explain why something bothered you and sort it out there and then. It can be frustrating when the discussion ends before you have agreed what to do.",
  "2-3-9": "When a plan goes wrong, you may have plenty to say and want a quick decision. If voices rise, a quiet acknowledgement can help you get back to the decision together.",
}

function temperReading(facts: PersonalCompatibilityEvidence, index: 0 | 1, topic: Topic) {
  const counts = facts.individuals[index].loShu.counts
  const peak = Math.max(...topic.options.map(option => counts[option.digit]))
  const leaders = topic.options.filter(option => peak > 0 && counts[option.digit] === peak)
  const digits = leaders.map(option => option.digit).sort((a, b) => a - b)
  const lines = facts.patterns.filter(line =>
    (index === 0 ? line.firstComplete : line.secondComplete) &&
    line.required.some(digit => digits.includes(digit))
  )
  const basis = topic.options.map(({ digit }) => digit + " × " + counts[digit]).join(", ")
  const needs = new Intl.ListFormat("en-IN").format(leaders.map(option =>
    option.digit === 3 ? "time to finish speaking" : option.digit === 2 ? "a gentler tone" : "a clear next step"
  ))
  return {
    needs,
    reading: temperBlends[digits.join("-")] ?? leaders[0]?.reading ??
      "This grid gives no clear preference for what helps when patience runs thin.",
    basis: "Personal grid counts: " + basis + "." + (lines.length
      ? " Complete personal lines through the leading digits: " +
        lines.map(line => line.required.join("–")).join(", ") + "."
      : ""),
  }
}

function temperCard(card: MarriageComparisonCard, facts: PersonalCompatibilityEvidence, topic: Topic) {
  const first = temperReading(facts, 0, topic)
  const second = temperReading(facts, 1, topic)
  const needs = [first, second].flatMap((person, index) => person.needs
    ? [facts.individuals[index].input.fullName + " may appreciate " + person.needs]
    : [])
  let betweenYou = "Think of a time you were running late together. Each of you can describe what helped in those first few minutes."
  if (first.needs && first.needs === second.needs) {
    betweenYou = "When you are running late, you may both want " + first.needs +
      ". Give each other a turn to say what would help before the frustration builds."
  } else if (needs.length) {
    betweenYou = "Suppose you are already late for a family visit. " + needs.join(". ") +
      ". A quick check before responding can help you find out what your partner needs in that moment."
  }
  return {
    ...card, firstPerspective: first.reading, secondPerspective: second.reading, betweenYou,
    gridBasis: { first: first.basis, second: second.basis }, discussionQuestion: topic.question,
  }
}

function personalReading(
  facts: PersonalCompatibilityEvidence,
  personIndex: 0 | 1,
  topic: Topic,
) {
  const counts = facts.individuals[personIndex].loShu.counts
  const present = topic.options.filter(option => counts[option.digit] > 0)
  const strongest = present.reduce<(typeof present)[number] | undefined>(
    (best, option) => !best || counts[option.digit] > counts[best.digit] ? option : best,
    undefined,
  )
  if (!strongest) return {
    reading: "",
    basis: "This personal grid adds no specific digit theme for this topic.",
  }

  const digit = strongest.digit
  const lines = facts.patterns.filter(pattern =>
    pattern.required.some(n => n === digit) &&
    (personIndex === 0 ? pattern.firstComplete : pattern.secondComplete)
  )
  const frequency = counts[digit] === 1 ? "once" : counts[digit] + " times"
  const basis = ["Digit " + digit + " appears " + frequency + " in this personal grid."]
  if (lines.length) {
    basis.push("Complete personal lines containing it: " +
      lines.map(line => line.required.join("–")).join(", ") + ".")
  }
  return { reading: strongest.reading, basis: basis.join(" ") }
}

export function applyMarriagePersonalGrids(
  cards: MarriageComparisonCard[],
  facts: PersonalCompatibilityEvidence,
): MarriageComparisonCard[] {
  const pairedTopics = new Set([
    "Communication and disagreements", "Ambition and life priorities",
    "Apology and rebuilding trust",
  ])
  return cards.map(card => {
    const topic = topics[card.title]
    if (!topic) return card
    if (card.title === "Temper and patience") return temperCard(card, facts, topic)
    const first = personalReading(facts, 0, topic)
    const second = personalReading(facts, 1, topic)
    function perspective(existing: string, reading: string) {
      if (pairedTopics.has(card.title)) return [existing, reading].filter(Boolean).join(" ")
      return reading || "Your own experience is the best guide to how you handle this situation."
    }
    return {
      ...card,
      firstPerspective: perspective(card.firstPerspective, first.reading),
      secondPerspective: perspective(card.secondPerspective, second.reading),
      gridBasis: { first: first.basis, second: second.basis },
      discussionQuestion: topic.question,
    }
  })
}
