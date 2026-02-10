## Setup Instructions

### Prerequisites
- Node.js (v16 or higher recommended)
- npm or yarn package manager

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd /typescript-assessment
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

   This will install:
   - TypeScript
   - Jest 
   - ts-jest

## Running the Code

### Build the project:
```bash
npm run build
```
This compiles TypeScript files to JavaScript in the `dist/` directory.

### Run the example:
```bash
node dist/index.js
```

This will execute the example usage from `src/index.ts` and display the merged result.

## Running Unit Tests

### Run all tests:
```bash
npm test
```