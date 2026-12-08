import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { internetGatewaySchema, type InternetGateway } from "./internet-gateway.js";

export type CreateInternetGatewayResult = {
  internetGateway?: InternetGateway;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createInternetGatewayResultSchema: Schema<CreateInternetGatewayResult> =
  s.object<CreateInternetGatewayResult>(
    {
      internetGateway: s.optional(s.lazy(() => internetGatewaySchema)),
      _keysMap: {
        internetGateway: "InternetGateway",
      },
    },
    { additionalProperties: s.json() },
  );
