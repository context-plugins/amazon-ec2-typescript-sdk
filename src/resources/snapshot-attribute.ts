import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDescribeSnapshotAttributeRequestSchema,
  type ActionDescribeSnapshotAttributeRequest,
} from "../models/action-describe-snapshot-attribute-request.js";
import {
  actionModifySnapshotAttributeRequestSchema,
  type ActionModifySnapshotAttributeRequest,
} from "../models/action-modify-snapshot-attribute-request.js";
import {
  actionResetSnapshotAttributeRequestSchema,
  type ActionResetSnapshotAttributeRequest,
} from "../models/action-reset-snapshot-attribute-request.js";
import type { Servers } from "../servers.js";

export class SnapshotAttribute {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Snapshot Attribute
   *
   * @remarks
   * Describes the specified attribute of the specified snapshot. You can specify only one attribute
   * at a time. For more information about EBS snapshots, see Amazon EBS snapshots in the Amazon EBS
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSnapshotAttribute(
    request: SnapshotAttribute.DescribeSnapshotAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeSnapshotAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeSnapshotAttributeRequestSchema },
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
   * Modify Snapshot Attribute
   *
   * @remarks
   * Adds or removes permission settings for the specified snapshot. You may add or remove specified
   * Amazon Web Services account IDs from a snapshot's list of create volume permissions, but you
   * cannot do both in a single operation. If you need to both add and remove account IDs for a
   * snapshot, you must use multiple operations. You can make up to 500 modifications to a snapshot
   * in a single operation. Encrypted snapshots and snapshots with Amazon Web Services Marketplace
   * product codes cannot be made public. Snapshots encrypted with your default KMS key cannot be
   * shared with other accounts. For more information about modifying snapshot permissions, see
   * Share a snapshot in the Amazon EBS User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifySnapshotAttribute(
    request: SnapshotAttribute.ModifySnapshotAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifySnapshotAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifySnapshotAttributeRequestSchema }],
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
   * Reset Snapshot Attribute
   *
   * @remarks
   * Resets permission settings for the specified snapshot. For more information about modifying
   * snapshot permissions, see Share a snapshot in the Amazon EBS User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resetSnapshotAttribute(
    request: SnapshotAttribute.ResetSnapshotAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ResetSnapshotAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionResetSnapshotAttributeRequestSchema }],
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

export namespace SnapshotAttribute {
  export type DescribeSnapshotAttributeRequestParams = {
    body2: ActionDescribeSnapshotAttributeRequest;
  };

  export type ModifySnapshotAttributeRequestParams = {
    body2: ActionModifySnapshotAttributeRequest;
  };

  export type ResetSnapshotAttributeRequestParams = {
    body2: ActionResetSnapshotAttributeRequest;
  };
}
