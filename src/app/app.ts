import { Component, signal } from '@angular/core';
import {HttpClient} from '@angular/common/http';

type Category = {
  id: number;
  name: string;
}

type Product = {
  id: number;
  name: string;
  price: number;
  categoryId: number;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  categories! : Category[];
  products! : Product[];
  productsTemplate! : Product[];
  catId : number = 0;

  constructor() {
  this.products = [
    { id: 1, name: 'Laptop', price: 999, categoryId: 1 },
    { id: 2, name: 'Smartphone', price: 699, categoryId: 1 },
    { id: 3, name: 'Desk Chair', price: 89, categoryId: 2 },
    { id: 4, name: 'Monitor', price: 199, categoryId: 1 },
    { id: 5, name: 'Bookshelf', price: 59, categoryId: 2 }
  ];

  this.categories = [
    { id: 1, name: 'Electronics' },
    { id: 2, name: 'Furniture' }
  ];
  this.productsTemplate = this.products;
  }

  protected deleteProduct(id: number) {
    this.products = this.products.filter((el) => el.id === id);
    this.productsTemplate = this.productsTemplate.filter((el) => el.id === id);
  }

  protected getCategoryName(categoryId: number) {
    const category = this.categories.find(cat => cat.id === categoryId);
    return category ? category.name : 'Unknown';
  }

  protected changeCategory(value: string) {
    this.catId = Number(value);
    if(this.catId === 0) {
      this.productsTemplate = this.products;
    }else{
      this.productsTemplate = this.products.filter((el) => el.categoryId === this.catId);
    }
  }

  protected addProduct(name: string, price: string, category: string) {
    const product : Product = {
      id: this.products.length > 0 ? Math.max(...this.products.map(p => p.id)) + 1 : 1,
      name: name,
      price : Number(price),
      categoryId : Number(category)
    };
    this.products.push(product);
    if(this.catId === Number(category)) {
      this.productsTemplate.push(product);
    }
  }
}
