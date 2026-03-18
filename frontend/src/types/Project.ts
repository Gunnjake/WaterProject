export interface Project {
  projectId: number;
  projectName: string;
  projectType: string;
  projectRegionalProgram: string;
  projectImpact: number;
  projectPhase: string;
  projectFunctionalityStatus: string;
}

export interface ProjectsResponse {
  projects: Project[];
  totalNumProjects: number;
}
