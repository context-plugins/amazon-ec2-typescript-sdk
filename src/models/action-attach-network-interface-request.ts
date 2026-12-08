import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enaSrdSpecificationSchema, type EnaSrdSpecification } from "./ena-srd-specification.js";

export type ActionAttachNetworkInterfaceRequest = {
  /** @default "AttachNetworkInterface" */
  action?: "AttachNetworkInterface";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The index of the network card. Some instance types support multiple network cards. The primary
   * network interface must be assigned to network card index 0. The default is network card index
   * 0.
   */
  networkCardIndex?: number;
  enaSrdSpecification?: EnaSrdSpecification;
  /** The number of ENA queues to be created with the instance. */
  enaQueueCount?: number;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the network interface. */
  networkInterfaceId: string;
  /** The ID of the instance. */
  instanceId: string;
  /** The index of the device for the network interface attachment. */
  deviceIndex: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAttachNetworkInterfaceRequestSchema: Schema<ActionAttachNetworkInterfaceRequest> =
  s.object<ActionAttachNetworkInterfaceRequest>(
    {
      action: s.defaulted(s.literal("AttachNetworkInterface"), "AttachNetworkInterface"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      networkCardIndex: s.optional(s.int()),
      enaSrdSpecification: s.optional(s.lazy(() => enaSrdSpecificationSchema)),
      enaQueueCount: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      networkInterfaceId: s.string(),
      instanceId: s.string(),
      deviceIndex: s.int(),
      _keysMap: {
        action: "Action",
        version: "Version",
        networkCardIndex: "NetworkCardIndex",
        enaSrdSpecification: "EnaSrdSpecification",
        enaQueueCount: "EnaQueueCount",
        dryRun: "DryRun",
        networkInterfaceId: "NetworkInterfaceId",
        instanceId: "InstanceId",
        deviceIndex: "DeviceIndex",
      },
    },
    { additionalProperties: s.json() },
  );
