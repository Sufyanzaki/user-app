import React from "react";
import {ApolloClient, ApolloProvider, InMemoryCache,} from "@apollo/client";

const client = new ApolloClient({
    uri: "http://localhost:3000/",
    cache: new InMemoryCache(),
});

export default function ApolloClientProvider({
                                                 children,
                                             }: {
    children: React.ReactNode;
}) {
    return <ApolloProvider client={client}>{children}</ApolloProvider>;
}
