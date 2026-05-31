import { Component } from '@angular/core';
import { ProductService } from '../../../../core/services/product.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent {

  name: string = '';
  price: number = 0;

  constructor(
    private productService: ProductService
  ) {}

  createProduct(): void {

    const newProduct = {
      id: Date.now(),
      name: this.name,
      price: this.price
    };

    this.productService.addProduct(newProduct);

    this.name = '';
    this.price = 0;
  }

}
