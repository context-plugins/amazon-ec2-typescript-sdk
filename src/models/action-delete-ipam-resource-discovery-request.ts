import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteIpamResourceDiscoveryRequest = {
  /** @default "DeleteIpamResourceDiscovery" */
  action?: "DeleteIpamResourceDiscovery";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The IPAM resource discovery ID. */
  ipamResourceDiscoveryId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteIpamResourceDiscoveryRequestSchema: Schema<ActionDeleteIpamResourceDiscoveryRequest> =
  s.object<ActionDeleteIpamResourceDiscoveryRequest>(
    {
      action: s.defaulted(s.literal("DeleteIpamResourceDiscovery"), "DeleteIpamResourceDiscovery"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamResourceDiscoveryId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamResourceDiscoveryId: "IpamResourceDiscoveryId",
      },
    },
    { additionalProperties: s.json() },
  );
