import { Component, Input, OnInit } from '@angular/core';
import { Iposts } from '../../models/posts';

@Component({
  selector: 'app-posts',
  templateUrl: './posts.component.html',
  styleUrls: ['./posts.component.scss']
})
export class PostsComponent implements OnInit {
  @Input() data !: Iposts
  constructor() { }

  ngOnInit(): void {
  }


}
