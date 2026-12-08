import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateDisassociateSecurityGroupVpcResultSchema,
  type StateDisassociateSecurityGroupVpcResult,
} from "./state-disassociate-security-group-vpc-result.js";

export type DisassociateSecurityGroupVpcResult = {
  /** The state of the disassociation. */
  state?: StateDisassociateSecurityGroupVpcResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateSecurityGroupVpcResultSchema: Schema<DisassociateSecurityGroupVpcResult> =
  s.object<DisassociateSecurityGroupVpcResult>(
    {
      state: s.optional(s.lazy(() => stateDisassociateSecurityGroupVpcResultSchema)),
      _keysMap: {
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
