#!/bin/bash

# Auto-commit monitor script
# This script monitors file changes and automatically commits them

echo "Starting auto-commit monitor..."
echo "Press Ctrl+C to stop"

# Function to commit changes
commit_changes() {
    local change_type="$1"
    local files="$2"
    
    echo "Detected $change_type: $files"
    
    # Add all changes
    git add .
    
    # Create commit message
    local timestamp=$(date '+%Y-%m-%d %H:%M:%S')
    local commit_msg="Auto-commit: $timestamp - $change_type"
    
    if [ -n "$files" ]; then
        commit_msg="$commit_msg - $files"
    fi
    
    # Commit the changes
    git commit -m "$commit_msg"
    
    if [ $? -eq 0 ]; then
        echo "Successfully committed changes"
    else
        echo "No changes to commit or commit failed"
    fi
}

# Check if inotify-tools is installed
if ! command -v inotifywait &> /dev/null; then
    echo "inotify-tools not found. Installing..."
    sudo apt-get update && sudo apt-get install -y inotify-tools
fi

# Monitor current directory for changes
inotifywait -m -r -e modify,create,delete,move --format '%e %w%f' . | while read event file; do
    # Skip .git directory
    if [[ "$file" == *".git"* ]]; then
        continue
    fi
    
    # Skip if we're already in a git operation
    if [ -f ".git/index.lock" ]; then
        continue
    fi
    
    # Get the relative path from git root
    relative_file=$(git rev-parse --show-prefix 2>/dev/null || echo "")
    if [ -n "$relative_file" ]; then
        file=$(echo "$file" | sed "s|^$relative_file||")
    fi
    
    # Determine change type
    case "$event" in
        "MODIFY"|"MODIFY,ISDIR")
            change_type="Modified"
            ;;
        "CREATE"|"CREATE,ISDIR")
            change_type="Created"
            ;;
        "DELETE"|"DELETE,ISDIR")
            change_type="Deleted"
            ;;
        "MOVED_FROM"|"MOVED_TO")
            change_type="Moved"
            ;;
        *)
            change_type="Changed"
            ;;
    esac
    
    # Get just the filename for display
    filename=$(basename "$file")
    
    # Commit the changes
    commit_changes "$change_type" "$filename"
done