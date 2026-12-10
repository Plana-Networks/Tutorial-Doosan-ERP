# tutorial-doosan-erp

Tutorial videos for Doosan ERP (Indonesian captions, English UI). Production videos use dummy data; Common videos use real master data. Static page, no build step.

```
index.html          page and player
videos.js           list of videos: order, titles, lengths
videos/<module>/    <name>.mp4 and its thumbnail <name>.jpg
```

## Add a video

1. Copy it to `videos/<module>/<name>.mp4` (module in lower case, for example `production`).
2. Make the thumbnail: `ffmpeg -ss 60 -i videos/<module>/<name>.mp4 -frames:v 1 -vf scale=640:360 videos/<module>/<name>.jpg`
3. Add one line to `videos.js`: `['<module>/<name>', 'Title', seconds, 'DD-MM-YYYY HH:MM']` (upload time, WIB). Set a new time when replacing a video.
   - `FLOW`: a step of the main learning flow. Put the line where the step belongs.
   - `EXTRAS`: anything outside that flow, such as settings or reports.

A video that has not been recorded is not listed.
