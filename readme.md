# eCommerce Application

This is an eCommerce web application built using **Java Spring Boot** for the backend and **React** for the frontend. The app allows users to browse products, add them to a cart, and complete a purchase using **Stripe** for payment. Admins can manage products via a dashboard.

## Table of Contents

- [Features](#features)
- [Technologies](#technologies)
- [Installation](#installation)
- [Usage](#usage)
- [Webhook Events](#webhook-events)
- [Testing](#testing)
- [Screenshots](#screenshots)
- [License](#license)

---

## Features

- **User Functionality:**
  - Browse products 
  - Add products to a shopping cart
  - User registration, login, and authentication
  - Checkout process with Stripe integration
  - Download invoices
  - Email confirmation after registration (via MailDev for local testing)

- **Admin Functionality:**
  - Admin dashboard for managing products (add, update, delete)
  - Upload product images


## Technologies

- **Backend:** Java Spring Boot, PostgreSQL
- **Frontend:** React, React Bootstrap, React Router, Material UI, Chart.js
- **Authentication & Security:** Spring Security (Basic Authentication)
- **Payments:** Stripe
- **Emails:** MailDev (local email testing)
- **PDF Generation:** react-pdf

## Installation

### Prerequisites

- Java
- Node.js
- Stripe account
- MailDev (for email confirmation)

### Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd ecommerce/backend
   ```
2. Configure the `application.properties` for your PostgreSQL and Stripe credentials:
    ```properties
    spring.datasource.url= jdbc:postgresql://localhost:5432/ecommerce
    spring.datasource.username= Your_PostgreSQL_username
    spring.datasource.password= Your_PostgreSQL_Password
    ```
3. Run the Backend:
    ```bash
    mvnw spring-boot:run
    ```

### Frontend Setup

1. Navigate to the Frontend:
    ```bash
    cd ecommerce/frontend
    ```
2. Install dependencies:
    ```bash
    npm install
    ```
3. Run the Frontend:
    ```bash 
    npm run dev
    ```
### Maildev Setup
1. Install Maildev:
    ```bash
    npm install maildev
    ```
2. Run Maildev:
    ```bash
    maildev
    ```
## Usage
- ### Users :
    - Browse products on the home page
    - Login/Register to add products to the cart
    - Checkout using Stripe
    - Download invoices
- ### Admins:
    - Access admin dashboard
    - Add, update, or delete products
    - Upload product images
- ### Webhook Events:
    - Stripe webhooks are used to catch successful purchases `checkout.session.completed`.
- ### Screenshots:
    - Application's homepage:
    ![homepage](./images/homepage.png)
    - Admin's Dashboard:
    ![dashboard](./images/admin_dashboard.png)
    - Products page:
    ![products](./images/products.png)
    - Cart's page:
    ![cart](./images/cart.png)
    - Stripe checkout:
    ![stripe](./images/stripe_checkout.png)
    - Purchase invoice:
    ![invoice](./images/invoice.png)


