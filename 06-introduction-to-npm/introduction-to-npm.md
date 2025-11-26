# Introduction to NPM

## Overview

**NPM** (Node Package Manager) is the default package manager for Node.js. It is the largest ecosystem of open-source libraries in the world, allowing developers to easily install, manage, and share JavaScript packages.

## What is NPM?

- **NPM**: Node Package Manager
- **Package Manager**: Tool for managing dependencies (external libraries/modules)
- **Registry**: Online database of JavaScript packages
- **Command Line Tool**: CLI tool for interacting with the npm registry
- **Largest Ecosystem**: Over 2 million packages available

## Key Concepts

### Package

A package is a directory containing:

- JavaScript code (modules)
- `package.json` file (metadata)
- Dependencies (other packages it needs)
- Documentation

### Package Registry

- **npmjs.com**: Official npm registry
- Public repository of all npm packages
- Anyone can publish packages
- Packages are versioned (semantic versioning)

### Dependencies

- **Dependencies**: Packages your project needs to run
- **DevDependencies**: Packages needed only for development
- **PeerDependencies**: Packages that should be provided by the parent project

## Installation

NPM comes bundled with Node.js. When you install Node.js, npm is automatically installed.

### Check Installation

```bash
# Check Node.js version
node --version
# or
node -v

# Check npm version
npm --version
# or
npm -v
```

### Update NPM

```bash
# Update npm to latest version
npm install -g npm@latest
```

## Initializing a Project

### Create package.json

```bash
# Initialize a new project (interactive)
npm init

# Initialize with default values (non-interactive)
npm init -y
# or
npm init --yes
```

### What is package.json?

`package.json` is a configuration file that contains:

- Project metadata (name, version, description)
- Dependencies (packages your project needs)
- Scripts (commands you can run)
- Other project configuration

**Example package.json:**

```json
{
  "name": "my-project",
  "version": "1.0.0",
  "description": "My awesome project",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC"
}
```

## Installing Packages

### Install a Package

```bash
# Install a package (adds to dependencies)
npm install package-name
# or short form
npm i package-name

# Install specific version
npm install package-name@1.2.3

# Install latest version of a major release
npm install package-name@^1.0.0

# Install exact version
npm install package-name@1.2.3 --save-exact
```

### Install as Dev Dependency

```bash
# Install as development dependency
npm install package-name --save-dev
# or short form
npm install package-name -D
```

### Install Globally

```bash
# Install globally (available system-wide)
npm install -g package-name
# or
npm install --global package-name
```

### Install All Dependencies

```bash
# Install all dependencies from package.json
npm install
# or
npm i
```

## Understanding package.json Dependencies

### Dependencies Section

```json
{
  "dependencies": {
    "express": "^4.18.2",
    "lodash": "4.17.21"
  },
  "devDependencies": {
    "nodemon": "^2.0.20",
    "jest": "^29.5.0"
  }
}
```

### Version Ranges

- **`^4.18.2`**: Compatible version (allows minor and patch updates)
  - Allows: `4.18.2`, `4.19.0`, `4.20.1`
  - Blocks: `5.0.0`
- **`~4.18.2`**: Approximate version (allows patch updates only)
  - Allows: `4.18.2`, `4.18.3`
  - Blocks: `4.19.0`, `5.0.0`
- **`4.18.2`**: Exact version (no updates)
- **`*`**: Latest version (not recommended)
- **`latest`**: Latest version tag

## Common NPM Commands

### Package Management

```bash
# Install package
npm install package-name

# Uninstall package
npm uninstall package-name
# or
npm remove package-name

# Update package
npm update package-name

# Update all packages
npm update

# Check outdated packages
npm outdated

# List installed packages
npm list
# or
npm ls

# List only top-level packages
npm list --depth=0
```

### Package Information

```bash
# View package information
npm view package-name

# View package versions
npm view package-name versions

# View latest version
npm view package-name version

# Search for packages
npm search search-term
```

### Project Management

```bash
# Initialize project
npm init

# Run scripts
npm run script-name

# Run test script
npm test
# or
npm t

# Start project
npm start

# Publish package
npm publish

# Login to npm
npm login

# Logout from npm
npm logout
```

## NPM Scripts

Scripts are custom commands defined in `package.json` that you can run with `npm run`.

### Defining Scripts

```json
{
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js",
    "test": "jest",
    "build": "webpack --mode production",
    "lint": "eslint ."
  }
}
```

### Running Scripts

```bash
# Run a script
npm run script-name

# Run start script (can omit "run")
npm start

# Run test script (can omit "run")
npm test
# or
npm t
```

### Common Script Examples

```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "test": "jest",
    "test:watch": "jest --watch",
    "build": "webpack",
    "lint": "eslint .",
    "format": "prettier --write .",
    "clean": "rm -rf dist"
  }
}
```

## Node Modules

### What is node_modules?

- **node_modules**: Directory containing all installed packages
- Created automatically when you run `npm install`
- Contains all dependencies and their dependencies (nested)
- Should **NOT** be committed to version control (add to `.gitignore`)

### .gitignore for Node.js

Create a `.gitignore` file:

```
# Dependencies
node_modules/

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Environment variables
.env
.env.local

# Build outputs
dist/
build/

# OS files
.DS_Store
Thumbs.db
```

## Package Lock File

### package-lock.json

- **Purpose**: Locks exact versions of all dependencies
- **Created**: Automatically when you install packages
- **Should commit**: Yes, commit to version control
- **Ensures**: Same versions installed on all machines

**Why it's important:**

- Ensures consistent installs across different environments
- Faster installs (npm knows exactly what to install)
- Security (prevents unexpected updates)

## Common Workflows

### Starting a New Project

```bash
# 1. Create project directory
mkdir my-project
cd my-project

# 2. Initialize npm
npm init -y

# 3. Install dependencies
npm install express
npm install -D nodemon

# 4. Create .gitignore
echo "node_modules/" > .gitignore

# 5. Start coding!
```

### Installing from Existing Project

```bash
# 1. Clone or download project
git clone project-url
cd project

# 2. Install all dependencies
npm install

# 3. Run the project
npm start
```

### Adding a New Package

```bash
# 1. Install the package
npm install package-name

# 2. Use it in your code
const packageName = require('package-name');

# 3. package.json is automatically updated
```

## Popular NPM Packages

### Web Frameworks

- **express**: Fast, minimalist web framework
- **koa**: Next generation web framework
- **fastify**: Fast and low overhead web framework

### Development Tools

- **nodemon**: Auto-restart Node.js apps during development
- **eslint**: JavaScript linter
- **prettier**: Code formatter
- **jest**: Testing framework

### Utilities

- **lodash**: Utility library
- **axios**: HTTP client
- **dotenv**: Environment variable loader
- **moment**: Date manipulation library

### Database

- **mongoose**: MongoDB object modeling
- **sequelize**: SQL ORM
- **pg**: PostgreSQL client

## Best Practices

### 1. Always Initialize with npm init

```bash
# ✅ Good
npm init -y

# ⚠️ Avoid
# Manually creating package.json
```

### 2. Use Semantic Versioning

- **Major**: Breaking changes (1.0.0 → 2.0.0)
- **Minor**: New features, backward compatible (1.0.0 → 1.1.0)
- **Patch**: Bug fixes (1.0.0 → 1.0.1)

### 3. Commit package-lock.json

```bash
# ✅ Good - Commit lock file
git add package-lock.json

# ⚠️ Avoid - Don't ignore lock file
```

### 4. Don't Commit node_modules

```bash
# ✅ Good - Add to .gitignore
node_modules/

# ⚠️ Avoid - Don't commit node_modules
```

### 5. Use Specific Version Ranges

```json
// ✅ Good - Use caret (^) for compatible updates
"express": "^4.18.2"

// ⚠️ Avoid - Using * or latest
"express": "*"
```

### 6. Keep Dependencies Updated

```bash
# Check for outdated packages
npm outdated

# Update packages regularly
npm update
```

### 7. Use npm scripts

```json
// ✅ Good - Define scripts in package.json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}

// ⚠️ Avoid - Running commands directly
// node server.js (use npm start instead)
```

## Troubleshooting

### Common Issues

#### Issue 1: Permission Errors

**Problem:**

```
EACCES: permission denied
```

**Solution:**

```bash
# Don't use sudo with npm
# Fix npm permissions instead
npm config set prefix ~/.npm-global
export PATH=~/.npm-global/bin:$PATH
```

#### Issue 2: Package Not Found

**Problem:**

```
npm ERR! 404 'package-name' is not in the npm registry
```

**Solution:**

- Check package name spelling
- Verify package exists on npmjs.com
- Check if you're using private registry

#### Issue 3: Version Conflicts

**Problem:**

```
npm ERR! peer dependency missing
```

**Solution:**

```bash
# Install peer dependencies
npm install --save peer-dependency-name

# Or use --legacy-peer-deps
npm install --legacy-peer-deps
```

#### Issue 4: Corrupted node_modules

**Problem:**

```
Module not found errors
```

**Solution:**

```bash
# Delete node_modules and reinstall
rm -rf node_modules
rm package-lock.json
npm install
```

## NPM vs Other Package Managers

### NPM vs Yarn

| Feature         | NPM               | Yarn           |
| --------------- | ----------------- | -------------- |
| **Speed**       | Slower            | Faster         |
| **Lock File**   | package-lock.json | yarn.lock      |
| **CLI**         | npm               | yarn           |
| **Install**     | `npm install`     | `yarn install` |
| **Add Package** | `npm install pkg` | `yarn add pkg` |

### NPM vs PNPM

| Feature        | NPM               | PNPM                 |
| -------------- | ----------------- | -------------------- |
| **Disk Space** | More              | Less (uses symlinks) |
| **Speed**      | Slower            | Faster               |
| **Lock File**  | package-lock.json | pnpm-lock.yaml       |

## Summary

- **NPM**: Node Package Manager - default package manager for Node.js
- **package.json**: Configuration file for your project
- **npm install**: Install packages and dependencies
- **npm scripts**: Custom commands defined in package.json
- **node_modules**: Directory containing installed packages
- **package-lock.json**: Locks exact versions of dependencies
- **Dependencies**: Packages needed to run your project
- **DevDependencies**: Packages needed only for development

## Quick Reference

```bash
# Initialize project
npm init -y

# Install package
npm install package-name

# Install dev dependency
npm install -D package-name

# Install globally
npm install -g package-name

# Run script
npm run script-name

# Update packages
npm update

# Check outdated
npm outdated

# Uninstall
npm uninstall package-name

# View package info
npm view package-name
```

---

**Happy Coding with NPM! 📦**
