import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  optInStatusWithoutOptinnotrequiredSchema,
  type OptInStatusWithoutOptinnotrequired,
} from "./opt-in-status-without-optinnotrequired.js";

export type ModifyAvailabilityZoneGroupRequest = {
  /** The name of the Availability Zone group, Local Zone group, or Wavelength Zone group. */
  groupName: string;
  /**
   * Indicates whether to opt in to the zone group. The only valid value is opted-in. You must
   * contact Amazon Web Services Support to opt out of a Local Zone or Wavelength Zone group.
   */
  optInStatus: OptInStatusWithoutOptinnotrequired;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyAvailabilityZoneGroupRequestSchema: Schema<ModifyAvailabilityZoneGroupRequest> =
  s.object<ModifyAvailabilityZoneGroupRequest>(
    {
      groupName: s.string(),
      optInStatus: optInStatusWithoutOptinnotrequiredSchema,
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        groupName: "GroupName",
        optInStatus: "OptInStatus",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
