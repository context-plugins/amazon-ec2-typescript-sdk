import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { associationStatusSchema, type AssociationStatus } from "./association-status.js";

export type TargetNetwork = {
  /** The ID of the association. */
  associationId?: string;
  /** The ID of the VPC in which the target network (subnet) is located. */
  vpcId?: string;
  /** The ID of the subnet specified as the target network. */
  targetNetworkId?: string;
  /** The ID of the Client VPN endpoint with which the target network is associated. */
  clientVpnEndpointId?: string;
  status?: AssociationStatus;
  /** The IDs of the security groups applied to the target network association. */
  securityGroups?: string[];
  /**
   * The Availability Zone names for the target network association, if the Client VPN endpoint uses
   * a Transit Gateway.
   */
  availabilityZones?: string[];
  /**
   * The Availability Zone IDs for the target network association, if the Client VPN endpoint uses a
   * Transit Gateway.
   */
  availabilityZoneIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetNetworkSchema: Schema<TargetNetwork> = s.object<TargetNetwork>(
  {
    associationId: s.optional(s.string()),
    vpcId: s.optional(s.string()),
    targetNetworkId: s.optional(s.string()),
    clientVpnEndpointId: s.optional(s.string()),
    status: s.optional(s.lazy(() => associationStatusSchema)),
    securityGroups: s.optional(s.array(s.string())),
    availabilityZones: s.optional(s.array(s.string())),
    availabilityZoneIds: s.optional(s.array(s.string())),
    _keysMap: {
      associationId: "AssociationId",
      vpcId: "VpcId",
      targetNetworkId: "TargetNetworkId",
      clientVpnEndpointId: "ClientVpnEndpointId",
      status: "Status",
      securityGroups: "SecurityGroups",
      availabilityZones: "AvailabilityZones",
      availabilityZoneIds: "AvailabilityZoneIds",
    },
  },
  { additionalProperties: s.json() },
);
