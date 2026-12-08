import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The IP address type. */
export const AddressType = {
  ServiceManagedIp: "service-managed-ip",
  ServiceManagedByoip: "service-managed-byoip",
  AmazonOwnedEip: "amazon-owned-eip",
  AmazonOwnedContig: "amazon-owned-contig",
  Byoip: "byoip",
  Ec2PublicIp: "ec2-public-ip",
  AnycastIpListIp: "anycast-ip-list-ip",
} as const;
export type AddressType = (typeof AddressType)[keyof typeof AddressType] | (string & {});

export const addressTypeSchema: EnumSchema<AddressType> = s.enumOf<AddressType>(AddressType);
