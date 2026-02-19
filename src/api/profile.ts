export interface Root {
    data: Data
    activity: Activity[]
    signature_required: string
    profile_updated: string
    success: boolean
    online_exam: string
    online_exam_status: string
    is_result_button_show: string
    message: string
}

export interface Data {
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
    optional_mobile_number: number
    whatsapp_number: number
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
    pancard_number: number
    adhar_number: string
    pancard_document: string
    aadhaar_document_back: string
    aadhaar_document_front: string
    signature_image: string
    other_document: string[]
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

const DEFAULT_API_BASE = 'https://yogkulam.com/api';
const API_BASE = (import.meta as any).env?.VITE_API_BASE_URL ?? DEFAULT_API_BASE;

type QueryParams = Record<string, string | number | boolean | undefined>;

function buildQuery(params?: QueryParams) {
    if (!params) return '';
    const esc = encodeURIComponent;
    const q = Object.entries(params)
        .filter(([, v]) => v !== undefined && v !== null)
        .map(([k, v]) => `${esc(k)}=${esc(String(v))}`)
        .join('&');
    return q ? `?${q}` : '';
}

async function handleResponse<T>(res: Response): Promise<T> {
    const text = await res.text();
    const contentType = res.headers.get('content-type') || '';

    let body: any = text;
    if (contentType.includes('application/json')) {
        try {
            body = JSON.parse(text);
        } catch {
            // fall through — keep text
        }
    }

    if (!res.ok) {
        const err = new Error(`Request failed: ${res.status} ${res.statusText}`);
        (err as any).status = res.status;
        (err as any).body = body;
        throw err;
    }

    return body as T;
}

async function apiGet<T>(path: string, params?: QueryParams, options?: RequestInit): Promise<T> {
    const q = buildQuery(params);
    const res = await fetch(`${API_BASE}${path}${q}`, {
        credentials: 'include',
        headers: { Accept: 'application/json' },
        ...options,
    });
    return handleResponse<T>(res);
}

async function apiPost<T>(path: string, payload?: any, options?: RequestInit): Promise<T> {
    const res = await fetch(`${API_BASE}${path}`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: payload !== undefined ? JSON.stringify(payload) : undefined,
        ...options,
    });
    return handleResponse<T>(res);
}

export async function getProfile(id?: number): Promise<Root> {
    const path = id ? `/profile/${id}` : '/profile';
    return apiGet<Root>(path);
}

export async function getCurrentProfile(): Promise<Root> {
    return apiGet<Root>('/profile/me');
}

export const api = {
    get: apiGet,
    post: apiPost,
};
