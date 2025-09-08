# Affordmed - React URL Shortener & Logging Middleware

This project is a submission for the Affordmed frontend developer assessment. It consists of two main parts: a reusable logging middleware and a feature-rich URL shortener web application built with React and TypeScript.

The application allows users to shorten multiple URLs, provides optional custom shortcodes and validity periods, and displays usage statistics, all while managing data on the client-side using Local Storage.



---

## Features

-   **Reusable Logging Middleware**: A standalone module that sends structured logs to a remote API.
-   **URL Shortening**: Shorten up to 5 URLs concurrently.
-   **Customization**: Users can provide optional custom shortcodes and set a validity period (in minutes).
-   **Client-Side Persistence**: All URL data and statistics are stored and managed in the browser's Local Storage.
-   **URL Statistics**: A dedicated page to view all created URLs, their creation/expiry dates, and total click counts.
-   **Client-Side Redirects**: The React application handles the redirection from short links to their original destinations.
-   **Responsive UI**: The interface is built with Material UI for a clean and modern user experience.

---

## Tech Stack

-   **Frontend**: React, TypeScript
-   **UI Library**: Material UI (MUI)
-   **Routing**: React Router DOM
-   **HTTP Client**: Axios
-   **Unique ID Generation**: NanoID

---

## Project Structure

The project is organized into a monorepo-style structure with two distinct packages:

```
affordmed-submission/
├── Logging Middleware/      # The standalone, reusable logging module.
├── frontend-test-submission/ # The main React URL shortener application.
└── README.md
```

---

## Setup & Installation

To run this project locally, follow these steps:

1.  **Clone the repository:**


2.  **Install dependencies for the middleware:**
    ```bash
    cd Logging-Middleware
    npm install
    ```

3.  **Install dependencies for the frontend app:**
    ```bash
    cd ../frontend-test-submission
    npm install
    ```

4.  **Configure Environment Variables:**
    -   In the `frontend-test-submission` directory, create a `.env` file.
    -   Add your API authorization token to the file:
        ```
        REACT_APP_AUTH_TOKEN="your_access_token_here"
        ```

---

## How to Run

1.  Navigate to the frontend application's directory:
    ```bash
    cd frontend-test-submission
    ```

2.  Start the React development server:
    ```bash
    npm start
    ```

3.  Open your browser and go to `http://localhost:3000`.