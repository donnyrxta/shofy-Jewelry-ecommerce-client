import ReliefHeader from "./ReliefHeader";
import ReliefFooter from "./ReliefFooter";

export default function ReliefLayout({ children }) {
  return <div className="zmi-store"><ReliefHeader />{children}<ReliefFooter /></div>;
}
