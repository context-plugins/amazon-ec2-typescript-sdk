import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The entity that manages the state of VPC BPA. Possible values include: account - The state is
 * managed by the account. declarative-policy - The state is managed by a declarative policy and
 * can't be modified by the account.
 */
export const ManagedByVpcBlockPublicAccessOptions = {
  Account: "account",
  DeclarativePolicy: "declarative-policy",
} as const;
export type ManagedByVpcBlockPublicAccessOptions =
  | (typeof ManagedByVpcBlockPublicAccessOptions)[keyof typeof ManagedByVpcBlockPublicAccessOptions]
  | (string & {});

export const managedByVpcBlockPublicAccessOptionsSchema: EnumSchema<ManagedByVpcBlockPublicAccessOptions> =
  s.enumOf<ManagedByVpcBlockPublicAccessOptions>(ManagedByVpcBlockPublicAccessOptions);
