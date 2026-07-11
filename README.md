# Real-Time Chat Application | QA Testing

A real-time chat application built for live communication, featuring user profiles, media sharing, message reactions, delivery status indicators, and instant updates.

---

## Summary

This application enables real-time, one-on-one communication with a modern messaging experience — including live message delivery via WebSockets, profile customization, media and audio sharing, and message-level reactions and status indicators.

---

## Key Features

### Authentication & Profiles
- User registration and authentication
- Profile management with name, bio, and profile picture updates

### Messaging
- Real-time messaging using WebSockets
- Message reactions
- Delivery indicators and double-tick message status

### Media Sharing
- Audio sending
- File attachments
- Cloudinary integration for media uploads

---

## Tech Stack

![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![WebSocket](https://img.shields.io/badge/WebSockets-010101?style=flat-square&logo=socketdotio&logoColor=white)
![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?style=flat-square&logo=cloudinary&logoColor=white)

**Stack:** MERN (MongoDB, Express.js, React.js, Node.js), WebSockets, Cloudinary

---

## Setup Instructions

> Update these commands if your project structure differs.

**Backend**
```
cd backend
npm install
npm run dev
```

**Frontend**
```
cd frontend
npm install
npm run dev
```

**Environment Variables**
Create a `.env` file in the backend directory with values such as:
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

---

## Usage

1. Register a new account or log in with existing credentials.
2. Update your profile with a name, bio, and profile picture.
3. Start a conversation and send messages in real time.
4. React to messages and track delivery status via the double-tick indicators.
5. Share files or audio messages directly in the chat.

---

## Testing

Basic QA testing was performed across the following areas:

### Functional Testing
Verified core user flows end-to-end: registration, login, profile updates (name, bio, profile picture), sending and receiving real-time messages, reacting to messages, and sharing files and audio. Confirmed delivery indicators and double-tick status update correctly after messages are sent and received.

### API Testing
Tested backend endpoints directly using Postman, covering authentication (register/login), profile updates, and messaging routes. Verified correct status codes and response payloads for valid requests, and correct error responses for invalid or unauthorized requests.

### Input Validation Testing
Verified handling of empty message fields, empty required profile fields (name/bio), and invalid or unsupported inputs on registration and profile forms, confirming appropriate validation errors are returned instead of silent failures.

---

<p align="center"><i>Built and tested by Warda Aziz</i></p>
