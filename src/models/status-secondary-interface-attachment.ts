import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The attachment state. */
export const StatusSecondaryInterfaceAttachment = {
  Attaching: "attaching",
  Attached: "attached",
  Detaching: "detaching",
  Detached: "detached",
} as const;
export type StatusSecondaryInterfaceAttachment =
  | (typeof StatusSecondaryInterfaceAttachment)[keyof typeof StatusSecondaryInterfaceAttachment]
  | (string & {});

export const statusSecondaryInterfaceAttachmentSchema: EnumSchema<StatusSecondaryInterfaceAttachment> =
  s.enumOf<StatusSecondaryInterfaceAttachment>(StatusSecondaryInterfaceAttachment);
