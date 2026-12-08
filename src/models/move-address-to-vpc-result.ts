import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusMoveAddressToVpcResultSchema,
  type StatusMoveAddressToVpcResult,
} from "./status-move-address-to-vpc-result.js";

export type MoveAddressToVpcResult = {
  /** The allocation ID for the Elastic IP address. */
  allocationId?: string;
  /** The status of the move of the IP address. */
  status?: StatusMoveAddressToVpcResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const moveAddressToVpcResultSchema: Schema<MoveAddressToVpcResult> = s.object<MoveAddressToVpcResult>(
  {
    allocationId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusMoveAddressToVpcResultSchema)),
    _keysMap: {
      allocationId: "AllocationId",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
