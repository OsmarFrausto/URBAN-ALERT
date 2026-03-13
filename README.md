# UrbanAlert

**UrbanAlert** is a platform that enables citizens to report urban issues in real time (potholes, broken streetlights, accumulated trash, graffiti, flooding, etc.) to improve communication between the public and municipal authorities.

The application is designed to be simple, fast, and effective, with a strong focus on mobile usability and traceable reports.

## Installation

### Prerequisites

- Node.js ≥ 18
- MongoDB (local or cloud: MongoDB Atlas)

### Steps

1. Clone the repository

```bash
git clone https://github.com/your-username/urbanalert.git
cd urbanalert
```
2. Install dependencies
```bash
npm install
```
3. Create an .env
Create a file .env with the structure of the .env.template like this example.
```
PORT=3000
MONGO_URI=mongodb://localhost:27017/urbanalert
SUPABASE_URL='https://whateverisyourcode.supabase.co'

SUPABASE_KEY='your_sb_secret_YoUr--encRyPted_Link'

JWT_SECRET=your_very_long_and_secure_secret_key_here
```
## Initiate
```bash
npm index.js
```
### Main Endpoints

```
http://PORT/api/reportes/getAllReports

http://PORT/api/createReports

http://PORT/api/email/LogIn

http://PORT/api/email/SignIn

http://PORT/api/email/Read
```
## Technologies Used

- Backend: Node.js + Express
- Database: MongoDB (with Mongoose)
- Authentication: JWT (JSON Web Tokens)
- Validation: express-validator (recommended)
- Environment variables: dotenv
-Authentication: bcryptjs
