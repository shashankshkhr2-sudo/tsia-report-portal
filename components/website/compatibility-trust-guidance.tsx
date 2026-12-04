type Guidance = { title: string; trust: string; concern: string; action: string; progress: string }

const guidance: Record<string, Guidance> = {
  "Mother-in-law / daughter-in-law": {
    title: "Can both of you feel at home and keep your own voice?",
    trust: "A daughter-in-law can visit her parents or make a work decision without having to prove her loyalty. A mother-in-law can explain a family tradition and hear a different preference. Both can count on private conversations staying private.",
    concern: "Pay attention if saying no leads to taunts, relatives being asked to take sides, or threats to cut off money or family contact. These are serious even when everyone appears friendly in public.",
    action: "Take one actual decision, such as a festival visit. Who made the plan? Could each person speak freely? The person who promised someone else’s time can call the relatives and correct the arrangement.",
    progress: "At the next invitation, both are asked first. A different answer is accepted without days of pressure.",
  },
  Friends: {
    title: "Can you trust this friend when saying yes would cost you?",
    trust: "A dependable friend keeps a confidence even after an argument, respects a refusal to lend money, and can be happy for you when life is going well.",
    concern: "A friend shares your private messages, repeatedly asks you to cover expenses, or threatens to leave you out when you say no. Notice what happens after you make your limit clear.",
    action: "Choose the actual breach. If a screenshot was shared, the friend who sent it can acknowledge whom they sent it to, ask them to delete it and stop passing it on. You can choose what feels safe to share next.",
    progress: "Your next refusal is accepted. What you share privately stays private, including when the two of you disagree.",
  },
  "Crush / exploring a connection": {
    title: "Is there interest on both sides?",
    trust: "Each person is free to start a conversation, accept an invitation or decline it. A friendly reply by itself tells you little about romantic interest.",
    concern: "Repeated messages after a clear refusal, asking friends to apply pressure or sharing private photos crosses a boundary.",
    action: "If you are interested, make one clear invitation and leave the decision with the other person. If someone has declined, the person pursuing them is responsible for stepping back.",
    progress: "Either person can choose distance without being chased, embarrassed or asked to justify it.",
  },
  "Dating / getting to know each other": {
    title: "Do you know where you stand?",
    trust: "Each of you can say what you want, including whether you are seeing other people. Either person can slow down a meeting or physical closeness.",
    concern: "If you both agreed to date exclusively and one person knowingly hides another relationship, that agreement has been broken. Different assumptions about exclusivity call for a clear conversation.",
    action: "Name what you understood the agreement to be and what actually happened. The person who broke a promise needs to answer honestly. The other person gets to decide whether to continue.",
    progress: "The agreement is clear to both people, and later choices match what was promised.",
  },
  "In a relationship": {
    title: "Can you trust each other after a difficult truth?",
    trust: "Both can have friends and privacy. Both can speak honestly about commitments, including what each considers cheating.",
    concern: "A hidden relationship that breaks an agreement, pressure to hand over passwords, or punishment for spending time with friends deserves attention in its own right.",
    action: "Start with the specific agreement and the behaviour you know about. If someone broke it, repair starts with their honest account and a change they carry out themselves.",
    progress: "You can make a decision about staying with clear information and without being rushed into forgiveness.",
  },
  "Considering marriage": {
    title: "Can you make this commitment freely and with the facts you need?",
    trust: "Before fixing a date, each of you can speak openly about debt, children, work, where to live, faithfulness and support for both families. Either can ask for more time.",
    concern: "A major loan comes to light late, a promise about continuing work changes after engagement, or a family demands money or gifts as a condition of the wedding.",
    action: "Choose the issue that would change your decision. For debt, discuss the amount, monthly repayment and whose income is being counted on. For a career decision, hear your future spouse’s own answer, including what they would say to family.",
    progress: "You can each explain the agreement in your own words and still have room to postpone a decision if something important remains unclear.",
  },
  Married: {
    title: "Do both people have a real say in the life you share?",
    trust: "Both know about shared bills and debts, can raise concerns about loyalty, and can stay connected with people they trust.",
    concern: "Joint savings disappear without an explanation, one person controls the other’s access to essentials, or raising a concern brings threats. A hidden affair also needs a direct response from the person who broke the agreement.",
    action: "Pick the actual issue. For an unexplained withdrawal, establish the amount and purpose through records you are entitled to see. If you fear the response, speak privately with someone you trust before deciding how to proceed.",
    progress: "Both have the information and access they need. The person responsible follows through on repair, and the other can raise a concern freely.",
  },
  "Live-in relationship": {
    title: "Would each person have a fair choice if the arrangement changed?",
    trust: "Both understand the rent, deposit, household costs, privacy and expectations about exclusivity. Both can talk about moving out.",
    concern: "One person pays the deposit but cannot see the receipt, or the threat of losing the home is used to pressure someone into staying or agreeing to intimacy.",
    action: "Check whose names are on the rental agreement, what each paid and how belongings and the deposit would be handled if one person leaves. Each person should be able to keep their own records.",
    progress: "Both can explain the arrangement and make personal choices without housing being used as pressure.",
  },
  "Business partners": {
    title: "Can both partners trace the money and question a decision?",
    trust: "Each partner can check customer receipts, expenses, withdrawals and credit given. Both know which promises need joint approval.",
    concern: "A customer says they paid, the amount is missing from the books, and one partner repeatedly prevents the other from checking. A missing entry alone still needs an explanation.",
    action: "Trace that payment from the invoice to the receipt, bank entry and accounts. Agree who will correct any mismatch and what approval is needed for the next exception.",
    progress: "Both can trace the next payment independently, and exceptions appear in the records when they happen.",
  },
  "Co-founders": {
    title: "Would the agreement hold if one founder had to leave?",
    trust: "Both understand ownership, time commitments, pay, access to company accounts and who can make promises to investors or staff.",
    concern: "One founder privately promises shares, keeps sole control of essential accounts or changes agreed roles after the other has left a job.",
    action: "Work through a real possibility: one founder needs six months away. Compare what each expects to happen to duties, pay, ownership and access. Record the decisions that both accept.",
    progress: "Each founder can find the same agreement and explain who has authority when a major decision comes up.",
  },
  Colleagues: {
    title: "Can you share work and receive fair credit?",
    trust: "A colleague names your contribution, tells you when a deadline may slip and lets you correct a misunderstanding.",
    concern: "Someone repeatedly presents your work as theirs or assigns blame in meetings while keeping you out of the conversation.",
    action: "Use one project to identify who produced what. The person who gave the wrong impression can correct it with the same people who heard it.",
    progress: "The next update names the actual contributors, and both receive the information needed to do their work.",
  },
  "Manager / team member": {
    title: "Can the team member raise a problem without paying for it later?",
    trust: "The manager sets clear priorities and listens when the workload is too high. A team member can report an error or decline a personal request.",
    concern: "Watch for threats about a rating, shift or promotion after someone raises a concern, refuses a personal favour or reports unwanted attention.",
    action: "Keep a factual account of what was requested and what happened next. If approaching the manager feels unsafe, the team member can choose another trusted workplace channel. The manager is responsible for fair assignments and feedback.",
    progress: "Concerns can be raised without punishment, and decisions about work can be explained against clear expectations.",
  },
  "Professional contacts": {
    title: "Is this introduction one you can stand behind?",
    trust: "The person explains what they want, asks before using your name and makes claims you can check.",
    concern: "A contact asks for a fee for guaranteed access, requests a confidential client list or implies you endorsed a deal you have never seen.",
    action: "Check the claimed connection through a contact route you already trust. Agree exactly what may be said in your name before sharing anyone’s details.",
    progress: "The introduction stays within the permission given. Either person can decline further involvement.",
  },
  "Parent / child": {
    title: "Can the child tell the parent something difficult?",
    trust: "A younger child can admit a mistake or say that someone made them uncomfortable and receive help. An adult child can ask for advice and still make their own choices.",
    concern: "Humiliation after a disclosure, pressure to keep a frightening secret, or threats over an adult child’s work or marriage can make honest conversation feel unsafe.",
    action: "The parent can begin by listening and asking what help is needed. A child who feels unsafe can tell another trusted adult. Protecting a child is an adult responsibility.",
    progress: "The child can ask for help again. As the child grows, the parent gives them more room to make decisions.",
  },
  Siblings: {
    title: "Can you care for family without one sibling carrying the whole load?",
    trust: "Both can discuss a parent’s care, expenses and wishes openly. The sibling who lives nearby has a say in how much they can take on.",
    concern: "One sibling repeatedly promises the other’s time, or uses a parent’s money while withholding information from those authorised to help.",
    action: "Take one month of appointments and expenses. Include the parent’s own wishes. Write down who will book visits, who can attend and how agreed costs will be covered.",
    progress: "The next appointment is handled as agreed and the sibling doing daily care can take a break without arranging everything first.",
  },
  "Father-in-law / son-in-law": {
    title: "Can you disagree about money and still be welcome in the family?",
    trust: "Both can offer advice, decline a loan or choose a different career path without putting the couple’s relationship under pressure.",
    concern: "A request to guarantee a loan becomes a test of respect, or relatives are brought in to shame someone who asks for time.",
    action: "The person making the request can explain the amount and purpose once and accept a refusal. Keep the financial decision separate from visits, invitations and the couple’s own choices.",
    progress: "Someone can say no and still be included at the next family gathering.",
  },
  "Other family members": {
    title: "Is family trust being used fairly?",
    trust: "A relative gives you time to consider a request for money, a signature or personal papers, and accepts your decision.",
    concern: "Someone asks you to sign an unread document, hand over original papers or keep a financial request secret from someone it affects.",
    action: "Ask what the document is for and keep time to read it and seek independent advice. The relative making the request can provide a copy and leave the decision with you.",
    progress: "You can ask questions, take time or refuse without losing ordinary family contact.",
  },
}

export function CompatibilityTrustGuidance({ relationship }: { relationship: string }) {
  if (!Object.hasOwn(guidance, relationship)) return null
  const item = guidance[relationship]
  return <section className="rounded-2xl border border-[#DCC9A8] bg-[#FFFEFB] p-5 sm:p-8">
    <h2 className="font-serif text-2xl text-[#64263B]">{item.title}</h2>
    <p className="mt-2 text-sm leading-6 text-[#69574E]">Use examples from your own experience to judge trust. A name or birth date cannot tell you whether someone has been honest.</p>
    <dl className="mt-4 space-y-4">
      {[
        ["What builds trust", item.trust],
        ["What deserves attention", item.concern],
        ["What you can do", item.action],
        ["What improvement looks like", item.progress],
      ].map(([label, text]) => <div key={label}><dt className="font-semibold text-[#815020]">{label}</dt><dd className="mt-1 leading-7">{text}</dd></div>)}
    </dl>
  </section>
}
