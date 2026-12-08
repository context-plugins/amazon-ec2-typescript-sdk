import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAcceptTransitGatewayVpcAttachmentRequestSchema,
  type ActionAcceptTransitGatewayVpcAttachmentRequest,
} from "../models/action-accept-transit-gateway-vpc-attachment-request.js";
import {
  actionCreateTransitGatewayVpcAttachmentRequestSchema,
  type ActionCreateTransitGatewayVpcAttachmentRequest,
} from "../models/action-create-transit-gateway-vpc-attachment-request.js";
import {
  actionDeleteTransitGatewayVpcAttachmentRequestSchema,
  type ActionDeleteTransitGatewayVpcAttachmentRequest,
} from "../models/action-delete-transit-gateway-vpc-attachment-request.js";
import {
  actionDescribeTransitGatewayVpcAttachmentsRequestSchema,
  type ActionDescribeTransitGatewayVpcAttachmentsRequest,
} from "../models/action-describe-transit-gateway-vpc-attachments-request.js";
import {
  actionModifyTransitGatewayVpcAttachmentRequestSchema,
  type ActionModifyTransitGatewayVpcAttachmentRequest,
} from "../models/action-modify-transit-gateway-vpc-attachment-request.js";
import {
  actionRejectTransitGatewayVpcAttachmentRequestSchema,
  type ActionRejectTransitGatewayVpcAttachmentRequest,
} from "../models/action-reject-transit-gateway-vpc-attachment-request.js";
import type { Servers } from "../servers.js";

export class TransitGatewayVpcAttachmentApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Transit Gateway Vpc Attachment
   *
   * @remarks
   * Accepts a request to attach a VPC to a transit gateway. The VPC attachment must be in the
   * pendingAcceptance state. Use DescribeTransitGatewayVpcAttachments to view your pending VPC
   * attachment requests. Use RejectTransitGatewayVpcAttachment to reject a VPC attachment request.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  acceptTransitGatewayVpcAttachment(
    request: TransitGatewayVpcAttachmentApi.AcceptTransitGatewayVpcAttachmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AcceptTransitGatewayVpcAttachment"),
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
              schema: actionAcceptTransitGatewayVpcAttachmentRequestSchema,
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
   * Create Transit Gateway Vpc Attachment
   *
   * @remarks
   * Attaches the specified VPC to the specified transit gateway. If you attach a VPC with a CIDR
   * range that overlaps the CIDR range of a VPC that is already attached, the new VPC CIDR range is
   * not propagated to the default propagation route table. To send VPC traffic to an attached
   * transit gateway, add a route to the VPC route table using CreateRoute.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTransitGatewayVpcAttachment(
    request: TransitGatewayVpcAttachmentApi.CreateTransitGatewayVpcAttachmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateTransitGatewayVpcAttachment"),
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
              schema: actionCreateTransitGatewayVpcAttachmentRequestSchema,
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
   * Delete Transit Gateway Vpc Attachment
   *
   * @remarks
   * Deletes the specified VPC attachment.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTransitGatewayVpcAttachment(
    request: TransitGatewayVpcAttachmentApi.DeleteTransitGatewayVpcAttachmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteTransitGatewayVpcAttachment"),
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
              schema: actionDeleteTransitGatewayVpcAttachmentRequestSchema,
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
   * Describe Transit Gateway Vpc Attachments
   *
   * @remarks
   * Describes one or more VPC attachments. By default, all VPC attachments are described.
   * Alternatively, you can filter the results.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTransitGatewayVpcAttachments(
    request: TransitGatewayVpcAttachmentApi.DescribeTransitGatewayVpcAttachmentsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTransitGatewayVpcAttachments"),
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
              schema: actionDescribeTransitGatewayVpcAttachmentsRequestSchema,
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
   * Modify Transit Gateway Vpc Attachment
   *
   * @remarks
   * Modifies the specified VPC attachment.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyTransitGatewayVpcAttachment(
    request: TransitGatewayVpcAttachmentApi.ModifyTransitGatewayVpcAttachmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyTransitGatewayVpcAttachment"),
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
              schema: actionModifyTransitGatewayVpcAttachmentRequestSchema,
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
   * Reject Transit Gateway Vpc Attachment
   *
   * @remarks
   * Rejects a request to attach a VPC to a transit gateway. The VPC attachment must be in the
   * pendingAcceptance state. Use DescribeTransitGatewayVpcAttachments to view your pending VPC
   * attachment requests. Use AcceptTransitGatewayVpcAttachment to accept a VPC attachment request.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rejectTransitGatewayVpcAttachment(
    request: TransitGatewayVpcAttachmentApi.RejectTransitGatewayVpcAttachmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RejectTransitGatewayVpcAttachment"),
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
              schema: actionRejectTransitGatewayVpcAttachmentRequestSchema,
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
}

export namespace TransitGatewayVpcAttachmentApi {
  export type AcceptTransitGatewayVpcAttachmentRequestParams = {
    body2: ActionAcceptTransitGatewayVpcAttachmentRequest;
  };

  export type CreateTransitGatewayVpcAttachmentRequestParams = {
    body2: ActionCreateTransitGatewayVpcAttachmentRequest;
  };

  export type DeleteTransitGatewayVpcAttachmentRequestParams = {
    body2: ActionDeleteTransitGatewayVpcAttachmentRequest;
  };

  export type DescribeTransitGatewayVpcAttachmentsRequestParams = {
    body2: ActionDescribeTransitGatewayVpcAttachmentsRequest;
  };

  export type ModifyTransitGatewayVpcAttachmentRequestParams = {
    body2: ActionModifyTransitGatewayVpcAttachmentRequest;
  };

  export type RejectTransitGatewayVpcAttachmentRequestParams = {
    body2: ActionRejectTransitGatewayVpcAttachmentRequest;
  };
}
