# FocusFlow - AI-Powered Task Manager

A full-stack task management application with Generative AI integration to help you break down complex tasks into manageable sub-tasks.

## Tech Stack
- **Backend:** Spring Boot 3, MongoDB, Spring Security
- **Frontend:** Next.js 15, Tailwind CSS, Lucide React, Framer Motion
- **AI Integration:** Google Gemini Pro API

## Prerequisites
- Java 17 or higher
- Node.js 18 or higher
- MongoDB (running locally on `mongodb://localhost:27017/taskdb`)

## Getting Started

### 1. Backend Setup
1. Navigate to the `backend` directory.
2. Open `src/main/resources/application.properties`.
3. (Optional) Add your Gemini API Key: `gemini.api.key=YOUR_API_KEY`.
4. Run the application using Maven:
   ```bash
   mvn spring-boot:run
   ```

### 2. Frontend Setup
1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Functional Features
- **Authentication:** Secure Register and Login flow.
- **Task Management:** Create, Read, Update, and Delete tasks.
- **AI Integration:** Click the "Sparkle" icon on any task to generate 3-5 sub-tasks automatically based on the task description.
- **Responsive Design:** Premium dark-themed UI with glassmorphism effects.

## Architecture Decisions
- **Spring Boot:** Chosen for its robust ecosystem and seamless MongoDB integration via Spring Data.
- **Next.js (App Router):** Provides excellent performance and a modern developer experience.
- **Lombok:** Used to reduce boilerplate code in Java models and DTOs.
- **Gemini API:** Integrated via a custom `AiService` using `RestTemplate` for seamless content generation.
- **Tailwind CSS:** Used for crafting a premium, responsive UI without a heavy CSS framework.
