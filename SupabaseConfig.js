import { createClient } from '@supabase/supabase-js'

const supabaseURL="https://ptnlzycsnnadbrxdirqx.supabase.co";
const supabaseKey="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB0bmx6eWNzbm5hZGJyeGRpcnF4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDIyMzc0MDQsImV4cCI6MjA1NzgxMzQwNH0.DshIvD2yy7Fr_-EkNYNOO67WiP5szd8LrpgDSiS530o";

const supabase= createClient(supabaseURL,supabaseKey);

export default supabase;