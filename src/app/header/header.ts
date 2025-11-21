import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { clsMyToastr } from '../Shared/myToastr';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  constructor(private route: Router, private myToastr: clsMyToastr) {}
  NavigatePageHome() {
    this.route.navigate(['/HomePage']);
  }
  NavigatePageItems() {
    this.route.navigate(['/Items']);
  }
  OnClickToastr() {
    this.myToastr.GetSuccess('Welcome Back');
  }
}
