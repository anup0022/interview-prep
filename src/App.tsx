import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProgressProvider } from './context/ProgressContext';
import { BookmarkProvider } from './context/BookmarkContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import TopicDetail from './pages/TopicDetail';
import Notes from './pages/Notes';
import MockInterview from './pages/MockInterview';
import RecentQuestions from './pages/RecentQuestions';
import Login from './pages/Login';

export default function App() {
  return (
    <AuthProvider>
      <ProgressProvider>
        <BookmarkProvider>
          <BrowserRouter basename="/interview-prep">
            <Routes>
              <Route path="/login" element={<Layout />}>
                <Route index element={<Login />} />
              </Route>
              <Route element={<Layout />}>
                <Route element={<ProtectedRoute />}>
                  <Route path="/" element={<Home />} />
                  <Route path="/topic/:topicId" element={<TopicDetail />} />
                  <Route path="/notes" element={<Notes />} />
                  <Route path="/interview" element={<MockInterview />} />
                  <Route path="/questions" element={<RecentQuestions />} />
                </Route>
              </Route>
            </Routes>
          </BrowserRouter>
        </BookmarkProvider>
      </ProgressProvider>
    </AuthProvider>
  );
}
