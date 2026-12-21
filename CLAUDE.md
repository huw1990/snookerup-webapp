## Repository layout

Monorepo with two parts:
- `application/` — Spring Boot 3.4 / Java 21 web app (Maven, Thymeleaf + Tailwind, Lombok). Run all Maven commands from here.
- `infrastructure/` — Terraform (`terraform/`, incl. the cloud-init `user_data.sh.tpl` that sets up Docker Compose, nginx/certbot and nightly pg_dump/mongodump backups to S3) and `routine-db-import/` (Node.js seeder that loads the routine catalogue into MongoDB).
- `.github/workflows/` — deploy pipeline in numbered stages: `01-bootstrap` (run once: TF state bucket, lock table, ECR), `02-infrastructure-setup` (Terraform + EC2), `03-deploy-app` (build, push to ECR, restart via SSM), `04-update-routines` (build/run seeder via SSM, can drop the collection and re-import).

## Commands (from `application/`)

```bash
docker compose up                 # local Postgres (5432), MongoDB (27017), Keycloak standing in for Cognito (8888)
./mvnw paseq:exec@dev             # npm install, Tailwind watch → static/css/main.css, then spring-boot:run
./mvnw spring-boot:run -Dspring-boot.run.profiles=dev   # run without the CSS watcher
./mvnw package                    # build jar; compile phase also runs npm install + Tailwind build
./mvnw test                       # all tests (unit + *TestsIT, which need Docker for Testcontainers)
./mvnw test -Dtest=ScoreServiceImplTests                # single class
./mvnw test -Dtest='ScoreServiceImplTests#methodName'   # single method
```

- Run locally with the `dev` profile (`application-dev.yaml`). It points at the compose services and sets `custom.use-cognito-as-identity-provider: false`. The Docker image runs with `aws` (`application-aws.yaml`), which gets its values from env vars.
- Surefire only picks up `Test*`, `*Test`, `*Tests` and `*TestsIT`. Integration tests (`*TestsIT`) extend `BaseTestcontainersIT`, which starts Postgres, Mongo and Keycloak containers in a static block. Mongo is seeded from `src/test/resources/mongo/mongo-routines-add.js` and the Keycloak realm from `src/test/resources/keycloak/snookerup-realm.json`. Use `createOidcUser(...)` from that base class to get an authenticated user.
- The generated `src/main/resources/static/css/main.css` is committed. Edit `src/main/frontend/main.css` and `tailwind.config.js` instead, then rebuild it. Tailwind scans `templates/**/*.{html,js}` for class names.

## Architecture

**Two databases, split by data type:**
- **MongoDB** holds the routine catalogue (`Routine`, plus variations, ball layouts, external links) and user practice sessions (`PracticeSession`). Models live in `model/db/nosql`. `RoutineServiceImpl` uses both `RoutineRepository` and `MongoTemplate` for filtered or paged queries.
- **PostgreSQL** (JPA + Flyway, `ddl-auto: validate`) holds user scores (`model/db/Score`). Schema changes need a new migration in `src/main/resources/db/migration/postgresql/`.
- Scores and practice-session entries refer to routines by the string `routineId` (e.g. `the-line-up`), not the Mongo `_id`. `Routine.isValidScoreForRoutine` checks a score's variations against what the routine allows.

**Routine catalogue lifecycle:** the source of truth is the JSON files in `infrastructure/routine-db-import/routine-json-files/`, validated by `routine-schema.json` next to them. The seeder (`import-json.mjs`) inserts each routine only if it isn't already there. Set `DROP_COLLECTION=true` to drop and re-import everything, which you need after breaking format changes. If you change the routine format, update the Java model (`model/db/nosql`), the JSON files, the schema, and the test seed `mongo-routines-add.js` together.

**Web layer:** `controllers/` pairs each server-rendered Thymeleaf controller (`*Controller`, which returns templates under `templates/<area>/`) with a JSON/fragment `*RestController` used by the plain JS in `static/js/` (for AJAX filtering, drag-and-drop reordering, score deletion, etc.). Pages use the Thymeleaf layout dialect with `templates/layout/layout.html`, and shared pieces live in `templates/fragments/`. `model/addedcontext/` wraps DB entities with their routine data so views can render them. Controllers delegate to Services in the `services/` package.

**Auth:** OAuth2 login with a client registration named `cognito`. Locally, Keycloak plays the provider. `WebSecurityConfig` makes the routine browsing pages, registration, static resources and health public, and requires login everywhere else. CSRF is on, so the AJAX calls must send the token. Registration is gated by invitation codes (`custom.invitation-codes`, `@ValidInvitationCode`). The `custom.use-cognito-as-identity-provider` property picks the `RegistrationService` implementation: `CognitoRegistrationService` (AWS SDK admin-create-user) or `LocalRegistrationService`.

**Observability:** Code in place for logback to send JSON to CloudWatch and have Micrometer export CloudWatch metrics, when running in AWS (metrics export is turned off in dev), but not actively in use. `LoggingContextInterceptor` adds request context to the MDC.

## Testing conventions

Test names follow `methodName_Should_Expected_When_Condition`, and test bodies are split by `// Define variables`, `// Set mock expectations`, `// Execute method under test`, `// Verify` comments. Unit tests are `*Tests` and Testcontainers integration tests are `*TestsIT`.
