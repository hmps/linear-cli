#!/bin/zsh

# Uninstall script for linear-cli
# Removes the symlink or binary at /usr/local/bin/linear if it exists.

BIN_PATH="/usr/local/bin"
CLI_NAME="linear"
TARGET="${BIN_PATH}/${CLI_NAME}"

if [[ ! -e "${TARGET}" ]]; then
    echo "No installation found at ${TARGET}."
    exit 0
fi

if [[ -w "${BIN_PATH}" ]]; then
    rm -f "${TARGET}"
    if [[ $? -eq 0 ]]; then
        echo "Uninstall successful: ${CLI_NAME} removed from ${BIN_PATH}."
    else
        echo "Failed to remove ${CLI_NAME} from ${BIN_PATH}."
        exit 1
    fi
else
    echo "Attempting to remove with sudo..."
    sudo rm -f "${TARGET}"
    if [[ $? -eq 0 ]]; then
        echo "Uninstall successful: ${CLI_NAME} removed from ${BIN_PATH} (using sudo)."
    else
        echo "Failed to remove ${CLI_NAME} from ${BIN_PATH} (sudo may have failed or permissions issue)."
        exit 1
    fi
fi

if [[ ! -e "${TARGET}" ]]; then
    echo "Verification: ${CLI_NAME} is no longer present at ${TARGET}."
fi
