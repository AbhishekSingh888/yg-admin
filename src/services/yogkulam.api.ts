import { apiClient } from "./client";
import { API_ENDPOINTS } from "./endpoints";

// ─── INTERFACES ─────────────────────────────────────────────────────────────

export interface ProfileResponse {
    success: boolean;
    message: string;
    data: ProfileData;
}
export interface ProfileData {
    id: number;
    student_name: string;
    registration_number: string;
    enrollment_number: string;
    student_initial: string;
    first_name: string;
    last_name: string;
    father_name: string;
    father_initial: string;
    student_contact: string;
    optional_mobile_number: null;
    whatsapp_number: null;
    student_email: string;
    student_profile_image: string;
    profile_image: string;
    student_address: string;
    student_country: number;
    student_state: string;
    student_city: string;
    gender: string;
    student_pincode: string;
    dob: string;
    total_active_course: number;
    total_order_amount: string;
    total_order_amount_paid: string;
    blance_remaining: string;
    course_enroll: string;
    pancard_number: null;
    adhar_number: string;
    pancard_document: string;
    aadhaar_document_back: string;
    aadhaar_document_front: string;
    signature_image: string;
    other_document: any[];
    exam_mode: string;
    study_mode: string;
    qualification: string;
    registered_from: string;
    enrollment_allotted: string;
    admit_card_status: string;
    country_name: string;
    state_name: string;
    city_name: string;
    date_of_admission: string;
    acknowledgement_no: string;
    idcard_pdf: string;
    admit_card_pdf: string;
    approve_status: string;
    pancard_document_url: string;
    adhar_document_url: string;
    highschool_marksheet_url: string;
    aadhaar_document_back_url: string;
    aadhaar_document_front_url: string;
    signature_image_url: string;
    other_document_url: string;
    profile_image_url: string;
    student_profile_image_url: string;
}

export interface GetResultResponse {
    success: boolean;
    message: string;
    data: ResultItem[];
}
export interface ResultItem {
    id: number;
    user_id: number;
    exam_id: number;
    score: number | null;
    total_marks: number | null;
    percentage: number | null;
    status: string | null;
    course_name?: string;
    enrollment_number?: string;
    created_at: string;
    updated_at: string;
}

export interface ResultDetailResponse {
    success: boolean;
    message: string;
    data: {
        id: number;
        enrollment_number: string;
        course_name: string;
        total_marks_obtained: number;
        total_marks: number;
        percentage: number;
        registration_number: string;
        session: string;
        center_code: string;
        center_name: string;
        marksheet_pdf: string;
    };
    datadetail: SubjectResult[];
    profiledata: ProfileData;
}

export interface SubjectResult {
    code: string;
    name: string;
    practicalMax: number;
    practicalObtained: number;
    theoryMax: number;
    theoryObtained: number;
    total: number;
    total_nmax: number;
}

export interface GetAdmitCardResponse {
    success: boolean;
    message: string;
    data: AdmitCardItem[];
}
export interface AdmitCardItem {
    id: number;
    user_id: number;
    exam_id: number;
    exam_name: string | null;
    exam_date: string | null;
    exam_time: string | null;
    venue: string | null;
    admit_card_url: string | null;
    created_at: string;
    updated_at: string;
}

export interface MyCoursesResponse {
    success: boolean;
    message: string;
    data: MyCourseItem[];
}
export interface MyCourseItem {
    id: number
    course_name: string
    course_slug: string
    course_type: string
    category_name: string
    course_sub_type: string
    course_overview: string
    course_image: string
    total_classes: string
    language: string
    certificate: string
    assignment: string
    course_validity: string
    course_duration: string
    teachers: Teacher[]
    order_number: string
    feedbacks: Feedbacks
    is_video: string
    is_live_class: string
    enrollment_number: any
    registration_number: any
    acknowledgement_no: any
    idcard_pdf: any
    enrollment_allotted: string
    exam_mode: any
    study_mode: any
    session_id: any
    session_name: any
    program_id: number
    required_further_info: string
    program_name: string
    sessionname: string
    admit_card_pdf: string
    frnachise_code: string
    average_time: number
}

export interface Teacher {
    teacher_name: string
    image: string
}

export interface Feedbacks {
    rating: number
    review: string
    feedback_status: string
}

export interface GetIdCardResponse {
    success: boolean;
    message: string;
    data: IdCardData | null;
}
export interface IdCardData {
    id: number;
    user_id: number;
    name: string;
    email: string;
    phone: string | null;
    profile_image: string | null;
    id_card_url: string | null;
    issued_at: string | null;
    expires_at: string | null;
    created_at: string;
    updated_at: string;
}

export interface RecentViewVideoResponse {
    success: boolean;
    message: string;
    data: RecentVideoItem[];
}
export interface RecentVideoItem {
    order_id: string
    sub_order_id: string
    course_type: string
    course_name: string
    video_topic: string
    thumbnail_image: string
    watching_percentage: string
    video_id: number
}

export interface MarqueeResponse {
    success: boolean;
    message: string;
    data: MarqueeItem[];
}
export interface MarqueeItem {
    id: number;
    text: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface TicketsResponse {
    success: boolean;
    message: string;
    data: TicketItem[];
}
export interface TicketItem {
    id: number;
    user_id: number;
    subject: string;
    description: string | null;
    status: string;
    priority: string | null;
    created_at: string;
    updated_at: string;
}

export interface OrderListResponse {
    studentdetail: Studentdetail
    companydetail: Companydetail
    invoice_term_heading: string
    invoice_term: string
    data: OrderItem[]
    success: boolean
    message: string
}

export interface Studentdetail {
    name: string
    email: string
    contact: string
    address: string
    country: string
    state: string
    city: string
    pincode: string
}

export interface Companydetail {
    name: string
    email: string
    contact: string
    address: string
    country: string
    state: string
    city: string
    pincode: string
}


export interface CourseDetail {
    id: number
    course_name: string
    course_type: string
    course_sub_type: string
    course_image: string
    course_total_video: any
    course_medium: string
    order_number: string
    total_amount: string
    amount_paid: string
    amount_unpaid: number
    fee_dues: string
    payment_status: string
    payment_type: string
    total_classes: any
    course_validity: string
    date: string
    status: string
    program: string
    category: string
}

export interface OrderItem {
    id: number
    order_number: string
    total_amount: string
    amount_paid: string
    amount_unpaid: number
    coupoun_discount: number
    pre_discount: number
    course_feee: number
    fee_dues: string
    payment_status: string
    purchasing_type: string
    currency: string
    payment_method: string
    transaction_status: string
    invoice_id: string
    date: string
    order_status: string
    courseDetails: CourseDetail[]
}

export interface RecentCourseLiveClassResponse {
    success: boolean;
    message: string;
    data: LiveClassItem[];
}
export interface LiveClassItem {
    id: number;
    course_id: number;
    course_title: string;
    title: string;
    description: string | null;
    scheduled_at: string | null;
    duration: number | null;
    meeting_url: string | null;
    status: string;
    created_at: string;
    updated_at: string;
}

export interface LiveClassInstructionResponse {
    success: boolean;
    message: string;
    data: LiveClassInstructionItem[];
}
export interface LiveClassInstructionItem {
    id: number;
    title: string;
    description: string | null;
    instruction_text: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface ProgramResponse {
    success: boolean;
    message: string;
    data: ProgramItem[];
}
export interface ProgramItem {
    id: number;
    title: string;
    slug: string;
}

export interface CoursesByIdResponse {
    success: boolean;
    message: string;
    data: CourseDetail;
}
export interface CourseDetail {
    id: number;
    title: string;
    slug: string;
    description: string | null;
    thumbnail: string | null;
    price: number | null;
    discounted_price: number | null;
    duration: number | null;
    language: string | null;
    level: string | null;
    category_id: number | null;
    instructor_id: number | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
    sections: CourseSection[];
}
export interface CourseSection {
    id: number;
    course_id: number;
    title: string;
    order: number;
    videos: CourseVideo[];
}
export interface CourseVideo {
    id: number;
    section_id: number;
    title: string;
    duration: number | null;
    video_url: string | null;
    is_preview: boolean;
    order: number;
}

export interface GetOrderDetailForUpdateResponse {
    success: boolean;
    message: string;
    data: OrderDetailItem[];
}
export interface OrderDetailItem {
    id: number;
    user_id: number;
    order_id: string;
    course_id: number | null;
    amount: number;
    currency: string;
    status: string;
    payment_method: string | null;
    transaction_id: string | null;
    billing_name: string | null;
    billing_email: string | null;
    billing_phone: string | null;
    billing_address: string | null;
    created_at: string;
    updated_at: string;
}

export interface BillingAddress {
    id: string | number;
    country: string;
    full_name: string;
    mobile: string;
    email: string;
    pin_code: string;
    address: string;
    area: string;
    landmark: string;
    city: string;
    state: string;
    country_name?: string;
    state_name?: string;
    city_name?: string;
}

export interface BillingAddressResponse {
    success: boolean;
    message?: string;
    data?: BillingAddress;
    errors?: Record<string, string[]>;
}

export interface MyCourseVideoResponse {
    success: boolean;
    message: string;
    data: MyCourseVideoSection[];
    course: {
        subscription_id: string | null;
        status: string | null;
        expiry_date: string | null;
    };
}

export interface MyCourseVideoSection {
    id: number;
    name: string;
    slug: string;
    content: string;
    image: string;
    topic: MyCourseVideoTopic[];
}

export interface MyCourseVideoTopic {
    id: number;
    type: string;
    title: string;
    image: string;
    percentage_view: string;
    duration: number;
    status: string;
    slug: string;
    content: string;
    video_url: string;
    video_type: string;
    total_view: number;
    is_asignment: string;
    assignment: string;
    attach_document: any[];
    show_in_preview: string;
    access_till: string;
    unlock_video: string;
    video_duration: string;
    duration_in_sec: number;
    assignment_url: string;
}


export interface StartQuizQuestion {
    question: string;
    option_a: string;
    option_b: string;
    option_c: string;
    option_d: string;
    option_e: string | null;
    question_image: string | null;
    option_a_image: string | null;
    option_b_image: string | null;
    option_c_image: string | null;
    option_d_image: string | null;
    option_e_image: string | null;
    solution_image: string | null;
}

export interface StartQuizData {
    id: number;
    title: string;
    slug: string;
    image: string | null;
    description: string;
    course_category_id: number;
    course_id: number;
    course_type: number;
    max_mark: number;
    pass_mark: number;
    no_of_attempt: number;
    expiry_days: number;
    time_in_minutes: number;
    questions: StartQuizQuestion[];
}

export interface StartQuizResponse {
    success: boolean;
    message: string;
    data: StartQuizData;
}

export interface OrderDetailAddress {
    name: string;
    email: string;
    contact: string;
    address: string;
    country: string;
    state: string;
    city: string;
    pincode: string;
}

export interface OrderDetailTransaction {
    transaction_id: string;
    payment_date: string;
    paid_amount: string;
    receipt_id: string;
}

export interface OrderDetailDataResponse {
    success: boolean;
    message: string;
    studentdetail: OrderDetailAddress;
    companydetail: OrderDetailAddress;
    invoice_term_heading: string;
    invoice_term: string;
    data: any[]; // Course items in order
    orderdata: any;
    transactions: OrderDetailTransaction[];
    balance: number;
    order_payment_status: string;
}

export interface SubscriptionItem {
    id: number;
    order_number: string;
    sub_order_number: string;
    order_date: string;
    order_status: string;
    subscription_name: string;
    course_validity: string;
    course_name: string;
    category_name: string;
    course_type: string;
    subscription_status: string;
    fee_dues: string;
    total_amount: string;
    course_fee: number;
    course_discount: number;
    amount_paid: string;
    amount_unpaid: number;
}

export interface GetSubscriptionsResponse {
    success: boolean;
    message: string;
    data: SubscriptionItem[];
}


export interface TransactionItem {
    id: number;
    order_number: string;
    amount: string;
    balance_remaining: number;
    purchasing_type: string;
    currency: string;
    payment_date: string;
    payment_type: string;
    payment_method: string;
    payment_status: string;
    transaction_id: string;
    receipt_id: string;
    payment_id: string | null;
    course_name: string;
}

export interface GetTransactionResponse {
    success: boolean;
    message: string;
    data: TransactionItem[];
}

export interface GenericApiResponse<T> {
    success: boolean;
    message?: string;
    data: T;
}

// ─── API CALLS ──────────────────────────────────────────────────────────────

export const apiService = {
    getProfile: (): Promise<ProfileResponse> =>
        apiClient.get(API_ENDPOINTS.PROFILE).then(res => res.data),

    getResult: (): Promise<GetResultResponse> =>
        apiClient.get(API_ENDPOINTS.GETRESULT).then(res => res.data),

    getAdmitCard: (): Promise<GetAdmitCardResponse> =>
        apiClient.get(API_ENDPOINTS.ADMITCARD).then(res => res.data),

    getMyCourses: (): Promise<MyCoursesResponse> =>
        apiClient.get(API_ENDPOINTS.COURSES).then(res => res.data),

    getIdCard: (): Promise<GetIdCardResponse> =>
        apiClient.get(API_ENDPOINTS.IDCARD).then(res => res.data),

    getRecentViewVideo: (): Promise<RecentViewVideoResponse> =>
        apiClient.get(API_ENDPOINTS.RECENTVIDEO).then(res => res.data),

    getMarquee: (): Promise<MarqueeResponse> =>
        apiClient.get(API_ENDPOINTS.MARQUEE).then(res => res.data),

    getTickets: (): Promise<TicketsResponse> =>
        apiClient.get(API_ENDPOINTS.TICKETS).then(res => res.data),

    getOrderList: (): Promise<OrderListResponse> =>
        apiClient.get(API_ENDPOINTS.ORDERLIST).then(res => res.data),

    getRecentCourseLiveClass: (): Promise<RecentCourseLiveClassResponse> =>
        apiClient.get(API_ENDPOINTS.RECENTLIVECLASS).then(res => res.data),

    getLiveClassInstructions: (): Promise<LiveClassInstructionResponse> =>
        apiClient.get(API_ENDPOINTS.LIVECLASSINSTRACTIONS).then(res => res.data),

    getProgram: (): Promise<ProgramResponse> =>
        apiClient.get(API_ENDPOINTS.PROGRAM).then(res => res.data),

    getCourseById: (id: string | number): Promise<CoursesByIdResponse> =>
        apiClient.get(`${API_ENDPOINTS.COURSES_BY_ID}/${id}`).then(res => res.data),

    getOrderDetailForUpdate: (): Promise<GetOrderDetailForUpdateResponse> =>
        apiClient.get(API_ENDPOINTS.ORDERUPDATEDETAILS).then(res => res.data),

    // Other endpoints without specific TS definitions from postman collection
    getCountries: (): Promise<GenericApiResponse<any[]>> =>
        apiClient.get(API_ENDPOINTS.COUNTRY).then(res => res.data),

    getStatesByCountryId: (countryId: string | number): Promise<GenericApiResponse<any[]>> =>
        apiClient.get(`${API_ENDPOINTS.STATE}/${countryId}`).then(res => res.data),

    getCitiesByStateId: (stateId: string | number): Promise<GenericApiResponse<any[]>> =>
        apiClient.get(`${API_ENDPOINTS.CITY}/${stateId}`).then(res => res.data),

    getBillingAddress: (): Promise<BillingAddressResponse> =>
        apiClient.get(API_ENDPOINTS.BILLINGADDRESS).then(res => res.data),

    addUpdateBillingAddress: (data: BillingAddress): Promise<BillingAddressResponse> =>
        apiClient.post(API_ENDPOINTS.BILLING_ADDRESS_ADD_UPDATE, data).then(res => res.data),

    getCertificates: (): Promise<GenericApiResponse<any[]>> =>
        apiClient.get(API_ENDPOINTS.CERTIFICATES).then(res => res.data),

    getFeedback: (): Promise<GenericApiResponse<any[]>> =>
        apiClient.get(API_ENDPOINTS.FEEDBACK).then(res => res.data),

    getFaqs: (categoryId?: string | number): Promise<GenericApiResponse<any[]>> => {
        const url = categoryId ? `${API_ENDPOINTS.FAQS}?category_id=${categoryId}` : API_ENDPOINTS.FAQS;
        return apiClient.get(url).then(res => res.data);
    },

    getTransaction: (): Promise<GetTransactionResponse> =>
        apiClient.get(API_ENDPOINTS.TRANSACTION).then(res => res.data),

    getSubjectTicket: (): Promise<GenericApiResponse<any[]>> =>
        apiClient.get(API_ENDPOINTS.SUBJECT_TICKET).then(res => res.data),

    getQuiz: (): Promise<GenericApiResponse<any[]>> =>
        apiClient.get(API_ENDPOINTS.GET_QUIZ).then(res => res.data),

    getQuizResult: (): Promise<GenericApiResponse<any[]>> =>
        apiClient.get(API_ENDPOINTS.GET_QUIZ_RESULT).then(res => res.data),

    getAssignment: (): Promise<GenericApiResponse<any[]>> =>
        apiClient.get(API_ENDPOINTS.GET_ASSIGNMENT).then(res => res.data),

    getCourseVideo: (): Promise<GenericApiResponse<any[]>> =>
        apiClient.get(API_ENDPOINTS.COURSEVIDEO).then(res => res.data),

    getNotes: (): Promise<GenericApiResponse<any[]>> =>
        apiClient.get(API_ENDPOINTS.GET_NOTES).then(res => res.data),

    getResultDetail: (resultId: string | number): Promise<ResultDetailResponse> =>
        apiClient.get(`${API_ENDPOINTS.GET_RESULT_DETAIL}/${resultId}`).then(res => res.data),

    getMyCourseDetail: (courseSlugOrId: string | number): Promise<GenericApiResponse<any>> =>
        apiClient.get(`${API_ENDPOINTS.MY_COURSES_DETAIL}/${courseSlugOrId}`).then(res => res.data),

    changePassword: (formData: FormData): Promise<GenericApiResponse<any>> =>
        apiClient.post(API_ENDPOINTS.CHANGE_PASSWORD, formData).then(res => res.data),

    getMyCourseVideo: (courseId: string | number): Promise<MyCourseVideoResponse> =>
        apiClient.get(`${API_ENDPOINTS.MY_COURSE_VIDEO}/${courseId}`).then(res => res.data),

    startQuiz: (slug: string): Promise<StartQuizResponse> =>
        apiClient.get(`${API_ENDPOINTS.START_QUIZ}/${slug}`).then(res => res.data),

    getOrderDetail: (id: string | number): Promise<OrderDetailDataResponse> =>
        apiClient.get(`${API_ENDPOINTS.ORDER_DETAIL}/${id}`).then(res => res.data),

    getSubscriptions: (): Promise<GetSubscriptionsResponse> =>
        apiClient.get(API_ENDPOINTS.GET_SUBSCRIPTIONS).then(res => res.data),
};
