import { Component } from '@angular/core';
import { Card } from "../card/card";
import { productsdata } from '../data';

@Component({
  selector: 'app-product',
  imports: [Card],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  data = productsdata;
}

