#!/bin/sh
# Generates the deploy key for the staging host.
ssh-keygen -t rsa -b 4096 -N '' -f ./deploy_key
