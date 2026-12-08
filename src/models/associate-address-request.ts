import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateAddressRequest = {
  /** The allocation ID. This is required. */
  allocationId?: string;
  /**
   * The ID of the instance. The instance must have exactly one attached network interface. You can
   * specify either the instance ID or the network interface ID, but not both.
   */
  instanceId?: string;
  /** Deprecated. */
  publicIp?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The ID of the network interface. If the instance has more than one network interface, you must
   * specify a network interface ID. You can specify either the instance ID or the network interface
   * ID, but not both.
   */
  networkInterfaceId?: string;
  /**
   * The primary or secondary private IP address to associate with the Elastic IP address. If no
   * private IP address is specified, the Elastic IP address is associated with the primary private
   * IP address.
   */
  privateIpAddress?: string;
  /**
   * Reassociation is automatic, but you can specify false to ensure the operation fails if the
   * Elastic IP address is already associated with another resource.
   */
  allowReassociation?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateAddressRequestSchema: Schema<AssociateAddressRequest> =
  s.object<AssociateAddressRequest>(
    {
      allocationId: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      publicIp: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      networkInterfaceId: s.optional(s.string()),
      privateIpAddress: s.optional(s.string()),
      allowReassociation: s.optional(s.boolean()),
      _keysMap: {
        allocationId: "AllocationId",
        instanceId: "InstanceId",
        publicIp: "PublicIp",
        dryRun: "DryRun",
        networkInterfaceId: "NetworkInterfaceId",
        privateIpAddress: "PrivateIpAddress",
        allowReassociation: "AllowReassociation",
      },
    },
    { additionalProperties: s.json() },
  );
