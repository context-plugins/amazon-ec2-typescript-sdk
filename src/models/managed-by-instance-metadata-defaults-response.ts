import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The entity that manages the IMDS default settings. Possible values include: account - The IMDS
 * default settings are managed by the account. declarative-policy - The IMDS default settings are
 * managed by a declarative policy and can't be modified by the account.
 */
export const ManagedByInstanceMetadataDefaultsResponse = {
  Account: "account",
  DeclarativePolicy: "declarative-policy",
} as const;
export type ManagedByInstanceMetadataDefaultsResponse =
  | (typeof ManagedByInstanceMetadataDefaultsResponse)[keyof typeof ManagedByInstanceMetadataDefaultsResponse]
  | (string & {});

export const managedByInstanceMetadataDefaultsResponseSchema: EnumSchema<ManagedByInstanceMetadataDefaultsResponse> =
  s.enumOf<ManagedByInstanceMetadataDefaultsResponse>(ManagedByInstanceMetadataDefaultsResponse);
