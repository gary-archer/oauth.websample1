#!/bin/bash

####################################################
# A script to build the API and run it in watch mode
####################################################

cd "$(dirname "${BASH_SOURCE[0]}")"

#
# Download dependencies
#
npm ci
if [ $? -ne 0 ]; then
  echo 'Problem encountered installing API dependencies'
  read -n 1
  exit 1
fi

#
# Check code quality
#
npm run lint
if [ $? -ne 0 ]; then
  echo 'Problem encountered running API code quality checks'
  read -n 1
  exit 1
fi

#
# Make sure the API trusts the HTTP JWKS URI
#
export NODE_EXTRA_CA_CERTS='../certs/authsamples-dev.ca.crt'

#
# Start the API
#
npm start
if [ $? -ne 0 ]; then
  echo 'Problem encountered running the API'
  read -n 1
  exit 1
fi
