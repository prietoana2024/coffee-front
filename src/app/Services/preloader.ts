import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class Preloader {
  
  constructor(private http: HttpClient) {}

  /*preloadFolder(apiUrl: string): void {
    this.http.get<string[]>(apiUrl).subscribe({
      next: (files) => {

        files.forEach(file => {
          if (file.match(/\.(jpg|jpeg|png|gif)$/i)) {
            const img = new Image();
            img.src = file;
            console.log('🖼️ Precargando imagen:', file);
          } else if (file.match(/\.(mp4|webm|ogg)$/i)) {
            const video = document.createElement('video');
            video.src = file;
            video.preload = 'auto';
            video.load();
            console.log('🎥 Precargando video:', file);
          }
        });

      },
      error: (err) => {
        console.error('❌ Error cargando archivos de carpeta', err);
      }
    });
    
  }**/
 preloadFolder(apiUrl: string): void 
 { this.http.get<string[]>(apiUrl).subscribe
  ({ next: (files) => 
    { files.forEach(file => 
    { if (file.match(/\.(jpg|jpeg|png|gif)$/i))
       { const img = new Image(); img.src = file;
         console.log('🖼️ Precargando imagen:', file); 
        } else if (file.match(/\.(mp4|webm|ogg)$/i))
           { const video = document.createElement('video');
             video.src = file; video.preload = 'auto'; video.load(); 
             console.log('🎥 Precargando video:', file); } }); 
        }
             // Guardar lista en localStorage con expiración 20h const expiry = Date.now() + 20 * 60 * 60 * 1000; localStorage.setItem('preloadedFiles', JSON.stringify({ files, expiry })); }, error: (err) => { console.error('❌ Error cargando archivos de carpeta', err); } }); } }
});
}
}
