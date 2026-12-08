import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  verifiedAccessInstanceCustomSubDomainSchema,
  type VerifiedAccessInstanceCustomSubDomain,
} from "./verified-access-instance-custom-sub-domain.js";
import {
  verifiedAccessTrustProviderCondensedSchema,
  type VerifiedAccessTrustProviderCondensed,
} from "./verified-access-trust-provider-condensed.js";

export type VerifiedAccessInstance = {
  /** The ID of the Amazon Web Services Verified Access instance. */
  verifiedAccessInstanceId?: string;
  /** A description for the Amazon Web Services Verified Access instance. */
  description?: string;
  /** The IDs of the Amazon Web Services Verified Access trust providers. */
  verifiedAccessTrustProviders?: VerifiedAccessTrustProviderCondensed[];
  /** The creation time. */
  creationTime?: string;
  /** The last updated time. */
  lastUpdatedTime?: string;
  /** The tags. */
  tags?: Tag[];
  /**
   * Indicates whether support for Federal Information Processing Standards (FIPS) is enabled on the
   * instance.
   */
  fipsEnabled?: boolean;
  cidrEndpointsCustomSubDomain?: VerifiedAccessInstanceCustomSubDomain;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessInstanceSchema: Schema<VerifiedAccessInstance> = s.object<VerifiedAccessInstance>(
  {
    verifiedAccessInstanceId: s.optional(s.string()),
    description: s.optional(s.string()),
    verifiedAccessTrustProviders: s.optional(
      s.array(s.lazy(() => verifiedAccessTrustProviderCondensedSchema)),
    ),
    creationTime: s.optional(s.string()),
    lastUpdatedTime: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    fipsEnabled: s.optional(s.boolean()),
    cidrEndpointsCustomSubDomain: s.optional(s.lazy(() => verifiedAccessInstanceCustomSubDomainSchema)),
    _keysMap: {
      verifiedAccessInstanceId: "VerifiedAccessInstanceId",
      description: "Description",
      verifiedAccessTrustProviders: "VerifiedAccessTrustProviders",
      creationTime: "CreationTime",
      lastUpdatedTime: "LastUpdatedTime",
      tags: "Tags",
      fipsEnabled: "FipsEnabled",
      cidrEndpointsCustomSubDomain: "CidrEndpointsCustomSubDomain",
    },
  },
  { additionalProperties: s.json() },
);
