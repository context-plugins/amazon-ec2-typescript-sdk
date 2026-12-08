import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  vpcPeeringConnectionStateReasonSchema,
  type VpcPeeringConnectionStateReason,
} from "./vpc-peering-connection-state-reason.js";
import {
  vpcPeeringConnectionVpcInfoSchema,
  type VpcPeeringConnectionVpcInfo,
} from "./vpc-peering-connection-vpc-info.js";

export type VpcPeeringConnection = {
  accepterVpcInfo?: VpcPeeringConnectionVpcInfo;
  /** The time that an unaccepted VPC peering connection will expire. */
  expirationTime?: Date;
  requesterVpcInfo?: VpcPeeringConnectionVpcInfo;
  status?: VpcPeeringConnectionStateReason;
  /** Any tags assigned to the resource. */
  tags?: Tag[];
  /** The ID of the VPC peering connection. */
  vpcPeeringConnectionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcPeeringConnectionSchema: Schema<VpcPeeringConnection> = s.object<VpcPeeringConnection>(
  {
    accepterVpcInfo: s.optional(s.lazy(() => vpcPeeringConnectionVpcInfoSchema)),
    expirationTime: s.optional(s.dateTime()),
    requesterVpcInfo: s.optional(s.lazy(() => vpcPeeringConnectionVpcInfoSchema)),
    status: s.optional(s.lazy(() => vpcPeeringConnectionStateReasonSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    vpcPeeringConnectionId: s.optional(s.string()),
    _keysMap: {
      accepterVpcInfo: "AccepterVpcInfo",
      expirationTime: "ExpirationTime",
      requesterVpcInfo: "RequesterVpcInfo",
      status: "Status",
      tags: "Tags",
      vpcPeeringConnectionId: "VpcPeeringConnectionId",
    },
  },
  { additionalProperties: s.json() },
);
