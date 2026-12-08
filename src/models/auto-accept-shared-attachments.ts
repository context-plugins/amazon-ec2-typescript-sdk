import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enable or disable automatic acceptance of attachment requests. Disabled by default. */
export const AutoAcceptSharedAttachments = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type AutoAcceptSharedAttachments =
  | (typeof AutoAcceptSharedAttachments)[keyof typeof AutoAcceptSharedAttachments]
  | (string & {});

export const autoAcceptSharedAttachmentsSchema: EnumSchema<AutoAcceptSharedAttachments> =
  s.enumOf<AutoAcceptSharedAttachments>(AutoAcceptSharedAttachments);
