import Dashboard from "./pages/Dashboard";
import { FavoritesProvider } from "./context/FavoritesContext";

function App() {

  return (
    <FavoritesProvider>
      <Dashboard />
    </FavoritesProvider>
  )
}

export default App
