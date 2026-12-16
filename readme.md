# NDCM V7 Full Website + Carousel + Form Fix

Includes all seven pages, SEO metadata, sitemap, robots.txt, NDCM photographs, four-slide homepage carousel, embedded Tithely Giving, and the three FormSubmit AJAX intake forms.

Form fix: FormSubmit.co uses the string "true" or "false" for its success field. The form script checks the actual response, shows the server message on errors, and never treats HTTP 200 as confirmation by itself.

DEPLOY: Extract and upload the entire ndcm-site folder to the EXISTING Netlify project (Deploys -> manual deploy). Do not create a second Netlify site. After publishing, test all three forms on HTTPS and confirm the emails arrive.

Carousel: arrows, dots, 6.5-second automatic cycling, pause on hover/focus, reduced-motion support.
