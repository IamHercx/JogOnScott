import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from 'services/content/content.service';

@Component({
  standalone: true,
  selector: 'app-training',
  imports: [RouterLink],
  templateUrl: './training.page.html',
  styleUrl: './training.page.scss',
})
export class TrainingPage {
  protected readonly posts = inject(ContentService).trainingPosts;
}
