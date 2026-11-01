import { BrowserRouter } from "react-router-dom"; // Thêm BrowserRouter vào đây
import AppRouter from "./routes/AppRouter";
import PageTransition from './components/transitions/PageTransition';

function App() {
  return (
    <BrowserRouter>
      <PageTransition><AppRouter /></PageTransition>
    </BrowserRouter>
  );
}

export default App;
