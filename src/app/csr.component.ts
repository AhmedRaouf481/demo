import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-csr-demo',
  standalone: true,
  template: `
    <h2>Client-Side Rendering (CSR)</h2>
    <p>This page renders on the client. The server sends minimal HTML and JS hydrates it.</p>
    <p><strong>Rendered at (client clock):</strong> {{ now() }}</p>
    <button (click)="refresh()">Refresh time</button>

    <h3>API demo</h3>
    <p>Loads only on client navigation.</p>
    <button (click)="loadApi()">Fetch /api/time</button>
    <pre>{{ apiResponse() }}</pre>
  `
})
export class CsrComponent implements OnInit {
  protected readonly now = signal<string>(new Date().toISOString());
  protected readonly apiResponse = signal<string>('(no data)');

  constructor(private http: HttpClient) {}

  refresh() {
    this.now.set(new Date().toISOString());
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


