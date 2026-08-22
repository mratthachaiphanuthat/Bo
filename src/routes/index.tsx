import { createFileRoute } from "@tanstack/react-router";
import { ProjectGrid } from "@/components/project-grid";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <ProjectGrid />;
}
