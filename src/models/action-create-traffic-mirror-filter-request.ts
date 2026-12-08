import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateTrafficMirrorFilterRequest = {
  /** @default "CreateTrafficMirrorFilter" */
  action?: "CreateTrafficMirrorFilter";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The description of the Traffic Mirror filter. */
  description?: string;
  /** The tags to assign to a Traffic Mirror filter. */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see How to ensure idempotency.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateTrafficMirrorFilterRequestSchema: Schema<ActionCreateTrafficMirrorFilterRequest> =
  s.object<ActionCreateTrafficMirrorFilterRequest>(
    {
      action: s.defaulted(s.literal("CreateTrafficMirrorFilter"), "CreateTrafficMirrorFilter"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      description: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        description: "Description",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
