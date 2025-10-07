/*import { Component } from '@angular/core';

@Component({
  selector: 'app-videos',
  imports: [],
  templateUrl: './videos.html',
  styleUrl: './videos.css'
})
export class Videos {

}
*/

/*
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSliderModule } from '@angular/material/slider';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'app-videos',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSliderModule,
    MatProgressBarModule
  ],
  template: `
    <div class="video-gallery-container">
      <h2>Galería de Videos</h2>
      
      <div class="video-grid">
        <mat-card *ngFor="let video of videos; let i = index" class="video-card">
          <mat-card-header>
            <mat-card-title>{{ video.name }}</mat-card-title>
            <mat-card-subtitle>{{ video.duration || 'Cargando...' }}</mat-card-subtitle>
          </mat-card-header>

          <div class="video-container">
            <video 
              #videoElement
              [src]="video.src" 
              [poster]="video.poster"
              class="video-player"
              [muted]="true"
              preload="metadata"
              (loadedmetadata)="onVideoLoaded(videoElement, i)"
              (timeupdate)="onTimeUpdate(videoElement, i)"
              (ended)="onVideoEnded(i)">
              Tu navegador no soporta el elemento video.
            </video>
            
            <div class="video-overlay" *ngIf="!video.isPlaying">
              <button 
                mat-fab 
                color="primary" 
                (click)="playVideo(videoElement, i)"
                class="play-button">
                <mat-icon>play_arrow</mat-icon>
              </button>
            </div>
          </div>

          <mat-card-content>
            <!-- Barra de progreso -->
            <mat-progress-bar 
              mode="determinate" 
              [value]="video.progress"
              class="progress-bar">
            </mat-progress-bar>
            
            <!-- Controles de tiempo -->
            <div class="time-controls">
              <span class="time">{{ formatTime(video.currentTime) }}</span>
              <span class="time-separator">/</span>
              <span class="time">{{ formatTime(video.totalDuration) }}</span>
            </div>
          </mat-card-content>

          <mat-card-actions>
            <button 
              mat-icon-button 
              (click)="togglePlayPause(videoElement, i)"
              [disabled]="video.isLoading">
              <mat-icon>{{ video.isPlaying ? 'pause' : 'play_arrow' }}</mat-icon>
            </button>
            
            <button 
              mat-icon-button 
              (click)="stopVideo(videoElement, i)">
              <mat-icon>stop</mat-icon>
            </button>
            
            <button 
              mat-icon-button 
              (click)="toggleMute(videoElement, i)">
              <mat-icon>{{ video.isMuted ? 'volume_off' : 'volume_up' }}</mat-icon>
            </button>
            
            <button 
              mat-icon-button 
              (click)="downloadVideo(video.src, video.name)">
              <mat-icon>download</mat-icon>
            </button>
            
            <button 
              mat-icon-button 
              (click)="toggleFullscreen(videoElement)">
              <mat-icon>fullscreen</mat-icon>
            </button>
          </mat-card-actions>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .video-gallery-container {
      padding: 20px;
    }

    .video-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
      gap: 20px;
    }

    .video-card {
      max-width: 500px;
    }

    .video-container {
      position: relative;
      background-color: #000;
    }

    .video-player {
      width: 100%;
      height: 250px;
      object-fit: cover;
    }

    .video-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      background-color: rgba(0, 0, 0, 0.3);
    }

    .play-button {
      transform: scale(1.2);
    }

    .progress-bar {
      margin: 10px 0;
    }

    .time-controls {
      display: flex;
      justify-content: center;
      align-items: center;
      margin-top: 5px;
    }

    .time {
      font-size: 12px;
      color: #666;
    }

    .time-separator {
      margin: 0 5px;
      color: #666;
    }

    @media (max-width: 768px) {
      .video-grid {
        grid-template-columns: 1fr;
      }
      
      .video-gallery-container {
        padding: 10px;
      }
    }
  `]
})
export class videosComponent implements OnInit {
  videos: {
    name: string;
    src: string;
    poster?: string;
    isPlaying: boolean;
    isLoading: boolean;
    isMuted: boolean;
    progress: number;
    currentTime: number;
    totalDuration: number;
    duration?: string;
  }[] = [];

  // Lista de videos - actualiza esto con tus archivos reales
  private videoFiles = [
    'video1.mp4',
    'video2.mp4'
  ];

  ngOnInit(): void {
    this.loadVideos();
  }

  private loadVideos(): void {
    this.videos = this.videoFiles.map(filename => ({
      name: this.getVideoName(filename),
      src: `assets/videos/${filename}`,
      isPlaying: false,
      isLoading: false,
      isMuted: true,
      progress: 0,
      currentTime: 0,
      totalDuration: 0
    }));
  }

  private getVideoName(filename: string): string {
    return filename.split('.')[0].replace(/[-_]/g, ' ');
  }

  onVideoLoaded(video: HTMLVideoElement, index: number): void {
    this.videos[index].totalDuration = video.duration;
    this.videos[index].duration = this.formatTime(video.duration);
  }

  onTimeUpdate(video: HTMLVideoElement, index: number): void {
    const currentVideo = this.videos[index];
    currentVideo.currentTime = video.currentTime;
    currentVideo.progress = (video.currentTime / video.duration) * 100;
  }

  onVideoEnded(index: number): void {
    this.videos[index].isPlaying = false;
    this.videos[index].progress = 0;
    this.videos[index].currentTime = 0;
  }

  playVideo(video: HTMLVideoElement, index: number): void {
    // Pausar otros videos
    this.pauseAllVideos();
    
    video.play();
    this.videos[index].isPlaying = true;
  }

  togglePlayPause(video: HTMLVideoElement, index: number): void {
    if (this.videos[index].isPlaying) {
      video.pause();
      this.videos[index].isPlaying = false;
    } else {
      this.pauseAllVideos();
      video.play();
      this.videos[index].isPlaying = true;
    }
  }

  stopVideo(video: HTMLVideoElement, index: number): void {
    video.pause();
    video.currentTime = 0;
    this.videos[index].isPlaying = false;
    this.videos[index].progress = 0;
    this.videos[index].currentTime = 0;
  }

  toggleMute(video: HTMLVideoElement, index: number): void {
    video.muted = !video.muted;
    this.videos[index].isMuted = video.muted;
  }

  toggleFullscreen(video: HTMLVideoElement): void {
    if (video.requestFullscreen) {
      video.requestFullscreen();
    }
  }

  private pauseAllVideos(): void {
    const videoElements = document.querySelectorAll('video');
    videoElements.forEach((video, index) => {
      video.pause();
      if (this.videos[index]) {
        this.videos[index].isPlaying = false;
      }
    });
  }

  downloadVideo(src: string, name: string): void {
    const link = document.createElement('a');
    link.href = src;
    link.download = `${name}.mp4`;
    link.click();
  }

  formatTime(seconds: number): string {
    if (isNaN(seconds)) return '00:00';
    
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
}*/import { Component, OnInit, OnDestroy, ChangeDetectorRef, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Subscription, interval } from 'rxjs';

interface MediaItem {
  type: 'image' | 'video';
  name: string;
  src: string;
  duration?: number; // Solo para videos (en ms)
}

@Component({
  selector: 'app-multimedia',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule
  ],
  template: `
    <div class="multimedia-container">
      <!-- Header con información -->
      <div class="multimedia-header">
        <h1>MULTIMEDIA</h1>
        <div class="media-info">
          <span>{{ currentIndex + 1 }} / {{ mediaItems.length }}</span>
          <span class="media-type">{{ getCurrentMediaType() }}</span>
        </div>
      </div>

      <!-- Barra de progreso -->
      <mat-progress-bar 
        mode="determinate" 
        [value]="progressPercent"
        class="progress-bar">
      </mat-progress-bar>

      <!-- Contenedor del media actual -->
      <div class="media-display">
  <ng-container *ngIf="currentMedia as media">
    
    <!-- Mostrar imagen -->
    <ng-container *ngIf="media.type === 'image'; else videoTpl">
      <div class="image-container">
        <img [src]="media.src" [alt]="media.name" class="current-image"
             (load)="onImageLoaded()" (error)="onMediaError()">
        <div class="media-title">{{ media.name }}</div>
      </div>
    </ng-container>

    <!-- Mostrar video -->
    <ng-template #videoTpl>
      <div class="video-container">
        <video #videoElement [src]="media.src" class="current-video"
               [muted]="false" autoplay preload="metadata"
               (loadeddata)="onVideoLoaded(videoElement)"
               (ended)="onVideoEnded()"
               (error)="onMediaError()">
          Tu navegador no soporta el elemento video.
        </video>
        <div class="media-title">{{ media.name }}</div>
      </div>
    </ng-template>

      </ng-container>
    </div>

      <!-- Controles manuales (opcional) -->
      <div class="manual-controls" *ngIf="showManualControls">
        <button mat-icon-button (click)="previousMedia()" [disabled]="currentIndex === 0">
          <mat-icon>skip_previous</mat-icon>
        </button>
        
        <button mat-icon-button (click)="toggleAutoPlay()">
          <mat-icon>{{ isAutoPlaying ? 'pause' : 'play_arrow' }}</mat-icon>
        </button>
        
        <button mat-icon-button (click)="nextMedia()" [disabled]="currentIndex === mediaItems.length - 1">
          <mat-icon>skip_next</mat-icon>
        </button>
      </div>

      <!-- Información de tiempo restante para volver a home -->
      <div class="return-info" *ngIf="showReturnCountdown">
        <p>Volviendo al inicio en {{ returnCountdown }} segundos...</p>
      </div>
    </div>
  `,
  styles: [`
    .multimedia-container {
      width: 100%;
      height: 100vh;
      display: flex;
      flex-direction: column;
      background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
      color: white;
      overflow: hidden;
    }

    .multimedia-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 30px;
      background: rgba(0, 0, 0, 0.3);
      backdrop-filter: blur(10px);
    }

    .multimedia-header h1 {
      font-size: 2.5rem;
      font-weight: 900;
      margin: 0;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
    }

    .media-info {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      font-size: 1.2rem;
      font-weight: 600;
    }

    .media-type {
      font-size: 1rem;
      opacity: 0.8;
      text-transform: uppercase;
    }

    .progress-bar {
      height: 8px;
      background-color: rgba(255, 255, 255, 0.2);
    }

    ::ng-deep .mat-mdc-progress-bar-fill::after {
      background-color: #00ff88 !important;
    }

    .media-display {
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 20px;
      position: relative;
    }

    .image-container, .video-container {
      position: relative;
      max-width: 90%;
      max-height: 80%;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .current-image {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
      border-radius: 15px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
      animation: fadeIn 0.5s ease-in-out;
    }

    .current-video {
      max-width: 100%;
      max-height: 100%;
      border-radius: 15px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
      animation: fadeIn 0.5s ease-in-out;
    }

    .media-title {
      margin-top: 20px;
      font-size: 1.5rem;
      font-weight: 600;
      text-align: center;
      text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.7);
      background: rgba(0, 0, 0, 0.4);
      padding: 10px 20px;
      border-radius: 25px;
      backdrop-filter: blur(5px);
    }

    .video-controls {
      display: flex;
      align-items: center;
      gap: 15px;
      margin-top: 15px;
      background: rgba(0, 0, 0, 0.5);
      padding: 10px 20px;
      border-radius: 25px;
      backdrop-filter: blur(5px);
    }

    .video-time {
      font-size: 0.9rem;
      opacity: 0.9;
    }

    .manual-controls {
      display: flex;
      justify-content: center;
      gap: 20px;
      padding: 20px;
      background: rgba(0, 0, 0, 0.2);
    }

    .manual-controls button {
      background: rgba(255, 255, 255, 0.1);
      color: white;
      border: 2px solid rgba(255, 255, 255, 0.3);
    }

    .manual-controls button:hover {
      background: rgba(255, 255, 255, 0.2);
    }

    .return-info {
      text-align: center;
      padding: 15px;
      background: rgba(255, 193, 7, 0.2);
      border-top: 2px solid #ffc107;
      font-weight: 600;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: scale(0.9);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }

    @media (max-width: 768px) {
      .multimedia-header {
        padding: 15px 20px;
      }

      .multimedia-header h1 {
        font-size: 2rem;
      }

      .media-display {
        padding: 10px;
      }

      .image-container, .video-container {
        max-width: 95%;
        max-height: 85%;
      }

      .media-title {
        font-size: 1.2rem;
      }
    }
  `]
})
export class Multimedia implements OnInit, OnDestroy {
  //@Output() returnToHome = new EventEmitter<void>();
  // Media items array
  mediaItems: MediaItem[] = [];
  currentIndex: number = 0;
  currentMedia: MediaItem | null = null;

  // Control de reproducción
  isAutoPlaying: boolean = true;
  showManualControls: boolean = false; // Cambiar a true si quieres controles manuales
  showVideoControls: boolean = true;
  
  // Progress tracking
  progressPercent: number = 0;
  itemStartTime: number = 0;
  currentItemDuration: number = 5000; // 5 segundos por defecto para imágenes
  
  // Video specific
  isVideoMuted: boolean = false;
  currentVideoTime: number = 0;
  videoDuration: number = 0;
  
  // Return to home countdown
  showReturnCountdown: boolean = false;
  returnCountdown: number = 5;
  
  // Subscriptions
  private progressSubscription?: Subscription;
  private autoPlaySubscription?: Subscription;
  private returnSubscription?: Subscription;

  // Configuración
  private readonly IMAGE_DISPLAY_DURATION = 5000; // 5 segundos por imagen
  private readonly RETURN_COUNTDOWN_DURATION = 5; // 5 segundos antes de volver

  // Lista de archivos - SOLO VIDEOS
  private imageFiles: string[] = []; // Array vacío = no mostrar imágenes

  private videoFiles = [
    'video1.mp4',
    'video2.mp4'
  ];

  constructor(
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    console.log('🎬 Multimedia component inicializado');
    this.loadMediaItems();
    this.startMultimediaShow();
  }

  ngOnDestroy(): void {
    this.stopAllSubscriptions();
  }
/*
  private loadMediaItems(): void {
    // Cargar imágenes
    const images: MediaItem[] = this.imageFiles.map(filename => ({
      type: 'image',
      name: this.getMediaName(filename),
      src: `assets/images/${filename}`,
      duration: this.IMAGE_DISPLAY_DURATION
    }));

    // Cargar videos
    const videos: MediaItem[] = this.videoFiles.map(filename => ({
      type: 'video',
      name: this.getMediaName(filename),
      src: `assets/videos/${filename}`
    }));

    // Combinar y mezclar (opcional)
    this.mediaItems = [...images, ...videos];
    
    // Si quieres que se muestren intercalados:
    // this.mediaItems = this.interleaveArrays(images, videos);
    
    console.log('📁 Media items cargados:', this.mediaItems.length);
  }
*/
private loadMediaItems(): void {
  // Cargar imágenes
  const images: MediaItem[] = this.imageFiles.map(filename => ({
    type: 'image',
    name: this.getMediaName(filename),
    src: `assets/images/${filename}`,
    duration: this.IMAGE_DISPLAY_DURATION
  }));

  // Cargar videos
  const videos: MediaItem[] = this.videoFiles.map(filename => ({
    type: 'video',
    name: this.getMediaName(filename),
    src: `assets/videos/${filename}`
  }));

  this.mediaItems = [...images, ...videos];
  console.log('📁 Media items cargados:', this.mediaItems);
}
  private getMediaName(filename: string): string {
    return filename.split('.')[0].replace(/[-_]/g, ' ').toUpperCase();
  }

  private interleaveArrays(arr1: MediaItem[], arr2: MediaItem[]): MediaItem[] {
    const result: MediaItem[] = [];
    const maxLength = Math.max(arr1.length, arr2.length);
    
    for (let i = 0; i < maxLength; i++) {
      if (i < arr1.length) result.push(arr1[i]);
      if (i < arr2.length) result.push(arr2[i]);
    }
    
    return result;
  }

  private startMultimediaShow(): void {
    if (this.mediaItems.length === 0) {
      console.warn('⚠️ No hay elementos multimedia para mostrar');
      this.returnToHome();
      return;
    }

    this.currentIndex = 0;
    this.showCurrentMedia();
  }

  private showCurrentMedia(): void {
    if (this.currentIndex >= this.mediaItems.length) {
      this.finishMultimediaShow();
      return;
    }

    this.currentMedia = this.mediaItems[this.currentIndex];
    this.itemStartTime = Date.now();
    
    console.log(`🎯 Mostrando ${this.currentMedia.type}:`, this.currentMedia.name);

    if (this.currentMedia.type === 'image') {
      this.currentItemDuration = this.currentMedia.duration || this.IMAGE_DISPLAY_DURATION;
      this.startImageTimer();
    }
    // Los videos manejan su propia duración con el evento 'ended'
    
    this.startProgressTracking();
    this.cdr.detectChanges();
  }

  private startImageTimer(): void {
    this.stopAutoPlaySubscription();
    
    this.autoPlaySubscription = interval(this.currentItemDuration).subscribe(() => {
      this.nextMedia();
    });
  }

  private startProgressTracking(): void {
    this.stopProgressSubscription();
    
    this.progressSubscription = interval(50).subscribe(() => {
      if (this.currentMedia?.type === 'image') {
        const elapsed = Date.now() - this.itemStartTime;
        this.progressPercent = Math.min((elapsed / this.currentItemDuration) * 100, 100);
      }
      // Para videos, el progreso se actualiza en onTimeUpdate
      
      this.cdr.detectChanges();
    });
  }

  // === EVENTOS DE IMAGEN ===
  onImageLoaded(): void {
    console.log('🖼️ Imagen cargada:', this.currentMedia?.name);
  }

  // === EVENTOS DE VIDEO ===
  onVideoLoaded(video: HTMLVideoElement): void {
    this.videoDuration = video.duration;
    console.log('🎬 Video cargado:', this.currentMedia?.name, `${this.videoDuration}s`);
    
    // Actualizar el tiempo en tiempo real
    video.addEventListener('timeupdate', () => {
      this.currentVideoTime = video.currentTime;
      this.progressPercent = (video.currentTime / video.duration) * 100;
      this.cdr.detectChanges();
    });
  }

  onVideoEnded(): void {
    console.log('✅ Video terminado:', this.currentMedia?.name);
    setTimeout(() => {
      this.nextMedia();
    }, 1000); // Pequeña pausa antes del siguiente elemento
  }

  toggleVideoMute(video: HTMLVideoElement): void {
    video.muted = !video.muted;
    this.isVideoMuted = video.muted;
  }

  // === EVENTOS GENERALES ===
  onMediaError(): void {
    console.error('❌ Error cargando media:', this.currentMedia?.name);
    setTimeout(() => {
      this.nextMedia();
    }, 1000);
  }

  // === NAVEGACIÓN ===
  nextMedia(): void {
    this.stopAutoPlaySubscription();
    this.currentIndex++;
    
    if (this.currentIndex >= this.mediaItems.length) {
      this.finishMultimediaShow();
    } else {
      this.showCurrentMedia();
    }
  }

  previousMedia(): void {
    if (this.currentIndex > 0) {
      this.stopAutoPlaySubscription();
      this.currentIndex--;
      this.showCurrentMedia();
    }
  }

  toggleAutoPlay(): void {
    this.isAutoPlaying = !this.isAutoPlaying;
    
    if (this.isAutoPlaying && this.currentMedia?.type === 'image') {
      this.startImageTimer();
    } else {
      this.stopAutoPlaySubscription();
    }
  }

  // === FINALIZACIÓN ===
  private finishMultimediaShow(): void {
    console.log('🏁 Show multimedia terminado');
    this.stopAllSubscriptions();
    this.startReturnCountdown();
  }

  private startReturnCountdown(): void {
    this.showReturnCountdown = true;
    this.returnCountdown = this.RETURN_COUNTDOWN_DURATION;
    
    this.returnSubscription = interval(1000).subscribe(() => {
      this.returnCountdown--;
      
      if (this.returnCountdown <= 0) {
        this.returnToHome();
      }
      
      this.cdr.detectChanges();
    });
  }

  private returnToHome(): void {
    console.log('🏠 Emitiendo evento para volver a home...');
    this.stopAllSubscriptions();
    //this.returnToHome.emit();
  }

  // === UTILIDADES ===
  getCurrentMediaType(): string {
    return this.currentMedia?.type.toUpperCase() || '';
  }

  formatTime(seconds: number): string {
    if (isNaN(seconds)) return '00:00';
    
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  // === CLEANUP ===
  private stopAllSubscriptions(): void {
    this.stopProgressSubscription();
    this.stopAutoPlaySubscription();
    this.stopReturnSubscription();
  }

  private stopProgressSubscription(): void {
    if (this.progressSubscription) {
      this.progressSubscription.unsubscribe();
      this.progressSubscription = undefined;
    }
  }

  private stopAutoPlaySubscription(): void {
    if (this.autoPlaySubscription) {
      this.autoPlaySubscription.unsubscribe();
      this.autoPlaySubscription = undefined;
    }
  }

  private stopReturnSubscription(): void {
    if (this.returnSubscription) {
      this.returnSubscription.unsubscribe();
      this.returnSubscription = undefined;
    }
  }
}