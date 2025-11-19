import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  constructor(private route: Router) {}
  NavigatePageHome() {
    this.route.navigate(['/HomePage']);
  }
  NavigatePageItems() {
    this.route.navigate(['/Items']);
  }
}
