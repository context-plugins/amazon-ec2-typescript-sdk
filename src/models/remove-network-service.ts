import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RemoveNetworkService = {
  AmazonDns: "amazon-dns",
} as const;
export type RemoveNetworkService =
  | (typeof RemoveNetworkService)[keyof typeof RemoveNetworkService]
  | (string & {});

export const removeNetworkServiceSchema: EnumSchema<RemoveNetworkService> =
  s.enumOf<RemoveNetworkService>(RemoveNetworkService);
