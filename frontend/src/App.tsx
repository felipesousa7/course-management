import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ThemeProvider } from 'styled-components';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { store } from './store';
import { GlobalStyle } from './styles/GlobalStyle';
import { theme } from './styles/theme';
import { Layout } from './components/layout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { NotificationManager } from './components/common/NotificationManager';
import { Dashboard } from './pages/Dashboard';
import { PeoplePage } from './pages/People';
import { CoursesPage } from './pages/Courses';
import { EnrollmentsPage } from './pages/Enrollments';
import { Login } from './pages/Login';
import { Register } from './pages/Register';

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <GlobalStyle />
        <Router>
          <NotificationManager />
          <Routes>
            {/* Rotas públicas */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Rotas protegidas */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Layout title="Dashboard"><Dashboard /></Layout>
              </ProtectedRoute>
            } />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/people" element={
              <ProtectedRoute>
                <Layout title="Gerenciar Pessoas"><PeoplePage /></Layout>
              </ProtectedRoute>
            } />
            <Route path="/courses" element={
              <ProtectedRoute>
                <Layout title="Gerenciar Cursos"><CoursesPage /></Layout>
              </ProtectedRoute>
            } />
            <Route path="/enrollments" element={
              <ProtectedRoute>
                <Layout title="Gerenciar Inscrições"><EnrollmentsPage /></Layout>
              </ProtectedRoute>
            } />
          </Routes>
          <ToastContainer
            position="top-center"
            autoClose={4000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="colored"
          />
        </Router>
      </ThemeProvider>
    </Provider>
  );
}

export default App;