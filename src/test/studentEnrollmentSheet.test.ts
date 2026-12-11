import { describe, expect, it } from "vitest";
import {
  STUDENT_ENROLLMENT_SHEET_COLUMNS,
  toStudentEnrollmentSheetRow,
  type StudentEnrollmentPayload,
} from "../../supabase/functions/_shared/studentEnrollment";

describe("student enrollment Google Sheet mapping", () => {
  it("maps every form submission field to the matching sheet column", () => {
    const submission: StudentEnrollmentPayload = {
      student_id: "APX-SAM-26-AB12CD34",
      username: "APX-SAM-26-AB12CD34",
      full_name: "Sam Student",
      phone_number: "+923001234567",
      email: "sam@example.com",
      education: "Bachelor's degree",
      current_city: "Lahore",
      past_skills: "Design and sales",
      current_monthly_income: "PKR 50,000",
      goals: "Build a client acquisition system",
      income_goal: "PKR 200,000",
      free_hours: "3 hours",
      plan: "Growth Catalyst (PKR 30,000)",
      submitted_at: "2026-12-09T06:00:00.000Z",
      source: "student_enrollment_form",
    };

    expect(STUDENT_ENROLLMENT_SHEET_COLUMNS).toEqual([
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
    ]);
    expect(toStudentEnrollmentSheetRow(submission)).toEqual([
      "APX-SAM-26-AB12CD34",
      "Sam Student",
      "+923001234567",
      "sam@example.com",
      "Bachelor's degree",
      "Lahore",
      "Design and sales",
      "PKR 50,000",
      "Build a client acquisition system",
      "PKR 200,000",
      "3 hours",
      "Growth Catalyst (PKR 30,000)",
      "2026-12-09T06:00:00.000Z",
      "student_enrollment_form",
    ]);
  });
});