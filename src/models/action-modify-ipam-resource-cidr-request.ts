import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionModifyIpamResourceCidrRequest = {
  /** @default "ModifyIpamResourceCidr" */
  action?: "ModifyIpamResourceCidr";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the resource you want to modify. */
  resourceId: string;
  /** The CIDR of the resource you want to modify. */
  resourceCidr: string;
  /** The Amazon Web Services Region of the resource you want to modify. */
  resourceRegion: string;
  /** The ID of the current scope that the resource CIDR is in. */
  currentIpamScopeId: string;
  /** The ID of the scope you want to transfer the resource CIDR to. */
  destinationIpamScopeId?: string;
  /**
   * Determines if the resource is monitored by IPAM. If a resource is monitored, the resource is
   * discovered by IPAM and you can view details about the resource’s CIDR.
   */
  monitored: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyIpamResourceCidrRequestSchema: Schema<ActionModifyIpamResourceCidrRequest> =
  s.object<ActionModifyIpamResourceCidrRequest>(
    {
      action: s.defaulted(s.literal("ModifyIpamResourceCidr"), "ModifyIpamResourceCidr"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      resourceId: s.string(),
      resourceCidr: s.string(),
      resourceRegion: s.string(),
      currentIpamScopeId: s.string(),
      destinationIpamScopeId: s.optional(s.string()),
      monitored: s.boolean(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        resourceId: "ResourceId",
        resourceCidr: "ResourceCidr",
        resourceRegion: "ResourceRegion",
        currentIpamScopeId: "CurrentIpamScopeId",
        destinationIpamScopeId: "DestinationIpamScopeId",
        monitored: "Monitored",
      },
    },
    { additionalProperties: s.json() },
  );
