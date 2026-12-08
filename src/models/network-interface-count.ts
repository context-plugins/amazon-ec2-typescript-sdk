import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkInterfaceCount = {
  /**
   * The minimum number of network interfaces. If this parameter is not specified, there is no
   * minimum limit.
   */
  min?: number;
  /**
   * The maximum number of network interfaces. If this parameter is not specified, there is no
   * maximum limit.
   */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkInterfaceCountSchema: Schema<NetworkInterfaceCount> = s.object<NetworkInterfaceCount>(
  {
    min: s.optional(s.int()),
    max: s.optional(s.int()),
    _keysMap: {
      min: "Min",
      max: "Max",
    },
  },
  { additionalProperties: s.json() },
);
