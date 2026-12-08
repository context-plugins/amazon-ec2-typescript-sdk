import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AllocateHostsResult = {
  /**
   * The ID of the allocated Dedicated Host. This is used to launch an instance onto a specific
   * host.
   */
  hostIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const allocateHostsResultSchema: Schema<AllocateHostsResult> = s.object<AllocateHostsResult>(
  {
    hostIds: s.optional(s.array(s.string())),
    _keysMap: {
      hostIds: "HostIds",
    },
  },
  { additionalProperties: s.json() },
);
