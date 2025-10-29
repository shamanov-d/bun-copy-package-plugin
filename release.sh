#!/bin/sh

if [ -v $1 ]; then
    echo "версию подставь после скрипта"
    echo "rl.sh 2025.3.2"
else
    echo "актуализируем теги"
    git fetch --all --tags
    if [ $(git tag -l "v$1") ]; then
        echo "версия $1 уже существует"
    else
        git add .
        git commit -m "v$1"
        git push origin
        git tag v$1
        git push origin v$1
    fi
fi