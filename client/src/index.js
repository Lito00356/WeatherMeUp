import ReactDOM from "react-dom/client";
import "./css/main.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Weather from "./components/Weather";
import { FavoriteWeather } from "./components/Fovorites";

const queryClient = new QueryClient();

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <QueryClientProvider client={queryClient}>
    <Weather />
    <FavoriteWeather />
  </QueryClientProvider>
);
