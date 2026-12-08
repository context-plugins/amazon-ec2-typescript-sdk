import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  vpcBlockPublicAccessExclusionSchema,
  type VpcBlockPublicAccessExclusion,
} from "./vpc-block-public-access-exclusion.js";

export type ModifyVpcBlockPublicAccessExclusionResult = {
  vpcBlockPublicAccessExclusion?: VpcBlockPublicAccessExclusion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVpcBlockPublicAccessExclusionResultSchema: Schema<ModifyVpcBlockPublicAccessExclusionResult> =
  s.object<ModifyVpcBlockPublicAccessExclusionResult>(
    {
      vpcBlockPublicAccessExclusion: s.optional(s.lazy(() => vpcBlockPublicAccessExclusionSchema)),
      _keysMap: {
        vpcBlockPublicAccessExclusion: "VpcBlockPublicAccessExclusion",
      },
    },
    { additionalProperties: s.json() },
  );
