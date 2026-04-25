import Link from "next/link";

export default function PublicFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-3">
        <div>
          <p className="text-lg font-black text-slate-950">
            TrustDirectory
          </p>

          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">
            A production-style BBB-like trust platform demo for business
            discovery, reviews, complaints, quote requests, and admin
            moderation.
          </p>
        </div>

        <div>
          <p className="font-semibold text-slate-950">Public</p>

          <div className="mt-3 space-y-2 text-sm text-slate-600">
            <Link href="/" className="block hover:text-slate-950">
              Home
            </Link>

            <Link href="/directory" className="block hover:text-slate-950">
              Business Directory
            </Link>
          </div>
        </div>

        <div>
          <p className="font-semibold text-slate-950">Portals</p>

          <div className="mt-3 space-y-2 text-sm text-slate-600">
            <Link href="/user/dashboard" className="block hover:text-slate-950">
              User Dashboard
            </Link>

            <Link href="/owner/dashboard" className="block hover:text-slate-950">
              Business Owner Dashboard
            </Link>

            <Link href="/admin/dashboard" className="block hover:text-slate-950">
              Admin Dashboard
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}