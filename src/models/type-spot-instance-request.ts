import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Spot Instance request type. */
export const TypeSpotInstanceRequest = {
  OneTime: "one-time",
  Persistent: "persistent",
} as const;
export type TypeSpotInstanceRequest =
  | (typeof TypeSpotInstanceRequest)[keyof typeof TypeSpotInstanceRequest]
  | (string & {});

export const typeSpotInstanceRequestSchema: EnumSchema<TypeSpotInstanceRequest> =
  s.enumOf<TypeSpotInstanceRequest>(TypeSpotInstanceRequest);
