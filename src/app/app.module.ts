import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MobileDashboardComponent } from './shared/components/mobile-dashboard/mobile-dashboard.component';
import { MobileComponent } from './shared/components/mobile/mobile.component';
import { MovieDashboardComponent } from './shared/components/movie-dashboard/movie-dashboard.component';
import { MovieComponent } from './shared/components/movie/movie.component';
import { PostsDashboardComponent } from './shared/components/posts-dashboard/posts-dashboard.component';
import { PostsComponent } from './shared/components/posts/posts.component';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';

@NgModule({
  declarations: [
    AppComponent,
    MobileDashboardComponent,
    MobileComponent,
    MovieDashboardComponent,
    MovieComponent,
    PostsDashboardComponent,
    PostsComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
