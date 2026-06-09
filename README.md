# BookMyVenue - Backend (Spring Boot)

Function hall booking platform REST API.

## Tech Stack
- Java 17, Spring Boot 3.2
- Spring Security + JWT
- Spring Data JPA
- MySQL

## Setup
1. Create database: `CREATE DATABASE bookmyvenuedb;`
2. Update `application.properties` with your MySQL password
3. Run: `./mvnw spring-boot:run`
4. API runs on: `http://localhost:8083`

## API Endpoints
- POST /api/auth/register
- POST /api/auth/login
- GET /api/halls
- POST /api/halls (Owner)
- GET /api/bookings/my (Customer)
- POST /api/bookings (Customer)
- PUT /api/bookings/{id}/status (Owner)
