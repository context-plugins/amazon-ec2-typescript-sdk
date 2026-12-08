<!-- Generated file — do not edit; regenerated with the SDK. -->

# VpcEndpointConnectionNotification — operations

Accessor: `client.vpcEndpointConnectionNotification` · Source: `src/resources/vpc-endpoint-connection-notification.ts` · 4 operations · Request types: namespace `VpcEndpointConnectionNotification`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createVpcEndpointConnectionNotification

- **Signature**: `createVpcEndpointConnectionNotification(request: VpcEndpointConnectionNotification.CreateVpcEndpointConnectionNotificationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateVpcEndpointConnectionNotification`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcEndpointConnectionNotification.CreateVpcEndpointConnectionNotificationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateVpcEndpointConnectionNotificationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateVpcEndpointConnectionNotificationRequest` | `actionCreateVpcEndpointConnectionNotificationRequestSchema` | `src/models/action-create-vpc-endpoint-connection-notification-request.ts` |

### deleteVpcEndpointConnectionNotifications

- **Signature**: `deleteVpcEndpointConnectionNotifications(request: VpcEndpointConnectionNotification.DeleteVpcEndpointConnectionNotificationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteVpcEndpointConnectionNotifications`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcEndpointConnectionNotification.DeleteVpcEndpointConnectionNotificationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteVpcEndpointConnectionNotificationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteVpcEndpointConnectionNotificationsRequest` | `actionDeleteVpcEndpointConnectionNotificationsRequestSchema` | `src/models/action-delete-vpc-endpoint-connection-notifications-request.ts` |

### describeVpcEndpointConnectionNotifications

- **Signature**: `describeVpcEndpointConnectionNotifications(request: VpcEndpointConnectionNotification.DescribeVpcEndpointConnectionNotificationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeVpcEndpointConnectionNotifications`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcEndpointConnectionNotification.DescribeVpcEndpointConnectionNotificationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeVpcEndpointConnectionNotificationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeVpcEndpointConnectionNotificationsRequest` | `actionDescribeVpcEndpointConnectionNotificationsRequestSchema` | `src/models/action-describe-vpc-endpoint-connection-notifications-request.ts` |

### modifyVpcEndpointConnectionNotification

- **Signature**: `modifyVpcEndpointConnectionNotification(request: VpcEndpointConnectionNotification.ModifyVpcEndpointConnectionNotificationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyVpcEndpointConnectionNotification`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VpcEndpointConnectionNotification.ModifyVpcEndpointConnectionNotificationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyVpcEndpointConnectionNotificationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyVpcEndpointConnectionNotificationRequest` | `actionModifyVpcEndpointConnectionNotificationRequestSchema` | `src/models/action-modify-vpc-endpoint-connection-notification-request.ts` |

