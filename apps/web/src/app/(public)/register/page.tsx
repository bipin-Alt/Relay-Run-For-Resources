import Register from '@/components/Public/Register/register';
import FormFallback from '@/components/shared/FormFallback';
import { getDefaultDashboard } from '@/lib/helper/clientRoutes';
import { getCurrentUser } from '@/lib/server/session';
import { redirect } from 'next/navigation';
import React, { Suspense } from 'react';

async function RegisterGuard() {
  const user = await getCurrentUser();
  if(user){
    const routePath = getDefaultDashboard(user.role);
    redirect(routePath);
  }
  return <Register />
}
export default function RegisterPage() {
  return (
    <Suspense fallback={<FormFallback fields={4} label="Loading registration form" />}>
      <RegisterGuard />
    </Suspense>
  );
}