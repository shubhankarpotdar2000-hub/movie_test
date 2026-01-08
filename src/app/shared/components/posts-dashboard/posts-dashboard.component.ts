import { Component, OnInit } from '@angular/core';
import { Iposts } from '../../models/posts';
import { postsArr } from '../../consts/posts';

@Component({
  selector: 'app-posts-dashboard',
  templateUrl: './posts-dashboard.component.html',
  styleUrls: ['./posts-dashboard.component.scss']
})
export class PostsDashboardComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
postsData = postsArr;

}
