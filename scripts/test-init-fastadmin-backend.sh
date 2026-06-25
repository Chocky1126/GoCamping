#!/usr/bin/env bash
set -euo pipefail

test_root="$(mktemp -d)"
cleanup() {
  rm -rf "$test_root"
}
trap cleanup EXIT

repo_under_test="$test_root/repo"
bin_dir="$test_root/bin"
mkdir -p "$repo_under_test/scripts" "$repo_under_test/backend/database" "$repo_under_test/backend/tests" "$bin_dir"

cp scripts/init-fastadmin-backend.sh "$repo_under_test/scripts/"
cp scripts/verify-backend-prereqs.sh "$repo_under_test/scripts/"
cp backend/README.md "$repo_under_test/backend/README.md"
cp backend/INSTALL.md "$repo_under_test/backend/INSTALL.md"
cp backend/.env.example "$repo_under_test/backend/.env.example"

cat > "$bin_dir/php" <<'STUB'
#!/usr/bin/env bash
if [ "${1:-}" = "-v" ]; then
  echo "PHP 8.2.0"
  exit 0
fi
if [ "${1:-}" = "-r" ]; then
  exit 0
fi
if [ "${1:-}" = "-m" ]; then
  printf '%s\n' json curl pdo bcmath
  exit 0
fi
exit 0
STUB

cat > "$bin_dir/composer" <<'STUB'
#!/usr/bin/env bash
if [ "${1:-}" = "--version" ]; then
  echo "Composer version 2.7.0"
  exit 0
fi
if [ "${1:-}" = "install" ]; then
  touch .composer-install-ran
  exit 0
fi
exit 0
STUB

cat > "$bin_dir/git" <<'STUB'
#!/usr/bin/env bash
if [ "${1:-}" = "--version" ]; then
  echo "git version 2.45.0"
  exit 0
fi
if [ "${1:-}" = "clone" ]; then
  destination="${@: -1}"
  mkdir -p "$destination/application"
  cat > "$destination/.env.sample" <<'ENV'
APP_DEBUG = true
DATABASE_HOSTNAME = 127.0.0.1
ENV
  echo '{"name":"fastadminnet/fastadmin"}' > "$destination/composer.json"
  echo "UPSTREAM FASTADMIN README" > "$destination/README.md"
  touch "$destination/think"
  exit 0
fi
echo "unexpected git command: $*" >&2
exit 1
STUB

cat > "$bin_dir/rsync" <<'STUB'
#!/usr/bin/env bash
exclude_readme=0
for arg in "$@"; do
  if [ "$arg" = "README.md" ]; then
    exclude_readme=1
  fi
done
src="${@: -2:1}"
dest="${@: -1}"
src="${src%/}"
mkdir -p "$dest"
for item in "$src"/.* "$src"/*; do
  [ -e "$item" ] || continue
  name="$(basename "$item")"
  if [ "$name" = "." ] || [ "$name" = ".." ]; then
    continue
  fi
  if [ "$exclude_readme" -eq 1 ] && [ "$name" = "README.md" ]; then
    continue
  fi
  cp -R "$item" "$dest"/
done
STUB

chmod +x "$bin_dir/php" "$bin_dir/composer" "$bin_dir/git" "$bin_dir/rsync"

assert_contains() {
  local file="$1"
  local pattern="$2"
  local message="$3"

  if ! grep -q "$pattern" "$file"; then
    echo "$message"
    exit 1
  fi
}

(
  cd "$repo_under_test"
  PATH="$bin_dir:$PATH" bash scripts/init-fastadmin-backend.sh
)

assert_contains "$repo_under_test/backend/.env" "APP_DEBUG = true" "backend/.env was not copied from FastAdmin .env.sample."
assert_contains "$repo_under_test/backend/README.md" "This directory is reserved" "backend/README.md should preserve local project guidance."
test -f "$repo_under_test/backend/.composer-install-ran"

idempotent_repo="$test_root/idempotent-repo"
mkdir -p "$idempotent_repo/scripts" "$idempotent_repo/backend"
cp scripts/init-fastadmin-backend.sh "$idempotent_repo/scripts/"
cat > "$idempotent_repo/scripts/verify-backend-prereqs.sh" <<'STUB'
#!/usr/bin/env bash
echo "Verifier should not run for an initialized backend."
exit 99
STUB
chmod +x "$idempotent_repo/scripts/verify-backend-prereqs.sh"
echo '{"name":"fastadminnet/fastadmin"}' > "$idempotent_repo/backend/composer.json"

if ! idempotent_output="$(cd "$idempotent_repo" && bash scripts/init-fastadmin-backend.sh 2>&1)"; then
  echo "$idempotent_output"
  echo "Initializer should no-op when backend/composer.json already exists."
  exit 1
fi

case "$idempotent_output" in
  *"FastAdmin backend already appears initialized"*) ;;
  *)
    echo "$idempotent_output"
    echo "Initializer did not report the idempotent no-op."
    exit 1
    ;;
esac

echo "FastAdmin initializer behavior verified."
