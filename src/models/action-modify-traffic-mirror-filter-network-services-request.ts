import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addNetworkServiceSchema, type AddNetworkService } from "./add-network-service.js";
import { removeNetworkServiceSchema, type RemoveNetworkService } from "./remove-network-service.js";

export type ActionModifyTrafficMirrorFilterNetworkServicesRequest = {
  /** @default "ModifyTrafficMirrorFilterNetworkServices" */
  action?: "ModifyTrafficMirrorFilterNetworkServices";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Traffic Mirror filter. */
  trafficMirrorFilterId: string;
  /** The network service, for example Amazon DNS, that you want to mirror. */
  addNetworkServices?: AddNetworkService[];
  /** The network service, for example Amazon DNS, that you no longer want to mirror. */
  removeNetworkServices?: RemoveNetworkService[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyTrafficMirrorFilterNetworkServicesRequestSchema: Schema<ActionModifyTrafficMirrorFilterNetworkServicesRequest> =
  s.object<ActionModifyTrafficMirrorFilterNetworkServicesRequest>(
    {
      action: s.defaulted(
        s.literal("ModifyTrafficMirrorFilterNetworkServices"),
        "ModifyTrafficMirrorFilterNetworkServices",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      trafficMirrorFilterId: s.string(),
      addNetworkServices: s.optional(s.array(s.lazy(() => addNetworkServiceSchema))),
      removeNetworkServices: s.optional(s.array(s.lazy(() => removeNetworkServiceSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        trafficMirrorFilterId: "TrafficMirrorFilterId",
        addNetworkServices: "AddNetworkServices",
        removeNetworkServices: "RemoveNetworkServices",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
