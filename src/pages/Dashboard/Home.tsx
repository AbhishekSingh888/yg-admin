import LmsMetrics from "../../components/lms/LmsMetrics";
import EnrolledCourses from "../../components/lms/EnrolledCourses";
import RecentLiveClasses from "../../components/lms/RecentLiveClasses";
import ActiveTickets from "../../components/lms/ActiveTickets";
import RecentOrdersLms from "../../components/lms/RecentOrdersLms";
import WelcomeBanner from "../../components/lms/WelcomeBanner";
import QuickLinks from "../../components/lms/QuickLinks";
import PageMeta from "../../components/common/PageMeta";

export default function Home() {
  return (
    <>
      <PageMeta
        title="LMS Dashboard | Yogkulam - Admin Dashboard"
        description="LMS Dashboard for Yogkulam displaying metrics, courses, live classes and more."
      />
      <div className="grid grid-cols-12 gap-4 md:gap-6">

        {/* Welcome Banner */}
        <div className="col-span-12">
          <WelcomeBanner />
        </div>

        {/* Quick Links */}
        <div className="col-span-12">
          <QuickLinks />
        </div>

        {/* Top level metrics */}
        <div className="col-span-12">
          <LmsMetrics />
        </div>

        {/* Enrolled Courses */}
        <div className="col-span-12 xl:col-span-8">
          <EnrolledCourses />
        </div>

        {/* Active Tickets side-by-side with Enrolled Courses on XL screens */}
        <div className="col-span-12 xl:col-span-4">
          <ActiveTickets />
        </div>

        {/* Recent Live Classes and Recent Orders */}
        <div className="col-span-12 xl:col-span-6">
          <RecentLiveClasses />
        </div>

        <div className="col-span-12 xl:col-span-6">
          <RecentOrdersLms />
        </div>

      </div>
    </>
  );
}
