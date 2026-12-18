#!/bin/sh
set -e
cd "$(dirname "$0")/.."
export BUNDLE_PATH=vendor/bundle
bundle install --quiet
bundle exec jekyll serve --livereload
