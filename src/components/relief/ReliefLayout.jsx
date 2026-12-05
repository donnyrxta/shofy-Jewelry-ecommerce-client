import HeaderTwo from "@/layout/headers/header-2";
import Footer from "@/layout/footers/footer";

export default function ReliefLayout({ children }) {
  return <div className="zmi-store"><HeaderTwo /><div className="zmi-main-content">{children}</div><Footer /></div>;
}
