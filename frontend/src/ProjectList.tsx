import { useEffect, useState } from 'react';
import type { Project } from './types/Project';

function ProjectList() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const fetchProjects = async () => {
      const response = await fetch('https://localhost:5001/water/allprojects');
      const data: Project[] = await response.json();
      setProjects(data);
    };

    fetchProjects();
  }, []);

  return (
    <>
      <h1>Water Project</h1>
      <br />
      {projects.map((p) => (
        <div key={p.projectId}>
          <h3>{p.projectName}</h3>
          <ul>
            <li>Type: {p.projectType}</li>
            <li>Regional Program: {p.projectRegionalProgram}</li>
            <li>Impact: {p.projectImpact} Individuals Served</li>
            <li>Project Phase: {p.projectPhase}</li>
            <li>Project Status: {p.projectFunctionalitySatus}</li>
          </ul>
        </div>
      ))}
    </>
  );
}

export default ProjectList;
