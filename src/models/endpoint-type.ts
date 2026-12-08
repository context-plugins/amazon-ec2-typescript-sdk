import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of Verified Access endpoint to create. */
export const EndpointType = {
  LoadBalancer: "load-balancer",
  NetworkInterface: "network-interface",
  Rds: "rds",
  Cidr: "cidr",
} as const;
export type EndpointType = (typeof EndpointType)[keyof typeof EndpointType] | (string & {});

export const endpointTypeSchema: EnumSchema<EndpointType> = s.enumOf<EndpointType>(EndpointType);
