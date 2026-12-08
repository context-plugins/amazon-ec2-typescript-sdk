import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allowedPrincipalSchema, type AllowedPrincipal } from "./allowed-principal.js";

export type DescribeVpcEndpointServicePermissionsResult = {
  /** Information about the allowed principals. */
  allowedPrincipals?: AllowedPrincipal[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpcEndpointServicePermissionsResultSchema: Schema<DescribeVpcEndpointServicePermissionsResult> =
  s.object<DescribeVpcEndpointServicePermissionsResult>(
    {
      allowedPrincipals: s.optional(s.array(s.lazy(() => allowedPrincipalSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        allowedPrincipals: "AllowedPrincipals",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
