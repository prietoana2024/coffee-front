
/*import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatToolbarModule } from '@angular/material/toolbar';
import { imagesComponent } from '../images/images';
import { videosComponent } from '../videos/videos';

@Component({
  selector: 'app-multimedia',
  standalone: true,
  imports: [
    CommonModule,
    MatTabsModule,
    MatToolbarModule,
    imagesComponent,
    videosComponent
  ],
  template: `
    <mat-toolbar color="primary">
      <span>Media Gallery</span>
    </mat-toolbar>

    <div class="main-container">
      <mat-tab-group animationDuration="300ms">
        <mat-tab label="Imágenes">
          <app-images></app-images>
        </mat-tab>
        
        <mat-tab label="Videos">
          <app-videos></app-videos>
        </mat-tab>
      </mat-tab-group>
    </div>
  `,
  styles: [`
    .main-container {
      padding: 0;
      min-height: calc(100vh - 64px);
    }

    ::ng-deep .mat-mdc-tab-body-wrapper {
      flex-grow: 1;
    }
  `]
})
export class Multimedia {

}
*/

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
/*

import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Subscription, interval } from 'rxjs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Principales } from '../principales/principales';

interface MediaItem {
  type: 'image' | 'video';
  name: string;
  src: string;
  duration?: number; // para imágenes
}

@Component({
  selector: 'app-multimedia',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    MatProgressSpinnerModule,
    Principales
  ],
  templateUrl: './multimedia.html',
  styleUrl: './multimedia.css'
})

export class Multimedia implements OnInit, OnDestroy {

  isLoading = true;
  currentTime: Date = new Date();
  municipality: string = '';

  errorMessage: string = '';
  hasError: boolean = false;
  isVideoLoading = false; // 👈 nuevo estado

 private imageTitles: string[] = [
  'Imagen 1',
  'Imagen 2',
  'Imagen 3',
  'Imagen 4',
  'Imagen 5',
  'Imagen 6'
];

private videoTitles: string[] = [
  'Video 1',
  'Video 2',
  'Video 3',
  'Video 4',
  'Video 5',
  'Video 6'
];

  mediaItems: MediaItem[] = [];
  currentIndex = 0;
  currentMedia: MediaItem | null = null;

  isAutoPlaying = true;
  showVideoControls = true;

  progressPercent = 0;
  itemStartTime = 0;
  currentItemDuration = 3000; // 3s por defecto para imágenes

  isVideoMuted = true;
  currentVideoTime = 0;
  videoDuration = 0;

  private progressSubscription?: Subscription;
  private autoPlaySubscription?: Subscription;

  private readonly IMAGE_DISPLAY_DURATION = 3000;

  private imageFiles = [
    'https://astr.astridprietoarquitecta.com/images1.jpg',
    'https://astr.astridprietoarquitecta.com/images2.jpg',
    'https://astr.astridprietoarquitecta.com/images1.jpg',
    'https://astr.astridprietoarquitecta.com/images1.jpg',
    'https://astr.astridprietoarquitecta.com/images1.jpg',
    'https://astr.astridprietoarquitecta.com/images1.jpg'
  ];
  private videoFiles = [
    'https://astr.astridprietoarquitecta.com/Playa.mp4',
     'https://astr.astridprietoarquitecta.com/Playa.mp4',
      'https://astr.astridprietoarquitecta.com/Playa.mp4',
       'https://astr.astridprietoarquitecta.com/Playa.mp4',
        'https://astr.astridprietoarquitecta.com/Playa.mp4',
        'https://astr.astridprietoarquitecta.com/Playa.mp4'
  ];

  constructor(
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  // MÉTODO CORREGIDO para reproducción automática
  onVideoCanPlay(video: HTMLVideoElement): void {
    console.log('🎥 Video listo:', this.currentMedia?.src);
    this.videoDuration = video.duration;
    
    // Asegurar que esté silenciado
    video.muted = true;
    video.volume = 0;
    
    // Intentar reproducir inmediatamente
    this.playVideo(video);
     this.isVideoLoading = false; // 👈 ocultar loading cuando el video ya puede reproducirse


    // Event listener para timeupdate
    video.addEventListener('timeupdate', () => {
      this.currentVideoTime = video.currentTime;
      this.progressPercent = (video.currentTime / video.duration) * 100;
      this.cdr.detectChanges();
    });
  }

  // NUEVO MÉTODO para manejar la reproducción con reintentos
  private async playVideo(video: HTMLVideoElement): Promise<void> {
    try {
      // Asegurar configuración para autoplay
      video.muted = true;
      video.volume = 0;
      video.autoplay = true;
      
      // Intentar reproducir
      await video.play();
      console.log('✅ Video reproduciéndose automáticamente');
      
    } catch (error) {
      console.warn('⚠️ Primer intento de autoplay falló:', error);
      
      // Segundo intento con delay
      setTimeout(async () => {
        try {
          video.muted = true;
          await video.play();
          console.log('✅ Video reproduciéndose en segundo intento');
        } catch (secondError) {
          console.error('❌ No se pudo reproducir el video automáticamente:', secondError);
          
          // Tercer intento forzando carga
          video.load();
          setTimeout(async () => {
            try {
              video.muted = true;
              await video.play();
              console.log('✅ Video reproduciéndose después de reload');
            } catch (thirdError) {
              console.error('❌ Video autoplay completamente bloqueado:', thirdError);
            }
          }, 500);
        }
      }, 100);
    }
  }

  ngOnInit(): void {
    console.log('🎬 Multimedia component inicializado');
    this.loadMediaItems();
    this.startMultimediaShow();
  }

  private getMediaName1(filename: string): string {
    const baseName = filename.split('/').pop()?.split('.')[0] || '';
    return baseName.replace(/[-_]/g, ' ');
  }

  ngOnDestroy(): void {
    this.stopAllSubscriptions();
  }

  private loadMediaItems(): void {
    const images: MediaItem[] = this.imageFiles.map(url => {
      console.log('🖼️ Cargando imagen:', url);
      return {
        type: 'image',
        name: this.getMediaName1(url),
        src: url,
        duration: this.IMAGE_DISPLAY_DURATION
      };
    });

    const videos: MediaItem[] = this.videoFiles.map(url => {
      console.log('🎥 Cargando video:', url);
      return {
        type: 'video',
        name: this.getMediaName1(url),
        src: url
      };
    });

    this.mediaItems = [...images, ...videos];
    console.log('📂 Media items:', this.mediaItems);
  }

  private getMediaName(url: string): string {
    const file = url.split('/').pop() || url;
    return file.split('.')[0].toUpperCase();
  }

  private startMultimediaShow(): void {
    if (this.mediaItems.length === 0) {
      console.warn('⚠️ No hay media para mostrar');
      return;
    }
    this.currentIndex = 0;
    this.showCurrentMedia();
  }

  private showCurrentMedia(): void {
    if (this.currentIndex >= this.mediaItems.length) {
      // Reiniciar el ciclo
   

      this.currentIndex = 0;
    }

    this.currentMedia = this.mediaItems[this.currentIndex];
    this.itemStartTime = Date.now();

    console.log(`▶️ Mostrando ${this.currentMedia.type}: ${this.currentMedia.name} | Path: ${this.currentMedia.src}`);

    if (this.currentMedia.type === 'image') {
      this.currentItemDuration = this.currentMedia.duration || this.IMAGE_DISPLAY_DURATION;
      this.startImageTimer();
    }

    this.startProgressTracking();
    this.cdr.detectChanges();
  }

  private startImageTimer(): void {
    this.stopAutoPlaySubscription();
    this.autoPlaySubscription = interval(this.currentItemDuration).subscribe(() => {
      console.log('⏭️ Pasando a siguiente media después de imagen');
      this.nextMedia();
    });
  }

  private startProgressTracking(): void {
    this.stopProgressSubscription();
    this.progressSubscription = interval(200).subscribe(() => {
      if (this.currentMedia?.type === 'image') {
        const elapsed = Date.now() - this.itemStartTime;
        this.progressPercent = Math.min((elapsed / this.currentItemDuration) * 100, 100);
      }
      this.cdr.detectChanges();
    });
  }

  onImageLoaded(): void {
    console.log('🖼️ Imagen cargada correctamente:', this.currentMedia?.src);
  }

  onVideoLoaded(video: HTMLVideoElement): void {
    this.videoDuration = video.duration;
    console.log('🎬 Video cargado:', this.currentMedia?.src, 'Duración:', this.videoDuration);
    
    // Configurar para autoplay
    video.muted = true;
    video.volume = 0;
    
    // Intentar reproducir
    this.playVideo(video);
    
    video.addEventListener('timeupdate', () => {
      this.currentVideoTime = video.currentTime;
      this.progressPercent = (video.currentTime / video.duration) * 100;
      this.cdr.detectChanges();
    });
  }

  onVideoEnded(): void {
    console.log('✅ Video terminado:', this.currentMedia?.src);
    this.nextMedia();
  }

  onMediaError(): void {
    console.error('❌ Error cargando media:', this.currentMedia?.src);
    this.nextMedia();
  }

  nextMedia(): void {
    this.stopAutoPlaySubscription();
    this.currentIndex++;
    this.showCurrentMedia();
  }

  toggleVideoMute(video: HTMLVideoElement): void {
    video.muted = !video.muted;
    this.isVideoMuted = video.muted;
    console.log('🔇 Estado mute cambiado:', this.isVideoMuted);
  }

  getCurrentMediaType(): string {
    return this.currentMedia?.type.toUpperCase() || '';
  }

  formatTime(seconds: number): string {
    if (isNaN(seconds)) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  private stopAllSubscriptions(): void {
    this.stopProgressSubscription();
    this.stopAutoPlaySubscription();
  }

  private stopProgressSubscription(): void {
    this.progressSubscription?.unsubscribe();
    this.progressSubscription = undefined;
  }

  private stopAutoPlaySubscription(): void {
    this.autoPlaySubscription?.unsubscribe();
    this.autoPlaySubscription = undefined;
  }
}
*/
import { Component, OnInit, OnDestroy, ChangeDetectorRef, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Subscription, interval } from 'rxjs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Principales } from '../principales/principales';

interface MediaItem {
  type: 'image' | 'video';
  name: string;
  src: string;
  duration?: number;
}

@Component({
  selector: 'app-multimedia',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    MatProgressSpinnerModule,
    Principales
  ],
  templateUrl: './multimedia.html',
  styleUrl: './multimedia.css'
})

export class Multimedia implements OnInit, OnDestroy {
  @Output() returnToHome = new EventEmitter<void>();

  isLoading = true;
  currentTime: Date = new Date();
  municipality: string = '';

  errorMessage: string = '';
  hasError: boolean = false;
  isVideoLoading = false;

  private imageTitles: string[] = [
    'Imagen 1',
    'Imagen 2',
    'Imagen 3',
    'Imagen 4',
    'Imagen 5',
    'Imagen 6'
  ];

  private videoTitles: string[] = [
    'Video 1',
    'Video 2',
    'Video 3',
    'Video 4',
    'Video 5',
    'Video 6'
  ];

  mediaItems: MediaItem[] = [];
  currentIndex = 0;
  currentMedia: MediaItem | null = null;

  isAutoPlaying = true;
  showVideoControls = true;

  progressPercent = 0;
  itemStartTime = 0;
  currentItemDuration = 3000;

  isVideoMuted = true;
  currentVideoTime = 0;
  videoDuration = 0;

  private progressSubscription?: Subscription;
  private autoPlaySubscription?: Subscription;

  private readonly IMAGE_DISPLAY_DURATION = 3000;

  private imageFiles = [
    'https://astr.astridprietoarquitecta.com/images1.jpg',
    'https://astr.astridprietoarquitecta.com/images2.jpg',
    'https://astr.astridprietoarquitecta.com/images1.jpg',
    'https://astr.astridprietoarquitecta.com/images1.jpg',
    'https://astr.astridprietoarquitecta.com/images1.jpg',
    'https://astr.astridprietoarquitecta.com/images1.jpg'
  ];
  
  private videoFiles = [
    'https://astr.astridprietoarquitecta.com/Playa.mp4',
    'https://astr.astridprietoarquitecta.com/Renacer-Cooperativo.mp4',
    'https://astr.astridprietoarquitecta.com/Playa.mp4',
    'https://astr.astridprietoarquitecta.com/Renacer-Cooperativo.mp4',
    'https://astr.astridprietoarquitecta.com/Playa.mp4',
    'https://astr.astridprietoarquitecta.com/Renacer-Cooperativo.mp4'
  ];

  constructor(
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  goHome(): void {
    console.log('🔙 Regresando al home desde Multimedia');
    this.returnToHome.emit();
  }

  onVideoCanPlay(video: HTMLVideoElement): void {
    console.log('🎥 Video listo:', this.currentMedia?.src);
    this.videoDuration = video.duration;
    
    video.muted = true;
    video.volume = 0;
    
    this.playVideo(video);
    this.isVideoLoading = false;

    video.addEventListener('timeupdate', () => {
      this.currentVideoTime = video.currentTime;
      this.progressPercent = (video.currentTime / video.duration) * 100;
      this.cdr.detectChanges();
    });
  }

  private async playVideo(video: HTMLVideoElement): Promise<void> {
    try {
      video.muted = true;
      video.volume = 0;
      video.autoplay = true;
      
      await video.play();
      console.log('✅ Video reproduciéndose automáticamente');
      
    } catch (error) {
      console.warn('⚠️ Primer intento de autoplay falló:', error);
      
      setTimeout(async () => {
        try {
          video.muted = true;
          await video.play();
          console.log('✅ Video reproduciéndose en segundo intento');
        } catch (secondError) {
          console.error('❌ No se pudo reproducir el video automáticamente:', secondError);
          
          video.load();
          setTimeout(async () => {
            try {
              video.muted = true;
              await video.play();
              console.log('✅ Video reproduciéndose después de reload');
            } catch (thirdError) {
              console.error('❌ Video autoplay completamente bloqueado:', thirdError);
            }
          }, 500);
        }
      }, 100);
    }
  }

  ngOnInit(): void {
    console.log('🎬 Multimedia component inicializado');
    this.loadMediaItems();
    this.startMultimediaShow();
  }

  ngOnDestroy(): void {
    this.stopAllSubscriptions();
  }

  private loadMediaItems(): void {
    const images: MediaItem[] = this.imageFiles.map(url => {
      console.log('🖼️ Cargando imagen:', url);
      return {
        type: 'image',
        name: this.getMediaName1(url),
        src: url,
        duration: this.IMAGE_DISPLAY_DURATION
      };
    });

    const videos: MediaItem[] = this.videoFiles.map(url => {
      console.log('🎥 Cargando video:', url);
      return {
        type: 'video',
        name: this.getMediaName1(url),
        src: url
      };
    });

    this.mediaItems = [...images, ...videos];
    console.log('📂 Media items:', this.mediaItems);
  }

  private getMediaName(url: string): string {
    const file = url.split('/').pop() || url;
    return file.split('.')[0].toUpperCase();
  }

  private startMultimediaShow(): void {
    if (this.mediaItems.length === 0) {
      console.warn('⚠️ No hay media para mostrar');
      return;
    }
    this.currentIndex = 0;
    this.showCurrentMedia();
  }

  // 🔥 MÉTODO MODIFICADO - Ahora regresa al home al terminar el ciclo
  private showCurrentMedia(): void {
    if (this.currentIndex >= this.mediaItems.length) {
      // 🏠 En lugar de reiniciar, volver al home
      console.log('🏁 Ciclo multimedia completado - Regresando al home');
      this.stopAllSubscriptions();
      this.goHome();
      return;
    }

    this.currentMedia = this.mediaItems[this.currentIndex];
    this.itemStartTime = Date.now();

    console.log(`▶️ Mostrando ${this.currentMedia.type}: ${this.currentMedia.name} | Path: ${this.currentMedia.src}`);

    if (this.currentMedia.type === 'image') {
      this.currentItemDuration = this.currentMedia.duration || this.IMAGE_DISPLAY_DURATION;
      this.startImageTimer();
    }

    this.startProgressTracking();
    this.cdr.detectChanges();
  }

  private startImageTimer(): void {
    this.stopAutoPlaySubscription();
    this.autoPlaySubscription = interval(this.currentItemDuration).subscribe(() => {
      console.log('⏭️ Pasando a siguiente media después de imagen');
      this.nextMedia();
    });
  }

  private startProgressTracking(): void {
    this.stopProgressSubscription();
    this.progressSubscription = interval(200).subscribe(() => {
      if (this.currentMedia?.type === 'image') {
        const elapsed = Date.now() - this.itemStartTime;
        this.progressPercent = Math.min((elapsed / this.currentItemDuration) * 100, 100);
      }
      this.cdr.detectChanges();
    });
  }

  onImageLoaded(): void {
    console.log('🖼️ Imagen cargada correctamente:', this.currentMedia?.src);
  }

  onVideoLoaded(video: HTMLVideoElement): void {
    this.videoDuration = video.duration;
    console.log('🎬 Video cargado:', this.currentMedia?.src, 'Duración:', this.videoDuration);
    
    video.muted = true;
    video.volume = 0;
    
    this.playVideo(video);
    
    video.addEventListener('timeupdate', () => {
      this.currentVideoTime = video.currentTime;
      this.progressPercent = (video.currentTime / video.duration) * 100;
      this.cdr.detectChanges();
    });
  }

  onVideoEnded(): void {
    console.log('✅ Video terminado:', this.currentMedia?.src);
    this.nextMedia();
  }

  onMediaError(): void {
    console.error('❌ Error cargando media:', this.currentMedia?.src);
    this.nextMedia();
  }

  nextMedia(): void {
    this.stopAutoPlaySubscription();
    this.currentIndex++;
    this.showCurrentMedia();
  }

  toggleVideoMute(video: HTMLVideoElement): void {
    video.muted = !video.muted;
    this.isVideoMuted = video.muted;
    console.log('🔇 Estado mute cambiado:', this.isVideoMuted);
  }

  getCurrentMediaType(): string {
    return this.currentMedia?.type.toUpperCase() || '';
  }

  formatTime(seconds: number): string {
    if (isNaN(seconds)) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  private stopAllSubscriptions(): void {
    this.stopProgressSubscription();
    this.stopAutoPlaySubscription();
  }

  private stopProgressSubscription(): void {
    this.progressSubscription?.unsubscribe();
    this.progressSubscription = undefined;
  }

  private stopAutoPlaySubscription(): void {
    this.autoPlaySubscription?.unsubscribe();
    this.autoPlaySubscription = undefined;
  }

  private getMediaName1(filename: string): string {
    const baseName = filename.split('/').pop()?.split('.')[0] || '';
    return baseName.replace(/[-_]/g, ' ');
  }
}