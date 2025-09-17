import { Injectable } from '@angular/core';
import { Project, projects } from '../data/projects';
import { Task } from '../data/task';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  constructor() { }

  getProjects() {
    return projects;
  }

  addProject(name: string, description: string) {
    const project = new Project(projects.length + 1, name, description, []);
    if (!projects.some(project => project.name === name)) {
      projects.push(project);
    } else {
      throw new Error("El proyecto ya existe");
    }
  }

  deleteProject(id: number) {
    const index = projects.findIndex(project => project.id === id);
    if (index !== -1) {
      projects.splice(index, 1);
    }
  }

  getProjectById(id: number) {
    return projects.find(project => project.id === id);
  }

  addtask(projectId: number, name: string) {

    const project = projects.find(project => project.id === projectId);

    if (!project) {
      throw new Error("El proyecto no existe")
    }

    const task = new Task(project.tasks.length + 1, name, false)

    if (project.tasks.some(t => t.name === name)) {
      throw new Error("La tarea ya existe")
    }

    project.tasks.push(task)
    
  }

  completeTask(projectId: number, taskId: number) {
    const project = projects.find(p => p.id === projectId);

    if (!project) {
      return false;
      throw new Error("El proyecto no existe");
    }

    const task = project.tasks.find(t => t.id === taskId);

    if (!task) {
      return false;
      throw new Error("La tarea no existe");
    }

    task.isComplete = true;
    return true;
  }

  deleteTask(projectId: number, taskId: number) {

    const project = projects.find(p => p.id === projectId);

    if (!project) {
      throw new Error("El proyecto no existe");
    }

    const index = project.tasks.findIndex(t => t.id === taskId);

    if (index === -1) {
      throw new Error("La tarea no existe");
    }

    if (!project.tasks[index].isComplete) {
      throw new Error("La tarea no está completada");
    }

    project.tasks.splice(index, 1);
  }

}
