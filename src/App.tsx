import { BrowserRouter as Router, Routes, Route } from "react-router";
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import NotFound from "./pages/OtherPage/NotFound";
import UserProfiles from "./pages/Profile/UserProfile/UserProfilesPage";
import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";
import Home from "./pages/Dashboard/Home";
import AcknowledgementSlip from "./pages/Dashboard/AcknowledgementSlip";
import ViewResult from "./pages/Dashboard/ViewResult";
import ResultDetail from "./pages/Dashboard/ResultDetail";

// Orders & Subscriptions
import Orders from "./pages/OrdersSubscriptions/Orders";
import OrderDetail from "./pages/OrdersSubscriptions/OrderDetail";
import Payments from "./pages/OrdersSubscriptions/Payments";
import Subscriptions from "./pages/OrdersSubscriptions/Subscriptions";

// E-Learning
import LearningPage from "./pages/ELearning/LearningPage";
import Assignments from "./pages/ELearning/Assignments";
import VideoHistory from "./pages/ELearning/VideoHistory";
import MyNotes from "./pages/ELearning/MyNotes";
import CourseDetails from "./pages/ELearning/CourseDetails";

// Quizzes
import QuizList from "./pages/Quizzes/QuizList";
import QuizResults from "./pages/Quizzes/QuizResults";
import StartQuiz from "./pages/Quizzes/StartQuiz";

// Help & Support
import Feedback from "./pages/HelpSupport/Feedback";
import Faqs from "./pages/HelpSupport/Faqs";
import TicketHistory from "./pages/HelpSupport/TicketHistory";

// Certificates
import Certificates from "./pages/Certificates/Certificates";

// Settings
import AddressBook from "./pages/Settings/AddressBook";
import ChangePassword from "./pages/Settings/ChangePassword";
import UploadDocuments from "./pages/Settings/UploadDocuments";

export default function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Dashboard Layout */}
          <Route element={<AppLayout />}>
            <Route index path="/" element={<Home />} />
            <Route path="/profile" element={<UserProfiles />} />
            <Route path="/acknowledgement-slip" element={<AcknowledgementSlip />} />
            <Route path="/view-results" element={<ViewResult />} />
            <Route path="/result-detail/:id" element={<ResultDetail />} />

            {/* Orders & Subscriptions */}
            <Route path="/orders" element={<Orders />} />
            <Route path="/order-detail/:id" element={<OrderDetail />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/subscriptions" element={<Subscriptions />} />

            {/* E-Learning */}
            <Route path="/learning-page" element={<LearningPage />} />
            <Route path="/assignments" element={<Assignments />} />
            <Route path="/video-history" element={<VideoHistory />} />
            <Route path="/my-notes" element={<MyNotes />} />
            <Route path="/courses/:courseId" element={<CourseDetails />} />
            <Route path="/video/:courseId" element={<CourseDetails />} />

            {/* Quizzes */}
            <Route path="/quiz" element={<QuizList />} />
            <Route path="/quiz/:slug" element={<StartQuiz />} />
            <Route path="/quiz-results" element={<QuizResults />} />

            {/* Help & Support */}
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/faqs" element={<Faqs />} />
            <Route path="/tickets" element={<TicketHistory />} />

            {/* Certificates */}
            <Route path="/certificates" element={<Certificates />} />

            {/* Settings */}
            <Route path="/address-book" element={<AddressBook />} />
            <Route path="/change-password" element={<ChangePassword />} />
            <Route path="/upload-documents" element={<UploadDocuments />} />
          </Route>

          {/* Auth Layout */}
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />

          {/* Fallback Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </>
  );
}
