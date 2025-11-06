import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HttpClientModule } from '@angular/common/http';
import { DragDropModule } from '@angular/cdk/drag-drop';

@NgModule({
  imports: [BrowserModule, AppRoutingModule, HttpClientModule,DragDropModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
