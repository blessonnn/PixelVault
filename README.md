# PixelVault

PixelVault is a secure steganography tool that allows you to hide secret text messages within images. It features a modern, clean web interface and a powerful Python backend.

## Prerequisites

Before you begin, ensure you have the following installed on your computer:

- **Python 3.8+**: [Download Python](https://www.python.org/downloads/)
- **Node.js 16+**: [Download Node.js](https://nodejs.org/)

## Installation

### 1. Backend Setup (Python)

Open a terminal in the project root and navigate to the `backend` folder:

```bash
cd backend
```

Create a virtual environment (recommended):

```bash
# Windows
python -m venv venv
.\venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

### 2. Frontend Setup (React/Vite)

Open a new terminal window (keep the backend one open) and navigate to the `frontend` folder:

```bash
cd frontend
```

Install the Node.js packages:

```bash
npm install
```

## Running the Application

You need to run **both** the backend and frontend servers simultaneously in separate terminal windows.

### Step 1: Start the Backend Server

Result: The API will run at `http://127.0.0.1:8000`

```bash
# In your backend terminal
python main.py
```

### Step 2: Start the Frontend Server

Result: The web app will run at `http://localhost:5173`

```bash
# In your frontend terminal
npm run dev
```

## Usage

1.  Open your browser and go to `http://localhost:5173`.
2.  **To Hide a Message**:
    - Select "Encode" mode.
    - Drag and drop an image.
    - Type your secret message.
    - Click "Hide Message" and download the resulting image.
3.  **To Reveal a Message**:
    - Select "Decode" mode.
    - Upload an image containing a hidden message.
    - Click "Reveal Message" to see the secret text.
