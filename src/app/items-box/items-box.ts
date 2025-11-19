import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-items-box',
  standalone: false,
  templateUrl: './items-box.html',
  styleUrl: './items-box.css',
})
export class ItemsBox {
  @Input() items: any;
}
