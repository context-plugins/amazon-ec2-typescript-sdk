<!-- Generated file — do not edit; regenerated with the SDK. -->

# InstanceEventNotificationAttribute — operations

Accessor: `client.instanceEventNotificationAttribute` · Source: `src/resources/instance-event-notification-attribute.ts` · 3 operations · Request types: namespace `InstanceEventNotificationAttribute`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deregisterInstanceEventNotificationAttributes

- **Signature**: `deregisterInstanceEventNotificationAttributes(request: InstanceEventNotificationAttribute.DeregisterInstanceEventNotificationAttributesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeregisterInstanceEventNotificationAttributes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `InstanceEventNotificationAttribute.DeregisterInstanceEventNotificationAttributesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeregisterInstanceEventNotificationAttributesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeregisterInstanceEventNotificationAttributesRequest` | `actionDeregisterInstanceEventNotificationAttributesRequestSchema` | `src/models/action-deregister-instance-event-notification-attributes-request.ts` |

### describeInstanceEventNotificationAttributes

- **Signature**: `describeInstanceEventNotificationAttributes(request: InstanceEventNotificationAttribute.DescribeInstanceEventNotificationAttributesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeInstanceEventNotificationAttributes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `InstanceEventNotificationAttribute.DescribeInstanceEventNotificationAttributesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeInstanceEventNotificationAttributesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeInstanceEventNotificationAttributesRequest` | `actionDescribeInstanceEventNotificationAttributesRequestSchema` | `src/models/action-describe-instance-event-notification-attributes-request.ts` |

### registerInstanceEventNotificationAttributes

- **Signature**: `registerInstanceEventNotificationAttributes(request: InstanceEventNotificationAttribute.RegisterInstanceEventNotificationAttributesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=RegisterInstanceEventNotificationAttributes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `InstanceEventNotificationAttribute.RegisterInstanceEventNotificationAttributesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRegisterInstanceEventNotificationAttributesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRegisterInstanceEventNotificationAttributesRequest` | `actionRegisterInstanceEventNotificationAttributesRequestSchema` | `src/models/action-register-instance-event-notification-attributes-request.ts` |

