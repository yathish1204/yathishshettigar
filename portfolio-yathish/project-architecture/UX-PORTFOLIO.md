# UX case studies

Configure MONGODB_URI, ADMIN_USERNAME, ADMIN_PASSWORD and a long random AUTH_SECRET in the server environment. Replace any previously used default credentials. The session signature change requires a fresh login.

Open /admin/ux-portfolio and choose New case study. Enter a unique lower-case slug with hyphens. The URL stays fixed after creation. Lower display order comes first, with the slug breaking ties. The public index shows eight stories per page.

Upload JPEG, WebP or PNG files up to 2 MB each, or paste hosted HTTPS image URLs. Add alt text. Images are stored inline in the ux_studies collection with a 3.5 MB total encoded request limit. Prefer compressed or hosted images for long studies. No migration or storage account is required.

Preview uses the current form without saving. Saving a draft hides that URL immediately, including when editing a previously published story. Choose Published and save to make it public. Concurrent edits use the last saved version.

The bundled Policy Evaluator concept is visible until a record with slug policy-evaluator is saved. Edit it from the same admin list. Saving it as a draft hides the bundled example. No data is written on page load.
