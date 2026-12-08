import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeBooleanValueSchema, type AttributeBooleanValue } from "./attribute-boolean-value.js";
import {
  privateDnsHostnameTypeOnLaunchSchema,
  type PrivateDnsHostnameTypeOnLaunch,
} from "./private-dns-hostname-type-on-launch.js";

export type ActionModifySubnetAttributeRequest = {
  /** @default "ModifySubnetAttribute" */
  action?: "ModifySubnetAttribute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  assignIpv6AddressOnCreation?: AttributeBooleanValue;
  mapPublicIpOnLaunch?: AttributeBooleanValue;
  /** The ID of the subnet. */
  subnetId: string;
  mapCustomerOwnedIpOnLaunch?: AttributeBooleanValue;
  /**
   * The customer-owned IPv4 address pool associated with the subnet. You must set this value when
   * you specify true for MapCustomerOwnedIpOnLaunch.
   */
  customerOwnedIpv4Pool?: string;
  enableDns64?: AttributeBooleanValue;
  /**
   * The type of hostname to assign to instances in the subnet at launch. For IPv4-only and
   * dual-stack (IPv4 and IPv6) subnets, an instance DNS name can be based on the instance IPv4
   * address (ip-name) or the instance ID (resource-name). For IPv6 only subnets, an instance DNS
   * name must be based on the instance ID (resource-name).
   */
  privateDnsHostnameTypeOnLaunch?: PrivateDnsHostnameTypeOnLaunch;
  enableResourceNameDnsARecordOnLaunch?: AttributeBooleanValue;
  enableResourceNameDnsAaaaRecordOnLaunch?: AttributeBooleanValue;
  /**
   * Indicates the device position for local network interfaces in this subnet. For example, 1
   * indicates local network interfaces in this subnet are the secondary network interface (eth1). A
   * local network interface cannot be the primary network interface (eth0).
   */
  enableLniAtDeviceIndex?: number;
  disableLniAtDeviceIndex?: AttributeBooleanValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifySubnetAttributeRequestSchema: Schema<ActionModifySubnetAttributeRequest> =
  s.object<ActionModifySubnetAttributeRequest>(
    {
      action: s.defaulted(s.literal("ModifySubnetAttribute"), "ModifySubnetAttribute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      assignIpv6AddressOnCreation: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      mapPublicIpOnLaunch: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      subnetId: s.string(),
      mapCustomerOwnedIpOnLaunch: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      customerOwnedIpv4Pool: s.optional(s.string()),
      enableDns64: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      privateDnsHostnameTypeOnLaunch: s.optional(s.lazy(() => privateDnsHostnameTypeOnLaunchSchema)),
      enableResourceNameDnsARecordOnLaunch: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      enableResourceNameDnsAaaaRecordOnLaunch: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      enableLniAtDeviceIndex: s.optional(s.int()),
      disableLniAtDeviceIndex: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        assignIpv6AddressOnCreation: "AssignIpv6AddressOnCreation",
        mapPublicIpOnLaunch: "MapPublicIpOnLaunch",
        subnetId: "SubnetId",
        mapCustomerOwnedIpOnLaunch: "MapCustomerOwnedIpOnLaunch",
        customerOwnedIpv4Pool: "CustomerOwnedIpv4Pool",
        enableDns64: "EnableDns64",
        privateDnsHostnameTypeOnLaunch: "PrivateDnsHostnameTypeOnLaunch",
        enableResourceNameDnsARecordOnLaunch: "EnableResourceNameDnsARecordOnLaunch",
        enableResourceNameDnsAaaaRecordOnLaunch: "EnableResourceNameDnsAAAARecordOnLaunch",
        enableLniAtDeviceIndex: "EnableLniAtDeviceIndex",
        disableLniAtDeviceIndex: "DisableLniAtDeviceIndex",
      },
    },
    { additionalProperties: s.json() },
  );
