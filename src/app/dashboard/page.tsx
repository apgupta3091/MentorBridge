import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default async function DashboardPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect('/sign-in');
  }

  return (
    <div className='min-h-screen bg-gray-50'>
      <div className='container-constrained py-8'>
        <h1 className='heading-2 mb-8'>Dashboard</h1>
        <Card>
          <CardHeader>
            <CardTitle>Welcome to your dashboard!</CardTitle>
            <CardDescription>
              You are successfully authenticated. This is where you&apos;ll
              manage your mentor profile or find mentors.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className='flex gap-4'>
              <Button>Create Mentor Profile</Button>
              <Button variant='secondary'>Browse Mentors</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
