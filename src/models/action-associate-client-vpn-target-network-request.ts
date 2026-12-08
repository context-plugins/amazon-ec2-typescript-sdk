import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionAssociateClientVpnTargetNetworkRequest = {
  /** @default "AssociateClientVpnTargetNetwork" */
  action?: "AssociateClientVpnTargetNetwork";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Client VPN endpoint. */
  clientVpnEndpointId: string;
  /**
   * The ID of the subnet to associate with the Client VPN endpoint. Required for VPC-based
   * endpoints. For Transit Gateway-based endpoints, use AvailabilityZone or AvailabilityZoneId
   * instead.
   */
  subnetId?: string;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The Availability Zone name for the Transit Gateway association. Required if when associating an
   * Availability Zone with a Client VPN endpoint that uses a Transit Gateway. You cannot specify
   * both SubnetId and AvailabilityZone.
   */
  availabilityZone?: string;
  /**
   * The Availability Zone ID for the Transit Gateway association. Required if when associating an
   * Availability Zone with a Client VPN endpoint that uses a Transit Gateway. You cannot specify
   * both AvailabilityZone and AvailabilityZoneId.
   */
  availabilityZoneId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAssociateClientVpnTargetNetworkRequestSchema: Schema<ActionAssociateClientVpnTargetNetworkRequest> =
  s.object<ActionAssociateClientVpnTargetNetworkRequest>(
    {
      action: s.defaulted(s.literal("AssociateClientVpnTargetNetwork"), "AssociateClientVpnTargetNetwork"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientVpnEndpointId: s.string(),
      subnetId: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientVpnEndpointId: "ClientVpnEndpointId",
        subnetId: "SubnetId",
        clientToken: "ClientToken",
        dryRun: "DryRun",
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
      },
    },
    { additionalProperties: s.json() },
  );
