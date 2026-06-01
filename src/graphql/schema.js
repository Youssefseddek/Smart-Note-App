import { buildSchema } from "graphql";

export const schema = buildSchema(`
    
    type User {
        _id: ID!
        name: String!
        email: String!
        profilePicture: String
    }

    type Note {
        _id: ID!
        title: String!
        content: String!
        createdAt: String!
        updatedAt: String!
        owner: User!
    }

    type Query {
        notes(
            userId: ID
            title: String
            startDate: String
            endDate: String
            page: Int = 1
            limit: Int = 10
        ): [Note!]!
    }
`);