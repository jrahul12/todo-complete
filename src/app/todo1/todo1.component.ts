import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Itodo } from '../component/models/type';
import { userData } from '../component/data/data';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-todo1',
  templateUrl: './todo1.component.html',
  styleUrls: ['./todo1.component.scss']
})
export class Todo1Component {

  constructor(private snackBar: MatSnackBar) { }

  todoArr: Itodo[] = userData
  @ViewChild('todoItem') todoItem!: ElementRef<HTMLInputElement>
  isInEditMode: boolean = false;
  editId!: string;

  onAdd(): void {
    let value = this.todoItem.nativeElement.value.trim();
    if (!value) return;
    let createObj: Itodo = {
      title: value,
      id: Date.now().toString()
    }
    this.todoArr.push(createObj);
    this.todoItem.nativeElement.value = "";
    this.snackBar.open(`todo is added successFully`, 'close', {
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration:3000
    })
  }
  onRemove(id: string) {
    let result = this.todoArr.findIndex(t => t.id === id);
    if (result > -1) {
      this.todoArr.splice(result, 1)
    }
    this.snackBar.open(`todo with id${id} removed successFully`,'close',{
      horizontalPosition:'left',
      verticalPosition:'top',
      duration:3000
    })
  }
  onEdit(todo: Itodo) {
    this.todoItem.nativeElement.value = todo.title;
    this.isInEditMode = true;
    this.editId = todo.id
  }
  onUpdate() {
    let update_todo: Itodo = {
      title: this.todoItem.nativeElement.value,
      id: this.editId
    }
    let getIndex = this.todoArr.findIndex(t => t.id === update_todo.id);
    this.todoArr[getIndex] = update_todo;
    this.todoItem.nativeElement.value = "";
    this.isInEditMode = false;
    this.snackBar.open(`todo was updated successfully`,'close',{
      horizontalPosition:'left',
      verticalPosition:'top',
      duration:3000
    })
  }
}
