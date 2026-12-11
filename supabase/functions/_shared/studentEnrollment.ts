export interface StudentEnrollmentPayload {
  student_id: string;
  username: string;
  full_name: string;
  phone_number: string;
  email: string;
  education: string;
  current_city: string;
  past_skills: string;
  current_monthly_income: string;
  goals: string;
  income_goal: string;
  free_hours: string;
  plan: string;
  submitted_at: string;
  source: string;
}

export const STUDENT_ENROLLMENT_SHEET_COLUMNS = [
  "student_id",
  "full_name",
  "phone_number",
  "email",
  "education",
  "current_city",
  "past_skills",
  "current_monthly_income",
  "goals",
  "income_goal",
  "free_hours",
  "plan",
  "submitted_at",
  "source",
] as const;

export const toStudentEnrollmentSheetRow = (
  payload: StudentEnrollmentPayload,
): string[] => [
  payload.student_id,
  payload.full_name,
  payload.phone_number,
  payload.email,
  payload.education,
  payload.current_city,
  payload.past_skills,
  payload.current_monthly_income,
  payload.goals,
  payload.income_goal,
  payload.free_hours,
  payload.plan,
  payload.submitted_at,
  payload.source,
];