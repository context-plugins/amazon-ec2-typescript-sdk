import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateNetworkAclRequestSchema,
  type ActionCreateNetworkAclRequest,
} from "../models/action-create-network-acl-request.js";
import {
  actionDeleteNetworkAclRequestSchema,
  type ActionDeleteNetworkAclRequest,
} from "../models/action-delete-network-acl-request.js";
import {
  actionDescribeNetworkAclsRequestSchema,
  type ActionDescribeNetworkAclsRequest,
} from "../models/action-describe-network-acls-request.js";
import type { Servers } from "../servers.js";

export class NetworkAclApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Network Acl
   *
   * @remarks
   * Creates a network ACL in a VPC. Network ACLs provide an optional layer of security (in addition
   * to security groups) for the instances in your VPC. For more information, see Network ACLs in
   * the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createNetworkAcl(
    request: NetworkAclApi.CreateNetworkAclRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateNetworkAcl"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateNetworkAclRequestSchema }],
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
   * Delete Network Acl
   *
   * @remarks
   * Deletes the specified network ACL. You can't delete the ACL if it's associated with any
   * subnets. You can't delete the default network ACL.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteNetworkAcl(
    request: NetworkAclApi.DeleteNetworkAclRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteNetworkAcl"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteNetworkAclRequestSchema }],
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
   * Describe Network Acls
   *
   * @remarks
   * Describes your network ACLs. The default is to describe all your network ACLs. Alternatively,
   * you can specify specific network ACL IDs or filter the results to include only the network ACLs
   * that match specific criteria. For more information, see Network ACLs in the Amazon VPC User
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
  describeNetworkAcls(
    request: NetworkAclApi.DescribeNetworkAclsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeNetworkAcls"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeNetworkAclsRequestSchema }],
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

export namespace NetworkAclApi {
  export type CreateNetworkAclRequestParams = {
    body2: ActionCreateNetworkAclRequest;
  };

  export type DeleteNetworkAclRequestParams = {
    body2: ActionDeleteNetworkAclRequest;
  };

  export type DescribeNetworkAclsRequestParams = {
    body2: ActionDescribeNetworkAclsRequest;
  };
}
