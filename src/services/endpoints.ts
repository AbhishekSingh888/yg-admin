export const API_ENDPOINTS = {
  CHANGE_PASSWORD: "/changepassword",
  PROFILE: "/profile",
  GETRESULT: "/getresult",
  ADMITCARD: "/getadmitcard",
  COURSES: "/mycourses",
  IDCARD: "/getidcard",
  RECENTVIDEO: "/recentviewvideo",
  MARQUEE: "/marquee",
  TICKETS: "/tickets",
  ORDERLIST: "/order-list",
  RECENTLIVECLASS: "/recentcourseliveclass",
  LIVECLASSINSTRACTIONS: "/live-class-instruction",
  PROGRAM: "/program",
  ORDERUPDATEDETAILS: "/getorderdetailforupdate",
  COUNTRY: "/country",
  BILLINGADDRESS: "/get-billing-address",
  BILLING_ADDRESS_ADD_UPDATE: "/billing-address-add-update",
  CERTIFICATES: "/getcertificates",
  COURSEVIDEO: "/coursevideo",
  COURSES_BY_ID: "/courses",       // Uses /api/courses/{id}
  STATE: "/state",                 // Uses /api/state/{id}
  CITY: "/city",                   // Uses /api/city/{id}
  FEEDBACK: "/gefeedback",
  FAQS: "/faqs",                   // Allows ?category_id={id}
  TRANSACTION: "/transaction",
  SUBJECT_TICKET: "/subjectticket",
  GET_QUIZ: "/getquiz",
  GET_QUIZ_RESULT: "/getquizresult",
  GET_ASSIGNMENT: "/getassignment",
  GET_NOTES: "/get-notes",
  GET_RESULT_DETAIL: "/getresultdetail", // Uses /api/getresultdetail/{id}
  MY_COURSES_DETAIL: "/mycoursesdetail", // Uses /api/mycoursesdetail/{id}
  MY_COURSE_VIDEO: "/mycoursevideo", // Uses /api/mycoursevideo/{id}
  START_QUIZ: "/startquiz", // Uses /api/startquiz/{slug}
  ORDER_DETAIL: "/order-detail", // Uses /api/order-detail/{id}
  GET_SUBSCRIPTIONS: "/getsubscriptions",
  // TODO: Wire this endpoint once the API supports profile updates
  PROFILE_UPDATE: "/updateprofile",
};
