import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether to automatically accept cross-account subnet associations that are associated
 * with the transit gateway multicast domain.
 */
export const AutoAcceptSharedAssociations = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type AutoAcceptSharedAssociations =
  | (typeof AutoAcceptSharedAssociations)[keyof typeof AutoAcceptSharedAssociations]
  | (string & {});

export const autoAcceptSharedAssociationsSchema: EnumSchema<AutoAcceptSharedAssociations> =
  s.enumOf<AutoAcceptSharedAssociations>(AutoAcceptSharedAssociations);
