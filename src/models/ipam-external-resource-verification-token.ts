import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApiSchema,
  type StateAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApi,
} from "./state-amazon-elastic-compute-cloud-ipam-external-resource-verification-token-api.js";
import {
  statusAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApiSchema,
  type StatusAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApi,
} from "./status-amazon-elastic-compute-cloud-ipam-external-resource-verification-token-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type IpamExternalResourceVerificationToken = {
  /** The ID of the token. */
  ipamExternalResourceVerificationTokenId?: string;
  /** Token ARN. */
  ipamExternalResourceVerificationTokenArn?: string;
  /** The ID of the IPAM that created the token. */
  ipamId?: string;
  /** ARN of the IPAM that created the token. */
  ipamArn?: string;
  /** Region of the IPAM that created the token. */
  ipamRegion?: string;
  /** Token value. */
  tokenValue?: string;
  /** Token name. */
  tokenName?: string;
  /** Token expiration. */
  notAfter?: Date;
  /** Token status. */
  status?: StatusAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApi;
  /** Token tags. */
  tags?: Tag[];
  /** Token state. */
  state?: StateAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamExternalResourceVerificationTokenSchema: Schema<IpamExternalResourceVerificationToken> =
  s.object<IpamExternalResourceVerificationToken>(
    {
      ipamExternalResourceVerificationTokenId: s.optional(s.string()),
      ipamExternalResourceVerificationTokenArn: s.optional(s.string()),
      ipamId: s.optional(s.string()),
      ipamArn: s.optional(s.string()),
      ipamRegion: s.optional(s.string()),
      tokenValue: s.optional(s.string()),
      tokenName: s.optional(s.string()),
      notAfter: s.optional(s.dateTime()),
      status: s.optional(
        s.lazy(() => statusAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApiSchema),
      ),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      state: s.optional(
        s.lazy(() => stateAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApiSchema),
      ),
      _keysMap: {
        ipamExternalResourceVerificationTokenId: "IpamExternalResourceVerificationTokenId",
        ipamExternalResourceVerificationTokenArn: "IpamExternalResourceVerificationTokenArn",
        ipamId: "IpamId",
        ipamArn: "IpamArn",
        ipamRegion: "IpamRegion",
        tokenValue: "TokenValue",
        tokenName: "TokenName",
        notAfter: "NotAfter",
        status: "Status",
        tags: "Tags",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
