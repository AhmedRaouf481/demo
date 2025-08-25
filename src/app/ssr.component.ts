import { Component, OnInit, inject, signal } from '@angular/core';
import { PLATFORM_ID } from '@angular/core';
import { isPlatformServer } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-ssr-demo',
  standalone: true,
  template: `
    <h2>Server-Side Rendering (SSR)</h2>
    <p>This page is rendered on the server for the initial request, then hydrated.</p>
    <p><strong>Rendered at (server clock on first load, client on refresh):</strong> {{ timestamp() }}</p>
    <button (click)="refresh()">Refresh time</button>

    <h3>API demo</h3>
    <p>On initial SSR request, server calls API; on client navigations, client calls API.</p>
    <button (click)="loadApi()">Fetch /api/time</button>
    <pre>{{ apiResponse() }}</pre>
  `
})
export class SsrComponent implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  protected readonly timestamp = signal<string>('');
  protected readonly apiResponse = signal<string>('(no data)');

  constructor(private http: HttpClient) {
    // On the server, run once at render time.
    const initial = new Date().toISOString();
    this.timestamp.set(initial);
  }

  refresh() {
    // On client, this will update after hydration.
    if (!isPlatformServer(this.platformId)) {
      this.timestamp.set(new Date().toISOString());
    }
  }

  loadApi() {
    this.http.get('/api/time').subscribe((data) => {
      this.apiResponse.set(JSON.stringify(data, null, 2));
    });
  }

  ngOnInit() {
    this.loadApi();
  }
}


