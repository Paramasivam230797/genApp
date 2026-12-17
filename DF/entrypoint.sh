#!/bin/sh
set -e

# The schemas and the generated SQL live in dist/prisma inside the image.
# Without this the generator falls back to src/erd/prisma, which is dev-only.
export PRISMA_DIR=dist/prisma

echo "Generating incremental DDL..."
env -u NODE_OPTIONS npm run ddl:generate -- --incremental

echo "Generating baseline DDL..."
env -u NODE_OPTIONS npm run ddl:generate

echo "Starting application..."
exec node dist/main

