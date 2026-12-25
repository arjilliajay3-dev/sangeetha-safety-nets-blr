"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Captured runtime error:", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] bg-[#FAF9F6] flex items-center justify-center p-6 text-center">
      <div className="max-w-md w-full bg-white rounded-2xl p-8 border border-[#E5E3DC] shadow-sm space-y-5">
        <h1 className="text-xl font-bold text-[#182022]">Something Went Wrong</h1>
        <p className="text-sm text-[#3D4648]">
          An unexpected error occurred while loading this page. Please try again.
        </p>
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#0F3D3E] hover:bg-[#092A2B] text-white font-bold py-3 rounded-xl text-sm cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
          <Link href="/" className="text-sm font-semibold text-[#0F3D3E] hover:underline">
            Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
