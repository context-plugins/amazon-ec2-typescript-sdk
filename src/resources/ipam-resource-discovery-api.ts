import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAssociateIpamResourceDiscoveryRequestSchema,
  type ActionAssociateIpamResourceDiscoveryRequest,
} from "../models/action-associate-ipam-resource-discovery-request.js";
import {
  actionCreateIpamResourceDiscoveryRequestSchema,
  type ActionCreateIpamResourceDiscoveryRequest,
} from "../models/action-create-ipam-resource-discovery-request.js";
import {
  actionDeleteIpamResourceDiscoveryRequestSchema,
  type ActionDeleteIpamResourceDiscoveryRequest,
} from "../models/action-delete-ipam-resource-discovery-request.js";
import {
  actionDescribeIpamResourceDiscoveriesRequestSchema,
  type ActionDescribeIpamResourceDiscoveriesRequest,
} from "../models/action-describe-ipam-resource-discoveries-request.js";
import {
  actionDisassociateIpamResourceDiscoveryRequestSchema,
  type ActionDisassociateIpamResourceDiscoveryRequest,
} from "../models/action-disassociate-ipam-resource-discovery-request.js";
import {
  actionModifyIpamResourceDiscoveryRequestSchema,
  type ActionModifyIpamResourceDiscoveryRequest,
} from "../models/action-modify-ipam-resource-discovery-request.js";
import type { Servers } from "../servers.js";

export class IpamResourceDiscoveryApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Ipam Resource Discovery
   *
   * @remarks
   * Associates an IPAM resource discovery with an Amazon VPC IPAM. A resource discovery is an IPAM
   * component that enables IPAM to manage and monitor resources that belong to the owning account.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateIpamResourceDiscovery(
    request: IpamResourceDiscoveryApi.AssociateIpamResourceDiscoveryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssociateIpamResourceDiscovery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionAssociateIpamResourceDiscoveryRequestSchema },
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
   * Create Ipam Resource Discovery
   *
   * @remarks
   * Creates an IPAM resource discovery. A resource discovery is an IPAM component that enables IPAM
   * to manage and monitor resources that belong to the owning account.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createIpamResourceDiscovery(
    request: IpamResourceDiscoveryApi.CreateIpamResourceDiscoveryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateIpamResourceDiscovery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateIpamResourceDiscoveryRequestSchema },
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
   * Delete Ipam Resource Discovery
   *
   * @remarks
   * Deletes an IPAM resource discovery. A resource discovery is an IPAM component that enables IPAM
   * to manage and monitor resources that belong to the owning account.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteIpamResourceDiscovery(
    request: IpamResourceDiscoveryApi.DeleteIpamResourceDiscoveryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteIpamResourceDiscovery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteIpamResourceDiscoveryRequestSchema },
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
   * Describe Ipam Resource Discoveries
   *
   * @remarks
   * Describes IPAM resource discoveries. A resource discovery is an IPAM component that enables
   * IPAM to manage and monitor resources that belong to the owning account.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeIpamResourceDiscoveries(
    request: IpamResourceDiscoveryApi.DescribeIpamResourceDiscoveriesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeIpamResourceDiscoveries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeIpamResourceDiscoveriesRequestSchema,
            },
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
   * Disassociate Ipam Resource Discovery
   *
   * @remarks
   * Disassociates a resource discovery from an Amazon VPC IPAM. A resource discovery is an IPAM
   * component that enables IPAM to manage and monitor resources that belong to the owning account.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateIpamResourceDiscovery(
    request: IpamResourceDiscoveryApi.DisassociateIpamResourceDiscoveryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisassociateIpamResourceDiscovery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDisassociateIpamResourceDiscoveryRequestSchema,
            },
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
   * Modify Ipam Resource Discovery
   *
   * @remarks
   * Modifies a resource discovery. A resource discovery is an IPAM component that enables IPAM to
   * manage and monitor resources that belong to the owning account.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyIpamResourceDiscovery(
    request: IpamResourceDiscoveryApi.ModifyIpamResourceDiscoveryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyIpamResourceDiscovery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyIpamResourceDiscoveryRequestSchema },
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

export namespace IpamResourceDiscoveryApi {
  export type AssociateIpamResourceDiscoveryRequestParams = {
    body2: ActionAssociateIpamResourceDiscoveryRequest;
  };

  export type CreateIpamResourceDiscoveryRequestParams = {
    body2: ActionCreateIpamResourceDiscoveryRequest;
  };

  export type DeleteIpamResourceDiscoveryRequestParams = {
    body2: ActionDeleteIpamResourceDiscoveryRequest;
  };

  export type DescribeIpamResourceDiscoveriesRequestParams = {
    body2: ActionDescribeIpamResourceDiscoveriesRequest;
  };

  export type DisassociateIpamResourceDiscoveryRequestParams = {
    body2: ActionDisassociateIpamResourceDiscoveryRequest;
  };

  export type ModifyIpamResourceDiscoveryRequestParams = {
    body2: ActionModifyIpamResourceDiscoveryRequest;
  };
}
