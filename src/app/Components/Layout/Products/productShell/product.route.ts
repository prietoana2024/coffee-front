import { Routes } from '@angular/router';
import '@angular/compiler';
export default [
  {
    path: 'product/:id',
    loadComponent: () =>
      import('../product-detail/product-detail.component'),
      //import('../product-list/product-list.component').then(m=>m.default),
    },
    {
      path:"shop",loadComponent(){
        import('../product-list/product-list.component')
      },
    }
] as Routes;