import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceConnectEndpointDnsNames = {
  /** The DNS name of the EC2 Instance Connect Endpoint. */
  dnsName?: string;
  /**
   * The Federal Information Processing Standards (FIPS) compliant DNS name of the EC2 Instance
   * Connect Endpoint.
   */
  fipsDnsName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceConnectEndpointDnsNamesSchema: Schema<InstanceConnectEndpointDnsNames> =
  s.object<InstanceConnectEndpointDnsNames>(
    {
      dnsName: s.optional(s.string()),
      fipsDnsName: s.optional(s.string()),
      _keysMap: {
        dnsName: "DnsName",
        fipsDnsName: "FipsDnsName",
      },
    },
    { additionalProperties: s.json() },
  );
