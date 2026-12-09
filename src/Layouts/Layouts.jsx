import { Outlet } from "react-router-dom";
import PageTransition from "../components/common/PageTransition";
import { useLenis } from "../hooks/useLenis";

export default function Layouts() {
  useLenis();

  return (
    <PageTransition>
      <Outlet />
    </PageTransition>
  );
}
