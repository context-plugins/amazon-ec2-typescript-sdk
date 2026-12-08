import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateVpcBlockPublicAccessExclusionRequestSchema,
  type ActionCreateVpcBlockPublicAccessExclusionRequest,
} from "../models/action-create-vpc-block-public-access-exclusion-request.js";
import {
  actionDeleteVpcBlockPublicAccessExclusionRequestSchema,
  type ActionDeleteVpcBlockPublicAccessExclusionRequest,
} from "../models/action-delete-vpc-block-public-access-exclusion-request.js";
import {
  actionDescribeVpcBlockPublicAccessExclusionsRequestSchema,
  type ActionDescribeVpcBlockPublicAccessExclusionsRequest,
} from "../models/action-describe-vpc-block-public-access-exclusions-request.js";
import {
  actionModifyVpcBlockPublicAccessExclusionRequestSchema,
  type ActionModifyVpcBlockPublicAccessExclusionRequest,
} from "../models/action-modify-vpc-block-public-access-exclusion-request.js";
import type { Servers } from "../servers.js";

export class VpcBlockPublicAccessExclusionApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Vpc Block Public Access Exclusion
   *
   * @remarks
   * Create a VPC Block Public Access (BPA) exclusion. A VPC BPA exclusion is a mode that can be
   * applied to a single VPC or subnet that exempts it from the account’s BPA mode and will allow
   * bidirectional or egress-only access. You can create BPA exclusions for VPCs and subnets even
   * when BPA is not enabled on the account to ensure that there is no traffic disruption to the
   * exclusions when VPC BPA is turned on. To learn more about VPC BPA, see Block public access to
   * VPCs and subnets in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVpcBlockPublicAccessExclusion(
    request: VpcBlockPublicAccessExclusionApi.CreateVpcBlockPublicAccessExclusionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateVpcBlockPublicAccessExclusion"),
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
              schema: actionCreateVpcBlockPublicAccessExclusionRequestSchema,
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
   * Delete Vpc Block Public Access Exclusion
   *
   * @remarks
   * Delete a VPC Block Public Access (BPA) exclusion. A VPC BPA exclusion is a mode that can be
   * applied to a single VPC or subnet that exempts it from the account’s BPA mode and will allow
   * bidirectional or egress-only access. You can create BPA exclusions for VPCs and subnets even
   * when BPA is not enabled on the account to ensure that there is no traffic disruption to the
   * exclusions when VPC BPA is turned on. To learn more about VPC BPA, see Block public access to
   * VPCs and subnets in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVpcBlockPublicAccessExclusion(
    request: VpcBlockPublicAccessExclusionApi.DeleteVpcBlockPublicAccessExclusionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteVpcBlockPublicAccessExclusion"),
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
              schema: actionDeleteVpcBlockPublicAccessExclusionRequestSchema,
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
   * Describe Vpc Block Public Access Exclusions
   *
   * @remarks
   * Describe VPC Block Public Access (BPA) exclusions. A VPC BPA exclusion is a mode that can be
   * applied to a single VPC or subnet that exempts it from the account’s BPA mode and will allow
   * bidirectional or egress-only access. You can create BPA exclusions for VPCs and subnets even
   * when BPA is not enabled on the account to ensure that there is no traffic disruption to the
   * exclusions when VPC BPA is turned on. To learn more about VPC BPA, see Block public access to
   * VPCs and subnets in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVpcBlockPublicAccessExclusions(
    request: VpcBlockPublicAccessExclusionApi.DescribeVpcBlockPublicAccessExclusionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVpcBlockPublicAccessExclusions"),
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
              schema: actionDescribeVpcBlockPublicAccessExclusionsRequestSchema,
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
   * Modify Vpc Block Public Access Exclusion
   *
   * @remarks
   * Modify VPC Block Public Access (BPA) exclusions. A VPC BPA exclusion is a mode that can be
   * applied to a single VPC or subnet that exempts it from the account’s BPA mode and will allow
   * bidirectional or egress-only access. You can create BPA exclusions for VPCs and subnets even
   * when BPA is not enabled on the account to ensure that there is no traffic disruption to the
   * exclusions when VPC BPA is turned on.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVpcBlockPublicAccessExclusion(
    request: VpcBlockPublicAccessExclusionApi.ModifyVpcBlockPublicAccessExclusionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVpcBlockPublicAccessExclusion"),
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
              schema: actionModifyVpcBlockPublicAccessExclusionRequestSchema,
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

export namespace VpcBlockPublicAccessExclusionApi {
  export type CreateVpcBlockPublicAccessExclusionRequestParams = {
    body2: ActionCreateVpcBlockPublicAccessExclusionRequest;
  };

  export type DeleteVpcBlockPublicAccessExclusionRequestParams = {
    body2: ActionDeleteVpcBlockPublicAccessExclusionRequest;
  };

  export type DescribeVpcBlockPublicAccessExclusionsRequestParams = {
    body2: ActionDescribeVpcBlockPublicAccessExclusionsRequest;
  };

  export type ModifyVpcBlockPublicAccessExclusionRequestParams = {
    body2: ActionModifyVpcBlockPublicAccessExclusionRequest;
  };
}
