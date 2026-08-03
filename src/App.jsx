import { WorkspaceProvider } from "./context/WorkspaceContext";
import { Routes } from "./routes";
import "./App.css";

function App() {
  return (
    <WorkspaceProvider>
      <Routes />
    </WorkspaceProvider>
  );
}

export default App;
