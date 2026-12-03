# UpTrend — Local Setup Guide

This guide must be filled with commands verified against the actual repository and local environment.

## Prerequisites
- Java 21
- Maven (or the repository Maven Wrapper, if present)
- Node.js and npm
- PostgreSQL, or Docker with Compose
- Git

## Backend
1. Open a PowerShell terminal in the backend directory.
2. Inspect `pom.xml` and application configuration.
3. Configure local environment variables using the documented variable names.
4. Start the database using the verified local method.
5. Run the backend using the repository's verified Maven command.

## Frontend
1. Open a PowerShell terminal in the frontend directory.
2. Install dependencies using the lockfile-compatible npm command.
3. Start the Vite development server.

## Before documenting commands as final
Verify each command on the current project. Never put passwords, access tokens, private keys or production secrets in this file.
