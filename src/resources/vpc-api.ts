import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateVpcRequestSchema,
  type ActionCreateVpcRequest,
} from "../models/action-create-vpc-request.js";
import {
  actionDeleteVpcRequestSchema,
  type ActionDeleteVpcRequest,
} from "../models/action-delete-vpc-request.js";
import {
  actionDescribeVpcsRequestSchema,
  type ActionDescribeVpcsRequest,
} from "../models/action-describe-vpcs-request.js";
import type { Servers } from "../servers.js";

export class VpcApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Vpc
   *
   * @remarks
   * Creates a VPC with the specified CIDR blocks. A VPC must have an associated IPv4 CIDR block.
   * You can choose an IPv4 CIDR block or an IPAM-allocated IPv4 CIDR block. You can optionally
   * associate an IPv6 CIDR block with a VPC. You can choose an IPv6 CIDR block, an Amazon-provided
   * IPv6 CIDR block, an IPAM-allocated IPv6 CIDR block, or an IPv6 CIDR block that you brought to
   * Amazon Web Services. For more information, see IP addressing for your VPCs and subnets in the
   * Amazon VPC User Guide. By default, each instance that you launch in the VPC has the default
   * DHCP options, which include only a default DNS server that we provide (AmazonProvidedDNS). For
   * more information, see DHCP option sets in the Amazon VPC User Guide. You can specify DNS
   * options and tenancy for a VPC when you create it. You can't change the tenancy of a VPC after
   * you create it. For more information, see VPC configuration options in the Amazon VPC User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVpc(
    request: VpcApi.CreateVpcRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateVpc"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateVpcRequestSchema }],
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
   * Delete Vpc
   *
   * @remarks
   * Deletes the specified VPC. You must detach or delete all gateways and resources that are
   * associated with the VPC before you can delete it. For example, you must terminate all instances
   * running in the VPC, delete all security groups associated with the VPC (except the default
   * one), delete all route tables associated with the VPC (except the default one), and so on. When
   * you delete the VPC, it deletes the default security group, network ACL, and route table for the
   * VPC. If you created a flow log for the VPC that you are deleting, note that flow logs for
   * deleted VPCs are eventually automatically removed.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVpc(
    request: VpcApi.DeleteVpcRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteVpc"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteVpcRequestSchema }],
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
   * Describe Vpcs
   *
   * @remarks
   * Describes your VPCs. The default is to describe all your VPCs. Alternatively, you can specify
   * specific VPC IDs or filter the results to include only the VPCs that match specific criteria.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVpcs(
    request: VpcApi.DescribeVpcsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVpcs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeVpcsRequestSchema }],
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

export namespace VpcApi {
  export type CreateVpcRequestParams = {
    body2: ActionCreateVpcRequest;
  };

  export type DeleteVpcRequestParams = {
    body2: ActionDeleteVpcRequest;
  };

  export type DescribeVpcsRequestParams = {
    body2: ActionDescribeVpcsRequest;
  };
}
