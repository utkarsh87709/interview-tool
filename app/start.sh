#!/bin/bash
set -e

if [ -f .env ]; then
  export $(grep -v '^#' .env | xargs)
fi

if [ -z "$ANTHROPIC_API_KEY" ]; then
  echo "Error: ANTHROPIC_API_KEY is not set."
  echo "Create a .env file from .env.example and add your key."
  exit 1
fi

PORT=${PORT:-5001}
echo "Starting server on http://localhost:$PORT"
python3 server.py
