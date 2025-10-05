import Link from 'next/link';
import { SignedIn, SignedOut, UserButton } from '@clerk/nextjs';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <main className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100'>
      {/* Header */}
      <header className='border-b bg-white/80 backdrop-blur-sm'>
        <div className='container-constrained flex items-center justify-between py-4'>
          <h1 className='heading-5 text-primary-600'>MentorBridge</h1>
          <div className='flex items-center gap-4'>
            <SignedOut>
              <Link href='/sign-in'>
                <Button variant='ghost'>Sign In</Button>
              </Link>
              <Link href='/sign-up'>
                <Button>Sign Up</Button>
              </Link>
            </SignedOut>
            <SignedIn>
              <UserButton afterSignOutUrl='/' />
            </SignedIn>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className='container-constrained py-16'>
        <div className='text-center'>
          <h1 className='heading-1 mb-6'>
            Welcome to <span className='text-primary-600'>MentorBridge</span>
          </h1>
          <p className='body-large mx-auto mb-8 max-w-2xl'>
            Connect with expert mentors for personalized 1:1 sessions. Learn,
            grow, and achieve your goals with guidance from industry
            professionals.
          </p>
          <SignedOut>
            <div className='flex justify-center gap-4'>
              <Link href='/sign-up'>
                <Button size='lg'>Get Started</Button>
              </Link>
              <Link href='/sign-in'>
                <Button variant='secondary' size='lg'>
                  Sign In
                </Button>
              </Link>
            </div>
          </SignedOut>
          <SignedIn>
            <div className='flex justify-center gap-4'>
              <Link href='/mentors'>
                <Button size='lg'>Find Mentors</Button>
              </Link>
              <Link href='/dashboard'>
                <Button variant='secondary' size='lg'>
                  Dashboard
                </Button>
              </Link>
            </div>
          </SignedIn>
        </div>
      </div>
    </main>
  );
}
