import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subnetSchema, type Subnet } from "./subnet.js";

export type CreateSubnetResult = {
  subnet?: Subnet;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSubnetResultSchema: Schema<CreateSubnetResult> = s.object<CreateSubnetResult>(
  {
    subnet: s.optional(s.lazy(() => subnetSchema)),
    _keysMap: {
      subnet: "Subnet",
    },
  },
  { additionalProperties: s.json() },
);
