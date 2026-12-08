# itue301-exam-D25DIT097-C
# MediSlot - ITUE301 Set B

MediSlot is a React and Express appointment booking system built for the CHARUSAT ITUE301 open-book practical examination.

## Project Structure

- `MediSlot/frontend` - React + Vite frontend
- `MediSlot/backend` - Express.js backend with MongoDB/Mongoose

## Backend Setup

```bash
cd MediSlot/backend
npm install
cp .env.example .env
```

Set `MONGO_URI`, `JWT_SECRET`, and `PORT` in `backend/.env`. Never commit the real `.env` file.

Start the backend:

```bash
npm start
```

The backend is configured to start with `node server.js` through the npm start script.

## Frontend Setup

```bash
cd MediSlot/frontend
npm install
cp .env.example .env
npm run dev
```

Set `VITE_API_URL` in `frontend/.env` to the backend API URL.

Create a production frontend build with:

```bash
npm run build
```

## MongoDB Setup

1. Create a MongoDB database using MongoDB Atlas or a local MongoDB server.
2. Add the connection string to `MONGO_URI` in `backend/.env`.
3. Start the backend to connect with Mongoose and create the configured collections.
