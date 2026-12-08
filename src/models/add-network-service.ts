import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AddNetworkService = {
  AmazonDns: "amazon-dns",
} as const;
export type AddNetworkService = (typeof AddNetworkService)[keyof typeof AddNetworkService] | (string & {});

export const addNetworkServiceSchema: EnumSchema<AddNetworkService> =
  s.enumOf<AddNetworkService>(AddNetworkService);
