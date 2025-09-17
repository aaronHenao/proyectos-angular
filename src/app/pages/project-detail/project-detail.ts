import { Component } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router'; 
import { Project } from '../../data/projects';
import { ProjectService } from '../../services/project.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Navbar } from '../../components/navbar/navbar';

@Component({
  selector: 'app-project-detail',
  imports: [ReactiveFormsModule, Navbar],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss'
})
export class ProjectDetailComponent {

    project: Project | undefined = undefined;
    taskForm: FormGroup;
    formOpen: boolean = false;
    taskComplete: boolean = false;

    constructor(private route: ActivatedRoute, private readonly projectService:ProjectService) {
      this.taskForm = new FormGroup({
        name: new FormControl('',[Validators.required, Validators.minLength(4)]),
      });
    } 

    ngOnInit() { 
      this.route.paramMap.subscribe((params: ParamMap) => { 
        const id = params.get('id');
        if(id){
          this.project = this.projectService.getProjectById(+id)
        }
      }); 
    } 

    createTask(){
      this.formOpen = true;
    }

    addTask(id: number, name:string){
      this.projectService.addtask(id, name);
      this.formOpen = false;
    }

    completeTask(projectId: number, taskId: number){
      if(this.projectService.completeTask(projectId, taskId)){
        this.taskComplete = true;
        this.project = this.projectService.getProjectById(projectId);
      }else{
        throw new Error("Error")
      }
    }

    deleteTask(projectId: number, taskId: number){
      this.projectService.deleteTask(projectId, taskId);
    }



}
