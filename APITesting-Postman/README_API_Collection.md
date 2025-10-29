# 🧰 API Collection - Postman Test Suite

This repository contains a **Postman Collection** that validates APIs for authentication, product retrieval, cart management, and checkout functionality using **automated tests** written in JavaScript.

---

## 📖 Overview

This collection includes the following APIs:

1. **Get Access Token**  
   - Endpoint: `{{base_Url}}/auth/login`  
   - Method: `POST`  
   - Description: Authenticates a user and retrieves `accessToken` and `refreshToken`.
   - Tests performed:
     - Validates status code `200`
     - Ensures tokens are non-empty strings
     - Validates response schema (user info, tokens, etc.)
     - Sets environment variables for access and refresh tokens

2. **Get Products**  
   - Endpoint: `{{base_Url}}/products?category=groceries`  
   - Method: `GET`  
   - Auth: `Bearer {{accessToken}}`  
   - Description: Retrieves products filtered by category.
   - Tests performed:
     - Validates status code `200`
     - Validates product response schema (id, title, price, stock, category, etc.)
     - Checks product count matches pagination limit

3. **Get Cart**  
   - Endpoint: `{{base_Url}}/carts`  
   - Method: `GET`  
   - Auth: `Bearer {{accessToken}}`  
   - Description: Fetches cart details for a user.
   - Tests performed:
     - Validates status code `200`
     - Validates cart response schema
     - Confirms count of carts equals pagination limit
     - Ensures product IDs within carts are not null

4. **Checkout API**  
   - Endpoint: `{{mockServer_CheckoutAPI}}`  
   - Method: `POST`  
   - Description: Simulates the checkout process and confirms order placement.
   - Tests performed:
     - Validates status code `200`
     - Validates response schema
     - Ensures message and status fields are correct (`Checkout successful`, `CONFIRMED`)
     - Confirms `totalAmount > 0`
     - Validates `estimatedDelivery` is a valid future date

---

## ⚙️ Environment Variables

| Variable | Description |
|-----------|--------------|
| `base_Url` | Base URL for API endpoints |
| `mockServer_CheckoutAPI` | Mock server endpoint for Checkout API |
| `username` | Username for login |
| `password` | Password for login |
| `accessToken` | Automatically set after login |
| `refreshToken` | Automatically set after login |

---

## 🧪 How to Use

1. **Import Collection**  
   Open Postman → Import → Select the `.json` file.

2. **Set Environment Variables**  
   Create or update an environment in Postman with the variables listed above.

3. **Run the Collection**  
   - Use the **Collection Runner** to execute all requests sequentially.
   - Review test results in the **Test Results** tab.

4. **Mock Server (Checkout API)**  
   - Use a Postman mock server to simulate checkout responses.

---

## ✅ Example Successful Checkout Response

```json
{
  "message": "Checkout successful",
  "orderId": 5012,
  "status": "CONFIRMED",
  "paymentMethod": "credit_card",
  "totalAmount": 245.00,
  "estimatedDelivery": "2025-11-02"
}
```

---

## 🕒 Last Updated
2025-10-29

---

**Author:** API Test Suite Generator  
**Tool:** Postman  
**Schema:** v2.0.0
