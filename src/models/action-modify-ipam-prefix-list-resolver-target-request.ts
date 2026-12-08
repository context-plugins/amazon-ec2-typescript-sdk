import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionModifyIpamPrefixListResolverTargetRequest = {
  /** @default "ModifyIpamPrefixListResolverTarget" */
  action?: "ModifyIpamPrefixListResolverTarget";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM prefix list resolver target to modify. */
  ipamPrefixListResolverTargetId: string;
  /**
   * The desired version of the prefix list to target. This allows you to pin the target to a
   * specific version.
   */
  desiredVersion?: number;
  /**
   * Indicates whether the resolver target should automatically track the latest version of the
   * prefix list. When enabled, the target will always synchronize with the most current version.
   * Choose this for automatic updates when you want your prefix lists to stay current with
   * infrastructure changes without manual intervention.
   */
  trackLatestVersion?: boolean;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyIpamPrefixListResolverTargetRequestSchema: Schema<ActionModifyIpamPrefixListResolverTargetRequest> =
  s.object<ActionModifyIpamPrefixListResolverTargetRequest>(
    {
      action: s.defaulted(
        s.literal("ModifyIpamPrefixListResolverTarget"),
        "ModifyIpamPrefixListResolverTarget",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamPrefixListResolverTargetId: s.string(),
      desiredVersion: s.optional(s.int()),
      trackLatestVersion: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamPrefixListResolverTargetId: "IpamPrefixListResolverTargetId",
        desiredVersion: "DesiredVersion",
        trackLatestVersion: "TrackLatestVersion",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
