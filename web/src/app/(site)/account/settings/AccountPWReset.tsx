'use client';

import { useState } from 'react';
import AuthForm from '@/components/auth/AuthForm';
import Button from '@/components/common/Button';

const AccountPWReset = () => {
  const [showForm, setShowForm] = useState<Boolean>(false);

  return (
    <>
      {showForm ? (
        <AuthForm mode="resetPw" />
      ) : (
        <Button
          ariaLabel="show password reset form"
          onClick={() => setShowForm(true)}
        >
          Reset Password
        </Button>
      )}
    </>
  );
};

export default AccountPWReset;
