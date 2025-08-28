import Link from 'next/link';

export default function Home() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Library Management App</h1>
      <p className="mt-4">Use /library/[id] to open a library dashboard (create a library via backend first).</p>
      <p className="mt-2"><Link href="/library/REPLACE_WITH_LIB_ID">Open sample dashboard</Link></p>
    </div>
  );
}
