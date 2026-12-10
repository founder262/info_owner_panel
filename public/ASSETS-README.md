# REZ1 local media assets

All mapped website photographs are stored locally under `public/images/`.
The mapping is maintained in `src/images.ts`.

Run `npm run check:assets` from the project root to verify every mapped
image exists with the exact case-sensitive path expected by Linux.

The explainer video thumbnails are included. The actual MP4 video files are
not present in this project archive yet. Add them at:

- `public/videos/customers/customer-explainer.mp4`
- `public/videos/salon-owners/salon-owner-explainer.mp4`

The site should not depend on Bolt preview URLs for any image.
