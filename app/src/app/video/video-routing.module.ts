import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UploadVideoComponent } from './upload-video/upload-video.component';
import { DragDropComponent } from './drag-drop/drag-drop.component';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { SectionwiseComponent } from './sectionwise/sectionwise.component';
import { CommonModule } from '@angular/common';

const routes: Routes = [
  { path: 'upload-video', component: UploadVideoComponent },
  { path: 'drag-drop', component: DragDropComponent },
{ path: 'section-wise', component: SectionwiseComponent },

];

@NgModule({
  declarations: [UploadVideoComponent,DragDropComponent,SectionwiseComponent],
  imports: [RouterModule.forChild(routes),DragDropModule,CommonModule],
  exports: [RouterModule],
})
export class VideoRoutingModule {}
