import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { Layout } from "./layout/layout";
import HomePage from "./pages/Home";
import CategoryPage from "./pages/Category";
import ArticleDetail from "./pages/ArticleDetail";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/*" element={<HomePage />} />
          <Route path="/article/:id" element={<ArticleDetail />} />
          <Route path="/category/:id" element={<CategoryPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
