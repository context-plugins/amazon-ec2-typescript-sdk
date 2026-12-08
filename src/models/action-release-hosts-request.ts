import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionReleaseHostsRequest = {
  /** @default "ReleaseHosts" */
  action?: "ReleaseHosts";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the Dedicated Hosts to release. */
  hostIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionReleaseHostsRequestSchema: Schema<ActionReleaseHostsRequest> =
  s.object<ActionReleaseHostsRequest>(
    {
      action: s.defaulted(s.literal("ReleaseHosts"), "ReleaseHosts"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      hostIds: s.array(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        hostIds: "HostIds",
      },
    },
    { additionalProperties: s.json() },
  );
