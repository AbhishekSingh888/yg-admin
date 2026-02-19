import { apiClient } from "./client";
import { API_ENDPOINTS } from "./endpoints";

export interface UserProfileResponse {
    data: UserProfileData
    activity: Activity[]
    signature_required: string
    profile_updated: string
    success: boolean
    online_exam: string
    online_exam_status: string
    is_result_button_show: string
    message: string
}

export interface UserProfileData {
    id: number
    student_name: string
    registration_number: string
    enrollment_number: string
    student_initial: string
    first_name: string
    last_name: string
    father_name: string
    father_initial: string
    student_contact: string
    optional_mobile_number: any
    whatsapp_number: any
    student_email: string
    student_profile_image: string
    profile_image: string
    student_address: string
    student_country: number
    student_state: string
    student_city: string
    gender: string
    student_pincode: string
    dob: string
    total_active_course: number
    total_order_amount: string
    total_order_amount_paid: string
    blance_remaining: string
    course_enroll: string
    pancard_number: any
    adhar_number: string
    pancard_document: string
    aadhaar_document_back: string
    aadhaar_document_front: string
    signature_image: string
    other_document: any[]
    exam_mode: string
    study_mode: string
    qualification: string
    registered_from: string
    enrollment_allotted: string
    admit_card_status: string
    country_name: string
    state_name: string
    city_name: string
    date_of_admission: string
    acknowledgement_no: string
    idcard_pdf: string
    admit_card_pdf: string
    approve_status: string
    pancard_document_url: string
    adhar_document_url: string
    highschool_marksheet_url: string
    aadhaar_document_back_url: string
    aadhaar_document_front_url: string
    signature_image_url: string
    other_document_url: string
    profile_image_url: string
    student_profile_image_url: string
}

export interface Activity {
    id: number
    student_id: number
    loggedin_at: string
    location: string
    type: string
    ip: string
    message: string
    created_at: string
    updated_at: string
}

export function getUserProfile(): Promise<UserProfileResponse> {
    return apiClient.get(API_ENDPOINTS.PROFILE).then((res) => res.data);
}

