import { Task } from "./task"

export const projects: Project[] = [];

export class Project {

    constructor (
        public id: number,
        public name: string,
        public description: string,
        public tasks: Task[]
    ){}
    
}