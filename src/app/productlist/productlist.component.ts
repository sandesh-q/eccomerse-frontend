import { Component } from '@angular/core';

@Component({
  selector: 'app-productlist',
  templateUrl: './productlist.component.html',
  styleUrls: ['./productlist.component.css']
})
export class ProductlistComponent {
  products = [
    {
      id:1,
      name: 'Product 1',
      price: 499,
      rating: 4,
      description: 'This is a short description for product 1.',
      image: 'assets/images/product12.webp',
      discountPrice: 120,
    },
    {
      id:2,
      name: 'Product 2',
      price: 29999,
      rating: 5,
      description: 'This is a short description for product 2.',
      image: 'assets/images/product21.webp',
      discountPrice: 120,
    },
    {
      id:3,
      name: 'Product 3',
      price: 699,
      rating: 3,
      description: 'This is a short description for product 3.',
      image: 'assets/images/product55.webp',
      discountPrice: 120,
    },
    {
      id:4,
      name: 'Product 4',
      price: 899,
      rating: 4,
      description: 'This is a short description for product 4.',
      image: 'assets/images/product44.webp',
      discountPrice: 120,
    },
    {
      id:5,
      name: 'Product 5',
      price: 899,
      rating: 4,
      description: 'This is a short description for product 4.',
      image: 'assets/images/product51.webp',
      discountPrice: 120,
    },
    {
      id:6,
      name: 'Product 6',
      price: 899,
      rating: 4,
      description: 'This is a short description for product 4.',
      image: 'assets/images/product5.webp',
      discountPrice: 120,
    },
    {
      id:7,
      name: 'Product 7',
      price: 899,
      rating: 4,
      description: 'This is a short description for product 4.',
      image: 'assets/images/product33.webp',
      discountPrice: 120,
    }
  ];

  onAddToCart(item:any){

  }

}
