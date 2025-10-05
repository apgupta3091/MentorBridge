import { SignIn } from '@clerk/nextjs';

export default function SignInPage() {
  return (
    <div className='flex min-h-screen items-center justify-center bg-gray-50'>
      <div className='container-constrained'>
        <div className='mb-8 text-center'>
          <h1 className='heading-3'>Welcome back</h1>
          <p className='body-medium mt-2'>
            Sign in to your MentorBridge account
          </p>
        </div>
        <div className='flex justify-center'>
          <SignIn />
        </div>
      </div>
    </div>
  );
}
