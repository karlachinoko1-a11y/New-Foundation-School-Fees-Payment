# New Foundation Private School - Fees Management System

A modern school fees management system designed for "New Foundation Private School". 

## Features
- **Dashboard**: High-level overview of collections, students, and outstanding balances.
- **Student Management**: Register and manage student profiles across different sections (Infant, Junior, Standard 8).
- **Payment Processing**: Record payments via Airtel Money, Mpamba, and Banks.
- **Auto-Calculations**: Automatic balance calculation based on section fees and boarding options.
- **Receipts**: Generation of printable payment receipts.
- **Reports**: Daily and monthly collection summaries.

## Tech Stack
- **Frontend**: React 19, Tailwind CSS 4, Lucide Icons.
- **Backend / Database**: Built with Firebase (Firestore & Auth) for real-time synchronization and security.
- **State Management**: React Hooks.

## Setup Instructions

### Environment Variables
Ensure you have the following environment variables configured:
- `GEMINI_API_KEY`: For any AI features (if enabled).
- `FIREBASE_CONFIG`: Configuration for the database integration.

### Installation
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```

### MySQL Integration (Optional Reference)
If you wish to host this using the original PHP/MySQL request, a `schema.sql` file is provided in the root directory. You can import this into your MySQL server. Note that the current implementation is migrated to a modern React + Firebase stack for better security and scalability in cloud environments.

## Fee Structure
- **Infant**: 100,000 MWK
- **Junior**: 150,000 MWK
- **Standard 8**: 160,000 MWK
- **Boarding Add-on**: 500,000 MWK
