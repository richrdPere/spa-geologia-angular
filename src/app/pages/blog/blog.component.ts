import { Component, OnInit } from '@angular/core';
import { Blog, BlogService } from '../../services/blog.service';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';  // <-- IMPORTANTE

@Component({
  selector: 'app-blog',
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './blog.component.html',
})
export class BlogComponent implements OnInit {

  blogs: Blog[] = [];
  filteredBlogs: Blog[] = [];
  searchQuery: string = '';
  currentPage: number = 1;
  itemsPerPage: number = 6;

  constructor(private blogService: BlogService) { }
  ngOnInit(): void {
    this.blogs = this.blogService.getBlogs();
    this.updatePagination();
  }

  onSearch() {
    this.filteredBlogs = this.blogService.searchBlogs(this.searchQuery);
    this.currentPage = 1;
    this.updatePagination();
  }

  updatePagination() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    this.filteredBlogs = this.blogs.slice(startIndex, startIndex + this.itemsPerPage);
  }

  nextPage() {
    if (this.currentPage * this.itemsPerPage < this.blogs.length) {
      this.currentPage++;
      this.updatePagination();
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePagination();
    }
  }
}
