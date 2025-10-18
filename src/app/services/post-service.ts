import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Post } from '../interfaces/post';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  urlAPI = "https://jsonplaceholder.typicode.com/posts";

  constructor(private http: HttpClient){}

  async getPosts():Promise<Post[]>{
    return await firstValueFrom(this.http.get<Post[]>(this.urlAPI))
  }

  async crearPost(data:any){
    await firstValueFrom(this.http.post(this.urlAPI,data))
  }

  async crearPost2(post:Post){
    await firstValueFrom(this.http.post(this.urlAPI,post))
  }

  async crearPostAuth(data:any){
    const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxN"

    const headers = new HttpHeaders({
      "Authorization":`Bearer ${token}`
    })

    const options = {
      headers
    }

    await firstValueFrom(this.http.post(this.urlAPI,data,options))
  }
}
