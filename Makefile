SHELL := bash

.PHONY: help install dev build preview sync check

help:  ## list targets
	@grep -E '^[a-z]+:.*##' $(MAKEFILE_LIST) | sed 's/:.*## /\t/'

install:  ## install npm dependencies
	npm install

dev:  ## run the site locally at http://localhost:4321
	npm run dev

build:  ## build to dist/
	npm run build

preview: build  ## build, then serve dist/ locally
	npm run preview

sync:  ## re-vendor docs/, replication output and exuber/man (needs PyYAML)
	npm run sync

check: build  ## build and check internal links
	npm run check:links
