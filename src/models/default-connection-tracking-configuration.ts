import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DefaultConnectionTrackingConfiguration = {
  /** Default timeout (in seconds) for idle TCP connections in an established state. */
  defaultTcpEstablishedTimeout?: number;
  /**
   * Default timeout (in seconds) for idle UDP flows that have seen traffic only in a single
   * direction or a single request-response transaction.
   */
  defaultUdpTimeout?: number;
  /**
   * Default timeout (in seconds) for idle UDP flows classified as streams which have seen more than
   * one request-response transaction.
   */
  defaultUdpStreamTimeout?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const defaultConnectionTrackingConfigurationSchema: Schema<DefaultConnectionTrackingConfiguration> =
  s.object<DefaultConnectionTrackingConfiguration>(
    {
      defaultTcpEstablishedTimeout: s.optional(s.int()),
      defaultUdpTimeout: s.optional(s.int()),
      defaultUdpStreamTimeout: s.optional(s.int()),
      _keysMap: {
        defaultTcpEstablishedTimeout: "DefaultTcpEstablishedTimeout",
        defaultUdpTimeout: "DefaultUdpTimeout",
        defaultUdpStreamTimeout: "DefaultUdpStreamTimeout",
      },
    },
    { additionalProperties: s.json() },
  );
