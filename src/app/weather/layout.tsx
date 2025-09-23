import Link from "next/link";
export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <Link href="/weather/pre">
        <button className="mr-7 mb-7 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-400 gap-x-4">
          날씨 (직접 fetch)
        </button>
      </Link>

      <Link href="/weather/query">
        <button className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-400">
          날씨 정보 (React Query)
        </button>
      </Link>
      <main>
        <hr className="my-7" />
        {children}
      </main>
    </div>
  );
}
