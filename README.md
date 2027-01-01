# Initial OAuth SPA and API Code Sample

[![Codacy Badge](https://api.codacy.com/project/badge/Grade/607b9a2478bc4e0abbeaacde442e580f)](https://app.codacy.com/gh/gary-archer/oauth.websample1?utm_source=github.com&utm_medium=referral&utm_content=gary-archer/oauth.websample1&utm_campaign=Badge_Grade)

[![Known Vulnerabilities](https://snyk.io/test/github/gary-archer/oauth.websample1/badge.svg?targetFile=spa/package.json)](https://snyk.io/test/github/gary-archer/oauth.websample1?targetFile=spa/package.json)
[![Known Vulnerabilities](https://snyk.io/test/github/gary-archer/oauth.websample1/badge.svg?targetFile=api/package.json)](https://snyk.io/test/github/gary-archer/oauth.websample1?targetFile=api/package.json)

## Overview

An introductory standards-based SPA and API code sample, to get integrated with OAuth endpoints:

- The SPA uses the code flow with PKCE.
- The SPA interacts with an API that validates JWTs and uses claims-based authorization.

## Views

The SPA is a simple UI with some basic navigation between views, to render fictional investment resources.

![SPA Views](./images/views.png)

## Local Development Quick Start

Run the code sample from a terminal on Linux, macOS or Windows (with Git bash).  
The SPA and API use [Real World OAuth Development URLs](https://github.com/gary-archer/oauth.blog/blob/master/public/posts/oauth-domain-setup.mdx) on a local computer.  

### Prerequisites

Your local computer must have the following tools:

- Node.js 26+
- OpenSSL 3+
- Docker and Docker Compose

### Administrator Setup

You must use admin permissions to configure infrastructure before you run the code.  
First, add DNS entries to your `/etc/hosts` file:

```bash
127.0.0.1 localhost www.authsamples-dev.com api.authsamples-dev.com
```

Then specify a secrets folder and create development certificates:

```bash
export SECRETS_FOLDER="$HOME/secrets"
mkdir -p "$SECRETS_FOLDER"
./certs/create.sh
```

Then configure [HTTPS Browser Trust](https://github.com/gary-archer/oauth.blog/blob/master/public/posts/developer-ssl-setup.mdx#configure-operating-system-trust) for the SSL root certificate at the following location:

```text
./certs/authsamples-dev.ca.crt
```

If required, grant Node.js permissions to serve web static content on port 443.

```bash
sudo setcap 'cap_net_bind_service=+ep' $(which node)
```

### Run the Code

Then run the SPA and API, which does not require admin permissions.  
The script also runs an API gateway that exposes the API at *https://api.authsamples-dev.com:444/investments*.  

```bash
./start.sh
```

The system browser runs at *https://www.authsamples-dev.com* and you can sign in with the following AWS test credentials.  
The SPA then calls the API via the API gateway and sends OAuth access tokens during API requests.

- User: `guestuser@example.com`
- Password: `GuestPassword1`

### Free Resources

Run the following script to free resources after testing:

```bash
./teardown.sh
```

## Programming Languages

- The SPA and its views use vanilla TypeScript.
- The API uses Node.js and TypeScript.

## Further Information

- The [Initial SPA](https://github.com/gary-archer/oauth.blog/tree/master/public/posts/basicspa-overview.mdx) posts explain the setup and OAuth integration.
- The [Updated SPA](https://github.com/gary-archer/oauth.websample2) code sample shows how to add traditional SPA session management.
- The [Final React SPA](https://github.com/gary-archer/oauth.websample.final) code sample shows how to security harden the SPA.
