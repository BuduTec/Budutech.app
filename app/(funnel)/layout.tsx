export default function FunnelLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <main className="min-h-screen bg-brand-soft">{children}</main>
    </>
  );
}
