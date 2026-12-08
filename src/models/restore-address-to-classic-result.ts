import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusRestoreAddressToClassicResultSchema,
  type StatusRestoreAddressToClassicResult,
} from "./status-restore-address-to-classic-result.js";

export type RestoreAddressToClassicResult = {
  /** The Elastic IP address. */
  publicIp?: string;
  /** The move status for the IP address. */
  status?: StatusRestoreAddressToClassicResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restoreAddressToClassicResultSchema: Schema<RestoreAddressToClassicResult> =
  s.object<RestoreAddressToClassicResult>(
    {
      publicIp: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusRestoreAddressToClassicResultSchema)),
      _keysMap: {
        publicIp: "PublicIp",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
