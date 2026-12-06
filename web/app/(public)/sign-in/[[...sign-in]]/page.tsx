import { Suspense } from "react";
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex justify-center">
      <Suspense>
        <SignIn />
      </Suspense>
    </div>
  );
}
