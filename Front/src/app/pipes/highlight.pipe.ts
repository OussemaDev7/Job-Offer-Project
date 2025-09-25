import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Pipe({
  name: 'highlight'
})
export class HighlightPipe implements PipeTransform {
  constructor(private sanitizer: DomSanitizer) {}

  transform(value: string, searchTerm: string): SafeHtml {
    if (!searchTerm) {
      return value;
    }
    // Escape special characters in the search term.
    const escapedTerm = searchTerm.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const re = new RegExp(escapedTerm, 'gi');
    const newValue = value.replace(re, match => `<span style="background-color: grey;">${match}</span>`);
    return this.sanitizer.bypassSecurityTrustHtml(newValue);
  }
}
