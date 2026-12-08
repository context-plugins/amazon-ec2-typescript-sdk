import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The attachment state of the volume. */
export const StateVolumeAttachment = {
  Attaching: "attaching",
  Attached: "attached",
  Detaching: "detaching",
  Detached: "detached",
  Busy: "busy",
} as const;
export type StateVolumeAttachment =
  | (typeof StateVolumeAttachment)[keyof typeof StateVolumeAttachment]
  | (string & {});

export const stateVolumeAttachmentSchema: EnumSchema<StateVolumeAttachment> =
  s.enumOf<StateVolumeAttachment>(StateVolumeAttachment);
