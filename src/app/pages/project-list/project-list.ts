import { Component, inject, OnInit } from '@angular/core';
import { ProjectService } from '../../services/project.service';
import { Project } from '../../data/projects';
import { RouterLink } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Navbar } from '../../components/navbar/navbar';


@Component({
  selector: 'app-project-list',
  imports: [RouterLink, ReactiveFormsModule, Navbar],
  templateUrl: './project-list.html',
  styleUrl: './project-list.scss'
})
export class ProjectListComponent implements OnInit {

    projectList: Project[] = [];
    formOpen: boolean = false;
    projectForm: FormGroup;

    constructor(private readonly projectService: ProjectService){
      this.projectForm = new FormGroup({
        name: new FormControl('', [Validators.required, Validators.minLength(4), Validators.maxLength(30)]),
        description: new FormControl('', [Validators.required, Validators.minLength(10), Validators.maxLength(60)])
      })
    }
    
    ngOnInit(): void {
      this.projectList =  this.projectService.getProjects()
    }

    openForm(): boolean{
      return this.formOpen = true;
    }

    addProject(){
      this.projectService.addProject(this.projectForm.get('name')?.value, this.projectForm.get('description')?.value);
      this.formOpen = false;
    }

    deleteProject(id: number){
      this.projectService.deleteProject(id);
    }

}
