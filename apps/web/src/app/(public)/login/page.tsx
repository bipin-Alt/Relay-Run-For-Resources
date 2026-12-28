import Login from '@/components/Public/Login/login';
import FormFallback from '@/components/shared/FormFallback';
import { getDefaultDashboard } from '@/lib/helper/clientRoutes';
import { getCurrentUser } from '@/lib/server/session';

import { redirect } from 'next/navigation';
import React, { Suspense } from 'react';

async function LoginGurad() {
    const user = await getCurrentUser();
    if(user){
        const routePath = getDefaultDashboard(user.role);
        redirect(routePath);
    }
    return <Login />
}
export default function LoginPage() {
    return (
        <Suspense fallback={<FormFallback fields={2} label="Loading login form" />}>
            <LoginGurad />
        </Suspense>
    );
}