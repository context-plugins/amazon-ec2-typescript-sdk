import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of Amazon Web Services Verified Access endpoint. Incoming application requests will be
 * sent to an IP address, load balancer or a network interface depending on the endpoint type
 * specified.
 */
export const EndpointTypeVerifiedAccessEndpoint = {
  LoadBalancer: "load-balancer",
  NetworkInterface: "network-interface",
  Rds: "rds",
  Cidr: "cidr",
} as const;
export type EndpointTypeVerifiedAccessEndpoint =
  | (typeof EndpointTypeVerifiedAccessEndpoint)[keyof typeof EndpointTypeVerifiedAccessEndpoint]
  | (string & {});

export const endpointTypeVerifiedAccessEndpointSchema: EnumSchema<EndpointTypeVerifiedAccessEndpoint> =
  s.enumOf<EndpointTypeVerifiedAccessEndpoint>(EndpointTypeVerifiedAccessEndpoint);
