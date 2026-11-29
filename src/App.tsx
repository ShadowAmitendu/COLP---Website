import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { FormsPage } from './pages/FormsPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

  return (
    <ThemeProvider>
      <BrowserRouter basename={basename}>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/documents" element={<DocumentsPage />} />
            <Route path="/forms" element={<FormsPage />} />

            {/* Preserve legacy static HTML URLs */}
            <Route path="/index.html" element={<Navigate to="/" replace />} />
            <Route path="/layouts/about.html" element={<Navigate to="/about" replace />} />
            <Route path="/layouts/documents.html" element={<Navigate to="/documents" replace />} />
            <Route path="/layouts/forms.html" element={<Navigate to="/forms" replace />} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
