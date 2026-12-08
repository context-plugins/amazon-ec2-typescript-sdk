import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The entity that manages the Allowed AMIs settings. Possible values include: account - The Allowed
 * AMIs settings is managed by the account. declarative-policy - The Allowed AMIs settings is
 * managed by a declarative policy and can't be modified by the account.
 */
export const ManagedBy = {
  Account: "account",
  DeclarativePolicy: "declarative-policy",
} as const;
export type ManagedBy = (typeof ManagedBy)[keyof typeof ManagedBy] | (string & {});

export const managedBySchema: EnumSchema<ManagedBy> = s.enumOf<ManagedBy>(ManagedBy);
