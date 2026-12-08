import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAcceptVpcPeeringConnectionRequestSchema,
  type ActionAcceptVpcPeeringConnectionRequest,
} from "../models/action-accept-vpc-peering-connection-request.js";
import {
  actionCreateVpcPeeringConnectionRequestSchema,
  type ActionCreateVpcPeeringConnectionRequest,
} from "../models/action-create-vpc-peering-connection-request.js";
import {
  actionDeleteVpcPeeringConnectionRequestSchema,
  type ActionDeleteVpcPeeringConnectionRequest,
} from "../models/action-delete-vpc-peering-connection-request.js";
import {
  actionDescribeVpcPeeringConnectionsRequestSchema,
  type ActionDescribeVpcPeeringConnectionsRequest,
} from "../models/action-describe-vpc-peering-connections-request.js";
import {
  actionRejectVpcPeeringConnectionRequestSchema,
  type ActionRejectVpcPeeringConnectionRequest,
} from "../models/action-reject-vpc-peering-connection-request.js";
import type { Servers } from "../servers.js";

export class VpcPeeringConnectionApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Vpc Peering Connection
   *
   * @remarks
   * Accept a VPC peering connection request. To accept a request, the VPC peering connection must
   * be in the pending-acceptance state, and you must be the owner of the peer VPC. Use
   * DescribeVpcPeeringConnections to view your outstanding VPC peering connection requests. For an
   * inter-Region VPC peering connection request, you must accept the VPC peering connection in the
   * Region of the accepter VPC.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  acceptVpcPeeringConnection(
    request: VpcPeeringConnectionApi.AcceptVpcPeeringConnectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AcceptVpcPeeringConnection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionAcceptVpcPeeringConnectionRequestSchema },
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
   * Create Vpc Peering Connection
   *
   * @remarks
   * Requests a VPC peering connection between two VPCs: a requester VPC that you own and an
   * accepter VPC with which to create the connection. The accepter VPC can belong to another Amazon
   * Web Services account and can be in a different Region to the requester VPC. The requester VPC
   * and accepter VPC cannot have overlapping CIDR blocks. Limitations and rules apply to a VPC
   * peering connection. For more information, see the VPC peering limitations in the VPC Peering
   * Guide. The owner of the accepter VPC must accept the peering request to activate the peering
   * connection. The VPC peering connection request expires after 7 days, after which it cannot be
   * accepted or rejected. If you create a VPC peering connection request between VPCs with
   * overlapping CIDR blocks, the VPC peering connection has a status of failed.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVpcPeeringConnection(
    request: VpcPeeringConnectionApi.CreateVpcPeeringConnectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateVpcPeeringConnection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateVpcPeeringConnectionRequestSchema },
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
   * Delete Vpc Peering Connection
   *
   * @remarks
   * Deletes a VPC peering connection. Either the owner of the requester VPC or the owner of the
   * accepter VPC can delete the VPC peering connection if it's in the active state. The owner of
   * the requester VPC can delete a VPC peering connection in the pending-acceptance state. You
   * cannot delete a VPC peering connection that's in the failed or rejected state.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVpcPeeringConnection(
    request: VpcPeeringConnectionApi.DeleteVpcPeeringConnectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteVpcPeeringConnection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteVpcPeeringConnectionRequestSchema },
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
   * Describe Vpc Peering Connections
   *
   * @remarks
   * Describes your VPC peering connections. The default is to describe all your VPC peering
   * connections. Alternatively, you can specify specific VPC peering connection IDs or filter the
   * results to include only the VPC peering connections that match specific criteria.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVpcPeeringConnections(
    request: VpcPeeringConnectionApi.DescribeVpcPeeringConnectionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVpcPeeringConnections"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeVpcPeeringConnectionsRequestSchema },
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
   * Reject Vpc Peering Connection
   *
   * @remarks
   * Rejects a VPC peering connection request. The VPC peering connection must be in the
   * pending-acceptance state. Use the DescribeVpcPeeringConnections request to view your
   * outstanding VPC peering connection requests. To delete an active VPC peering connection, or to
   * delete a VPC peering connection request that you initiated, use DeleteVpcPeeringConnection.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rejectVpcPeeringConnection(
    request: VpcPeeringConnectionApi.RejectVpcPeeringConnectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RejectVpcPeeringConnection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionRejectVpcPeeringConnectionRequestSchema },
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

export namespace VpcPeeringConnectionApi {
  export type AcceptVpcPeeringConnectionRequestParams = {
    body2: ActionAcceptVpcPeeringConnectionRequest;
  };

  export type CreateVpcPeeringConnectionRequestParams = {
    body2: ActionCreateVpcPeeringConnectionRequest;
  };

  export type DeleteVpcPeeringConnectionRequestParams = {
    body2: ActionDeleteVpcPeeringConnectionRequest;
  };

  export type DescribeVpcPeeringConnectionsRequestParams = {
    body2: ActionDescribeVpcPeeringConnectionsRequest;
  };

  export type RejectVpcPeeringConnectionRequestParams = {
    body2: ActionRejectVpcPeeringConnectionRequest;
  };
}
