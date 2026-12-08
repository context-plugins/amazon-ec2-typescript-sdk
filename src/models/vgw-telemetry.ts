import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVgwTelemetrySchema, type StatusVgwTelemetry } from "./status-vgw-telemetry.js";

export type VgwTelemetry = {
  /** The number of accepted routes. */
  acceptedRouteCount?: number;
  /**
   * The date and time of the last change in status. This field is updated when changes in IKE
   * (Phase 1), IPSec (Phase 2), or BGP status are detected.
   */
  lastStatusChange?: Date;
  /** The Internet-routable IP address of the virtual private gateway's outside interface. */
  outsideIpAddress?: string;
  /** The status of the VPN tunnel. */
  status?: StatusVgwTelemetry;
  /** If an error occurs, a description of the error. */
  statusMessage?: string;
  /** The Amazon Resource Name (ARN) of the VPN tunnel endpoint certificate. */
  certificateArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vgwTelemetrySchema: Schema<VgwTelemetry> = s.object<VgwTelemetry>(
  {
    acceptedRouteCount: s.optional(s.int()),
    lastStatusChange: s.optional(s.dateTime()),
    outsideIpAddress: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusVgwTelemetrySchema)),
    statusMessage: s.optional(s.string()),
    certificateArn: s.optional(s.string()),
    _keysMap: {
      acceptedRouteCount: "AcceptedRouteCount",
      lastStatusChange: "LastStatusChange",
      outsideIpAddress: "OutsideIpAddress",
      status: "Status",
      statusMessage: "StatusMessage",
      certificateArn: "CertificateArn",
    },
  },
  { additionalProperties: s.json() },
);
