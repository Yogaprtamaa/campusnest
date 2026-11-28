import { Sidebar } from "@/components/dashboard/sidebar";
import { Topbar } from "@/components/dashboard/topbar";
import { MobileNav } from "@/components/mobile-nav";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-aurora min-h-dvh">
      <Sidebar />
      <div className="md:pl-[112px]">
        <Topbar />
        <main
          id="konten"
          className="mx-auto max-w-6xl px-4 pb-28 md:px-8 md:pb-10"
        >
          {children}
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
