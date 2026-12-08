import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAssociateSecurityGroupVpcResultSchema,
  type StateAssociateSecurityGroupVpcResult,
} from "./state-associate-security-group-vpc-result.js";

export type AssociateSecurityGroupVpcResult = {
  /** The state of the association. */
  state?: StateAssociateSecurityGroupVpcResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateSecurityGroupVpcResultSchema: Schema<AssociateSecurityGroupVpcResult> =
  s.object<AssociateSecurityGroupVpcResult>(
    {
      state: s.optional(s.lazy(() => stateAssociateSecurityGroupVpcResultSchema)),
      _keysMap: {
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
