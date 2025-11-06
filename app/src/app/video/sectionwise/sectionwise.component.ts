import { Component } from '@angular/core';
import { CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';

interface Section {
  title: string;
  expanded: boolean;
  articles: string[];
}

@Component({
  selector: 'app-sectionwise',
  standalone: false,
  templateUrl: './sectionwise.component.html',
  styleUrl: './sectionwise.component.css'
})
export class SectionwiseComponent {
   sections = [
    { title: 'Section 1', articles: ['Article 1', 'Article 2'] },
    { title: 'Section 2', articles: ['Article 3', 'Article 4'] }
  ];

  // 🧩 Drag entire sections
  dropSection(event: CdkDragDrop<any[]>) {
    moveItemInArray(this.sections, event.previousIndex, event.currentIndex);
  }

  // 🧩 Drag articles within / across sections
  dropArticle(event: CdkDragDrop<string[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
    }
  }

  // ➕ Add new section
  addSection() {
    const newSectionNumber = this.sections.length + 1;
    this.sections.push({ title: `Section ${newSectionNumber}`, articles: [] });
  }

  // ➕ Add new article to a section
  addArticle(sectionIndex: number) {
    const section = this.sections[sectionIndex];
    const newArticleNumber = section.articles.length + 1;
    section.articles.push(`Article ${newArticleNumber}`);
  }
}
