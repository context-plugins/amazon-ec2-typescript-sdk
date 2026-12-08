import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayPrefixListReferenceSchema,
  type TransitGatewayPrefixListReference,
} from "./transit-gateway-prefix-list-reference.js";

export type CreateTransitGatewayPrefixListReferenceResult = {
  transitGatewayPrefixListReference?: TransitGatewayPrefixListReference;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTransitGatewayPrefixListReferenceResultSchema: Schema<CreateTransitGatewayPrefixListReferenceResult> =
  s.object<CreateTransitGatewayPrefixListReferenceResult>(
    {
      transitGatewayPrefixListReference: s.optional(s.lazy(() => transitGatewayPrefixListReferenceSchema)),
      _keysMap: {
        transitGatewayPrefixListReference: "TransitGatewayPrefixListReference",
      },
    },
    { additionalProperties: s.json() },
  );
