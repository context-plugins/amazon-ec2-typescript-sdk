import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  verifiedAccessInstanceLoggingConfigurationSchema,
  type VerifiedAccessInstanceLoggingConfiguration,
} from "./verified-access-instance-logging-configuration.js";

export type ModifyVerifiedAccessInstanceLoggingConfigurationResult = {
  loggingConfiguration?: VerifiedAccessInstanceLoggingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVerifiedAccessInstanceLoggingConfigurationResultSchema: Schema<ModifyVerifiedAccessInstanceLoggingConfigurationResult> =
  s.object<ModifyVerifiedAccessInstanceLoggingConfigurationResult>(
    {
      loggingConfiguration: s.optional(s.lazy(() => verifiedAccessInstanceLoggingConfigurationSchema)),
      _keysMap: {
        loggingConfiguration: "LoggingConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
