/*import { Component } from '@angular/core';

@Component({
  selector: 'app-images',
  imports: [],
  templateUrl: './images.html',
  styleUrl: './images.css'
})
export class Images {

}
*/
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-images',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatGridListModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <div class="gallery-container">
      <h2>Galería de Imágenes</h2>
      
      <mat-grid-list [cols]="cols" rowHeight="300px" gutterSize="16px">
        <mat-grid-tile *ngFor="let image of images; let i = index">
          <mat-card class="image-card">
            <mat-card-header>
              <mat-card-title>{{ image.name }}</mat-card-title>
            </mat-card-header>
            
            <img 
              mat-card-image 
              [src]="image.src" 
              [alt]="image.name"
              (click)="openImage(image.src)"
              class="gallery-image">
            
            <mat-card-actions>
              <button mat-icon-button (click)="downloadImage(image.src, image.name)">
                <mat-icon>download</mat-icon>
              </button>
              <button mat-icon-button (click)="openImage(image.src)">
                <mat-icon>fullscreen</mat-icon>
              </button>
            </mat-card-actions>
          </mat-card>
        </mat-grid-tile>
      </mat-grid-list>

      <!-- Modal para vista completa -->
      <div *ngIf="selectedImage" class="image-modal" (click)="closeModal()">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <button mat-icon-button class="close-button" (click)="closeModal()">
            <mat-icon>close</mat-icon>
          </button>
          <img [src]="selectedImage" alt="Imagen ampliada" class="modal-image">
        </div>
      </div>
    </div>
  `,
  styles: [`
    .gallery-container {
      padding: 20px;
    }

    .image-card {
      height: 280px;
      cursor: pointer;
      transition: transform 0.3s ease;
    }

    .image-card:hover {
      transform: scale(1.05);
    }

    .gallery-image {
      width: 100%;
      height: 200px;
      object-fit: cover;
      cursor: pointer;
    }

    .image-modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.8);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
    }

    .modal-content {
      position: relative;
      max-width: 90%;
      max-height: 90%;
    }

    .modal-image {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
    }

    .close-button {
      position: absolute;
      top: -50px;
      right: -50px;
      background-color: white;
    }

    @media (max-width: 768px) {
      .gallery-container {
        padding: 10px;
      }
    }
  `]
})
export class imagesComponent implements OnInit {
  images: { name: string; src: string }[] = [];
  selectedImage: string | null = null;
  cols = 3;

  // Lista de imágenes - debes actualizar esto con tus archivos reales
  private imageFiles = [
    'images1.jpg',
    'images2.jpg'
  ];

  constructor() {
    // Ajustar columnas según el tamaño de pantalla
    this.updateCols();
    window.addEventListener('resize', () => this.updateCols());
  }

  ngOnInit(): void {
    this.loadImages();
  }

  private loadImages(): void {
    this.images = this.imageFiles.map(filename => ({
      name: this.getImageName(filename),
      src: `assets/images/${filename}`
    }));
  }

  private getImageName(filename: string): string {
    return filename.split('.')[0].replace(/[-_]/g, ' ');
  }

  private updateCols(): void {
    const width = window.innerWidth;
    if (width < 600) {
      this.cols = 1;
    } else if (width < 900) {
      this.cols = 2;
    } else {
      this.cols = 3;
    }
  }

  openImage(src: string): void {
    this.selectedImage = src;
  }

  closeModal(): void {
    this.selectedImage = null;
  }

  downloadImage(src: string, name: string): void {
    const link = document.createElement('a');
    link.href = src;
    link.download = name;
    link.click();
  }
}