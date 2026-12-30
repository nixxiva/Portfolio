import { lazy, Suspense } from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { NotFound } from "./pages/NotFound"

const Room = lazy(() => import("./interactive/Room"))
const Home = lazy(() => import("./pages/Home"))

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div role="status">Loading…</div>}>
        <Routes>
          <Route path="/desktop?" element={<Room />} />
          <Route path="/classic" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
