CREATE TABLE public.staff_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  number TEXT NOT NULL,
  email TEXT NOT NULL,
  request_type TEXT NOT NULL,
  task_reference TEXT NOT NULL DEFAULT '',
  reason TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT staff_requests_type_allowed CHECK (request_type IN ('missed_meeting', 'unfinished_task', 'leave_request', 'other')),
  CONSTRAINT staff_requests_name_length CHECK (char_length(btrim(name)) BETWEEN 1 AND 120),
  CONSTRAINT staff_requests_number_length CHECK (char_length(btrim(number)) BETWEEN 5 AND 30),
  CONSTRAINT staff_requests_email_length CHECK (char_length(btrim(email)) BETWEEN 3 AND 255),
  CONSTRAINT staff_requests_task_reference_length CHECK (char_length(task_reference) <= 200),
  CONSTRAINT staff_requests_reason_length CHECK (char_length(btrim(reason)) BETWEEN 1 AND 2000)
);

GRANT INSERT ON public.staff_requests TO anon, authenticated;
GRANT ALL ON public.staff_requests TO service_role;

ALTER TABLE public.staff_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Staff can submit reports and requests"
ON public.staff_requests
FOR INSERT
TO anon, authenticated
WITH CHECK (true);