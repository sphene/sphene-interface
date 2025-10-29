#!/bin/sh
rm -rf ./build

npm install
npm run build
npm run generate

rm -rf ./dist

mv ./build/meta.xml ./meta.xml
sed -E -i "s/(<file|script)(.+)src=\"([^\"]+)\"(.*)\/>/\1\2src=\"build\/\3\"\4 \/>/" ./meta.xml
