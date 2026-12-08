import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HostProperties = {
  /** The number of cores on the Dedicated Host. */
  cores?: number;
  /**
   * The instance type supported by the Dedicated Host. For example, m5.large. If the host supports
   * multiple instance types, no instanceType is returned.
   */
  instanceType?: string;
  /** The instance family supported by the Dedicated Host. For example, m5. */
  instanceFamily?: string;
  /** The number of sockets on the Dedicated Host. */
  sockets?: number;
  /** The total number of vCPUs on the Dedicated Host. */
  totalVCpus?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hostPropertiesSchema: Schema<HostProperties> = s.object<HostProperties>(
  {
    cores: s.optional(s.int()),
    instanceType: s.optional(s.string()),
    instanceFamily: s.optional(s.string()),
    sockets: s.optional(s.int()),
    totalVCpus: s.optional(s.int()),
    _keysMap: {
      cores: "Cores",
      instanceType: "InstanceType",
      instanceFamily: "InstanceFamily",
      sockets: "Sockets",
      totalVCpus: "TotalVCpus",
    },
  },
  { additionalProperties: s.json() },
);
