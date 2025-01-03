import { useEffect } from 'react';
// import { redirect } from 'next/navigation'
import { supabase } from '@/utils/config';
import { useRouter } from 'next/navigation'

export default function withAuth(WrappedComponent: React.ComponentType) {
    return (props: any) => {
        const router = useRouter()
        useEffect(() => {
            const checkAuth = async () => {
                const { data: session } = await supabase.auth.getSession();
                console.log(session)
                if (!session) {
                    router.push('/signin');
                }
            };

            checkAuth();
        }, [router]);

        return <WrappedComponent {...props} />;
    };
}
