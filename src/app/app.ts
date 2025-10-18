import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PostService } from './services/post-service';
import { Post } from './interfaces/post';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  ngOnInit(): void {
    this.getPosts();
  }
  protected readonly title = signal('myapp');
  
  postService = inject(PostService)
  posts:Post[] = []

  async getPosts(){
    this.posts = await this.postService.getPosts();
    console.log("Posts",this.posts)
  }

  
  
}
