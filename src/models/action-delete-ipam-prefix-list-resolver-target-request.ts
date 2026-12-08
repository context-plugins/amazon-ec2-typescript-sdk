import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteIpamPrefixListResolverTargetRequest = {
  /** @default "DeleteIpamPrefixListResolverTarget" */
  action?: "DeleteIpamPrefixListResolverTarget";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM prefix list resolver target to delete. */
  ipamPrefixListResolverTargetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteIpamPrefixListResolverTargetRequestSchema: Schema<ActionDeleteIpamPrefixListResolverTargetRequest> =
  s.object<ActionDeleteIpamPrefixListResolverTargetRequest>(
    {
      action: s.defaulted(
        s.literal("DeleteIpamPrefixListResolverTarget"),
        "DeleteIpamPrefixListResolverTarget",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamPrefixListResolverTargetId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamPrefixListResolverTargetId: "IpamPrefixListResolverTargetId",
      },
    },
    { additionalProperties: s.json() },
  );
