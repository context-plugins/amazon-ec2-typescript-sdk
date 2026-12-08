import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReleaseHostsRequest = {
  /** The IDs of the Dedicated Hosts to release. */
  hostIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const releaseHostsRequestSchema: Schema<ReleaseHostsRequest> = s.object<ReleaseHostsRequest>(
  {
    hostIds: s.array(s.string()),
    _keysMap: {
      hostIds: "HostIds",
    },
  },
  { additionalProperties: s.json() },
);
