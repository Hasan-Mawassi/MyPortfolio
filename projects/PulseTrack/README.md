# PulseTrack – Remote Patient Monitoring Platform

A full-stack remote patient monitoring platform built with **Next.js App Router**, **PostgreSQL**, **Prisma**, and **FHIR R4** integration. PulseTrack enables clinicians to manage diabetic patients, send digital self-assessment questionnaires, import laboratory results, monitor patient progress through dashboards, synchronize with a national FHIR server, and generate AI-assisted patient summaries.

---

# Live Demo

**Application:** _([Pulse Track Live Demo](https://pulse-track-uchs.vercel.app/))_

**Demo Account**

Email:

```text
doctor@pulsetrack.com
```

Password:

```text
Password123!
```

---

# Tech Stack

## Frontend

- Next.js 15 (App Router)
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Recharts

## Backend

- Next.js Server Actions
- Route Handlers
- Prisma ORM
- PostgreSQL (Neon)

## Authentication

- Auth.js

## Email

- Resend

## AI

- LangChain
- Google Gemini
- Groq
- Zod Structured Output

## Integration

- HAPI FHIR R4

---

# Project Setup

## 1. Clone Repository

```bash
git clone <repository-url>

cd PulseTrack
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Create Environment Variables

Create

```text
.env
```

copy .example.env

```env
copy .example.env to .env
```

---

## 4. Run Database Migrations

```bash
npx prisma migrate deploy
```

or

```bash
npx prisma migrate dev
```

---

## 5. Generate Prisma Client

```bash
npx prisma generate
```

---

## 6. Seed Database (Create the User)

```bash
npx prisma db seed

```
will create email and password printed on the cli

---

## 7. Start Development Server

```bash
npm run dev
```

Application will be available at

```text
http://localhost:3000
```

---

# Folder Structure

```text
app
│
├── actions
├── api
├── dashboard
├── patients
├── services
│      ├── ai
│      └── fhir
│
components
lib
prisma
public
```

---

# Architecture

## Overall System Architecture

> **Add architecture diagram here**


![Alt Text Description](./public/readme/websiteArchi.png)



---

## ER Diagram

> **Add ERD here**

![Alt Text Description](./public/readme/prisma-uml.png)

---

# Tier 1 - Core Platform

---

# Authentication

Implemented using **Auth.js**.

Features:

- Secure clinician login
- Protected dashboard routes
- Server-side session validation
- Authorization using Server Actions
- Password hashing
- Secure cookies

---

# Patient Management

Implemented complete CRUD operations.

Features

- Create patient
- Update patient
- Delete patient
- Search patients
- Pagination
- Unique MRN validation
- Form validation using Zod
- Optimistic UI updates

---

# Email Questionnaire

Implemented complete DSMA-8 assessment workflow.

Workflow

```
👨‍⚕️ Clinician
      ↓
📧 Send Assessment
      ↓
✉️ Email Sent
      ↓
🔗 Patient Opens Token Link
      ↓
📝 Fill Questionnaire
      ↓
✅ Validation
      ↓
🧮 Score Calculation
      ↓
⚠️ Risk Band Calculation
      ↓
💾 Assessment Stored
      ↓
📊 Clinician Dashboard Updated
```

Features

- Single-use assessment links
- 7-day expiration
- Automatic risk calculation
- Score history
- Assessment status tracking

Status flow

```text
📤 Sent
    │
    ▼
┌───────────────────┐
│                   │
▼                   ▼
✅ Completed      ⌛ Expired
```

---

# CSV Laboratory Upload

Implemented complete CSV validation pipeline.

Validation includes

- Missing required fields
- Unknown MRN
- Unknown laboratory code
- Future dates
- Invalid dates
- Duplicate rows inside CSV
- Duplicate records already stored
- Numeric validation
- Partial import

Features

- Validation report
- Row-level rejection reasons
- Duplicate protection
- Automatic Observation synchronization to FHIR
- Downloadable CSV template

---

# Dashboards

Two dashboards are available.

---

## Clinic Dashboard

Provides an overview of the clinic.

Charts

- KPI Cards
- Assessment Workflow Progress
- Patient Risk Distribution
- Recent Laboratory Uploads
- Completion Rate

Features

- Date range filters
- Responsive charts
- Empty states
- Loading skeletons
- Error states
- Server-side data fetching

---

## Patient Dashboard

Provides patient-specific analytics.

Charts

- Glucose Trend
- HbA1c Trend
- Assessment Score Trend

Features

- Time-series charts
- Clinical reference ranges
- AI summary generation
- Assessment history
- Latest laboratory values
- Responsive layout
- Empty states
- Loading skeletons
- Error states

---

## Dashboard UX

Every dashboard component implements:

- Server-side data fetching
- Loading skeletons
- Graceful empty states
- Error handling
- Responsive layouts
- Optimized rendering

---

# Tier 2 - FHIR Integration

Implemented complete FHIR R4 integration.

---

## Push Integration

Automatically synchronizes local data to the national FHIR server.

Patient synchronization

```text
👤 Local Patient
      │
      ▼
🗂️ FHIR Mapper
      │
      ▼
🔄 FHIR Service
      │
      ▼
🏥 National HAPI FHIR Server
```

Observation synchronization

```text
📄 CSV Import
      │
      ▼
🧪 Observation Mapper
      │
      ▼
🔄 FHIR Service
      │
      ▼
📊 FHIR Observation Resource
```

Features

- Conditional Patient Create
- Observation Push
- Automatic retries
- Sync status tracking
- Failure logging
- Repository pattern
- Mapper layer

---

### Pull Integration Workflow

```text
🏥 National HAPI FHIR Server
      │
      ▼
🔍 Search Patient by MRN
      │
      ▼
🧪 Retrieve Patient Observations
      │
      ▼
📄 Follow Bundle Pagination
      │
      ▼
💾 Import into Local PostgreSQL Database
      │
      ▼
📊 Dashboards Updated
```
Features

- Historical patient import
- Historical observations
- Pagination support
- Duplicate prevention
- Local upsert

---

## FHIR Architecture

> **architecture**

![Alt Text Description](./public/readme/FHIRArchi.png)

---

# Tier 3 - AI Clinical Assistant

Implemented an AI-powered clinical patient summary.

The AI feature generates a structured summary using only locally stored patient data.

The AI never queries the FHIR server during summary generation.

---

### AI Workflow

```text
👤 Patient
      │
      ▼
🗄️ Patient Repository
      │
      ▼
📋 Patient Context Tool
      │
      ▼
⚠️ Risk Analysis Tool
      │
      ▼
📝 Prompt Builder
      │
      ▼
🎯 AI Orchestrator
      │
      ▼
🤖 LLM Provider
(Gemini → Groq Fallback)
      │
      ▼
📦 Structured Output
      │
      ▼
👨‍⚕️ Clinician Summary
```

---

## AI Architecture

Built using **LangChain**.

Components

### AI Orchestrator

Responsible for

- Selecting providers
- Provider fallback
- Failure handling
- Central orchestration

---

### Providers

Implemented providers

- Google Gemini
- Groq

### AI Provider Fallback

```text
🤖 Gemini
      │
      ▼
❌ Failure
      │
      ▼
🤖 Groq
      │
      ▼
✅ Success
```
---

### Prompt Builder

Creates structured prompts using

- Patient demographics
- Laboratory history
- Assessment history
- Risk analysis

The prompt explicitly instructs the model to

- Never diagnose
- Never invent data
- State when information is missing
- Produce concise clinician-friendly summaries

---

### Patient Context Tool

Aggregates

- Patient demographics
- Latest assessment
- Glucose history
- HbA1c history
- Blood pressure history

---

### Risk Analysis Tool

Performs deterministic rule-based analysis before invoking AI.

Evaluates

- HbA1c
- Glucose
- Blood Pressure
- Assessment score

Produces

- Risk level
- Trend analysis
- Clinical alerts

---

### Structured Output

Uses LangChain Structured Output with Zod.

Ensures every response follows the same schema.

Example

```ts
{
  summary,
  concerns,
  recommendations
}
```

---

## AI Safety

Implemented safeguards

- Uses only local database data
- No hallucinated patient values
- Prompt guardrails
- Deterministic preprocessing
- Structured output validation
- Missing data detection
- Low-temperature inference

---

# Repository Architecture

Database access follows the Repository Pattern.

```
Server Action

↓

Service

↓

Repository

↓

Prisma

↓

PostgreSQL
```

Benefits

- Separation of concerns
- Easier testing
- Cleaner services
- Reusable queries
- Better maintainability

---

# Design Decisions

## Why Next.js App Router?

- Unified frontend/backend
- Server Actions
- Streaming
- Better DX

---

## Why Prisma?

- Excellent TypeScript support
- Strong migrations
- Type-safe queries

---

## Why LangChain?

- Provider abstraction
- Structured outputs
- Prompt templates
- Easy orchestration
- Extensible architecture

---

## Why Repository Pattern?

- Database logic centralized
- Easier unit testing
- Cleaner business logic
- Better separation of concerns

---

# Error Handling

Implemented throughout the application.

Examples

- Unauthorized requests
- Invalid forms
- CSV validation failures
- Email failures
- FHIR synchronization failures
- AI provider failures
- Database errors

---

# Loading States

Every asynchronous page includes

- Skeleton loaders
- Progressive rendering
- Disabled action buttons
- Optimistic UI where appropriate

---

# Empty States

Designed for

- No patients
- No assessments
- No laboratory results
- No dashboard data
- No AI summary

---

# Screenshots

# Error States

## Authentication

> Add screenshot

![Alt Text Description](./public/readme/loginInvaled.png)

---

## Dashboard Error State

> Add screenshot

![Alt Text Description](./public/readme/charerrorstate.png)

---

## CSV Validation Errors

> Add screenshot

![Alt Text Description](./public/readme/csvupload.png)


---




---





# Future Improvements

- AI response caching
- Background job queue for FHIR synchronization
- Scheduled assessment reminders
- Real-time dashboard updates
- Audit logs
- Multi-clinic support
- Role-based permissions
- Unit and integration testing
- AI conversation history
- Clinical guideline RAG support

---

# License

This project was developed as part of the **Capadev Software Engineer Challenge**.