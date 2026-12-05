"use client";

import { useSession, signOut } from 'next-auth/react';
import { Button } from '@/components/ui/button';
export default function Home() {

  const {data} = useSession();

  console.log(data);
  return (
    <div>
      <h2>Hello World</h2>
      <Button onClick={() => signOut()}>Sign Out</Button>
    </div>
  );
}
