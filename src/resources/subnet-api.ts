import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateSubnetRequestSchema,
  type ActionCreateSubnetRequest,
} from "../models/action-create-subnet-request.js";
import {
  actionDeleteSubnetRequestSchema,
  type ActionDeleteSubnetRequest,
} from "../models/action-delete-subnet-request.js";
import {
  actionDescribeSubnetsRequestSchema,
  type ActionDescribeSubnetsRequest,
} from "../models/action-describe-subnets-request.js";
import type { Servers } from "../servers.js";

export class SubnetApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Subnet
   *
   * @remarks
   * Creates a subnet in the specified VPC. For an IPv4 only subnet, specify an IPv4 CIDR block. If
   * the VPC has an IPv6 CIDR block, you can create an IPv6 only subnet or a dual stack subnet
   * instead. For an IPv6 only subnet, specify an IPv6 CIDR block. For a dual stack subnet, specify
   * both an IPv4 CIDR block and an IPv6 CIDR block. A subnet CIDR block must not overlap the CIDR
   * block of an existing subnet in the VPC. After you create a subnet, you can't change its CIDR
   * block. The allowed size for an IPv4 subnet is between a /28 netmask (16 IP addresses) and a /16
   * netmask (65,536 IP addresses). Amazon Web Services reserves both the first four and the last
   * IPv4 address in each subnet's CIDR block. They're not available for your use. If you've
   * associated an IPv6 CIDR block with your VPC, you can associate an IPv6 CIDR block with a subnet
   * when you create it. If you add more than one subnet to a VPC, they're set up in a star topology
   * with a logical router in the middle. When you stop an instance in a subnet, it retains its
   * private IPv4 address. It's therefore possible to have a subnet with no running instances
   * (they're all stopped), but no remaining IP addresses available. For more information
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSubnet(
    request: SubnetApi.CreateSubnetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateSubnet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateSubnetRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Delete Subnet
   *
   * @remarks
   * Deletes the specified subnet. You must terminate all running instances in the subnet before you
   * can delete the subnet.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSubnet(
    request: SubnetApi.DeleteSubnetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteSubnet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteSubnetRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Subnets
   *
   * @remarks
   * Describes your subnets. The default is to describe all your subnets. Alternatively, you can
   * specify specific subnet IDs or filter the results to include only the subnets that match
   * specific criteria. For more information, see Subnets in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSubnets(
    request: SubnetApi.DescribeSubnetsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeSubnets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeSubnetsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace SubnetApi {
  export type CreateSubnetRequestParams = {
    body2: ActionCreateSubnetRequest;
  };

  export type DeleteSubnetRequestParams = {
    body2: ActionDeleteSubnetRequest;
  };

  export type DescribeSubnetsRequestParams = {
    body2: ActionDescribeSubnetsRequest;
  };
}
