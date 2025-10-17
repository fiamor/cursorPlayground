# Auto-Commit System

This repository has been configured with an automatic commit system that will commit changes whenever files are modified.

## How it works

1. **Git Hooks**: Pre-commit and post-commit hooks ensure all changes are automatically staged and committed
2. **File Monitoring**: A background script monitors file system changes and commits them automatically
3. **Smart Detection**: The system detects different types of changes (created, modified, deleted, moved files)

## Usage

### Option 1: Start File Monitoring (Recommended)
```bash
./start-auto-commit.sh
```

This will start a background process that monitors all file changes and automatically commits them.

### Option 2: Manual Commits with Auto-Staging
Just make your changes and commit normally. The git hooks will automatically stage any unstaged changes.

```bash
git commit -m "Your commit message"
```

## Features

- **Automatic Staging**: All changes are automatically staged before commits
- **Smart Commit Messages**: Commits include timestamps and change descriptions
- **File Type Detection**: Different commit messages for created, modified, deleted, and moved files
- **Git Directory Exclusion**: Ignores changes in the `.git` directory
- **Lock File Protection**: Prevents commits during git operations

## Stopping the Monitor

Press `Ctrl+C` to stop the file monitoring process.

## Commit Message Format

Auto-commits use this format:
```
Auto-commit: YYYY-MM-DD HH:MM:SS - [Change Type] - [File Name]
```

Examples:
- `Auto-commit: 2024-01-15 14:30:25 - Modified - app.js`
- `Auto-commit: 2024-01-15 14:30:25 - Created - new-file.txt`
- `Auto-commit: 2024-01-15 14:30:25 - Deleted - old-file.js`

## Requirements

- `inotify-tools` package (automatically installed if missing)
- Git repository
- Linux/Unix system with inotify support