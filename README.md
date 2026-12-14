# KindredStage

A full-stack social platform featuring AI-conducted talent contests (such as singing and storytelling) and community societal debates.

## Tech Stack
- **Frontend:** React.js, HTML5, CSS3, JavaScript (ES6+)
- **Backend:** Node.js, Express.js, RESTful APIs
- **Database:** MySQL
  

## Key Features
- **AI-Conducted Contests:** Structured creative competitions including singing and story-making challenges.
- **Societal Debates:** Interactive discussion threads for community opinions and structured topic debates.
- **User Accounts & Profiles:** Secure registration, login, and user activity tracking.
- **Full-Stack Persistence:** Relational data storage and retrieval powered by MySQL and Express REST APIs.

## Project Structure
```text
kindredstage/
├── client/          # React frontend application
└── server/          # Node.js & Express backend API
```
### 1. Clone the repository
```bash
git clone https://github.com/lijits/kindredstage.git

cd kindredstage
```
### 2. Configure the Backend (server)

```bash
cd server
npm install
```
Create a .env file inside the server folder and add your local database credentials:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=kindredstage_db
JWT_SECRET=your_jwt_secret
Start the backend server:
```
Start the backend server:

```bash
npm start
```
### 3. Configure the Frontend (client)
Open a new terminal window:

```bash
cd client
npm install
npm start
```

## Author
Liji T.S.

Portfolio: liji-ts-portfolio.netlify.app

GitHub: @lijits

