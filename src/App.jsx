import { lazy, Suspense } from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
// import { Toaster } from "@/components/ui/toaster";

const Room = lazy(() => import("./interactive/Room"))

function App() {

  return (
  <>
    {/* <Toaster /> */}
    <BrowserRouter>
      <Routes>
        <Route
          path="/desktop?"
          element={
        <Suspense fallback="Loading room...">
          <Room />
        </Suspense>
      }
    />
  <Route path="/classic" element={<Home />} />
  <Route path="*" element={<NotFound />} />
</Routes>
    </BrowserRouter>
  </>
  );
}

export default App
