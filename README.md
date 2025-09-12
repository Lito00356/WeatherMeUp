# Weather App

This project is a weather application that allows users to view the current weather and temperature for a selected city. It is built using React for the front-end and Express.js for the back-end.

## Project Structure

```
root/
│
├── client/                # Frontend React application
│   ├── public/            # Static assets (index.html, manifest)
│   ├── src/
│   │   ├── components/    # React UI components
│   │   │   ├── Favorites.jsx
│   │   │   ├── Search.jsx
│   │   │   └── WeatherCard.jsx
│   │   ├── css/           # CSS styles, modularized by concern
│   │   │   ├── button.css
│   │   │   ├── icons.css
│   │   │   ├── main.css
│   │   │   ├── reset.css
│   │   │   ├── root.css
│   │   │   ├── search.css
│   │   │   └── weatherCard.css
│   │   ├── queries/       # Data fetching logic
│   │   │   └── fetchdata.jsx
│   │   ├── App.jsx        # Main React component
│   │   ├── index.js       # App entry point
│   │   └── reportWebVitals.js # Performance metrics
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
│
├── server/                # Backend Node.js application
│   ├── .env               # Environment variables
│   ├── .env-defaults      # Default environment variables
│   ├── index.js           # Server entry point
│   ├── package.json
│   ├── package-lock.json
│   ├── .gitignore
│   └── README.md
│
├── .gitignore
└── README.md              # (You are here)
```

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Installation

1. Clone the repository:

   ```
   git clone <repository-url>
   cd weathermeup
   ```

2. Install dependencies for the client:

   ```
   cd client
   npm install
   ```

3. Install dependencies for the server:

   ```
   cd server
   npm install
   ```

### Running the Application

1. Start the Express server:

   ```
   cd server
   npm start
   ```

2. Start the React application:

   ```
   cd client
   npm start
   ```

3. Or alternitively you can stay in the root folder, this wil start both at the same time:

   ```
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000` to view the application.

### License

This project is licensed under the MIT License.
