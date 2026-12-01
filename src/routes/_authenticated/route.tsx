import { createFileRoute, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated")({
  beforeLoad: async ({ location }) => {
    // Check for both real Supabase session and our mock bypass flag
    const { data: { session } } = await supabase.auth.getSession();
    const isMockAuth = typeof window !== 'undefined' && localStorage.getItem('gm_mock_auth') === 'true';
    
    if (!session && !isMockAuth) {
      throw redirect({
        to: "/auth",
        search: {
          redirect: location.href,
        },
      });
    }
    
    return { session };
  },
});
