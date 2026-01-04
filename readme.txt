Part A – REST API Service (User Management)

Tech Stack
Node.js (LTS)
Express.js
Joi – input validation
uuid – unique user IDs
dotenv – env config
nodemon – dev convenience
--------------------------------------------------------------------------------------
npm init -y
npm install express joi uuid dotenv
npm install -D nodemon
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Part B: API Automation (Jest + Supertest + Schema Validation)

Tools & Why
Purpose	Tool	Why
Test runner	Jest	Industry standard, fast
API testing	Supertest	Designed for Express
Schema validation	AJV	JSON Schema validation
Data-driven tests	Jest .each()	Clean parameterized tests

npm install -D jest supertest ajv ajv-formats

^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
Part C: WebSocket Integration + Automation

We’ll use Socket.IO because:
Simple event-based API
Reliable reconnection handling
Easy to automate tests

npm install socket.io
npm install -D socket.io-client

------------------------------------

Kafka Tech Choices
Concern	Choice	Reason
Kafka client	kafkajs	Most stable Node Kafka lib
Topic	UserCreatedEvent	As per requirement
Serialization	JSON	Simple & interview-friendly
Consumer group	user-service-group	Realistic