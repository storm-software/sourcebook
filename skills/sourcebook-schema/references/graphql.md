# GraphQL fields

Ground each type and field in its resolver, data source, and tests. Introspection exposes descriptions, so `GraphQLDocs`, GraphiQL, and client code generators all show them.

## Schema SDL

Write a description as a string before the definition: `"""block"""` for more than one line, or `"single line"`. Follow the style the file already uses. You may describe:

- the `schema` definition, and object, interface, union, enum, input, and scalar types
- fields and their arguments
- input fields and enum values
- directive definitions and their arguments

A `#` comment is not part of the schema and does not reach readers. When a `#` comment above a definition explains it to callers, move that text into the definition's description and remove the comment. Keep `#` comments meant for maintainers.

A type extension (`extend type`, `extend schema`) cannot take a description. Describe the fields inside it, and describe the type where it is first defined.

Say what a field returns and when it is `null`, what an argument filters or limits, and what a mutation changes. Name the unit of a number, the format of a custom scalar such as `DateTime`, and pagination limits when the resolver sets them.

Add `@deprecated(reason: "…")` to a field, argument, input field, or enum value only with the evidence that [the skill](../SKILL.md) requires. Write the reason as what to use instead. Correct the text of an existing reason when the code contradicts it.

## Code-first schemas

Put the description where the library takes it, so the printed SDL and introspection carry it:

| Library | Description | Deprecation |
| --- | --- | --- |
| `graphql` (`GraphQLObjectType` and friends) | `description` on the type, field, argument, and enum value configs | `deprecationReason` |
| Pothos | `description` option on `builder.objectType`, `t.field`, and `t.arg` | `deprecationReason` |
| Nexus | `description` on `objectType`, `t.field`, and `arg` | `deprecation` |
| TypeGraphQL, NestJS | `description` in `@ObjectType`, `@Field`, `@Arg`, `@Args`, `@InputType`, and `registerEnumType` options | `deprecationReason` |
| Strawberry | `description=` on `strawberry.type` and `strawberry.field` | `deprecation_reason=` |
| Graphene | `description=` on the type and field, or the class docstring | `deprecation_reason=` |

When a library already reads TSDoc, a docstring, or a `@Description` decorator, keep the style the project uses. Edit TSDoc with the `sourcebook-tsdoc` rules.

## Generated and contract

A `schema.graphql` printed from code (`printSchema`, `emitSchemaFile`, NestJS `autoSchemaFile`), an introspection `schema.json`, and GraphQL Code Generator output are generated. Edit the source and report the file.

Do not change type, field, argument, or enum value names, argument types or defaults, nullability, interfaces, union members, directives other than `@deprecated`, or resolvers.

`GraphQLDocs` reads the `data` of an introspection query. `sourcebook-docs` uses an introspection JSON the workspace already has.
