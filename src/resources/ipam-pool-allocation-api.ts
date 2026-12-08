import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDescribeIpamPoolAllocationsRequestSchema,
  type ActionDescribeIpamPoolAllocationsRequest,
} from "../models/action-describe-ipam-pool-allocations-request.js";
import {
  actionGetIpamPoolAllocationsRequestSchema,
  type ActionGetIpamPoolAllocationsRequest,
} from "../models/action-get-ipam-pool-allocations-request.js";
import {
  actionModifyIpamPoolAllocationRequestSchema,
  type ActionModifyIpamPoolAllocationRequest,
} from "../models/action-modify-ipam-pool-allocation-request.js";
import type { Servers } from "../servers.js";

export class IpamPoolAllocationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Ipam Pool Allocations
   *
   * @remarks
   * Describes IPAM pool allocations. You can describe all allocations owned by you across all
   * pools, or you can describe specific allocations by ID. If you specify IpamPoolAllocationIds,
   * the results include only the specified allocations. If you do not specify
   * IpamPoolAllocationIds, the results include all allocations owned by you. You can use Filters to
   * narrow the results. This action returns only allocations directly owned by you. To view all
   * allocations in a pool you own or that has been shared with you, including allocations owned by
   * other accounts, use GetIpamPoolAllocations.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeIpamPoolAllocations(
    request: IpamPoolAllocationApi.DescribeIpamPoolAllocationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeIpamPoolAllocations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeIpamPoolAllocationsRequestSchema },
          ],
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
   * Get Ipam Pool Allocations
   *
   * @remarks
   * Get a list of all the CIDR allocations in an IPAM pool. The Region you use should be the IPAM
   * pool locale. The locale is the Amazon Web Services Region where this IPAM pool is available for
   * allocations. If you use this action after AllocateIpamPoolCidr or ReleaseIpamPoolAllocation,
   * note that all EC2 API actions follow an eventual consistency model.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIpamPoolAllocations(
    request: IpamPoolAllocationApi.GetIpamPoolAllocationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetIpamPoolAllocations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetIpamPoolAllocationsRequestSchema }],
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
   * Modify Ipam Pool Allocation
   *
   * @remarks
   * Modifies the description of an IPAM pool allocation. For more information, see Modify an IPAM
   * pool allocation in the Amazon VPC IPAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyIpamPoolAllocation(
    request: IpamPoolAllocationApi.ModifyIpamPoolAllocationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyIpamPoolAllocation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyIpamPoolAllocationRequestSchema },
          ],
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

export namespace IpamPoolAllocationApi {
  export type DescribeIpamPoolAllocationsRequestParams = {
    body2: ActionDescribeIpamPoolAllocationsRequest;
  };

  export type GetIpamPoolAllocationsRequestParams = {
    body2: ActionGetIpamPoolAllocationsRequest;
  };

  export type ModifyIpamPoolAllocationRequestParams = {
    body2: ActionModifyIpamPoolAllocationRequest;
  };
}
