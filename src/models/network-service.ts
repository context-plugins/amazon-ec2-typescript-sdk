import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const NetworkService = {
  AmazonDns: "amazon-dns",
} as const;
export type NetworkService = (typeof NetworkService)[keyof typeof NetworkService] | (string & {});

export const networkServiceSchema: EnumSchema<NetworkService> = s.enumOf<NetworkService>(NetworkService);
