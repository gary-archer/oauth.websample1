#!/bin/bash

#####################
# Run the API gateway
#####################

cd "$(dirname "${BASH_SOURCE[0]}")"

docker compose down 2>/dev/null
docker compose up --force-recreate
