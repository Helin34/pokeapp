/**
 * @format
 */
// import React from 'react';
// import { AppRegistry } from 'react-native';
// import {ApolloProvider} from '@apollo/client'
// import { name as appName } from './app.json';
// import Router from './src/Router'
// import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';

import React from 'react';
import { AppRegistry } from 'react-native';
import { ApolloProvider, ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';
import { name as appName } from './app.json';
import Router from './src/Router';

const client =new ApolloClient({
    link: new HttpLink({
        uri:'https://graphql-pokemon2.vercel.app/'
    }),
    cache:new InMemoryCache(),
});

const App = ()=> (
    <ApolloProvider client ={client}>
        <Router/>
    </ApolloProvider>
)

AppRegistry.registerComponent(appName, () => Router);
