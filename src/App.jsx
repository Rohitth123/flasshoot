import { BrowserRouter, Routes, Route } from "react-router-dom";
import Posts from "./pages/Posts";
import Comments from "./pages/Comments";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Posts />} />
        <Route path="/comments/:id" element={<Comments />} />
      </Routes>
    </BrowserRouter>
  );
}
