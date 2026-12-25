import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useLocation } from "react-router-dom";
import PageTransition from "../../components/common/PageTransition";
import { useLenis } from "../../hooks/useLenis";

export default function ProjectDetails() {
  const { pathname } = useLocation();
  useLenis();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <PageTransition>
      <Outlet />
    </PageTransition>
  );
}
