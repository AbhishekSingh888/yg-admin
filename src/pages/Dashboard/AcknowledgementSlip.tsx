import { useEffect, useState } from "react";
import PageMeta from "../../components/common/PageMeta";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { apiService, ProfileData } from "../../services/yogkulam.api";
import { DownloadIcon, FileIcon, GridIcon, UserCircleIcon, CalenderIcon, MailIcon } from "../../icons";
import Button from "../../components/ui/button/Button";

interface CourseDetail {
    course_name: string;
    course_validity: string;
    frnachise_code: string;
    course_duration: string;
    language: string;
}

const InfoItem = ({ label, value, icon: Icon }: { label: string; value: string | null | undefined; icon?: any }) => (
    <div className="flex flex-col gap-1">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">{label}</span>
        <div className="flex items-center gap-2">
            {Icon && <Icon className="w-3.5 h-3.5 text-brand-500" />}
            <span className="text-sm font-semibold text-gray-800 dark:text-white/90">
                {value || "Not available"}
            </span>
        </div>
    </div>
);

export default function AcknowledgementSlip() {
    const [profile, setProfile] = useState<ProfileData | null>(null);
    const [courseInfo, setCourseInfo] = useState<CourseDetail | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const profileRes = await apiService.getProfile();
                if (profileRes.success) {
                    setProfile(profileRes.data);

                    // Try to fetch first course detail if active courses exist
                    const coursesRes = await apiService.getMyCourses();
                    if (coursesRes.success && coursesRes.data.length > 0) {
                        const firstCourse = coursesRes.data[0];
                        // If order_number is available, fetch details
                        const orderNum = firstCourse.order_number;
                        if (orderNum) {
                            const detailRes = await apiService.getMyCourseDetail(orderNum);
                            if (detailRes.success) {
                                setCourseInfo(detailRes.data);
                            }
                        }
                    }
                }
            } catch (err) {
                console.error("Failed to fetch data for acknowledgement slip", err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    const formatGender = (gender: string | undefined) => {
        if (gender === "1") return "Male";
        if (gender === "2") return "Female";
        return gender || "N/A";
    };

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center p-20 gap-4">
                <div className="w-10 h-10 border-4 border-brand-500/20 border-t-brand-500 rounded-full animate-spin"></div>
                <p className="text-gray-500 text-sm font-medium">Preparing your acknowledgement slip...</p>
            </div>
        );
    }

    return (
        <>
            <PageMeta title="Acknowledgement Slip" description="View and download your official acknowledgement slip" />
            <PageBreadcrumb pageTitle="Acknowledgement Slip" />

            <div className="max-w-5xl mx-auto space-y-6 pb-20 px-4">
                <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm print:shadow-none print:border-none">
                    {/* Header */}
                    <div className="bg-linear-to-r from-brand-500 to-brand-600 p-8 text-white text-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -mr-24 -mt-24 blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16 blur-2xl"></div>
                        <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-widest mb-2 drop-shadow-sm">
                            Yogkulam - Student Acknowledgement
                        </h1>
                        <p className="text-white/80 font-medium tracking-wide">Official Enrollment Record & Verification Document</p>
                    </div>

                    <div className="p-6 sm:p-10">
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                            {/* Identity Section */}
                            <div className="md:col-span-3 lg:col-span-2 border-b md:border-b-0 md:border-r border-gray-100 dark:border-gray-800 pb-8 md:pb-0 md:pr-8 flex flex-col items-center">
                                <div className="w-32 h-40 border-2 border-brand-100 dark:border-gray-700 p-1 rounded-2xl mb-4 bg-white dark:bg-gray-800 shadow-theme-xs">
                                    <img
                                        src={profile?.profile_image_url || "/images/user/owner.jpg"}
                                        alt="Student Photo"
                                        className="w-full h-full object-cover rounded-xl"
                                    />
                                </div>
                                <div className="text-center w-full space-y-3">
                                    <div>
                                        <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Status</p>
                                        <span className="inline-flex px-3 py-1 bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-500 rounded-full text-[10px] font-black tracking-widest uppercase">
                                            {profile?.approve_status === "Yes" ? "VERIFIED" : "PROVISIONAL"}
                                        </span>
                                    </div>
                                    <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
                                        <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Center Code</p>
                                        <p className="text-xs font-mono font-bold text-gray-800 dark:text-white/80">
                                            {courseInfo?.frnachise_code || "N/A"}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Data Section */}
                            <div className="md:col-span-9 lg:col-span-10">
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
                                    {/* Personal Info */}
                                    <InfoItem label="Date of Admission" value={profile?.date_of_admission ? new Date(profile.date_of_admission).toLocaleDateString() : 'N/A'} icon={CalenderIcon} />
                                    <InfoItem label="Course Name" value={courseInfo?.course_name || profile?.course_enroll} icon={GridIcon} />
                                    <InfoItem label="Mobile Number" value={profile?.student_contact} icon={GridIcon} />

                                    <InfoItem label="Date of Birth" value={profile?.dob} />
                                    <InfoItem label="Student Full Name" value={profile?.student_name} icon={UserCircleIcon} />
                                    <InfoItem label="Father's Name" value={profile?.father_name} />

                                    <InfoItem label="Registration No." value={profile?.registration_number} />
                                    <InfoItem label="Enrollment No." value={profile?.enrollment_number} />
                                    <InfoItem label="Gender" value={formatGender(profile?.gender)} />

                                    <InfoItem label="Exam Mode" value={profile?.exam_mode} />
                                    <InfoItem label="Study Mode" value={profile?.study_mode} />
                                    <InfoItem label="Qualification" value={profile?.qualification} />

                                    <InfoItem label="Email ID" value={profile?.student_email} icon={MailIcon} />
                                    <InfoItem label="Adhaar / Voter ID" value={profile?.adhar_number} />
                                    <InfoItem label="PAN Card No." value={profile?.pancard_number} />

                                    <div className="sm:col-span-2 lg:col-span-3 pt-6 border-t border-gray-100 dark:border-gray-800">
                                        <h4 className="text-[10px] font-bold text-gray-400 uppercase mb-3 flex items-center gap-2">
                                            <FileIcon className="w-3 h-3 text-brand-500" />
                                            Communication Address
                                        </h4>
                                        <p className="text-sm font-semibold text-gray-800 dark:text-white/90 leading-relaxed">
                                            {profile?.student_address}, {profile?.city_name}, {profile?.state_name}, {profile?.country_name} - {profile?.student_pincode}
                                        </p>
                                    </div>

                                    {/* Additional Course Info if available */}
                                    {courseInfo && (
                                        <div className="sm:col-span-2 lg:col-span-3 grid grid-cols-2 lg:grid-cols-4 gap-6 p-4 bg-gray-50 dark:bg-white/5 rounded-2xl">
                                            <InfoItem label="Course Validity" value={courseInfo.course_validity} />
                                            <InfoItem label="Duration" value={courseInfo.course_duration} />
                                            <InfoItem label="Instruction Language" value={courseInfo.language} />
                                            {/* <InfoItem label="Session" value={profile?.session_name || "Current"} /> */}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Footer Notes */}
                        <div className="mt-12 p-5 bg-brand-50/30 dark:bg-brand-500/5 rounded-2xl border border-brand-100/50 dark:border-brand-500/10">
                            <h4 className="text-sm font-bold text-brand-700 dark:text-brand-400 mb-3 flex items-center gap-2">
                                <FileIcon className="w-4 h-4" />
                                Important Guidelines
                            </h4>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2 text-xs text-gray-500 dark:text-gray-400 list-disc list-inside">
                                <li>Valid for examination and identity verification purposes.</li>
                                <li>Contact support if any information above requires correction.</li>
                                <li>Subject to verification of submitted documents.</li>
                                <li>Keep a digital copy of this slip for your records.</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 print:hidden">
                    <Button
                        variant="primary"
                        size="md"
                        className="w-full sm:w-auto min-w-[200px]"
                        startIcon={<DownloadIcon className="w-5 h-5" />}
                        onClick={() => profile?.idcard_pdf && window.open(profile.idcard_pdf, "_blank")}
                    >
                        Download PDF Slip
                    </Button>
                    <Button
                        variant="outline"
                        size="md"
                        className="w-full sm:w-auto min-w-[200px]"
                        onClick={() => window.print()}
                    >
                        Print Document
                    </Button>
                </div>
            </div>
        </>
    );
}
