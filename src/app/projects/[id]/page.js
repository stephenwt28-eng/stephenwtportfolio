import { notFound } from 'next/navigation';
import { projects } from '@/lib/projects';
import ProjectPage from '@/components/ProjectPage';

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export default function ProjectDetailPage({ params }) {
  const project = projects.find((p) => p.id === params.id);

  if (!project) {
    notFound();
  }

  return <ProjectPage project={project} />;
}
