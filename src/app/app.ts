import { Component } from '@angular/core';
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
})
export class App {
  ngOnInit(): void {
    let body = document.body;
    let script = document.createElement('script');
    script.innerHTML = '';
    script.src = '../assets/js/script.js';
    script.async = true;
    script.defer = true;
    body.appendChild(script);
  }
}
