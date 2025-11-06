import { Component } from '@angular/core';
import { VideoService } from '../../services/video.service';

@Component({
  selector: 'app-upload-video',
  standalone: false,
  templateUrl: './upload-video.component.html',
  styleUrl: './upload-video.component.css',
})
export class UploadVideoComponent {
  selectedFile: File | null = null;
  videoUrl: string | null = null;
  statusMessage: string = '';

  constructor(private videoService: VideoService) {}

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
  }

  uploadVideo(): void {
    if (!this.selectedFile) {
      this.statusMessage = 'Please select a video first';
      return;
    }

    this.statusMessage = '⏳ Uploading...';

    const formData = new FormData();
    formData.append('video', this.selectedFile);

    this.videoService.uploadVideo(formData).subscribe({
      next: (res: any) => {
        console.log('📦 Uploaded:', res);
        this.statusMessage = '✅ Video uploaded successfully!';
        this.videoUrl = this.videoService.getVideoStream(res.video.filename);
        console.log('this.videoUrl ', this.videoUrl);
      },
      error: (err: any) => {
        console.error('❌ Upload Error:', err);
        this.statusMessage = '❌ Upload failed. Check console.';
      },
    });
  }
}
