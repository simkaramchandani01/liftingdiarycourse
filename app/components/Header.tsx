"use client";

import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";

export default function Header() {
  return (
    <header className="p-4 flex justify-between items-center">
      <h1 className="text-lg font-bold">Lifting Diary</h1>
      <div className="flex gap-2">
        <SignedOut>
        <SignInButton mode="modal">
          <button className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800">
            Sign In
          </button>
        </SignInButton>
        <SignUpButton mode="modal">
          <button className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800">
            Sign Up
          </button>
        </SignUpButton>
      </SignedOut>
      <SignedIn>
        <UserButton />
      </SignedIn>
      </div>
    </header>
  );
}
