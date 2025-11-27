import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Welcome to NexaHub</h1>
        <p className="mt-4">Invite-only B2B bulk marketplace</p>
        <div className="mt-6 space-x-4">
          <Link href="/dashboard"><a className="px-4 py-2 bg-blue-600 text-white rounded">Dashboard</a></Link>
          <Link href="/products"><a className="px-4 py-2 bg-green-600 text-white rounded">Marketplace</a></Link>
        </div>
      </div>
    </div>
  );
}
