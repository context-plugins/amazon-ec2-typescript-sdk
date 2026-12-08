import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subnetSchema, type Subnet } from "./subnet.js";

export type CreateDefaultSubnetResult = {
  subnet?: Subnet;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDefaultSubnetResultSchema: Schema<CreateDefaultSubnetResult> =
  s.object<CreateDefaultSubnetResult>(
    {
      subnet: s.optional(s.lazy(() => subnetSchema)),
      _keysMap: {
        subnet: "Subnet",
      },
    },
    { additionalProperties: s.json() },
  );
