# Park Dental enquiry storage

The website keeps its current WhatsApp booking flow until a dedicated Park Dental Supabase project is ready.

1. Create a Park Dental project in an account owned or approved by Park Dental or WhyWeb. Do not use the NephroCare organization.
2. Run `supabase/park-dental-enquiries.sql` in that project. Keep row-level security enabled.
3. Set `PARK_DENTAL_SUPABASE_URL` and `PARK_DENTAL_SUPABASE_SERVICE_ROLE_KEY` as server-only Vercel production environment variables. Never expose the service role key to the browser or commit it.
4. Give clinic staff appropriately limited access to reconcile each enquiry status in the project. The status values are `new`, `contacted`, `confirmed`, `visited`, `cancelled`, and `no_response`.
5. Test a synthetic enquiry and verify one database row, a successful HTTP 201 response, and one Google Ads Booking form event. Check that personal details are absent from GA4.
6. Only after that test, set `NEXT_PUBLIC_PARK_DENTAL_ENQUIRY_ENABLED=true` and redeploy. The form then saves the enquiry before opening WhatsApp.

The public API returns 503 while storage is unconfigured. The website does not call it until the feature flag is enabled. Google Ads Booking form measures a received request, not a confirmed appointment.
