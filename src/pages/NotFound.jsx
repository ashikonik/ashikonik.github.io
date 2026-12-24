import { useLocation } from "react-router-dom";
import LostPacketTerminal from "../components/LostPacketTerminal";
import useDocumentTitle from "../components/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("Not found");
  const { pathname } = useLocation();
  const safePath = pathname.length > 48 ? `${pathname.slice(0, 45)}…` : pathname;

  return (
    <LostPacketTerminal
      command={`ping -c 3 ${safePath}`}
      output={[
        "Request timeout for icmp_seq 0 (node out of radio range)",
        "PRIoTP: bounded loss exceeded · dropping route",
        "3 packets transmitted, 0 received, 100.0% packet loss",
      ]}
      headline="This page wandered off like a node out of radio range."
      note="Head back home, or drop a message on Contact — I'll route you a working link."
      ctaTo="/"
      ctaLabel="← Back home"
    />
  );
}
