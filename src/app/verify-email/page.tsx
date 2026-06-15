import { AuthLab } from "@/components/auth/auth-lab";

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const params = await searchParams;
  return <AuthLab defaultTab="verify" initialLinkToken={params.token ?? ""} />;
}
