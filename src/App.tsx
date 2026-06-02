import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/appRoutes";
// import { AuthProvider } from "./context/authContext";
// import { ToastContainer } from "react-toastify";

function App() {
  return (
    <BrowserRouter>
      {/* <AuthProvider> */}
        <AppRoutes />
        {/* <ToastContainer position="top-right" autoClose={3000} />
      </AuthProvider> */}

    </BrowserRouter>
  );
}

export default App;
