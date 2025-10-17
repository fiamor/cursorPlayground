#!/bin/bash

# Start auto-commit monitoring
# This script starts the file monitoring and auto-commit system

echo "=== Auto-Commit System ==="
echo "This will automatically commit any changes made to the repository."
echo ""

# Check if we're in a git repository
if ! git rev-parse --git-dir > /dev/null 2>&1; then
    echo "Error: Not in a git repository"
    exit 1
fi

# Check if inotify-tools is installed
if ! command -v inotifywait &> /dev/null; then
    echo "Installing inotify-tools..."
    sudo apt-get update && sudo apt-get install -y inotify-tools
fi

echo "Starting file monitoring..."
echo "Press Ctrl+C to stop the monitoring"
echo ""

# Start the monitoring script
./auto-commit-monitor.sh