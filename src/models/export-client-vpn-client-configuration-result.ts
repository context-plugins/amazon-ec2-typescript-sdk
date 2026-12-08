import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExportClientVpnClientConfigurationResult = {
  /** The contents of the Client VPN endpoint configuration file. */
  clientConfiguration?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportClientVpnClientConfigurationResultSchema: Schema<ExportClientVpnClientConfigurationResult> =
  s.object<ExportClientVpnClientConfigurationResult>(
    {
      clientConfiguration: s.optional(s.string()),
      _keysMap: {
        clientConfiguration: "ClientConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
