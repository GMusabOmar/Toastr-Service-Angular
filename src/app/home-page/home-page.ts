import { Component, OnInit } from '@angular/core';
import { IProduct } from '../Shared/GeneralObjects';
import { clsItemService } from '../Shared/ItemService';

@Component({
  selector: 'app-home-page',
  standalone: false,
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage implements OnInit {
  constructor(private service: clsItemService) {}
  myItems: IProduct[] = [];
  ngOnInit(): void {
    this.myItems = this.service.getItem();
  }
}
