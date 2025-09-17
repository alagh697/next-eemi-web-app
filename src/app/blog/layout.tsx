import BlogLayout from "@/layouts/BlogLayout";

export default function BlogRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <BlogLayout> {children}</BlogLayout>;
}
