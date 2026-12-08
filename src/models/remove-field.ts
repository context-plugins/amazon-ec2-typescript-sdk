import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RemoveField = {
  DestinationPortRange: "destination-port-range",
  SourcePortRange: "source-port-range",
  Protocol: "protocol",
  Description: "description",
} as const;
export type RemoveField = (typeof RemoveField)[keyof typeof RemoveField] | (string & {});

export const removeFieldSchema: EnumSchema<RemoveField> = s.enumOf<RemoveField>(RemoveField);
