---
id: python-virtual-environment
title: "Python Virtual Environment"
summary: "A Python virtual environment selects an interpreter and separate package installation paths for a project without providing operating-system or security isolation."
type: concept
tags: [languages/python]
prereqs: [interpreter, path-environment-variable]
sources: [https://docs.python.org/3/library/venv.html, https://docs.python.org/3/tutorial/venv.html]
status: explained
created: 2026-12-31
updated: 2026-12-31
---

# Python Virtual Environment

## Meaning

A Python virtual environment is a directory created against a base Python installation. It gives a project its own runtime invocation and package installation/import locations. It avoids conflicting Python dependency versions without installing a new operating system or virtualizing access to files, processes or the network.

## Mechanism

The standard venv module creates a directory containing pyvenv.cfg and an executable or link/copy associated with the base [[interpreter]], along with environment-specific site-packages and script locations. Unless configured otherwise, packages installed into the base Python's site-packages are not included by default. The standard library is not necessarily copied. A process started with the environment's executable uses its selected prefixes; inspect sys.prefix and sys.base_prefix to distinguish them.

Activation is optional. It updates shell settings, most importantly the [[path-environment-variable]], so a command named python or pip resolves to the environment's executable/script. Explicitly invoking .venv/bin/python (POSIX) or .venv\Scripts\python.exe (Windows) works without activation. Invoking that interpreter with -m pip selects the package installer installed for it, avoiding ambiguity about a bare pip on PATH. Environment variables such as PYTHONPATH and a choice to include system site-packages can affect imports; a shell prompt alone is not proof.

## Example and limits

Imagine project A requires one package release and project B requires an incompatible release. Create two virtual environments, each from a chosen compatible Python version, and install pinned dependency sets separately. Run each project's tests with its explicit interpreter. The two libraries can coexist because their site-packages are separate, while their processes still have the user's normal file permissions.

An environment directory is not the dependency specification. Interpreter ABI, compiled wheels, operating-system libraries and package resolution can differ between machines. Record interpreter version, dependencies/lockfile, package sources and platform assumptions, and rebuild rather than blindly copying an environment with absolute script shebangs.

## Validation

Inspect interpreter path, sys.prefix, sys.base_prefix, package location and the version actually imported by the project. Confirm clean recreation and tests. A venv is a dependency convenience, not a sandbox for malicious packages.

## Prerequisites

- [[interpreter]]
- [[path-environment-variable]]

## Sources

- <https://docs.python.org/3/library/venv.html>
- <https://docs.python.org/3/tutorial/venv.html>
