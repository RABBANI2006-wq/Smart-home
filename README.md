# 🏡 AuraHome – AI-Powered Smart Home (MERN)

> **An intelligent smart home automation platform with AI-powered assistance, real-time device monitoring, predictive maintenance, energy forecasting, and interactive 3D visualization.**

---

## 📌 1. Project Overview

AuraHome is an AI-powered Smart Home Automation System developed using the MERN Stack (MongoDB, Express.js, React.js, and Node.js).

The main purpose of this project is to provide an intelligent and centralized platform for controlling and monitoring smart home devices. It allows users to manage connected devices, monitor their status, analyze energy consumption, and identify possible device failures through predictive maintenance.

The system includes an AI-powered virtual assistant named **Aura**, which helps users control smart home devices using natural language commands. It also provides energy forecasting, device health monitoring, and an interactive 3D home environment.

The application combines modern web technologies, machine learning concepts, and real-time communication to improve home automation, energy efficiency, and user convenience.

## ❗ 2. Problem Statement

Traditional home automation systems often require users to control different devices through separate applications or manual operations.

These systems may create difficulties such as:

- Lack of centralized device management.
- Difficulty monitoring multiple smart home devices.
- High energy consumption due to inefficient device usage.
- Unexpected device failures and maintenance problems.
- Limited intelligent assistance for controlling devices.
- Difficulty understanding real-time device performance.

Therefore, an intelligent smart home automation system is required to provide centralized device management, real-time monitoring, energy forecasting, and predictive maintenance.

## 🔍 3. Research Gap

Existing traditional home automation systems mainly focus on basic device control and monitoring. However, there is a need for more intelligent systems that combine automation, predictive analytics, and AI-based assistance.

The identified research gaps include:

1. Limited integration of AI-based virtual assistants with smart home devices.
2. Lack of predictive maintenance to identify possible device failures.
3. Limited energy consumption forecasting and analysis.
4. Lack of centralized real-time monitoring.
5. Limited interactive visualization of smart home environments.
6. Need for a user-friendly platform that combines device control, energy management, and intelligent assistance.

AuraHome addresses these gaps by combining AI assistance, predictive maintenance, energy forecasting, real-time monitoring, and 3D visualization in one platform.

## 🎯 4. Project Objectives

The main objectives of the AuraHome project are:

1. To develop an intelligent smart home automation platform.
2. To provide centralized control of multiple smart home devices.
3. To implement an AI-powered chatbot for natural language interaction.
4. To monitor device health and identify potential failures.
5. To predict future energy consumption.
6. To provide real-time device status updates.
7. To visualize smart home environments using 3D technology.
8. To improve energy efficiency and user convenience.
9. To provide secure user authentication and device management.

## ✨ 5. Project Features

### 🤖 AI-Powered Virtual Assistant
- AI assistant named Aura.
- Natural language device control.
- Responds to user commands.
- Provides energy and maintenance information.
- Optional Claude API integration for open-ended questions.

### 💡 Smart Device Management
- Monitor smart home devices.
- Turn devices ON and OFF.
- Manage device information.
- View device status and health.
- Monitor different rooms and devices.

### 📊 Energy Monitoring and Forecasting
- Monitor current power consumption.
- Forecast energy usage.
- Estimate electricity costs in Indian Rupees (₹).
- Display energy information through charts.

### 🔧 Predictive Maintenance
- Machine learning-based maintenance prediction.
- Identifies potential device failure risks.
- Displays device health percentages.
- Provides maintenance recommendations.
- Identifies important factors affecting device health.

### 🏠 Interactive 3D Smart Home
- Three-dimensional home environment.
- Interactive smart home devices.
- 3D animated AI assistant.
- Visual representation of device status.
- Interactive home visualization using Three.js.

### 🔐 Authentication and Security
- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected application routes.
- Input validation and security middleware.

### 📡 Real-Time Monitoring
- Real-time device updates using Socket.IO.
- Live device status monitoring.
- Continuous telemetry updates.
- API and database health monitoring.

## 🛠️ 6. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Web page structure |
| CSS3 | Styling and responsive layouts |
| JavaScript | Application functionality |
| React.js | Frontend development |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modeling |
| JWT | User authentication |
| bcryptjs | Password encryption |
| Socket.IO | Real-time communication |
| Three.js | 3D home visualization |
| Recharts | Energy monitoring charts |
| Machine Learning | Predictive maintenance |
| Logistic Regression | Device failure prediction |
| Claude API | Optional AI chatbot responses |
| Vite | Frontend development server |
| Jest | Backend testing |
| Vitest | Frontend testing |
| Docker | Application containerization |

## 📁 7. Project Folder Structure

```text
AuraHome/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatBot.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── DeviceCard.jsx
│   │   │   ├── EnergyChart.jsx
│   │   │   ├── HomeScene3D.jsx
│   │   │   ├── MaintenancePanel.jsx
│   │   │   ├── ThermostatDial.jsx
│   │   │   └── AuthPage.jsx
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── main.jsx
│   │   └── styles.css
│   │
│   ├── tests/
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── app.js
│   │   ├── index.js
│   │   └── seed.js
│   │
│   ├── tests/
│   ├── package.json
│   └── .env.example
│
├── dataset/
│   ├── energy_usage.csv
│   ├── maintenance_data.csv
│   └── devices_seed.json
│
├── scripts/
├── docker-compose.yml
├── render.yaml
├── package.json
└── README.md
```

## ⚙️ 8. Installation Steps

Follow these steps to install and run the AuraHome project in Visual Studio Code.

### Step 1: Install Required Software

Install the following:

- Visual Studio Code
- Node.js (Node.js 20 recommended)
- npm
- MongoDB or Docker Desktop
- Google Chrome or another modern browser

### Step 2: Download the Project

1. Download the AuraHome project ZIP file.
2. Extract the ZIP file.
3. Open Visual Studio Code.
4. Select **File → Open Folder**.
5. Select the extracted `aurahome` project folder.

### Step 3: Open the Terminal

In Visual Studio Code:

Select **Terminal → New Terminal**.

### Step 4: Install Dependencies

Run the following command in the root project directory:

```bash
npm install
```

Then install the frontend and backend dependencies:

```bash
npm run install:all
```

This command installs the required packages for both the client and server and initializes the environment file.

### Step 5: Configure MongoDB

The project supports MongoDB Atlas, local MongoDB, and an embedded MongoDB option.

Run:

```bash
npm run setup:db
```

Follow the instructions to configure your database connection.

For Docker-based local MongoDB, you can also run:

```bash
npm run db:up
```

Make sure Docker Desktop is running.

### Step 6: Configure Environment Variables

Open the `server/.env` file.

Example configuration:

```env
PORT=5000
MONGO_URI=
JWT_SECRET=your-secret-key
CLIENT_ORIGIN=http://localhost:5173

ANTHROPIC_API_KEY=
ANTHROPIC_MODEL=claude-sonnet-5-5
```

Replace the secret with a secure value before deployment.

The Anthropic API key is optional. The built-in chatbot intent engine works without it.

### Step 7: Check Project Configuration

Run:

```bash
npm run doctor
```

This checks the Node.js environment, dependencies, configuration, MongoDB connection, and API availability.

### Step 8: Run the Application

Start both frontend and backend using:

```bash
npm run dev
```

The application runs on:

**Frontend:**
```text
http://localhost:5173
```

**Backend:**
```text
http://localhost:5000
```

Open the frontend URL in your browser and register a new account to access the dashboard.

## 🔄 9. Implementation

The AuraHome project is implemented using the MERN Stack with AI and machine learning integration.

### 1. Frontend Implementation

React.js is used to develop the user interface. Different reusable components are created for device management, dashboards, chatbot interaction, energy charts, and 3D visualization.

### 2. Backend Implementation

Node.js and Express.js are used to develop the backend server. REST APIs handle authentication, device management, AI services, and application data.

### 3. Database Implementation

MongoDB is used to store user and smart home device information. Mongoose models define the structure of the database collections.

### 4. AI Chatbot Implementation

The Aura chatbot processes natural language commands using a built-in intent engine. It can identify device-control commands and provide information about energy usage and device maintenance.

Optional Claude API integration provides responses to open-ended questions.

### 5. Predictive Maintenance Implementation

A Logistic Regression machine learning model is trained using the maintenance dataset.

The model analyzes device telemetry information and predicts the probability of a device requiring maintenance.

### 6. Energy Forecasting Implementation

The system uses historical energy consumption data to generate energy usage forecasts and estimate electricity costs.

### 7. 3D Visualization Implementation

Three.js is used to create an interactive three-dimensional home environment where users can visualize and interact with smart home devices.

### 8. Real-Time Communication

Socket.IO is implemented to stream device telemetry and update device information without refreshing the application.

## 🔗 10. Integration

Integration connects the frontend, backend, database, AI services, and real-time communication components.

The project includes:

- **Frontend and Backend Integration:** React communicates with Express REST APIs.
- **Database Integration:** MongoDB stores user and device information.
- **Authentication Integration:** JWT is used for secure user authentication.
- **AI Integration:** The chatbot connects natural language commands with device operations.
- **Machine Learning Integration:** The predictive maintenance model analyzes device information.
- **Energy Integration:** Historical energy data is used for forecasting and cost estimation.
- **Real-Time Integration:** Socket.IO provides live device updates.
- **3D Integration:** Three.js provides interactive home visualization.

## 🧪 11. Testing and Verification

Testing is performed to verify the functionality, reliability, and performance of the application.

### 1. Unit Testing
- Validate input fields.
- Test validation functions.
- Test machine learning model functionality.
- Test chatbot command recognition.

### 2. Integration Testing
- Test authentication APIs.
- Verify device management APIs.
- Test AI service endpoints.
- Verify communication between frontend and backend.

### 3. Functional Testing
- Test user registration and login.
- Test device ON/OFF operations.
- Verify chatbot commands.
- Check energy forecasting.
- Verify predictive maintenance results.

### 4. UI Testing
- Verify dashboard layouts.
- Check interactive buttons.
- Test charts and 3D components.
- Verify navigation and responsiveness.

### 5. Security Testing
- Verify JWT authentication.
- Test password hashing.
- Check input validation.
- Verify protected routes.

### Testing Commands

Run backend and frontend unit tests:

```bash
npm test
```

Run integration tests:

```bash
npm run test:integration
```

Run all tests:

```bash
npm run test:all
```

Note: Integration tests require a working MongoDB connection.

## 🏠 12. Application

The AuraHome system can be used in:

- Smart residential homes.
- Home automation environments.
- Energy monitoring systems.
- Smart device management platforms.
- Predictive maintenance applications.
- Intelligent home assistance systems.

## 🚀 13. Future Enhancements

The project can be enhanced with the following features:

1. Integration with real IoT hardware devices.
2. Voice-controlled smart home automation.
3. Advanced machine learning models.
4. Mobile application development.
5. Smart security camera integration.
6. Automated scheduling of home appliances.
7. Advanced energy optimization.
8. Notification alerts for device failures.
9. Integration with additional smart home platforms.
10. Enhanced AI-based home automation recommendations.

## 🏁 14. Conclusion

AuraHome provides an intelligent and centralized smart home automation platform using modern web technologies, AI, and machine learning.

The system combines real-time device monitoring, AI-powered assistance, predictive maintenance, energy forecasting, and interactive 3D visualization to improve home automation and user convenience.

The project demonstrates the integration of the MERN Stack with intelligent technologies and provides a foundation for developing advanced smart home automation solutions.

---

## 👨‍💻 Project Information

**Project Name:** AuraHome – AI-Powered Smart Home

**Project Type:** Full-Stack Web Application

**Architecture:** MERN Stack

**Frontend:** React.js and Vite

**Backend:** Node.js and Express.js

**Database:** MongoDB

**AI Technology:** Logistic Regression and AI Chatbot

**3D Technology:** Three.js

**Communication:** Socket.IO

**Main Objective:** Intelligent smart home automation and monitoring.

---

⭐ **AuraHome – Making Homes Smarter, Safer, and More Efficient with AI.**
