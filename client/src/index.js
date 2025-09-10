import ReactDOM from "react-dom/client";
import "./css/main.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Weather from "./components/Weather";

const queryClient = new QueryClient();

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <QueryClientProvider client={queryClient}>
    <Weather />
  </QueryClientProvider>
);
