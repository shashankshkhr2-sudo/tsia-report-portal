import "server-only"
import type { NumerologyDigit } from "@/lib/numerology/types"
import type { PersonalCompatibilityEvidence } from "./compatibility-personal-evidence"
import type { MarriageComparisonCard } from "./compatibility-personal-report-contract"
import { rolesFor } from "./compatibility-review-choices"

type Options = Partial<Record<NumerologyDigit, string>>
function topic(title: string, situation: string, question: string, options: Options) {
  return { title, situation, question, options }
}
const themes = {
  talking: topic("Talking and listening", "One person shares an idea. Before making arrangements, check whether they are still thinking aloud.", "When you tell me an idea, what kind of reply helps?", {1:"say what you think straight away",3:"talk through a few ideas before choosing",7:"think for a while before answering"}),
  pace: topic("Finding a comfortable pace", "An invitation comes at a busy time. Give the other person a way to suggest another day.", "How much notice works for you?", {4:"plan ahead so you can keep the time free",5:"enjoy an invitation even at short notice",7:"want time to decide before replying"}),
  privacy: topic("Keeping things private", "Someone asks about a conversation you had in private. Check what you can share first.", "What should stay between us?", {2:"notice when a subject feels personal",4:"want a clear agreement about what stays private",7:"prefer to share sensitive things one to one"}),
  space: topic("Personal space", "One of you wants time alone. Saying when you will be free can make a short reply easier to understand.", "How can I tell when you would like some space?", {1:"like to choose how to spend your free time",2:"notice a change in how often someone gets in touch",7:"enjoy quiet time after a busy day"}),
  care: topic("Showing care", "Someone has had a tiring day. Ask if they would enjoy company or help with one small job.", "What small gesture makes you feel remembered?", {2:"pick up on a change in someone's mood",3:"send a story or message to lift someone's spirits",6:"offer help with a job that can wait no longer"}),
  plans: topic("When plans change", "A plan changes at the last minute. Let each other know what is still possible.", "What would help you most when a plan changes?", {4:"check the new time and place first",5:"start looking for another option",7:"take a moment to understand what changed"}),
  decisions: topic("Making decisions", "An answer is needed today. Check whose time or money the answer commits.", "Which decisions do you want to discuss first?", {1:"feel ready to make a start",2:"hear the other person's wishes before giving an answer",4:"check the details before agreeing"}),
  promises: topic("Keeping a promise", "One person says they will handle something. Agree what finishing it means and when an update is due.", "When would you like me to check back?", {4:"set a time so a promise is easier to keep",6:"offer to help when you see someone struggling",8:"want to finish what you have taken on"}),
  friction: topic("Handling disagreement", "A small difference comes up in front of others. Choose a time to hear both sides in private.", "How would you like me to raise something that bothered me?", {2:"notice the tone of a reply first",3:"want to explain how you saw the situation",9:"want to settle the most important point quickly"}),
  repair: topic("Putting things right", "A missed commitment has caused trouble. Name the effect and agree on one thing to do differently.", "What helps you trust an apology?", {2:"value hearing that someone understands the hurt",3:"want to talk through what happened",8:"look for a change you can see the next time"}),
  goals: topic("What matters in the long run", "A new opportunity needs time. Each person can explain what they hope to gain and what they might have to give up.", "Which goal would you like me to understand better?", {1:"want a say in the direction you take",3:"look for a chance to learn something new",9:"ask whether an opportunity fits what matters to you"}),
  money: topic("Talking about money", "An expense could affect both of you. Discuss the amount before anyone agrees to pay.", "Which costs should we check with each other first?", {1:"want a say in how shared money is spent",4:"check the amount and due date",8:"think about whether you can keep paying over time"}),
  household: topic("Sharing everyday work", "A small job keeps falling on the same person. Include the work of noticing and remembering it.", "Which job could you take care of from start to finish?", {4:"like a clear time for a regular job",6:"notice small jobs that help others",8:"feel comfortable taking full responsibility for a task"}),
  relatives: topic("Family expectations", "A relative asks for an answer on the spot. Agree on what either person can promise.", "What should we decide privately before replying to family?", {1:"want to give a clear answer",2:"notice expectations even when nobody asks directly",6:"think first about who needs help"}),
  closeness: topic("Affection and comfort", "A gesture that felt welcome yesterday can feel different today. Give each other room to say what feels comfortable.", "How would you like to tell me what feels right for you?", {2:"find a gentle invitation easier to respond to",3:"feel comfortable finding the words in conversation",7:"want privacy before discussing something personal"}),
  requests: topic("Asking for help", "A request arrives without a date or a clear task. Say what is needed and leave room for a different answer.", "What details help you decide whether you can help?", {1:"prefer a direct request",4:"ask what the task involves first",6:"offer practical help quickly"}),
  handoff: topic("Passing work to each other", "A task changes hands. Share what is ready, what is still open and who will send the next update.", "What should I include when I hand something over?", {3:"talk the other person through the background",4:"write down the steps that remain",8:"check who will see the work through"}),
  feedback: topic("Giving feedback", "Something needs another look. Talk about one example while there is still time to change it.", "How would you prefer to hear a suggestion?", {1:"get straight to the point that needs attention",2:"choose a private moment for a sensitive point",7:"want time to consider feedback before responding"}),
  boundaries: topic("Setting limits", "Someone asks for more time than expected. Say what you can reasonably offer before agreeing.", "How can we say that a request is too much?", {1:"state what you can offer directly",2:"consider how your answer will land",8:"check your existing commitments first"}),
  credit: topic("Sharing credit", "A third person thanks just one of you for shared work. Mention what each person contributed.", "How would you like your contribution acknowledged?", {2:"notice when someone's effort goes unmentioned",3:"explain how an idea developed",8:"value recognition for the work of finishing"}),
  risk: topic("Trying something new", "An opportunity looks promising. Agree how much time or money to try first and when to review it.", "What would make you comfortable taking the first step?", {4:"want clear limits before starting",5:"suggest trying a small change",9:"look at what success would make possible"}),
  updates: topic("Keeping in touch", "A reply takes longer than expected. Agree when a reminder would be welcome.", "When is a good time to follow up?", {2:"appreciate a short acknowledgement",4:"prefer an agreed time for the next update",5:"send news as things change"}),
} as const

type Key = keyof typeof themes
const groups: Record<string, Key[]> = {
  "Love & Marriage": ["talking","pace","space","care","plans","friction","goals","privacy","boundaries","repair","decisions"],
  Family: ["talking","care","space","relatives","requests","household","decisions","privacy","plans","friction","repair"],
  Friendship: ["talking","pace","care","space","privacy","plans","money","promises","boundaries","friction","repair"],
  Business: ["goals","decisions","money","risk","handoff","promises","credit","feedback","privacy","friction","repair"],
  Professional: ["requests","talking","handoff","promises","feedback","decisions","updates","credit","privacy","boundaries","friction"],
}

type Focus = [Key, string, string]
const focus: Record<string, Focus> = {
  "Crush / exploring a connection": ["requests","You would like to invite someone for tea. A simple invitation gives them room to accept or decline.","What invitation would feel easy to answer honestly?"],
  "Dating / getting to know each other": ["updates","You enjoyed meeting and would like to meet again. Ask what pace of messages feels comfortable.","How do you like to stay in touch between dates?"],
  "In a relationship": ["closeness","One of you wants more time together during a busy week. Talk about one evening that would work for both.","What makes time together feel special to you?"],
  "Married": ["household","Dinner is over, but tomorrow’s school, work or household arrangements still need attention. Count the planning as part of the work.","Which regular job can one of us stop having to remember?"],
  "Live-in relationship": ["money","The rent is due and one of you paid for groceries. Put both amounts on the table before deciding how to split them.","How should we share bills when our monthly expenses change?"],
  "Business partners": ["boundaries","A regular customer asks for extra credit. Decide who can say yes and when both partners must agree.","What amount can either of us promise a customer on our own?"],
  "Co-founders": ["plans","A first customer asks for a feature that could delay launch. Each founder names what the team would have to put on hold.","Who can change the launch plan, and when should we decide together?"],
  "Colleagues": ["plans","Two urgent jobs come in before lunch. Check whose deadline will move before either person offers help.","If our deadlines clash, how should we decide what goes first?"],
  "Manager / team member": ["goals","A new task lands before an existing deadline. The manager can name the priority and the team member can explain what will need more time.","When a new priority comes in, which earlier task can wait?"],
  "Professional contacts": ["requests","You would like an introduction. Explain why, and ask before passing on anyone’s number.","May I mention your name when I get in touch?"],
  "Parent / child": ["boundaries","Help can feel different depending on age and independence. Ask which part the child would like to try and what support is needed.","Which part would you like to do yourself?"],
  "Siblings": ["promises","A parent needs help with an appointment. Check who can book it, who can go and who will follow up.","Which part can each of us manage this week?"],
  "Mother-in-law / daughter-in-law": ["boundaries","A festival visit is being planned. Each person gets to say what they would enjoy and what they already have planned.","Which family tradition would you like to keep, and where can the plan change?"],
  "Father-in-law / son-in-law": ["feedback","Career advice comes up at a family meal. First ask whether this is a good time to discuss it.","When would you welcome my advice on a personal decision?"],
  "Other family members": ["updates","Someone in the family asks for more regular calls. Find a time that works for both homes.","What is an easy way for us to stay in touch?"],
  Friends: ["updates","A friend has been quiet during a busy month. A short message can leave the door open without asking for an immediate reply.","When life gets busy, what kind of check-in feels good?"],
}

const communication = ["", "say clearly what would work for you", "check how the other person feels", "talk through your ideas", "ask for the details", "suggest another way to do it", "offer to help", "take time to think before replying", "check what you can commit to", "explain why the issue matters to you"]

function perspective(person: PersonalCompatibilityEvidence["individuals"][number], options: Options) {
  const counts = person.loShu.counts
  const digits = Object.keys(options).map(Number) as NumerologyDigit[]
  const maximum = Math.max(...digits.map(digit => counts[digit]))
  const leaders = digits.filter(digit => counts[digit] === maximum)
  const evidence = digits.map(digit => digit + " × " + counts[digit]).join(", ")
  if (maximum === 0) {
    const number = person.nameNumber.finalNumber
    return { text: "When you discuss this, you may prefer to " + communication[number] + ".", basis: "Personal grid counts: " + evidence + ". This communication cue comes from Communication Number " + number + "." }
  }
  // A unique runner-up can add a useful second cue. Ambiguous runner-ups add no extra sentence.
  const secondary = digits.filter(digit => counts[digit] > 0 && counts[digit] < maximum)
  const nextCount = Math.max(0, ...secondary.map(digit => counts[digit]))
  const runners = secondary.filter(digit => counts[digit] === nextCount)
  const next = leaders.length === 1 && runners.length === 1 ? runners[0] : undefined
  const actions = leaders.map(digit => options[digit]!)
  const last = actions.pop()
  const wording = actions.length ? actions.join(", ") + " and " + last : last
  return { text: "You may " + wording + "." + (next ? " You may also " + options[next] + "." : ""), basis: "Personal grid counts: " + evidence + ". " + (leaders.length > 1 ? "The highest counts are tied." : "The strongest theme here is digit " + leaders[0] + ".") + (next ? " Digit " + next + " adds a second detail." : "") }
}

export function contextCards(facts: PersonalCompatibilityEvidence, firstRole?: string): MarriageComparisonCard[] {
  const {kind, relationship} = facts.source
  const [key, situation, question] = focus[relationship]
  const roles = rolesFor(relationship)
  const people = facts.individuals
  if (roles && !roles.includes(firstRole || "")) throw new Error("Choose the first person's role.")
  let opening = situation
  if (relationship === "Parent / child") {
    const child = people[firstRole === "Parent" ? 1 : 0]
    const [day, month, year] = child.input.dateOfBirth.split("/").map(Number)
    const now = new Date()
    const minor = new Date(Date.UTC(year + 18, month - 1, day)) > now
    opening = minor ? "When a child tries a new task, the parent can offer two suitable choices and stay nearby if help is needed." : "When an adult child mentions a plan, the parent can ask whether advice would be welcome before offering it."
  }
  const variations: Record<string, Key[]> = {
    "Professional contacts": ["talking","promises","privacy","boundaries","updates"],
    Married: ["talking","care","closeness","money","relatives","decisions","plans","goals","space","friction","repair"],
    "Live-in relationship": ["household","talking","privacy","closeness","care","decisions","relatives","space","plans","friction","repair"],
  }
  const others = variations[relationship] || groups[kind]
  const selected = [{...themes[key], situation: opening, question}, ...others.map(id => themes[id])]
  return selected.map(item => {
    const first = perspective(people[0], item.options)
    const second = perspective(people[1], item.options)
    return {title:item.title, firstPerspective:first.text, secondPerspective:second.text, betweenYou:item.situation, discussionQuestion:item.question, gridBasis:{first:first.basis, second:second.basis}}
  })
}
