import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  vpcEncryptionNonCompliantResourceSchema,
  type VpcEncryptionNonCompliantResource,
} from "./vpc-encryption-non-compliant-resource.js";

export type GetVpcResourcesBlockingEncryptionEnforcementResult = {
  /** Information about resources that are blocking encryption enforcement. */
  nonCompliantResources?: VpcEncryptionNonCompliantResource[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getVpcResourcesBlockingEncryptionEnforcementResultSchema: Schema<GetVpcResourcesBlockingEncryptionEnforcementResult> =
  s.object<GetVpcResourcesBlockingEncryptionEnforcementResult>(
    {
      nonCompliantResources: s.optional(s.array(s.lazy(() => vpcEncryptionNonCompliantResourceSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        nonCompliantResources: "NonCompliantResources",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
