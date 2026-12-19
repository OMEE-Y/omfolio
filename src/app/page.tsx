import { getAllBlogs } from "@/lib/blogs";
import PortfolioClient from "@/components/portfolio-client";

export default function Page() {
  const blogs = getAllBlogs();
  return <PortfolioClient blogs={blogs} />;
}