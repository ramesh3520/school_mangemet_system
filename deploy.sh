echo '🧹 Cleaning older build...'
rm -rf server/dist
mkdir -p server/dist
echo '📂 Copying new build...'
cp -r dist/* server/dist
echo '✅ Build copied successfully!'

