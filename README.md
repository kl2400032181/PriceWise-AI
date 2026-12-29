# PriceWise AI – Smart E-Commerce Price Comparison Platform

PriceWise AI is a web-based e-commerce price comparison platform that helps users compare product prices across different retailers, explore price history, and make smarter purchasing decisions.

The platform brings product offers and pricing information together in one place, making online shopping easier and more transparent.

## Features

- **Product Comparison:** Compare prices of products across multiple retailers.
- **Retailer Offers:** View available retailer offers and pricing details.
- **Price History:** Track historical product prices and understand price trends.
- **User Authentication:** Secure registration and login using JWT authentication.
- **Product Reviews:** View and manage product reviews.
- **Responsive Interface:** User-friendly frontend for desktop and mobile screens.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Java, Spring Boot |
| Database | TiDB Cloud / MySQL |
| Authentication | Spring Security, JWT |
| API Communication | REST APIs, Axios |
| Data Visualization | Recharts |
| Icons | Lucide React |
| Deployment | Render, Vercel |

## Project Architecture

```text
PriceWise-AI/
│
├── backend/
│   └── backend/
│       ├── src/
│       │   └── main/
│       │       ├── java/
│       │       └── resources/
│       ├── Dockerfile
│       └── pom.xml
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── data/
├── docs/
├── ml-service/
└── README.md
```

## Getting Started

### Prerequisites

Install the following before running the project:

- Java JDK 21
- Node.js and npm
- MySQL or TiDB Cloud
- Git
- Maven (or use the included Maven Wrapper)

### 1. Clone the Repository

```bash
git clone https://github.com/kl2400032181/PriceWise-AI.git
cd PriceWise-AI
```

### 2. Backend Setup

Navigate to the backend project:

```bash
cd backend/backend
```

Configure the following environment variables:

| Variable | Description |
|---|---|
| `DB_URL` | Database JDBC connection URL |
| `DB_USERNAME` | Database username |
| `DB_PASSWORD` | Database password |
| `JWT_SECRET` | Secret key for JWT authentication |
| `JWT_EXPIRATION` | JWT expiration time in milliseconds |
| `FRONTEND_URL` | Frontend application URL |

Run the Spring Boot application:

**Windows:**
```bash
mvnw.cmd spring-boot:run
```

**Linux/macOS:**
```bash
./mvnw spring-boot:run
```

Backend runs at:

```text
http://localhost:8080
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:8080
```

Start the development server:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## Database

The application uses a MySQL-compatible database.

The database contains the following main entities:

- `users` – User account information.
- `products` – Product details.
- `retailer_offers` – Retailer-specific product prices.
- `price_history` – Historical pricing records.
- `reviews` – Product reviews.

Hibernate is configured to manage the database schema during application startup.

## Deployment

The application is being configured for cloud deployment:

- **Backend:** Render using Docker.
- **Database:** TiDB Cloud.
- **Frontend:** Vercel.

Deployment configuration requires the appropriate environment variables to be set securely in the hosting platforms.

## Security

- JWT-based authentication.
- Protected backend endpoints.
- Environment-based configuration for database credentials and JWT secrets.
- CORS configuration for frontend-backend communication.

**Important:** Never commit passwords, JWT secrets, or other sensitive environment variables to GitHub.

## Future Enhancements

- AI-powered product recommendations.
- Smart price-drop alerts.
- Automated price tracking across e-commerce platforms.
- Price prediction using historical data.
- Wishlist and personalized shopping recommendations.
- Integration with additional e-commerce retailers.

## Author

**Nikhitha Challagunda**

GitHub: [kl2400032181](https://github.com/kl2400032181)

---

*PriceWise AI – Compare smarter. Save better.*
