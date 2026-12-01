import { getCompoundRule, type CompoundBirthNumber } from "../numerology-intelligence/compounds"

const marriageWording: Record<CompoundBirthNumber, string> = {
  10: "When a new possibility opens up, you may want to decide where you would like it to lead before making plans together.",
  11: "When relatives offer different advice, you may need a little space to decide whose advice you trust.",
  12: "When both families are making plans, you may be quick to suggest something that suits everyone. Your partner may only hear what you wanted if you say it too.",
  13: "When an arrangement stops working, you may want to change how you do things. Explaining what went wrong can help your partner understand the change.",
  14: "You may be open to changing plans when a better option comes along. Checking what your partner has already arranged can make the change easier.",
  15: "You may find it easy to get someone excited about your idea. Giving your partner time to decide can help you hear what they really think.",
  16: "Before a big step, you may find it helpful to pause and look again at something you had taken for granted.",
  17: "You may be willing to keep working on a shared goal even when the progress is small and few people see the effort.",
  18: "When something matters to you, you may feel ready to act straight away. Agreeing on what you both want to resolve can give that energy a direction.",
  19: "You may enjoy getting a shared plan started yourself. Letting your partner choose a part of it can give you both a say.",
  20: "As your priorities change, you may need time to put into words what now matters most to you.",
  21: "When an idea matters to you, you may enjoy learning more and getting better at it over time. Your partner can show interest by asking how it is coming along.",
  22: "An appealing plan may catch your imagination. Before either of you commits, it can help to check one detail for yourselves.",
  23: "When someone offers to help, you may see a way forward for both of you. It can help to discuss whether the offer suits you as a couple.",
  24: "You may show affection by making time for people you care about. Saying how much you can take on gives your partner room to share the work.",
  25: "You may want to see how something works in practice before deciding. A past experience may explain why one detail matters so much to you.",
  26: "Before you both take on a commitment, you may want a clear account of who is responsible for what.",
  27: "Once you see what needs doing, you may prefer to take a task through to the end. Checking the aim together can make that effort more useful.",
  28: "You may enjoy joining someone in a new plan. Taking a little time to check the agreement can help you keep your own priorities in view.",
  29: "You may give weight to how someone feels when they ask for help. A little time to think can help you decide what you can comfortably promise.",
  30: "You may enjoy thinking an idea through even when there is nothing to arrange yet. Telling your partner what interests you can bring them into the conversation.",
  31: "You may prefer to form your own view before discussing a family decision. Sharing what you are weighing up can make a quiet pause easier to understand.",
}

export function marriageBirthDay(compound: number) {
  const rule = getCompoundRule(compound)
  return { day: compound, reading: rule ? marriageWording[rule.compound] : null }
}
