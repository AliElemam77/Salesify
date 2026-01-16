import { RouterProvider } from "react-router-dom";
import router from "./AppRouter/AppRouter";
import { Toaster } from "sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { FaCheck, FaTimes } from "react-icons/fa";
import ForbiddenModal from "./shared/components/common/ForbiddenModal/ForbiddenModal";
const queryClient = new QueryClient();

function App() {
  return (
    <>
      <ForbiddenModal />
      <QueryClientProvider client={queryClient}>
        <Toaster
          position="bottom-left"
          duration={5000}
          icons={{
            close: <FaTimes />,
            info: <FaTimes size={20} color="blue" />,
            success: <FaCheck size={20} color="green" />,
            error: <FaTimes size={20} color="red" />,
            warning: <FaTimes size={20} color="yellow" />,
          }}
        />
        <RouterProvider router={router} />
      </QueryClientProvider>
    </>
  );
}

export default App;
