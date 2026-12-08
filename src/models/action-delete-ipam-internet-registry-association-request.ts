import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteIpamInternetRegistryAssociationRequest = {
  /** @default "DeleteIpamInternetRegistryAssociation" */
  action?: "DeleteIpamInternetRegistryAssociation";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM internet registry association to delete. */
  ipamInternetRegistryAssociationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteIpamInternetRegistryAssociationRequestSchema: Schema<ActionDeleteIpamInternetRegistryAssociationRequest> =
  s.object<ActionDeleteIpamInternetRegistryAssociationRequest>(
    {
      action: s.defaulted(
        s.literal("DeleteIpamInternetRegistryAssociation"),
        "DeleteIpamInternetRegistryAssociation",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamInternetRegistryAssociationId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamInternetRegistryAssociationId: "IpamInternetRegistryAssociationId",
      },
    },
    { additionalProperties: s.json() },
  );
