import PageBreadcrumb from "../components/common/PageBreadCrumb";
import UserMetaCard from "../components/UserProfile/UserMetaCard";
import UserInfoCard from "../components/UserProfile/UserInfoCard";
import UserAddressCard from "../components/UserProfile/UserAddressCard";
import UserFinanceCard from "../components/UserProfile/UserFinanceCard";
import UserDocumentCard from "../components/UserProfile/UserDocumentCard";
import UserActivityCard from "../components/UserProfile/UserActivityCard";
import PageMeta from "../components/common/PageMeta";
import { useEffect, useState } from "react";
import { getUserProfile, UserProfileResponse } from "../services/users.api";

export default function UserProfiles() {
  const [user, setUser] = useState<UserProfileResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const profile = await getUserProfile();
        setUser(profile);
      } catch (error) {
        console.error("Failed to fetch user profile:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-10 h-10 border-4 border-blue-500 rounded-full border-t-transparent animate-spin"></div>
      </div>
    );
  }

  return (
    <>
      <PageMeta
        title="React.js Profile Dashboard | Yogkulam - Next.js Admin Dashboard Template"
        description="This is React.js Profile Dashboard page for Yogkulam - React.js Tailwind CSS Admin Dashboard Template"
      />
      <PageBreadcrumb pageTitle="Profile" />
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
        <h3 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-7">
          Profile
        </h3>
        <div className="space-y-6">
          <UserMetaCard user={user?.data} />
          <UserFinanceCard user={user?.data} />
          <UserInfoCard user={user?.data} />
          <UserAddressCard user={user?.data} />
          <UserDocumentCard user={user?.data} />
          <UserActivityCard activities={user?.activity} />
        </div>
      </div>
    </>
  );
}
