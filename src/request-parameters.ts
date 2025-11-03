export class RequestParameters {
    controller?: string;
    action?: string;
    headers?: any; // HttpHeaders import etmek istersen burada da olabilir
    baseUrl?: string;
    fullEndPoint?: string;
    queryString?: string;
}
// import { provideHttpClient } from '@angular/common/http';
// import { BASE_API_URL } from 'fatihin-client-service';

// bootstrapApplication(AppComponent, {
//   providers: [
//     provideHttpClient(),
//     { provide: BASE_API_URL, useValue: 'https://localhost:44373/api' }
//   ]
// });