import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApplicationStatusReason = {
  /**
   * The reason code for the application status check result. Possible values: ResponseCodeMatched –
   * The HTTP status code returned by the health check matched the configured StatusCodeMatcher.
   * ResponseCodeMismatch – The HTTP status code returned by the health check did not match the
   * configured StatusCodeMatcher. ConnectionTimeout – The connection to the target timed out.
   * ResponseTimeout – The health check timed out while waiting for a response from the target.
   * ConnectionRefused – The target refused the health check connection. ConnectionReset – The
   * target reset the health check connection before re
   */
  code?: string;
  /** The HTTP status code returned by the health check. */
  statusCode?: number;
  /** The protocol used for the health check. Possible values: HTTP and HTTPS. */
  protocol?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationStatusReasonSchema: Schema<ApplicationStatusReason> =
  s.object<ApplicationStatusReason>(
    {
      code: s.optional(s.string()),
      statusCode: s.optional(s.int()),
      protocol: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        statusCode: "StatusCode",
        protocol: "Protocol",
      },
    },
    { additionalProperties: s.json() },
  );
