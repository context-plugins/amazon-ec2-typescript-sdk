import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectionTrackingSpecificationResponse = {
  /**
   * Timeout (in seconds) for idle TCP connections in an established state. Min: 60 seconds. Max:
   * 432000 seconds (5 days). Default: 350 seconds for Nitro v6 instance types (excluding
   * P6e-GB200); 432000 seconds for all other instance types (including P6e-GB200). Recommended:
   * Less than 432000 seconds.
   */
  tcpEstablishedTimeout?: number;
  /**
   * Timeout (in seconds) for idle UDP flows classified as streams which have seen more than one
   * request-response transaction. Min: 60 seconds. Max: 180 seconds (3 minutes). Default: 180
   * seconds.
   */
  udpStreamTimeout?: number;
  /**
   * Timeout (in seconds) for idle UDP flows that have seen traffic only in a single direction or a
   * single request-response transaction. Min: 30 seconds. Max: 60 seconds. Default: 30 seconds.
   */
  udpTimeout?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionTrackingSpecificationResponseSchema: Schema<ConnectionTrackingSpecificationResponse> =
  s.object<ConnectionTrackingSpecificationResponse>(
    {
      tcpEstablishedTimeout: s.optional(s.int()),
      udpStreamTimeout: s.optional(s.int()),
      udpTimeout: s.optional(s.int()),
      _keysMap: {
        tcpEstablishedTimeout: "TcpEstablishedTimeout",
        udpStreamTimeout: "UdpStreamTimeout",
        udpTimeout: "UdpTimeout",
      },
    },
    { additionalProperties: s.json() },
  );
