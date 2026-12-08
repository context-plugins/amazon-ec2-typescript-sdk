import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateVpcEncryptionControlRequest = {
  /** @default "CreateVpcEncryptionControl" */
  action?: "CreateVpcEncryptionControl";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the VPC for which to create the encryption control configuration. */
  vpcId: string;
  /** The tags to apply to the VPC Encryption Control resource. */
  tagSpecifications?: TagSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateVpcEncryptionControlRequestSchema: Schema<ActionCreateVpcEncryptionControlRequest> =
  s.object<ActionCreateVpcEncryptionControlRequest>(
    {
      action: s.defaulted(s.literal("CreateVpcEncryptionControl"), "CreateVpcEncryptionControl"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      vpcId: s.string(),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        vpcId: "VpcId",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
