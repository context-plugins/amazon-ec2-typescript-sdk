import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the resource. */
export const ResourceTypeIpamAddressHistoryRecord = {
  Eip: "eip",
  Vpc: "vpc",
  Subnet: "subnet",
  NetworkInterface: "network-interface",
  Instance: "instance",
} as const;
export type ResourceTypeIpamAddressHistoryRecord =
  | (typeof ResourceTypeIpamAddressHistoryRecord)[keyof typeof ResourceTypeIpamAddressHistoryRecord]
  | (string & {});

export const resourceTypeIpamAddressHistoryRecordSchema: EnumSchema<ResourceTypeIpamAddressHistoryRecord> =
  s.enumOf<ResourceTypeIpamAddressHistoryRecord>(ResourceTypeIpamAddressHistoryRecord);
