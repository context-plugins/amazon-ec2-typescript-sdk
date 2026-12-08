import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  interfaceTypeLaunchTemplateInstanceSecondaryInterfaceSpecificationSchema,
  type InterfaceTypeLaunchTemplateInstanceSecondaryInterfaceSpecification,
} from "./interface-type-launch-template-instance-secondary-interface-specification.js";
import {
  secondaryInterfacePrivateIpAddressSpecificationSchema,
  type SecondaryInterfacePrivateIpAddressSpecification,
} from "./secondary-interface-private-ip-address-specification.js";

export type LaunchTemplateInstanceSecondaryInterfaceSpecificationAmazonElasticComputeCloudOperationsApi = {
  /**
   * Indicates whether the secondary interface is deleted when the instance is terminated. The only
   * supported value for this field is true.
   */
  deleteOnTermination?: boolean;
  /** The device index for the secondary interface attachment. */
  deviceIndex?: number;
  /**
   * The private IPv4 addresses to assign to the secondary interface. If you specify
   * privateIpAddresses you cannot specify privateIpAddressCount
   */
  privateIpAddresses?: SecondaryInterfacePrivateIpAddressSpecification[];
  /**
   * The number of private IPv4 addresses to assign to the secondary interface. If you specify
   * privateIpAddressCount you cannot specify privateIpAddresses
   */
  privateIpAddressCount?: number;
  /** The ID of the secondary subnet. */
  secondarySubnetId?: string;
  /** The type of secondary interface. */
  interfaceType?: InterfaceTypeLaunchTemplateInstanceSecondaryInterfaceSpecification;
  /** The index of the network card. */
  networkCardIndex?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateInstanceSecondaryInterfaceSpecificationAmazonElasticComputeCloudOperationsApiSchema: Schema<LaunchTemplateInstanceSecondaryInterfaceSpecificationAmazonElasticComputeCloudOperationsApi> =
  s.object<LaunchTemplateInstanceSecondaryInterfaceSpecificationAmazonElasticComputeCloudOperationsApi>(
    {
      deleteOnTermination: s.optional(s.boolean()),
      deviceIndex: s.optional(s.int()),
      privateIpAddresses: s.optional(
        s.array(s.lazy(() => secondaryInterfacePrivateIpAddressSpecificationSchema)),
      ),
      privateIpAddressCount: s.optional(s.int()),
      secondarySubnetId: s.optional(s.string()),
      interfaceType: s.optional(
        s.lazy(() => interfaceTypeLaunchTemplateInstanceSecondaryInterfaceSpecificationSchema),
      ),
      networkCardIndex: s.optional(s.int()),
      _keysMap: {
        deleteOnTermination: "DeleteOnTermination",
        deviceIndex: "DeviceIndex",
        privateIpAddresses: "PrivateIpAddresses",
        privateIpAddressCount: "PrivateIpAddressCount",
        secondarySubnetId: "SecondarySubnetId",
        interfaceType: "InterfaceType",
        networkCardIndex: "NetworkCardIndex",
      },
    },
    { additionalProperties: s.json() },
  );
