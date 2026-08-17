import Link from "next/link";
import { PortfolioShell } from "@/components/PortfolioShell";

export default function NotFound() {
  return <PortfolioShell><main className="not-found page-enter"><p className="eyebrow">Error / 404</p><div><span>04</span><h1>This frame<br />is not in the sequence.</h1><p>这个页面不在当前分镜里。回到作品集，继续浏览三个核心项目。</p><Link className="button primary" href="/">Back to home ↙</Link></div></main></PortfolioShell>;
}
