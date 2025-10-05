import { SignUp } from '@clerk/nextjs';

export default function SignUpPage() {
  return (
    <div className='flex min-h-screen items-center justify-center bg-gray-50'>
      <div className='container-constrained'>
        <div className='mb-8 text-center'>
          <h1 className='heading-3'>Join MentorBridge</h1>
          <p className='body-medium mt-2'>
            Create your account to connect with mentors or start mentoring
          </p>
        </div>
        <div className='flex justify-center'>
          <SignUp />
        </div>
      </div>
    </div>
  );
}
