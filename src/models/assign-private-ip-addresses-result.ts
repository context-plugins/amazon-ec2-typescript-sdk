import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assignedPrivateIpAddressSchema,
  type AssignedPrivateIpAddress,
} from "./assigned-private-ip-address.js";
import { ipv4PrefixSpecificationSchema, type Ipv4PrefixSpecification } from "./ipv4-prefix-specification.js";

export type AssignPrivateIpAddressesResult = {
  /** The ID of the network interface. */
  networkInterfaceId?: string;
  /** The private IP addresses assigned to the network interface. */
  assignedPrivateIpAddresses?: AssignedPrivateIpAddress[];
  /** The IPv4 prefixes that are assigned to the network interface. */
  assignedIpv4Prefixes?: Ipv4PrefixSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assignPrivateIpAddressesResultSchema: Schema<AssignPrivateIpAddressesResult> =
  s.object<AssignPrivateIpAddressesResult>(
    {
      networkInterfaceId: s.optional(s.string()),
      assignedPrivateIpAddresses: s.optional(s.array(s.lazy(() => assignedPrivateIpAddressSchema))),
      assignedIpv4Prefixes: s.optional(s.array(s.lazy(() => ipv4PrefixSpecificationSchema))),
      _keysMap: {
        networkInterfaceId: "NetworkInterfaceId",
        assignedPrivateIpAddresses: "AssignedPrivateIpAddresses",
        assignedIpv4Prefixes: "AssignedIpv4Prefixes",
      },
    },
    { additionalProperties: s.json() },
  );
