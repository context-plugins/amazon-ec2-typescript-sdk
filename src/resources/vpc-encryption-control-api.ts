import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateVpcEncryptionControlRequestSchema,
  type ActionCreateVpcEncryptionControlRequest,
} from "../models/action-create-vpc-encryption-control-request.js";
import {
  actionDeleteVpcEncryptionControlRequestSchema,
  type ActionDeleteVpcEncryptionControlRequest,
} from "../models/action-delete-vpc-encryption-control-request.js";
import {
  actionDescribeVpcEncryptionControlsRequestSchema,
  type ActionDescribeVpcEncryptionControlsRequest,
} from "../models/action-describe-vpc-encryption-controls-request.js";
import {
  actionModifyVpcEncryptionControlRequestSchema,
  type ActionModifyVpcEncryptionControlRequest,
} from "../models/action-modify-vpc-encryption-control-request.js";
import type { Servers } from "../servers.js";

export class VpcEncryptionControlApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Vpc Encryption Control
   *
   * @remarks
   * Creates a VPC Encryption Control configuration for a specified VPC. VPC Encryption Control
   * enables you to enforce encryption for all data in transit within and between VPCs to meet
   * compliance requirements for standards like HIPAA, FedRAMP, and PCI DSS. For more information,
   * see Enforce VPC encryption in transit in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVpcEncryptionControl(
    request: VpcEncryptionControlApi.CreateVpcEncryptionControlRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateVpcEncryptionControl"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateVpcEncryptionControlRequestSchema },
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
   * Delete Vpc Encryption Control
   *
   * @remarks
   * Deletes a VPC Encryption Control configuration. This removes the encryption policy enforcement
   * from the specified VPC. For more information, see Enforce VPC encryption in transit in the
   * Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVpcEncryptionControl(
    request: VpcEncryptionControlApi.DeleteVpcEncryptionControlRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteVpcEncryptionControl"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteVpcEncryptionControlRequestSchema },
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
   * Describe Vpc Encryption Controls
   *
   * @remarks
   * Describes one or more VPC Encryption Control configurations. VPC Encryption Control enables you
   * to enforce encryption for all data in transit within and between VPCs to meet compliance
   * requirements You can filter the results to return information about specific encryption
   * controls or VPCs. For more information, see Enforce VPC encryption in transit in the Amazon VPC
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
  describeVpcEncryptionControls(
    request: VpcEncryptionControlApi.DescribeVpcEncryptionControlsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVpcEncryptionControls"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeVpcEncryptionControlsRequestSchema },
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
   * Modify Vpc Encryption Control
   *
   * @remarks
   * Modifies the encryption control configuration for a VPC. You can update the encryption mode and
   * exclusion settings for various gateway types and peering connections. For more information, see
   * Enforce VPC encryption in transit in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVpcEncryptionControl(
    request: VpcEncryptionControlApi.ModifyVpcEncryptionControlRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVpcEncryptionControl"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyVpcEncryptionControlRequestSchema },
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

export namespace VpcEncryptionControlApi {
  export type CreateVpcEncryptionControlRequestParams = {
    body2: ActionCreateVpcEncryptionControlRequest;
  };

  export type DeleteVpcEncryptionControlRequestParams = {
    body2: ActionDeleteVpcEncryptionControlRequest;
  };

  export type DescribeVpcEncryptionControlsRequestParams = {
    body2: ActionDescribeVpcEncryptionControlsRequest;
  };

  export type ModifyVpcEncryptionControlRequestParams = {
    body2: ActionModifyVpcEncryptionControlRequest;
  };
}
