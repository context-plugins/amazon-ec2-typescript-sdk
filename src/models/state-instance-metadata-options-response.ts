import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the metadata option changes. pending - The metadata options are being updated and
 * the instance is not ready to process metadata traffic with the new selection. applied - The
 * metadata options have been successfully applied on the instance.
 */
export const StateInstanceMetadataOptionsResponse = {
  Pending: "pending",
  Applied: "applied",
} as const;
export type StateInstanceMetadataOptionsResponse =
  | (typeof StateInstanceMetadataOptionsResponse)[keyof typeof StateInstanceMetadataOptionsResponse]
  | (string & {});

export const stateInstanceMetadataOptionsResponseSchema: EnumSchema<StateInstanceMetadataOptionsResponse> =
  s.enumOf<StateInstanceMetadataOptionsResponse>(StateInstanceMetadataOptionsResponse);
