import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The event code. */
export const CodeInstanceStatusEvent = {
  InstanceReboot: "instance-reboot",
  SystemReboot: "system-reboot",
  SystemMaintenance: "system-maintenance",
  InstanceRetirement: "instance-retirement",
  InstanceStop: "instance-stop",
} as const;
export type CodeInstanceStatusEvent =
  | (typeof CodeInstanceStatusEvent)[keyof typeof CodeInstanceStatusEvent]
  | (string & {});

export const codeInstanceStatusEventSchema: EnumSchema<CodeInstanceStatusEvent> =
  s.enumOf<CodeInstanceStatusEvent>(CodeInstanceStatusEvent);
