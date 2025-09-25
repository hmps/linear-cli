#!/bin/zsh

set -e

# Check if build/linear exists
if [ ! -f "build/linear" ]; then
    echo "Error: build/linear not found. Please run 'bun run build' first."
    exit 1
fi

# Verify /usr/local/bin exists
if [ ! -d "/usr/local/bin" ]; then
    echo "Error: /usr/local/bin directory does not exist. Please ensure it is available on your system."
    exit 1
fi

# Check if /usr/local/bin is in PATH
if [[ ":$PATH:" != *":/usr/local/bin:"* ]]; then
    echo "Warning: /usr/local/bin is not in your \$PATH. To fix, add 'export PATH=\"/usr/local/bin:\$PATH\"' to your ~/.zshrc and restart your terminal."
fi

# Get absolute path to the built binary
SCRIPT_DIR=$(pwd)
SOURCE="$SCRIPT_DIR/build/linear"
TARGET="/usr/local/bin/linear"

# Check if /usr/local/bin is writable without sudo
if [ -w "/usr/local/bin" ]; then
    ln -sf "$SOURCE" "$TARGET"
    echo "Successfully installed linear CLI to $TARGET (no sudo needed)."
else
    echo "Creating symlink with sudo..."
    sudo ln -sf "$SOURCE" "$TARGET"
    echo "Successfully installed linear CLI to $TARGET (using sudo)."
fi

# Optional verification
if command -v linear >/dev/null 2>&1; then
    if linear --help >/dev/null 2>&1; then
        echo "Verification successful: 'linear --help' runs without errors."
    else
        echo "Warning: 'linear --help' failed. Restart your terminal or check your PATH."
    fi
else
    echo "Warning: 'linear' command not found in PATH. Ensure /usr/local/bin is in your \$PATH (e.g., add 'export PATH=\"/usr/local/bin:\$PATH\"' to ~/.zshrc)."
fi

echo "Installation complete. You may need to restart your terminal for changes to take effect."
