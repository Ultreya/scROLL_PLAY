# Library curation

This update uses the actual PDMX instrument and rating metadata, rather than the phrase “piano” appearing in a score title.

- 1,716 playable arrangements remain available.
- Default piano browsing contains 1,016 arrangements grouped into 786 songs.
- The original classical collection retains all 300 arrangements.
- The supplied Songs_2 collection has 71 scores grouped into 61 songs: 70 MIDI files and one unique MusicXML file. One of those MIDI files is a violin score and remains clearly labelled. The second XML is an identical copy. The Flashdance MP3 is paired with its MIDI score; Readme.md contains no music.
- Ensemble and other-instrument scores remain optional, instead of appearing as piano scores by default.

The audit of all 74 supplied files is in `curation-report.json`. Explicit title/artist metadata for the supplied MIDI files is in `added-songs.json`. These are supplied/shared files already in the public repository; account-based uploads remain separate and private.

## Instruments and ranking

PDMX score metadata supplies `data.score.instruments`, source URLs, ratings and rating counts. A single Piano instrument identifies a piano score. Where the metadata identifies a piano plus other instruments, only MIDI tracks using piano programs 0–3 are imported into that arrangement's piano-part file. The UI labels these “Piano part only”; this is an accompaniment part, not a newly generated solo reduction. Piano ensembles, other instruments and uncertain classifications are not promoted as solo piano scores. The legacy 300-piece piano collection is retained as supplied.

Each artist/title work key groups its versions. A solo piano version outranks a piano-only accompaniment part, which outranks another instrument. Within those tiers, recommendations consider both rating and vote count, using five prior votes at 4/5 to avoid treating one 5-star vote as stronger evidence than many good votes. Unrated versions are still available. Ratings are from the dataset snapshot, not the current MuseScore website. This does not claim to find the highest-rated arrangement on the entire live site.

The original 1,622-row source listing is retained in `PDMX-modern-song-matches.csv` and indexed in `source-index.json`. Some source listings lack a playable score in this collection; the UI explains this when relevant. The piano download is grouped by song, while `scROLL_PLAY-all-arrangements.csv` includes every playable arrangement and its instrument classification. Missing source recordings, non-piano versions and different duplicate counts must not be described as lost GitHub files. GitHub's 1,000-entry folder display limit does not truncate the underlying repository or catalogue.

## Rebuilding

The source dataset is https://zenodo.org/records/15571083. The external source-data directory used by `build-library.cjs` contains:

- `base-catalogue.json`, the catalogue before this curation (from commit c7f8b0e71a22bf2ba4d987803f5594adfe601e4f).
- `existing-metadata.json` and `madonna-metadata.json`, matching rows from PDMX.csv.
- Matching `metadata/...json` and `mid/...mid` archive members.
- `fade.xml`, unpacked from the supplied Fade Into You MXL.

Install the source package's development dependencies, then run `node source/build-library.cjs /path/to/source-data` and `node source/export-lists.cjs`. The builder extracts only score/instrument/rating fields into the catalogue; third-party comments and user-account metadata are not published. The MusicXML file is read using the same parser as the app. `source-index.json` maps the retained original CSV rows to available score IDs.

Run the source tests and `node source/test-browser.cjs` with Chromium available (`CHROMIUM_PATH` may override its path). Browser screenshots are written outside the repository. The browser check exercises 390px portrait layout, filter toggles and removal, collection navigation, deduplication, Madonna playback, all four recorded piano profiles without oscillator fallback, the paired recording and saved-song persistence. It is not a test on a physical iPhone.

## Other suggested tools reviewed

[MusicXml.Net](https://github.com/vdaron/MusicXml.Net) is a .NET MusicXML parser; [musicXML_parser](https://github.com/mac-marg-pianist/musicXML_parser) is a Python parser project. These do not supply a rated piano catalogue or sounds. [Audiforge](https://github.com/Nirmata-1/Audiforge) wraps Audiveris and requires a Go/Java server for PDF conversion. [HOMR](https://www.homr.site/) converts sheet images to MusicXML. [scrapper-musescore-killer](https://github.com/NahumMassa/scrapper-musescore-killer) and [LibreScore](https://github.com/LibreScore/dl-librescore) are score-download/conversion projects. None was added as an app dependency in this update: the supplied MIDI/MXL files already contain notes, and the PDMX archive supplies the instrument/rating metadata needed for this fix.

## Sound

Concert, Warm and Bright profiles use the existing recorded Salamander acoustic piano, with different filtering and room processing. Electric piano uses a distinct FluidR3_GM recording bank; attribution is in `electric-piano/LICENSE.md`. Dynamic response, note release and a small convolution room effect reduce the abrupt sound of playback. Missing samples no longer silently select oscillator tones. Synth remains an explicitly selected separate sound.
