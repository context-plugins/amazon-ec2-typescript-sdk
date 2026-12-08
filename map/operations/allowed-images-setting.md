<!-- Generated file — do not edit; regenerated with the SDK. -->

# AllowedImagesSetting — operations

Accessor: `client.allowedImagesSetting` · Source: `src/resources/allowed-images-setting.ts` · 3 operations · Request types: namespace `AllowedImagesSetting`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### disableAllowedImagesSettings

- **Signature**: `disableAllowedImagesSettings(request: AllowedImagesSetting.DisableAllowedImagesSettingsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisableAllowedImagesSettings`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AllowedImagesSetting.DisableAllowedImagesSettingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableAllowedImagesSettingsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableAllowedImagesSettingsRequest` | `actionDisableAllowedImagesSettingsRequestSchema` | `src/models/action-disable-allowed-images-settings-request.ts` |

### enableAllowedImagesSettings

- **Signature**: `enableAllowedImagesSettings(request: AllowedImagesSetting.EnableAllowedImagesSettingsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableAllowedImagesSettings`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AllowedImagesSetting.EnableAllowedImagesSettingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableAllowedImagesSettingsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableAllowedImagesSettingsRequest` | `actionEnableAllowedImagesSettingsRequestSchema` | `src/models/action-enable-allowed-images-settings-request.ts` |

### getAllowedImagesSettings

- **Signature**: `getAllowedImagesSettings(request: AllowedImagesSetting.GetAllowedImagesSettingsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetAllowedImagesSettings`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AllowedImagesSetting.GetAllowedImagesSettingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetAllowedImagesSettingsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetAllowedImagesSettingsRequest` | `actionGetAllowedImagesSettingsRequestSchema` | `src/models/action-get-allowed-images-settings-request.ts` |

