import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudTransitGatewayMeteringPolicyApiSchema,
  type StateAmazonElasticComputeCloudTransitGatewayMeteringPolicyApi,
} from "./state-amazon-elastic-compute-cloud-transit-gateway-metering-policy-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type TransitGatewayMeteringPolicy = {
  /** The ID of the transit gateway metering policy. */
  transitGatewayMeteringPolicyId?: string;
  /** The ID of the transit gateway associated with the metering policy. */
  transitGatewayId?: string;
  /** The IDs of the middlebox attachments associated with the metering policy. */
  middleboxAttachmentIds?: string[];
  /** The state of the transit gateway metering policy. */
  state?: StateAmazonElasticComputeCloudTransitGatewayMeteringPolicyApi;
  /** The date and time when the metering policy update becomes effective. */
  updateEffectiveAt?: Date;
  /** The tags assigned to the transit gateway metering policy. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayMeteringPolicySchema: Schema<TransitGatewayMeteringPolicy> =
  s.object<TransitGatewayMeteringPolicy>(
    {
      transitGatewayMeteringPolicyId: s.optional(s.string()),
      transitGatewayId: s.optional(s.string()),
      middleboxAttachmentIds: s.optional(s.array(s.string())),
      state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudTransitGatewayMeteringPolicyApiSchema)),
      updateEffectiveAt: s.optional(s.dateTime()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        transitGatewayMeteringPolicyId: "TransitGatewayMeteringPolicyId",
        transitGatewayId: "TransitGatewayId",
        middleboxAttachmentIds: "MiddleboxAttachmentIds",
        state: "State",
        updateEffectiveAt: "UpdateEffectiveAt",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
