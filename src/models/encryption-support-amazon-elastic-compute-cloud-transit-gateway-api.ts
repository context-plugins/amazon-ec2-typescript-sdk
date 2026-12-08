import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionStateSchema, type EncryptionState } from "./encryption-state.js";

export type EncryptionSupportAmazonElasticComputeCloudTransitGatewayApi = {
  /** The current encryption state of the resource. */
  encryptionState?: EncryptionState;
  /** A message describing the encryption state. */
  stateMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptionSupportAmazonElasticComputeCloudTransitGatewayApiSchema: Schema<EncryptionSupportAmazonElasticComputeCloudTransitGatewayApi> =
  s.object<EncryptionSupportAmazonElasticComputeCloudTransitGatewayApi>(
    {
      encryptionState: s.optional(s.lazy(() => encryptionStateSchema)),
      stateMessage: s.optional(s.string()),
      _keysMap: {
        encryptionState: "EncryptionState",
        stateMessage: "StateMessage",
      },
    },
    { additionalProperties: s.json() },
  );
