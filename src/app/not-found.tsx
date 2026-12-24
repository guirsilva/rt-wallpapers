import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-[1240px] flex-col items-start justify-center px-5 py-20 sm:px-8">
      <p className="kicker text-slate">404</p>
      <h1 className="mt-5 text-[2.6rem] sm:text-[3.4rem]">
        This wall is still bare.
      </h1>
      <p className="mt-4 max-w-md text-[1.05rem] leading-relaxed text-slate">
        The page you're looking for doesn't exist or has moved.
      </p>
      <Button asChild className="mt-9">
        <Link href="/">
          Back to Home
          <ArrowRight />
        </Link>
      </Button>
    </section>
  );
}
