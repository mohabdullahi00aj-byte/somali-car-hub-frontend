import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://dnmwxioltragjxvqqhju.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImE5NTQ0YjU1LWExMjktNDU1Ni05YzM0LWM5M2ZmMTA4M2M0NCJ9.eyJwcm9qZWN0SWQiOiJkbm13eGlvbHRyYWdqeHZxcWhqdSIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzYyNzA5NTUwLCJleHAiOjIwNzgwNjk1NTAsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.-S5Adph-kOxk8TZFf3EXuQAZBqJ01BvGc2Op7ot0E4U';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };