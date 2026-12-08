import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current attachment state of the appliance. */
export const AttachmentState = {
  Attaching: "attaching",
  Attached: "attached",
  Detaching: "detaching",
  Detached: "detached",
  AttachFailed: "attach-failed",
  DetachFailed: "detach-failed",
} as const;
export type AttachmentState = (typeof AttachmentState)[keyof typeof AttachmentState] | (string & {});

export const attachmentStateSchema: EnumSchema<AttachmentState> = s.enumOf<AttachmentState>(AttachmentState);
