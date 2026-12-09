# MarkMaster Scan (separate phone app)

This is a static progressive web app for iPhone and Android, published through GitHub Pages at `https://adrianpeck.github.io/markmaster-phone-scan/`. Users open it in Safari/Chrome and add it to the phone's Home Screen. It captures page photos, makes PDFs in the browser, and sends them directly over the local Wi-Fi to the temporary receiver opened in MarkMaster Pro 0.6.2.

The public repository and Site contain only the scanner app files. Exam PDFs are sent directly to the teacher's PC and are not uploaded to GitHub Pages or another cloud service.

## Deployment

The site is served from the root of the public `AdrianPeck/markmaster-phone-scan` repository. The `main` branch is the publishing source.

## Pairing and data flow

1. In MarkMaster, choose **Receive PDFs from phone**, select the exam folder and student register, then leave the receiver window open.
2. The phone app asks for the local address and temporary eight-digit PIN shown by MarkMaster.
3. The app sends the selected PDF or its camera-photo PDF directly to that local receiver and opens a receipt page. Tap **Return to MarkMaster Scan** to scan the next paper.
4. MarkMaster saves question papers as `01_Question_Paper.pdf`, answer keys as `02_Answer_Key.pdf`, and student papers under `Student Answers/`.

The receiver allows only the GitHub Pages app origin and requires the pairing PIN. The PDFs travel directly to the PC over local HTTP; use the same trusted private Wi-Fi on both devices. Image-only scans still require teacher transcription because MarkMaster has no OCR. Physical iPhone and Android testing is still required.
