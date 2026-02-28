import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Dashboard from "./Dashboard";
import CreateBlog from "./CreateBlog";
import EditBlogPost from "./EditBlogPost";

function App() {
  return (
    // Act as a wrapper
    <BrowserRouter>
      <Routes>
        // Each time '/' is entered in address bar, gets redirected to Dashboard
        component
        <Route path="/" element={<Dashboard />}></Route>
        <Route path="/blog/create/" element={<CreateBlog />}></Route>
        <Route path="/blog/edit/:id" element={<EditBlogPost />}></Route>
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
