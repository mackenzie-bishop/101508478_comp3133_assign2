import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, inject } from '@angular/core';
import { provideApollo } from 'apollo-angular';
import { HttpLink } from 'apollo-angular/http';
import { ApolloLink, InMemoryCache } from '@apollo/client/core';
import { setContext } from '@apollo/client/link/context';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { environment } from './environments/environment';
import 'zone.js';

const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideApollo(() => {
      const httpLink = inject(HttpLink);

      const authLink = setContext(() => {
        const token = localStorage.getItem('comp3133_token');
        return {
          headers: {
            Authorization: token ? `Bearer ${token}` : ''
          }
        };
      });

      return {
        link: ApolloLink.from([
          authLink,
          httpLink.create({ uri: environment.graphqlUrl })
        ]),
        cache: new InMemoryCache()
      };
    })
  ]
};

bootstrapApplication(AppComponent, appConfig)
  .catch(err => console.error(err));
