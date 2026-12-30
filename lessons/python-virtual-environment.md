# Python Virtual Environment

## Meaning

A Python virtual environment separates one project's installed packages from another project's. A base Python installation remains necessary. This is useful when two projects need incompatible versions of one library, but it does not isolate the processes from files, networks or the host's permissions.

## Mechanism

The standard venv module creates a directory containing configuration and a Python executable or link/copy associated with the base [[interpreter]], along with separate package and script paths. Start that executable and inspect sys.prefix versus sys.base_prefix to check whether Python is running inside the environment. By default its site-packages are isolated from the base installation's third-party packages.

When you activate the environment in a shell, the [[path-environment-variable]] is changed so a short command such as python finds the environment first. Activation is not required if you use the full executable path. Running that interpreter with -m pip chooses its own pip module. A bare pip may refer to another installation. Likewise, environment variables or system-site-packages options can influence imports.

## One example

Project A needs library version 1 while project B needs version 2. Create a separate environment for each, from the intended Python version, then install the project's pinned dependencies using its own interpreter. Even if the shell is not activated, explicitly invoking project A's environment Python runs A using its package paths. Verify the version and file path of the imported library, then run a small test.

Record the package versions and interpreter version separately so the environment can be recreated from the specification. Native dependencies may still depend on system libraries and architecture.

## Check your understanding

Does creating a venv make it safe to run code from an untrusted package? No. Package directory isolation is not operating-system access control. The code still runs with the process's permissions.
