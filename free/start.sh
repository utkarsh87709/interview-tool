#!/bin/bash
export PORT=3456
exec /usr/bin/python3 "$(dirname "$0")/server.py"
