# Archived case-study images

`case-study-images.tar.gz` preserves the original paths of 294 images from
`src/assets/images/` and the old, unreferenced `public/images/` assets.
`case-study-images.manifest.json` records each file's byte size and SHA-256.
All archived files were read back and verified before deleting their originals.

This directory is outside `public/` and is not copied to `dist/`.
To restore into a separate directory:

```sh
mkdir -p /tmp/portfolio-image-restore
tar -xzf archives/case-study-images.tar.gz -C /tmp/portfolio-image-restore
```

The active About photo and Career Journey thumbnails remain in `public/`.
