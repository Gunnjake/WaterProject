import { useEffect, useState } from 'react';
import type { Project, ProjectsResponse } from './types/Project';

function ProjectList() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [pageSize, setPageSize] = useState<number>(10);
  const [pageNum, setPageNum] = useState<number>(1);
  const [totalItems, setTotalItems] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);

  useEffect(() => {
    const fetchProjects = async () => {
      const response = await fetch(
        `https://localhost:5001/water/allprojects?pageHowMany=${pageSize}&pageNum=${pageNum}`,
      );
      const data: ProjectsResponse = await response.json();
      setProjects(data.projects);
      setTotalItems(data.totalNumProjects);
      setTotalPages(Math.ceil(data.totalNumProjects / pageSize));
    };

    fetchProjects();
  }, [pageSize, pageNum]);

  return (
    <>
      <br />
      <h1>Water Project</h1>
      <br />
      {projects.map((p) => (
        <div id="projectcard" key={p.projectId} className="card">
          <div className="card-body">
            <h3>{p.projectName}</h3>
            <ul className="list-unstyled">
              <li>
                <strong>Type:</strong> {p.projectType}
              </li>
              <li>
                <strong>Regional Program:</strong> {p.projectRegionalProgram}
              </li>
              <li>
                <strong>Impact:</strong> {p.projectImpact} Individuals Served
              </li>
              <li>
                <strong>Project Phase:</strong> {p.projectPhase}
              </li>
              <li>
                <strong>Project Status:</strong> {p.projectFunctionalityStatus}
              </li>
            </ul>
          </div>
        </div>
      ))}
      <div className="pagination-panel">
        <p className="pagination-summary">
          Showing page {pageNum} of {totalPages || 1} ({totalItems} projects)
        </p>
        <div className="pagination-controls">
          <button
            className="pagination-button"
            disabled={pageNum === 1}
            onClick={() => setPageNum(pageNum - 1)}
          >
            Previous
          </button>
          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index + 1}
              className={`pagination-button ${pageNum === index + 1 ? 'is-active' : ''}`}
              onClick={() => setPageNum(index + 1)}
            >
              {index + 1}
            </button>
          ))}
          <button
            className="pagination-button"
            disabled={pageNum === totalPages}
            onClick={() => setPageNum(pageNum + 1)}
          >
            Next
          </button>
        </div>
      </div>
      <label className="page-size-control">
        Results Per Page:
        <select
          value={pageSize}
          onChange={(e) => {
            setPageSize(Number(e.target.value));
            setPageNum(1);
          }}
        >
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="20">20</option>
        </select>
      </label>
      <br />
    </>
  );
}

export default ProjectList;
