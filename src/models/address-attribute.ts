import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ptrUpdateStatusSchema, type PtrUpdateStatus } from "./ptr-update-status.js";

export type AddressAttribute = {
  /** The public IP address. */
  publicIp?: string;
  /** [EC2-VPC] The allocation ID. */
  allocationId?: string;
  /** The pointer (PTR) record for the IP address. */
  ptrRecord?: string;
  ptrRecordUpdate?: PtrUpdateStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addressAttributeSchema: Schema<AddressAttribute> = s.object<AddressAttribute>(
  {
    publicIp: s.optional(s.string()),
    allocationId: s.optional(s.string()),
    ptrRecord: s.optional(s.string()),
    ptrRecordUpdate: s.optional(s.lazy(() => ptrUpdateStatusSchema)),
    _keysMap: {
      publicIp: "PublicIp",
      allocationId: "AllocationId",
      ptrRecord: "PtrRecord",
      ptrRecordUpdate: "PtrRecordUpdate",
    },
  },
  { additionalProperties: s.json() },
);
