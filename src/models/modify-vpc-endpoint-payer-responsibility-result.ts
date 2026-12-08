import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  payerResponsibilityEntrySchema,
  type PayerResponsibilityEntry,
} from "./payer-responsibility-entry.js";

export type ModifyVpcEndpointPayerResponsibilityResult = {
  /** The ID of the VPC endpoint. */
  vpcEndpointId?: string;
  /** The payer responsibility settings for the VPC endpoint. */
  payerResponsibilities?: PayerResponsibilityEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVpcEndpointPayerResponsibilityResultSchema: Schema<ModifyVpcEndpointPayerResponsibilityResult> =
  s.object<ModifyVpcEndpointPayerResponsibilityResult>(
    {
      vpcEndpointId: s.optional(s.string()),
      payerResponsibilities: s.optional(s.array(s.lazy(() => payerResponsibilityEntrySchema))),
      _keysMap: {
        vpcEndpointId: "VpcEndpointId",
        payerResponsibilities: "PayerResponsibilities",
      },
    },
    { additionalProperties: s.json() },
  );
