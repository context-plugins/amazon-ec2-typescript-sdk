import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { storageLocationSchema, type StorageLocation } from "./storage-location.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateFpgaImageRequest = {
  /** @default "CreateFpgaImage" */
  action?: "CreateFpgaImage";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  inputStorageLocation: StorageLocation;
  logsStorageLocation?: StorageLocation;
  /** A description for the AFI. */
  description?: string;
  /** A name for the AFI. */
  name?: string;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring Idempotency.
   */
  clientToken?: string;
  /** The tags to apply to the FPGA image during creation. */
  tagSpecifications?: TagSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateFpgaImageRequestSchema: Schema<ActionCreateFpgaImageRequest> =
  s.object<ActionCreateFpgaImageRequest>(
    {
      action: s.defaulted(s.literal("CreateFpgaImage"), "CreateFpgaImage"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      inputStorageLocation: storageLocationSchema,
      logsStorageLocation: s.optional(s.lazy(() => storageLocationSchema)),
      description: s.optional(s.string()),
      name: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        inputStorageLocation: "InputStorageLocation",
        logsStorageLocation: "LogsStorageLocation",
        description: "Description",
        name: "Name",
        clientToken: "ClientToken",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
