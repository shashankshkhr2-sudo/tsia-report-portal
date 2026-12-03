import { PERSONAL_SUPPORT_RULES } from "./compatibility-personal-support-rules"
import type { PersonalCompatibilityEvidence } from "./compatibility-personal-evidence"
import type { MarriageComparisonCard } from "./compatibility-personal-report-contract"
import type { NumerologyDigit } from "@/lib/numerology/types"

type Topic = {
  options: { digit: NumerologyDigit; reading: string; need: string }[]
  scenario: string
  blends: Record<string, string>
  question: string
}

// Draft marriage examples. A personal line supplies context only.
const topics: Record<string, Topic> = {
  "Temper and patience": {
    "options": [
      {
        "digit": 3,
        "reading": "When something upsets you, you may want enough time to finish explaining what happened. Being heard can make it easier to listen in turn.",
        "need": "time to finish speaking"
      },
      {
        "digit": 2,
        "reading": "In a tense moment, you may notice the tone of a reply before you take in the words. A gentle acknowledgement may help you stay in the conversation.",
        "need": "a gentler tone"
      },
      {
        "digit": 9,
        "reading": "When something feels important, you may want it dealt with straight away. Naming the one thing that upset you can help your partner understand the urgency.",
        "need": "a clear next step"
      }
    ],
    "question": "When you are beginning to lose patience, what could I do in that moment that would help?",
    "scenario": "Suppose you are already late for a family visit.",
    "blends": {
      "2-3": "You may start explaining what upset you, then lose your train of thought if the reply sounds sharp. A softer tone can help you finish what you wanted to say.",
      "2-9": "When something goes wrong, you may want to fix it quickly. Even a sensible suggestion can be hard to hear if it sounds like blame.",
      "3-9": "You may want to explain why something bothered you and sort it out there and then. It can be frustrating when the discussion ends before you have agreed what to do.",
      "2-3-9": "When a plan goes wrong, you may have plenty to say and want a quick decision. If voices rise, a quiet acknowledgement can help you get back to the decision together."
    }
  },
  "Handling pressure and uncertainty": {
    "options": [
      {
        "digit": 5,
        "reading": "You may feel more settled once you can see another way forward. If a train is cancelled, looking for another route may be the first thing you do.",
        "need": "another route"
      },
      {
        "digit": 4,
        "reading": "When several things change at once, knowing the next time, place or task may help you regain your footing.",
        "need": "a definite next step"
      },
      {
        "digit": 7,
        "reading": "When news comes suddenly, you may want a quiet moment to understand it before discussing what to do.",
        "need": "a moment to take in the news"
      }
    ],
    "question": "Think of a difficult day you had recently. What kind of help actually made it easier?",
    "scenario": "Suppose your train is cancelled on the way to a family event.",
    "blends": {
      "4-5": "You may start looking for another train and settle once you know its departure time.",
      "5-7": "You may need a minute to take in the news before you can think of another way there.",
      "4-7": "You may want to check exactly what has changed before you decide what to do.",
      "4-5-7": "A minute to take in the news, compare routes and agree a departure time may help you feel ready again."
    }
  },
  "Affection and closeness": {
    "options": [
      {
        "digit": 2,
        "reading": "You may notice a small change in your partner’s mood and show affection by asking about it later, when there is time to talk.",
        "need": "a gentle check-in"
      },
      {
        "digit": 6,
        "reading": "You may show affection by remembering what would make an ordinary day easier, such as keeping dinner ready after a late journey.",
        "need": "practical help"
      },
      {
        "digit": 3,
        "reading": "Sharing a story, a joke or something you saw during the day may be one of your ways of saying you were thinking of your partner.",
        "need": "a little conversation"
      }
    ],
    "question": "Which small gesture of mine has made you feel particularly cared for?",
    "scenario": "Picture coming home after a tiring day.",
    "blends": {
      "2-6": "You may notice a tired face and quietly put dinner on before asking how the day went.",
      "2-3": "You may remember something your partner mentioned that morning and ask how it turned out.",
      "3-6": "You may put the kettle on and sit down for a chat. Doing both can be your way of making time for someone.",
      "2-3-6": "You may notice the mood at home, take one job off your partner’s hands and stay close enough for a chat."
    }
  },
  "Communication and disagreements": {
    "options": [
      {
        "digit": 3,
        "reading": "Saying an idea aloud may help you decide what you mean. During a disagreement, a little time to finish the thought may matter.",
        "need": "room to think aloud"
      },
      {
        "digit": 7,
        "reading": "You may prefer to think before answering a sensitive point. Telling your partner when you will come back to it can make the pause easier.",
        "need": "time to reflect"
      },
      {
        "digit": 1,
        "reading": "Once your view is clear, you may want to say it directly. Leaving a little space after that can help the other person explain their side.",
        "need": "a clear answer"
      }
    ],
    "question": "How can I tell when you are still thinking aloud and when you have reached a decision?",
    "scenario": "",
    "blends": {
      "3-7": "You may want to talk through the first part of a disagreement and come back to the harder part once you have thought it over.",
      "1-3": "You may explore several ideas aloud before stating quite firmly which one you prefer.",
      "1-7": "You may go quiet while you work out your position, then give a short, clear answer.",
      "1-3-7": "You may talk through the options, take a little time alone and come back ready to say where you stand."
    }
  },
  "Ambition and life priorities": {
    "options": [
      {
        "digit": 1,
        "reading": "When a new opportunity comes up, being able to choose your own direction may matter. Bringing your partner in early can give both of you a say.",
        "need": "freedom to choose a direction"
      },
      {
        "digit": 3,
        "reading": "Time to learn, practise an interest or share an idea may be an important part of the future you picture.",
        "need": "room to learn"
      },
      {
        "digit": 8,
        "reading": "You may look at a long-term opportunity by asking what it would take to carry it through alongside your existing responsibilities.",
        "need": "a workable long-term plan"
      }
    ],
    "question": "Which goal would you want us to make room for during our first year together?",
    "scenario": "",
    "blends": {
      "1-3": "You may enjoy choosing a course or project yourself, especially when it gives you something new to learn.",
      "1-8": "An opportunity may appeal to you when you can shape it yourself and see how to carry it through.",
      "3-8": "You may get excited about a course, then open your diary to see how you could actually attend.",
      "1-3-8": "You may want to choose what you learn next and work out how to fit it around the promises you have already made."
    }
  },
  "Decisions and independence": {
    "options": [
      {
        "digit": 1,
        "reading": "You may be comfortable making a start when everyone is waiting for an answer. It can help to check whose time your answer also commits.",
        "need": "a say in the decision"
      },
      {
        "digit": 7,
        "reading": "You may want to form your own view before hearing what everyone else thinks, especially on a family decision.",
        "need": "time to form a view"
      },
      {
        "digit": 2,
        "reading": "You may listen carefully to what others want before speaking. Having a private moment together may make your own preference easier to express.",
        "need": "a private conversation"
      }
    ],
    "question": "Which decision would you always want us to discuss before either person says yes?",
    "scenario": "Suppose a relative wants an answer today about a plan that affects you both.",
    "blends": {
      "1-7": "You may take the lead once you have had a quiet moment to make up your own mind.",
      "1-2": "You may feel ready to answer and still want a word with your partner before speaking for both of you.",
      "2-7": "You may listen to everyone, then find it easier to say what you want in private.",
      "1-2-7": "You may hear everyone out, work out your own preference and then offer to give the family an answer."
    }
  },
  "Responsibility and follow-through": {
    "options": [
      {
        "digit": 8,
        "reading": "Taking a task from beginning to end may be a familiar way for you to show commitment. Being clear about what you have taken on can prevent duplicated effort.",
        "need": "clear ownership"
      },
      {
        "digit": 6,
        "reading": "You may notice when someone needs help and offer to step in. Checking your own week first can make the promise easier to keep.",
        "need": "help with the everyday work"
      },
      {
        "digit": 4,
        "reading": "You may like a responsibility to have a clear owner and time. Knowing who will book, remember and follow up can help you relax.",
        "need": "an agreed time"
      }
    ],
    "question": "Which task would you like me to own completely, including remembering when it is due?",
    "scenario": "Imagine arranging a parent’s appointment during a busy week.",
    "blends": {
      "6-8": "When someone needs help, you may volunteer and want to see the job through yourself.",
      "4-8": "You may feel comfortable taking charge once you know the deadline and what finishing the job involves.",
      "4-6": "You may notice a job needs doing and immediately ask when it has to be done.",
      "4-6-8": "You may offer to help, fix a time and follow the task through until you know it is done."
    }
  },
  "Routine and openness to change": {
    "options": [
      {
        "digit": 5,
        "reading": "A change of plan may be easier to welcome when you can see another enjoyable possibility.",
        "need": "another enjoyable option"
      },
      {
        "digit": 4,
        "reading": "A settled arrangement may help you organise the rest of your day. An early message can make a change easier to accommodate.",
        "need": "early notice"
      },
      {
        "digit": 1,
        "reading": "Having a choice in how you spend your time may matter as much as the change itself. You may appreciate being asked before a new plan is confirmed.",
        "need": "a choice in the new plan"
      }
    ],
    "question": "Which hobby, routine or time with friends would you like me to check before changing our plans?",
    "scenario": "Suppose a friend suggests changing your weekend plans at the last minute.",
    "blends": {
      "4-5": "You may enjoy a different plan once you know early enough to rearrange the day.",
      "1-5": "A spontaneous outing may appeal when you get a say in where to go.",
      "1-4": "You may be open to changing the plan if someone asks before moving the time you set aside.",
      "1-4-5": "You may welcome a fresh idea when you hear it early and can help choose how the day changes."
    }
  },
  "Romance and physical intimacy": {
    "options": [
      {
        "digit": 3,
        "reading": "Talking privately may be one way for you to open a conversation about closeness and hear what feels comfortable for each of you.",
        "need": "a private conversation"
      },
      {
        "digit": 2,
        "reading": "You may pay close attention to how a personal conversation feels. A warm invitation to speak can make it easier to share your preference.",
        "need": "a warm invitation to speak"
      },
      {
        "digit": 7,
        "reading": "You may value time to find the words for a private subject. Being able to return to it later can make an honest answer easier.",
        "need": "time to find the words"
      }
    ],
    "question": "What helps you feel comfortable saying what you would like, or asking me to pause?",
    "scenario": "Imagine finding a quiet moment together after a busy week.",
    "blends": {
      "2-3": "You may find it easier to say what feels comfortable when your partner opens the conversation gently.",
      "3-7": "You may want to bring up closeness yourself and still need time to explain what you mean.",
      "2-7": "A gentle invitation and space to answer later may help you speak freely about closeness.",
      "2-3-7": "You may welcome a warm, private conversation where either of you can pause and return to the subject later."
    }
  },
  "Family involvement and boundaries": {
    "options": [
      {
        "digit": 6,
        "reading": "When a relative needs support, you may first think about what the family needs. Checking what both partners can manage can help you make a realistic offer.",
        "need": "room to help family"
      },
      {
        "digit": 2,
        "reading": "You may pick up on family expectations even when nobody says them directly. Talking privately can give your own wishes a place in the decision.",
        "need": "a private check-in"
      },
      {
        "digit": 1,
        "reading": "You may want to give relatives a clear answer. It can help to agree together on what either of you can promise on the spot.",
        "need": "a clear answer to give relatives"
      }
    ],
    "question": "Which family commitment matters most to you, and what would you like us to decide privately?",
    "scenario": "Suppose a relative asks to stay for a week.",
    "blends": {
      "2-6": "You may want to help a relative and also notice when your partner needs a quiet word before you agree.",
      "1-6": "You may offer practical help readily and want the family to know exactly what you can promise.",
      "1-2": "You may sense what a relative is hoping for and prefer to agree on an answer with your partner first.",
      "1-2-6": "You may notice what the family needs, check privately what is manageable and then give everyone a clear answer."
    }
  },
  "Money and security": {
    "options": [
      {
        "digit": 8,
        "reading": "When discussing a shared expense, you may focus on whether both of you can keep up the commitment month after month.",
        "need": "a manageable monthly commitment"
      },
      {
        "digit": 4,
        "reading": "A clear figure and due date may make a money discussion easier for you than a general promise to manage somehow.",
        "need": "clear figures"
      },
      {
        "digit": 1,
        "reading": "Having a say in shared spending and some freedom over personal spending may be worth discussing early.",
        "need": "a say in shared spending"
      }
    ],
    "question": "After family commitments and shared expenses, what amount would each of us feel comfortable keeping for personal use?",
    "scenario": "Suppose you are considering a purchase with monthly instalments.",
    "blends": {
      "4-8": "You may want to see both the monthly figure and how long you would have to keep paying it.",
      "1-8": "You may be willing to take on a regular expense when you have a say in how much you commit.",
      "1-4": "You may prefer to see the actual figures before saying what you are comfortable spending.",
      "1-4-8": "You may want to work through the figures together, check what is affordable each month and have a real say in the decision."
    }
  },
  "Apology and rebuilding trust": {
    "options": [
      {
        "digit": 2,
        "reading": "Hearing someone acknowledge how the incident felt may make it easier for you to talk about putting it right.",
        "need": "acknowledgement of the hurt"
      },
      {
        "digit": 8,
        "reading": "After an apology, seeing an agreed change carried through may be especially meaningful to you.",
        "need": "follow-through"
      },
      {
        "digit": 3,
        "reading": "Talking through what happened may help you reconnect. Naming the impact first can make your explanation easier to hear.",
        "need": "a chance to talk things through"
      }
    ],
    "question": "After an apology, what small action helps you feel that I really understood you?",
    "scenario": "",
    "blends": {
      "2-8": "An apology may land better when someone names what hurt and remembers to do the promised thing differently next time.",
      "2-3": "You may want to hear that your partner understands how it felt before you talk through what happened.",
      "3-8": "You may appreciate talking an incident through and agreeing on one change you can both see afterwards.",
      "2-3-8": "You may want room to explain the hurt, hear it acknowledged and see the next promise kept."
    }
  }
}

function personalReading(facts: PersonalCompatibilityEvidence, index: 0 | 1, topic: Topic) {
  const counts = facts.individuals[index].loShu.counts
  const peak = Math.max(...topic.options.map(option => counts[option.digit]))
  const leaders = topic.options.filter(option => peak > 0 && counts[option.digit] === peak)
  const digits = leaders.map(option => option.digit).sort((a, b) => a - b)
  const lines = facts.patterns.filter(line =>
    (index === 0 ? line.firstComplete : line.secondComplete) &&
    line.required.some(digit => digits.includes(digit))
  )
  const basis = topic.options.map(({ digit }) => digit + " × " + counts[digit]).join(", ")
  if (peak === 0 && topic === topics["Handling pressure and uncertainty"]) {
    const number = facts.individuals[index].nameNumber.finalNumber
    const words = number === 1
      ? "When plans change, you may prefer to say clearly what matters to you before deciding what to do."
      : PERSONAL_SUPPORT_RULES[number].expression
    return {
      needs: [], leaders: digits, supporting: [],
      reading: words + " Your Communication Number " + number + " describes how you may express yourself when you discuss a change of plan.",
      basis: "Personal grid counts: " + basis + ". With all three counts at zero, this paragraph uses the Name Number for communication style.",
    }
  }
  const needs = leaders.map(option => option.need)
  return {
    needs,
    leaders: digits,
    supporting: topic.options.filter(option => counts[option.digit] > 0 && counts[option.digit] < peak),
    reading: topic.blends[digits.join("-")] ?? leaders[0]?.reading ??
      "",
    basis: "Personal grid counts: " + basis + "." + (lines.length
      ? " Complete personal lines through the leading digits: " +
        lines.map(line => line.required.join("–")).join(", ") + "."
      : ""),
  }
}

const nextSteps: Record<string, string> = {
  "Temper and patience": "Let each other finish, then agree what to do about the delay.",
  "Handling pressure and uncertainty": "Before one of you books anything, compare what each of you wants to do next.",
  "Affection and closeness": "A small offer can make the evening easier: “Shall I sit with you for a while?”",
  "Communication and disagreements": "Give each other a chance to finish before treating an idea as a decision.",
  "Ambition and life priorities": "Talk through what an ordinary week would look like for each of you if you said yes.",
  "Decisions and independence": "Either of you can tell the family, “Let us talk tonight and get back to you.”",
  "Responsibility and follow-through": "Agree who will book the appointment and who will be free to go along.",
  "Routine and openness to change": "Before confirming with your friend, check what each of you had already set aside time for.",
  "Romance and physical intimacy": "Leave room for either person to say what feels comfortable today or to ask for a pause.",
  "Family involvement and boundaries": "Check privately what you can manage before either of you promises a room for the week.",
  "Money and security": "Look at what would be left each month, then give each other time to say whether that feels comfortable.",
  "Apology and rebuilding trust": "Agree on one small thing you can do differently the next time this comes up.",
}

const list = new Intl.ListFormat("en-IN")

export function applyMarriagePersonalGrids(
  cards: MarriageComparisonCard[],
  facts: PersonalCompatibilityEvidence,
): MarriageComparisonCard[] {
  return cards.map(card => {
    const topic = topics[card.title]
    if (!topic) return card
    const first = personalReading(facts, 0, topic)
    const second = personalReading(facts, 1, topic)
    // Three existing cards already have a core-number pair reading and scenario.
    const hasPairReading = !topic.scenario
    const sharedGrid = Boolean(first.reading && first.reading === second.reading)
    function perspective(existing: string, reading: string) {
      const personal = hasPairReading ? existing : ""
      return [personal, hasPairReading && sharedGrid ? "" : reading].filter(Boolean).join(" ") ||
        "These three digits give no specific reading here. Your own experience can fill in this part."
    }

    // Include one supporting theme only when it distinguishes otherwise matching readings.
    function secondary(person: typeof first, other: typeof first) {
      if (!sharedGrid || person.leaders.length !== 1) return ""
      const distinct = person.supporting.filter(option =>
        !other.supporting.some(candidate => candidate.digit === option.digit))
      return distinct.length === 1 ? " You may also appreciate " + distinct[0].need + "." : ""
    }

    const names = facts.individuals.map(person => person.input.fullName)
    const common = first.needs.filter(need => second.needs.includes(need))
    const parts = [topic.scenario || card.betweenYou]
    if (sharedGrid && hasPairReading) {
      parts.push("For both of you: " + first.reading)
    } else {
      if (common.length && !sharedGrid) parts.push("You may both want " + list.format(common) + ".")
      for (const [index, person] of [first, second].entries()) {
        if (card.title === "Handling pressure and uncertainty" && (!first.needs.length || !second.needs.length)) continue
        const extra = person.needs.filter(need => !common.includes(need))
        if (extra.length) parts.push(names[index] + (common.length ? " may also want " : " may want ") + list.format(extra) + ".")
      }
    }

    const onlyOne = Boolean(first.needs.length) !== Boolean(second.needs.length)
    if (onlyOne) {
      const other = first.needs.length ? 1 : 0
      if (card.title === "Handling pressure and uncertainty") {
        const supported = first.needs.length ? first : second
        const response = supported.leaders.length === 1 && supported.leaders[0] === 5
          ? " may already be checking the next train."
          : " may want " + list.format(supported.needs) + "."
        parts.push(names[1 - other] + response + " Before booking, a quick “" +
          names[other] + ", what would you like to do first?” gives you both a say.")
      } else {
        parts.push(names[1 - other] + " could ask " + names[other] + ", “What would work for you here?”")
      }
    } else if (topic.scenario || !sharedGrid) {
      parts.push(nextSteps[card.title])
    }
    return {
      ...card,
      firstPerspective: perspective(card.firstPerspective, first.reading) + secondary(first, second),
      secondPerspective: perspective(card.secondPerspective, second.reading) + secondary(second, first),
      betweenYou: parts.join(" "),
      gridBasis: { first: first.basis, second: second.basis },
      discussionQuestion: topic.question,
    }
  })
}
