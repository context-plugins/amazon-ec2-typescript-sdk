import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  architectureImportInstanceLaunchSpecificationSchema,
  type ArchitectureImportInstanceLaunchSpecification,
} from "./architecture-import-instance-launch-specification.js";
import {
  instanceInitiatedShutdownBehaviorSchema,
  type InstanceInitiatedShutdownBehavior,
} from "./instance-initiated-shutdown-behavior.js";
import {
  instanceTypeImportInstanceLaunchSpecificationSchema,
  type InstanceTypeImportInstanceLaunchSpecification,
} from "./instance-type-import-instance-launch-specification.js";
import { placementSchema, type Placement } from "./placement.js";
import { userDataSchema, type UserData } from "./user-data.js";

export type ImportInstanceLaunchSpecification = {
  /** The architecture of the instance. */
  architecture?: ArchitectureImportInstanceLaunchSpecification;
  /** The security group names. */
  groupNames?: string[];
  /** The security group IDs. */
  groupIds?: string[];
  /** Reserved. */
  additionalInfo?: string;
  userData?: UserData;
  /**
   * The instance type. For more information about the instance types that you can import, see
   * Instance Types in the VM Import/Export User Guide.
   */
  instanceType?: InstanceTypeImportInstanceLaunchSpecification;
  placement?: Placement;
  /** Indicates whether monitoring is enabled. */
  monitoring?: boolean;
  /** [EC2-VPC] The ID of the subnet in which to launch the instance. */
  subnetId?: string;
  /**
   * Indicates whether an instance stops or terminates when you initiate shutdown from the instance
   * (using the operating system command for system shutdown).
   */
  instanceInitiatedShutdownBehavior?: InstanceInitiatedShutdownBehavior;
  /** [EC2-VPC] An available IP address from the IP address range of the subnet. */
  privateIpAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importInstanceLaunchSpecificationSchema: Schema<ImportInstanceLaunchSpecification> =
  s.object<ImportInstanceLaunchSpecification>(
    {
      architecture: s.optional(s.lazy(() => architectureImportInstanceLaunchSpecificationSchema)),
      groupNames: s.optional(s.array(s.string())),
      groupIds: s.optional(s.array(s.string())),
      additionalInfo: s.optional(s.string()),
      userData: s.optional(s.lazy(() => userDataSchema)),
      instanceType: s.optional(s.lazy(() => instanceTypeImportInstanceLaunchSpecificationSchema)),
      placement: s.optional(s.lazy(() => placementSchema)),
      monitoring: s.optional(s.boolean()),
      subnetId: s.optional(s.string()),
      instanceInitiatedShutdownBehavior: s.optional(s.lazy(() => instanceInitiatedShutdownBehaviorSchema)),
      privateIpAddress: s.optional(s.string()),
      _keysMap: {
        architecture: "Architecture",
        groupNames: "GroupNames",
        groupIds: "GroupIds",
        additionalInfo: "AdditionalInfo",
        userData: "UserData",
        instanceType: "InstanceType",
        placement: "Placement",
        monitoring: "Monitoring",
        subnetId: "SubnetId",
        instanceInitiatedShutdownBehavior: "InstanceInitiatedShutdownBehavior",
        privateIpAddress: "PrivateIpAddress",
      },
    },
    { additionalProperties: s.json() },
  );
