# Running GraphMind AI Locally

To run this project on your local machine, follow these steps:

## 1. Prerequisites
- **Node.js**: Ensure you have Node.js (v18+) installed.
- **Package Manager**: Use `bun` (recommended) or `npm`.
- **Supabase CLI**: (Optional) For local database development.

## 2. Installation
```bash
# Clone or download the project
# Install dependencies
bun install
# or
npm install
```

## 3. Environment Variables
Create a `.env` file in the root directory with your Supabase credentials (found in your project settings):
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 4. Database Setup (Supabase)
1. **Create a new Supabase Project**: Go to the Supabase dashboard and create a project.
2. **Run Migrations**: Copy the contents of `supabase/queries.sql` from this project.
3. **Execute SQL**: Paste the SQL into the **SQL Editor** in your Supabase dashboard and run it. This will create:
   - `user_roles`, `datasets`, `analyses`, and `notifications` tables.
   - Row Level Security (RLS) policies.
   - Storage bucket configuration for 'datasets'.
4. **Auth Settings**: Enable Email/Password and Google OAuth in the Authentication -> Providers section of Supabase.

## 5. Start Development Server
```bash
bun run dev
# or
npm run dev
```
The app will be available at `http://localhost:8080`.

## 6. Build for Production
```bash
bun run build
# or
npm run build
```
