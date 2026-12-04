import { launchRelationships } from "./compatibility-launch-options"

const personal = launchRelationships("Personal Relationship Compatibility")
export const reviewChoices: Record<string, string[]> = {
  "Love & Marriage": [...launchRelationships("Interaction Guidance"), ...personal.filter(label => label !== "Friends")],
  Business: launchRelationships("Business Partnership Compatibility"),
  Professional: launchRelationships("Professional Compatibility"),
  Family: launchRelationships("Family Compatibility"),
  Friendship: ["Friends"],
}

const rolePairs: Record<string, readonly [string, string]> = {
  "Manager / team member": ["Manager", "Team member"],
  "Parent / child": ["Parent", "Child"],
  "Mother-in-law / daughter-in-law": ["Mother-in-law", "Daughter-in-law"],
  "Father-in-law / son-in-law": ["Father-in-law", "Son-in-law"],
}
export function rolesFor(relationship: string) {
  return Object.hasOwn(rolePairs, relationship) ? rolePairs[relationship] : undefined
}

export function isReviewChoice(kind: unknown, relationship: unknown): kind is string {
  return typeof kind === "string" && Object.hasOwn(reviewChoices, kind) &&
    typeof relationship === "string" && reviewChoices[kind].includes(relationship)
}
