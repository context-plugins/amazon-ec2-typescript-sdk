import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addedPrincipalSchema, type AddedPrincipal } from "./added-principal.js";

export type ModifyVpcEndpointServicePermissionsResult = {
  /** Information about the added principals. */
  addedPrincipals?: AddedPrincipal[];
  /** Returns true if the request succeeds; otherwise, it returns an error. */
  returnValue?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVpcEndpointServicePermissionsResultSchema: Schema<ModifyVpcEndpointServicePermissionsResult> =
  s.object<ModifyVpcEndpointServicePermissionsResult>(
    {
      addedPrincipals: s.optional(s.array(s.lazy(() => addedPrincipalSchema))),
      returnValue: s.optional(s.boolean()),
      _keysMap: {
        addedPrincipals: "AddedPrincipals",
        returnValue: "ReturnValue",
      },
    },
    { additionalProperties: s.json() },
  );
