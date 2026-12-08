import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudIpamPolicyApiSchema,
  type StateAmazonElasticComputeCloudIpamPolicyApi,
} from "./state-amazon-elastic-compute-cloud-ipam-policy-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type IpamPolicy = {
  /** The account ID that owns the IPAM policy. */
  ownerId?: string;
  /** The ID of the IPAM policy. */
  ipamPolicyId?: string;
  /** The Amazon Resource Name (ARN) of the IPAM policy. */
  ipamPolicyArn?: string;
  /** The Region of the IPAM policy. */
  ipamPolicyRegion?: string;
  /** The state of the IPAM policy. */
  state?: StateAmazonElasticComputeCloudIpamPolicyApi;
  /** A message about the state of the IPAM policy. */
  stateMessage?: string;
  /** The tags assigned to the IPAM policy. */
  tags?: Tag[];
  /** The ID of the IPAM this policy belongs to. */
  ipamId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamPolicySchema: Schema<IpamPolicy> = s.object<IpamPolicy>(
  {
    ownerId: s.optional(s.string()),
    ipamPolicyId: s.optional(s.string()),
    ipamPolicyArn: s.optional(s.string()),
    ipamPolicyRegion: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudIpamPolicyApiSchema)),
    stateMessage: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    ipamId: s.optional(s.string()),
    _keysMap: {
      ownerId: "OwnerId",
      ipamPolicyId: "IpamPolicyId",
      ipamPolicyArn: "IpamPolicyArn",
      ipamPolicyRegion: "IpamPolicyRegion",
      state: "State",
      stateMessage: "StateMessage",
      tags: "Tags",
      ipamId: "IpamId",
    },
  },
  { additionalProperties: s.json() },
);
