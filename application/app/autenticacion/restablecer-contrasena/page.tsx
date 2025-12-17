import { ResetPasswordView } from '@/features/auth/views/ResetPasswordView';

interface PageProps {
  searchParams: Promise<{ token?: string }>;
}

export default async function ResetPasswordPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const token = params.token || '';
  
  return <ResetPasswordView token={token} />;
}
