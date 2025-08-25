import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-ssg-demo',
  standalone: true,
  template: `
    <h2>Static-Site Generation (SSG/Prerender)</h2>
    <p>This page is prerendered at build time. The timestamp below is baked into the built HTML.</p>
    <p><strong>Prerendered at (build time):</strong> {{ builtAt() }}</p>

    <h3>API demo</h3>
    <p>During prerender, this API call is executed at build time; on client navigations it runs in the browser.</p>
    <button (click)="loadApi()">Fetch /api/time</button>
    <pre>{{ apiResponse() }}</pre>
  `
})
export class SsgComponent implements OnInit {
  // This value is evaluated during build when prerender runs, and remains fixed in the output HTML.
  protected readonly builtAt = signal<string>(new Date().toISOString());
  protected readonly apiResponse = signal<string>('(no data)');

  constructor(private http: HttpClient) {}

  loadApi() {
    this.http.get('/api/time').subscribe((data) => {
      this.apiResponse.set(JSON.stringify(data, null, 2));
    });
  }

  ngOnInit() {
    this.loadApi();
  }
}


