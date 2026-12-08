import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteIpamPrefixListResolverRequest = {
  /** @default "DeleteIpamPrefixListResolver" */
  action?: "DeleteIpamPrefixListResolver";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM prefix list resolver to delete. */
  ipamPrefixListResolverId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteIpamPrefixListResolverRequestSchema: Schema<ActionDeleteIpamPrefixListResolverRequest> =
  s.object<ActionDeleteIpamPrefixListResolverRequest>(
    {
      action: s.defaulted(s.literal("DeleteIpamPrefixListResolver"), "DeleteIpamPrefixListResolver"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamPrefixListResolverId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamPrefixListResolverId: "IpamPrefixListResolverId",
      },
    },
    { additionalProperties: s.json() },
  );
