import { BrowserRouter } from "react-router-dom"; // Thêm BrowserRouter vào đây
import AppRouter from "./routes/AppRouter";

function App() {
  return (
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  );
}

export default App;