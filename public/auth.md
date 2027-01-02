# Auth.md

AIM Shipping Containers Pro is a public Australian shipping container store.

## Agent Registration

No registration, API key or sign-in is needed. All endpoints below are public and read-only.

| Resource | URL |
|---|---|
| Product API | https://www.aimshippingcontainerspro.com/api/products |
| Category API | https://www.aimshippingcontainerspro.com/api/categories |
| Search API | https://www.aimshippingcontainerspro.com/api/search?q=20ft |
| MCP server | https://www.aimshippingcontainerspro.com/api/mcp |
| llms.txt | https://www.aimshippingcontainerspro.com/llms.txt |
| API catalog | https://www.aimshippingcontainerspro.com/.well-known/api-catalog |

```json
{
  "agent_auth": {
    "register_uri": null,
    "identity_types_supported": [
      "none"
    ],
    "credential_types_supported": [
      "none"
    ],
    "notes": "No authentication required. All resources are public."
  }
}
```

## Ordering

Agents can search, compare and prepare a draft order message. A person must send the message, agree to the quote and make the payment. No endpoint accepts payment details.
