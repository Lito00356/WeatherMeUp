# Weather App

This project is a weather application that allows users to view the current weather and temperature for a selected city. It is built using React for the front-end and Express.js for the back-end.

## Project Structure

```
weather-app
├── client
│   ├── public
│   │   └── index.html
│   └── src
│       ├── App.jsx
│       ├── components
│       │   └── WeatherDisplay.jsx
│       └── index.js
├── server
│   ├── controllers
│   │   └── weatherController.js
│   ├── routes
│   │   └── weatherRoutes.js
│   ├── app.js
│   └── package.json
├── package.json
└── README.md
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

3. Open your browser and navigate to `http://localhost:3000` to view the application.

### Usage

### Contributing

Feel free to submit issues or pull requests if you have suggestions or improvements for the project.

### License

This project is licensed under the MIT License.
