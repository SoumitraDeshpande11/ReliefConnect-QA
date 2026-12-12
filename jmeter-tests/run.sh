#!/bin/bash
set -e
cd "$(dirname "$0")"
out=../reports/jmeter
rm -rf "$out"
mkdir -p "$out"

for plan in 01-login-load 02-browse-needs 03-registration-spike; do
  echo "== $plan"
  jmeter -n -t "$plan.jmx" -l "$out/$plan.csv" -j "$out/jmeter.log" -e -o "$out/$plan"
done

if grep -l ",false," "$out"/*.csv; then
  echo "Some requests failed, see the files above"
  exit 1
fi
