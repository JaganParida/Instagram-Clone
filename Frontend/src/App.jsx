import { RouterProvider } from "react-router";
import "./style.scss";
import { AuthProvider } from "./features/auth/auth.context";
import { router } from "./app.routes";
import { PostContextProvider } from "./features/post/post.context";

function App() {
  return (
    <AuthProvider>
      <PostContextProvider>
        <RouterProvider router={router} />
      </PostContextProvider>
    </AuthProvider>
  );
}

export default App;
