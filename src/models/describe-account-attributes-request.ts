import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeNameSchema, type AttributeName } from "./attribute-name.js";

export type DescribeAccountAttributesRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The account attribute names. */
  attributeNames?: AttributeName[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAccountAttributesRequestSchema: Schema<DescribeAccountAttributesRequest> =
  s.object<DescribeAccountAttributesRequest>(
    {
      dryRun: s.optional(s.boolean()),
      attributeNames: s.optional(s.array(s.lazy(() => attributeNameSchema))),
      _keysMap: {
        dryRun: "DryRun",
        attributeNames: "AttributeNames",
      },
    },
    { additionalProperties: s.json() },
  );
