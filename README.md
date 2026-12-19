# 🏠 AuraHome – AI-Powered Smart Home Automation System

<p align="center">
  <b>Intelligent Home Automation Using MERN Stack, Artificial Intelligence and Machine Learning</b>
</p>

## 📌 1. Project Overview

AuraHome is an AI-powered smart home automation web application developed using the MERN Stack (MongoDB, Express.js, React.js, and Node.js). The system provides an intelligent platform to monitor, control, and manage smart home devices through an interactive dashboard.

The application integrates Artificial Intelligence (AI) and Machine Learning (ML) to provide predictive device maintenance, energy consumption forecasting, and an AI-powered chatbot assistant called **Aura**.

It also provides real-time device monitoring, interactive 3D home visualization, device status updates, and energy usage analysis to improve home automation, convenience, and energy efficiency.

## 🎯 2. Problem Statement

Traditional home automation systems often provide limited device monitoring and manual control capabilities. Users may find it difficult to manage multiple smart devices, monitor electricity consumption, identify device failures, and maintain efficient home operations.

Therefore, an intelligent and centralized smart home automation system is required to integrate device management, real-time monitoring, predictive maintenance, and energy forecasting into a single application.

AuraHome addresses these challenges by combining MERN Stack technology with AI and ML techniques.

## 🔍 3. Research Gap

Existing smart home applications commonly focus on basic device control and monitoring. However, several areas can be improved:

- Limited integration of predictive maintenance capabilities.
- Lack of intelligent energy consumption forecasting.
- Limited interaction between users and smart home devices.
- Insufficient visualization of device health and operating conditions.
- Need for a centralized platform to manage multiple smart home devices.

**Proposed Solution:** AuraHome integrates real-time monitoring, AI-based predictive maintenance, energy forecasting, an intelligent chatbot, and interactive 3D visualization into one centralized smart home platform.

## 🎯 4. Project Objectives

1. To develop an intelligent smart home automation system using the MERN Stack.
2. To provide centralized monitoring and control of smart home devices.
3. To implement real-time device status updates using Socket.IO.
4. To predict possible device maintenance requirements using Machine Learning.
5. To forecast energy consumption and estimated electricity costs.
6. To develop an AI-powered chatbot for natural-language interaction.
7. To provide interactive 3D visualization of the smart home environment.
8. To improve user convenience, device management, and energy awareness.

## ⚙️ 5. Proposed System

The proposed system consists of the following major modules:

### 5.1 User Authentication
- User registration and login.
- Password encryption using bcrypt.
- JWT-based authentication.
- Protected application routes.

### 5.2 Smart Device Management
- Add and manage smart home devices.
- Monitor device status.
- Turn devices ON and OFF.
- Update device settings.
- Manage devices according to rooms.

### 5.3 AI-Based Predictive Maintenance
- Uses Logistic Regression Machine Learning.
- Analyzes device runtime, temperature, vibration, current, and error count.
- Predicts the probability of requiring maintenance.
- Displays device health scores and maintenance recommendations.

### 5.4 Energy Consumption Forecasting
- Analyzes historical energy usage data.
- Forecasts energy consumption for the next 24 hours.
- Calculates estimated electricity costs in INR.
- Displays energy information using charts.

### 5.5 AI Chatbot – Aura
- Provides an intelligent chatbot interface.
- Understands smart home control commands.
- Supports device operations through natural language.
- Answers energy and maintenance-related questions.
- Supports Claude-powered responses when an Anthropic API key is configured.

### 5.6 Real-Time Monitoring
- Uses Socket.IO for real-time communication.
- Updates device information without refreshing the page.
- Displays device health and operating status.

### 5.7 Interactive 3D Home Visualization
- Uses Three.js for 3D visualization.
- Displays an interactive home environment.
- Provides interactive smart device controls.
- Includes an animated 3D AI assistant.

## 🛠️ 6. Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Programming | JavaScript, TypeScript |
| AI/ML | Logistic Regression, Predictive Analytics |
| AI Integration | Claude API (Optional) |
| Real-Time Communication | Socket.IO |
| 3D Visualization | Three.js |
| Charts | Recharts |
| State Management | Context API, Redux Toolkit, Zustand |
| Authentication | JWT, bcrypt |
| Testing | Jest, Vitest, Supertest |
| Development Tools | Visual Studio Code, npm |
| Deployment | Docker, Render, Vercel |

## 🏗️ 7. System Architecture

The application follows a client-server architecture.

1. **User Interface:** React.js provides the interactive dashboard.
2. **API Layer:** Express.js handles client requests.
3. **Application Server:** Node.js processes application logic.
4. **Database:** MongoDB stores user accounts and device information.
5. **AI/ML Services:** Predictive maintenance and energy forecasting process relevant data.
6. **Real-Time Communication:** Socket.IO delivers live device updates.
7. **AI Assistant:** Aura processes natural-language commands and provides responses.

## 🔄 8. Implementation Methodology

The project is implemented through the following stages:

1. Requirement analysis and system design.
2. Frontend development using React.js.
3. Backend API development using Node.js and Express.js.
4. MongoDB database integration.
5. User authentication and authorization.
6. Smart device management implementation.
7. Machine Learning model development for predictive maintenance.
8. Energy forecasting implementation.
9. AI chatbot integration.
10. Real-time communication using Socket.IO.
11. Interactive 3D home visualization.
12. Application integration and testing.

## 🔗 9. Integration and Testing

Different application modules are integrated to provide a unified smart home automation platform.

**Integration:**
- React frontend connected to Express backend APIs.
- Express backend integrated with MongoDB using Mongoose.
- JWT authentication integrated with protected routes.
- Socket.IO integrated for real-time device updates.
- ML services integrated with device telemetry.
- AI chatbot integrated with device control and energy services.
- Three.js integrated into the frontend for 3D visualization.

**Testing:**

The project includes:

- Unit testing for input validation.
- Machine Learning model testing.
- Chatbot intent testing.
- API integration testing.
- Frontend testing using Vitest.
- Application build and TypeScript checks.

Commands:

```bash
npm test
npm run test:integration
npm run test:all
npm run build
npm run typecheck
```

## 💻 10. Installation and Setup

Follow these steps to run AuraHome in Visual Studio Code.

### Step 1: Install Required Software

Install the following:

- Visual Studio Code
- Node.js (Node 20 recommended)
- npm
- MongoDB (optional if using embedded MongoDB)
- Git (optional)

### Step 2: Extract the Project

1. Download the AuraHome project ZIP file.
2. Extract the ZIP folder.
3. Open Visual Studio Code.
4. Select **File → Open Folder**.
5. Select the extracted `aurahome` project folder.

### Step 3: Open the Terminal

In VS Code, select:

**Terminal → New Terminal**

### Step 4: Install Root Dependencies

```bash
npm install
```

### Step 5: Install Frontend and Backend Dependencies

```bash
npm run install:all
```

This command installs the frontend and backend dependencies and initializes the server environment file.

### Step 6: Configure MongoDB

Run:

```bash
npm run setup:db
```

Follow the instructions to configure your preferred database:

- MongoDB Atlas
- Local MongoDB
- Embedded MongoDB

The project also supports Docker-based MongoDB.

### Step 7: Configure Environment Variables

Open:

`server/.env`

Example configuration:

```env
PORT=5000
MONGO_URI=
JWT_SECRET=change-me-in-production
CLIENT_ORIGIN=http://localhost:3000
ANTHROPIC_API_KEY=
ANTHROPIC_MODEL=claude-sonnet-5-5
```

Keep the Anthropic API key optional. The built-in chatbot intent engine works without it.

For production, replace the JWT secret with a secure value.

### Step 8: Check Project Configuration

```bash
npm run doctor
```

This command checks the development environment and helps identify configuration problems.

### Step 9: Run the Application

```bash
npm run dev
```

This starts both the backend server and frontend development server.

### Step 10: Open the Application

Open your browser and visit:

**http://localhost:3000**

Create a new account or log in to access the smart home dashboard.

The application seeds nine demo devices when a new account is registered.

## 📂 11. Project Structure

```text
aurahome/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── AuthPage.jsx
│   │   │   ├── ChatBot.jsx
│   │   │   ├── DeviceCard.jsx
│   │   │   ├── EnergyChart.jsx
│   │   │   ├── HomeScene3D.jsx
│   │   │   └── MaintenancePanel.jsx
│   │   │
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── lab/
│   │   ├── App.jsx
│   │   └── styles.css
│   │
│   └── tests/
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
│   ├── .env.example
│   └── package.json
│
├── dataset/
│   ├── energy_usage.csv
│   ├── maintenance_data.csv
│   └── devices_seed.json
│
├── scripts/
├── docker-compose.yml
├── package.json
└── README.md
```

## 🚀 12. Applications

AuraHome can be used in the following areas:

- Smart residential home automation.
- Intelligent lighting and temperature control.
- Energy consumption monitoring.
- Predictive maintenance of smart appliances.
- Centralized device management.
- AI-assisted home operations.
- Smart home research and educational demonstrations.

## 🌟 13. Advantages

- Centralized smart home management.
- Real-time device monitoring.
- Intelligent maintenance predictions.
- Energy usage forecasting.
- Natural-language device control.
- Interactive 3D home visualization.
- Secure user authentication.
- Responsive user interface.

## 🔮 14. Future Enhancements

- Integration with physical IoT hardware.
- Support for additional smart home sensors.
- Advanced deep learning prediction models.
- Voice-controlled home automation.
- Mobile application development.
- Enhanced energy optimization.
- Integration with additional smart home platforms.

## 📊 15. Expected Outcome

The expected outcome is a centralized AI-powered smart home automation application that allows users to monitor and control devices, predict possible maintenance requirements, analyze energy consumption, and interact with an intelligent chatbot.

The system demonstrates how MERN Stack development, Artificial Intelligence, Machine Learning, and real-time communication can be combined to develop an intelligent home automation solution.

## 👨‍💻 16. Conclusion

AuraHome demonstrates the integration of modern web technologies with Artificial Intelligence and Machine Learning to improve smart home management.

By combining real-time device monitoring, predictive maintenance, energy forecasting, chatbot assistance, and interactive 3D visualization, the project provides a comprehensive smart home automation platform.

The project also demonstrates practical implementation of full-stack web development, database integration, authentication, API development, AI/ML concepts, and software testing.

---

⭐ **AuraHome – Making Homes Smarter, Safer, and More Intelligent!** 🏠
