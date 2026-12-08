import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { requestIpamResourceTagSchema, type RequestIpamResourceTag } from "./request-ipam-resource-tag.js";

export type ActionModifyIpamPoolRequest = {
  /** @default "ModifyIpamPool" */
  action?: "ModifyIpamPool";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM pool you want to modify. */
  ipamPoolId: string;
  /** The description of the IPAM pool you want to modify. */
  description?: string;
  /**
   * If true, IPAM will continuously look for resources within the CIDR range of this pool and
   * automatically import them as allocations into your IPAM. The CIDRs that will be allocated for
   * these resources must not already be allocated to other resources in order for the import to
   * succeed. IPAM will import a CIDR regardless of its compliance with the pool's allocation rules,
   * so a resource might be imported and subsequently marked as noncompliant. If IPAM discovers
   * multiple CIDRs that overlap, IPAM will import the largest CIDR only. If IPAM discovers multiple
   * CIDRs with matching CIDRs, IPAM will rand
   */
  autoImport?: boolean;
  /**
   * The minimum netmask length required for CIDR allocations in this IPAM pool to be compliant.
   * Possible netmask lengths for IPv4 addresses are 0 - 32. Possible netmask lengths for IPv6
   * addresses are 0 - 128. The minimum netmask length must be less than the maximum netmask length.
   */
  allocationMinNetmaskLength?: number;
  /**
   * The maximum netmask length possible for CIDR allocations in this IPAM pool to be compliant.
   * Possible netmask lengths for IPv4 addresses are 0 - 32. Possible netmask lengths for IPv6
   * addresses are 0 - 128.The maximum netmask length must be greater than the minimum netmask
   * length.
   */
  allocationMaxNetmaskLength?: number;
  /**
   * The default netmask length for allocations added to this pool. If, for example, the CIDR
   * assigned to this pool is 10.0.0.0/8 and you enter 16 here, new allocations will default to
   * 10.0.0.0/16.
   */
  allocationDefaultNetmaskLength?: number;
  /** Clear the default netmask length allocation rule for this pool. */
  clearAllocationDefaultNetmaskLength?: boolean;
  /**
   * Add tag allocation rules to a pool. For more information about allocation rules, see Create a
   * top-level pool in the Amazon VPC IPAM User Guide.
   */
  addAllocationResourceTags?: RequestIpamResourceTag[];
  /** Remove tag allocation rules from a pool. */
  removeAllocationResourceTags?: RequestIpamResourceTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyIpamPoolRequestSchema: Schema<ActionModifyIpamPoolRequest> =
  s.object<ActionModifyIpamPoolRequest>(
    {
      action: s.defaulted(s.literal("ModifyIpamPool"), "ModifyIpamPool"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamPoolId: s.string(),
      description: s.optional(s.string()),
      autoImport: s.optional(s.boolean()),
      allocationMinNetmaskLength: s.optional(s.int()),
      allocationMaxNetmaskLength: s.optional(s.int()),
      allocationDefaultNetmaskLength: s.optional(s.int()),
      clearAllocationDefaultNetmaskLength: s.optional(s.boolean()),
      addAllocationResourceTags: s.optional(s.array(s.lazy(() => requestIpamResourceTagSchema))),
      removeAllocationResourceTags: s.optional(s.array(s.lazy(() => requestIpamResourceTagSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamPoolId: "IpamPoolId",
        description: "Description",
        autoImport: "AutoImport",
        allocationMinNetmaskLength: "AllocationMinNetmaskLength",
        allocationMaxNetmaskLength: "AllocationMaxNetmaskLength",
        allocationDefaultNetmaskLength: "AllocationDefaultNetmaskLength",
        clearAllocationDefaultNetmaskLength: "ClearAllocationDefaultNetmaskLength",
        addAllocationResourceTags: "AddAllocationResourceTags",
        removeAllocationResourceTags: "RemoveAllocationResourceTags",
      },
    },
    { additionalProperties: s.json() },
  );
