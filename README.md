[README.md](https://github.com/user-attachments/files/36833644/README.md)
# Reactivities

A social events app where people can create activities, join them, and discuss them in real time. Built with ASP.NET Core and React.

I built this project while following Neil Cummings' Udemy course, [Complete guide to building an app with .Net Core and React](https://www.udemy.com/course/complete-guide-to-building-an-app-with-net-core-and-react/), to practise Clean Architecture and CQRS in a full-stack app.

## Features

- **Activities:** create, edit and cancel events, with location autocomplete and a map
- **Attendance:** join or leave an activity; only the host can edit or delete it
- **Live comments:** each activity has its own chat, powered by SignalR
- **Profiles:** edit your bio, upload and crop photos, and follow other users
- **Browsing:** filter by date, hosting or attending, with infinite scrolling
- **Accounts:** email confirmation, password reset and GitHub sign-in

## Tech stack

| Area | Tools |
| --- | --- |
| API | ASP.NET Core (.NET 10), MediatR, FluentValidation, AutoMapper, SignalR |
| Data | Entity Framework Core, SQL Server |
| Auth | ASP.NET Core Identity with cookies, GitHub OAuth |
| Client | React 19, TypeScript, Vite, Material UI |
| Client state and forms | TanStack Query, MobX, React Hook Form, Zod |
| Services | Cloudinary (photos), Resend (email), LocationIQ (addresses) |
| Deployment | GitHub Actions to Azure App Service |

## Architecture

| Project | Responsibility |
| --- | --- |
| `Domain` | Entities such as `Activity`, `User` and `Comment` |
| `Application` | Commands, queries, validation and DTOs |
| `Persistence` | EF Core context, migrations and seed data |
| `Infrastructure` | Photo storage, email and host authorization |
| `API` | Controllers, SignalR hub, middleware and startup |
| `client` | React app, organized by feature |

A few details worth a look:

- **Thin controllers:** each request is sent through MediatR to its own handler, and a pipeline behavior runs validation first.
- **Host-only rules on the server:** editing and deleting use a custom authorization policy, not just hidden buttons.
- **Cursor pagination:** the activity list pages by date instead of by offset.

## Running locally

You need the [.NET 10 SDK](https://dotnet.microsoft.com/download), [Node.js 22](https://nodejs.org/) and [Docker](https://www.docker.com/).

**1. Start SQL Server** from the repository root:

```bash
docker compose up -d
```

**2. Add your settings.** Create `API/appsettings.json`, which is ignored by Git:

```json
{
  "CloudinarySettings": {
    "CloudName": "",
    "ApiKey": "",
    "ApiSecret": ""
  },
  "Resend": {
    "ApiToken": ""
  },
  "Authentication": {
    "GitHub": {
      "ClientId": "",
      "ClientSecret": ""
    }
  },
  "Licences": {
    "MediatR": ""
  }
}
```

Photo upload, email and GitHub sign-in each need their own keys. For GitHub sign-in, also set `VITE_GITHUB_CLIENT_ID` in `client/.env.development` to your own OAuth app's client ID.

**3. Start the API.** It creates and seeds the database on first run:

```bash
cd API
dotnet run
```

**4. Start the client** in a second terminal:

```bash
cd client
npm install
npm run dev
```

The client runs at `https://localhost:3000` and the API at `https://localhost:5001`.
