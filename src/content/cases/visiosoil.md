---
title: "VisioSoil"
projectId: "visiosoil"
kind: "Research"
lead: "An offline Flutter app, built as my undergraduate thesis at Fatec, that estimates a soil sample's texture class from a phone photo of the sample on an A4 sheet."
problem: "Soil texture, the mix of sand, silt and clay, affects decisions about irrigation and planting. Reading it normally means sending a sample to a lab or asking a specialist. Where there is no signal, neither happens, so many fields are never assessed."
context: "VisioSoil was my undergraduate thesis at Fatec. It is a mobile app for Android and iOS, meant for fieldwork where the connection is unreliable. The user photographs a soil sample placed on an A4 sheet, and the sheet gives the app a known size to measure the photo from. Each record keeps the GPS location of the sample and stays on the phone."
whatIBuilt: "I built the app and the pipeline around it: guided capture, on-device classification and local storage. The classifier computes 26 texture descriptors on the phone in Dart and scores them into a texture class. I made the Dart image resampling match Pillow byte for byte, so the Python code that fits the classifier and the app process the same pixels. When the app cannot measure a photo, it refuses it and names the reason. The app also keeps a history of records with filters, search and side-by-side comparison, and it exports records as CSV."
stack: ["Flutter", "Dart", "Riverpod", "Drift/SQLite", "scikit-learn", "Python"]
howItWorks:
  steps:
    - "The guided camera photographs the sample on the A4 sheet, and the phone reads the GPS location."
    - "The app measures the photo from the sheet and cuts the sample into patches of a fixed physical size."
    - "The descriptor classifier scores the patches in Dart, in a separate isolate, and returns a texture class."
    - "The record, the photo and the location are saved in SQLite on the device. History, comparison and CSV export read from that local store."
  note: "The classifier reaches the app through one file, assets/models/spec.json, written by the Python side that fits it."
results: "The project placed 3rd out of more than 1,300 entries at the 16th FETEPS 2025, the Centro Paula Souza technology fair. I co-authored the paper, which was accepted and presented as a poster at the 17th ICPA and 11th ConBAP in Porto Alegre, in 07/2026. Version v3.0.0 ships the offline capture, classify and store workflow."
links:
  - label: "Project page"
    url: "https://lukesantossz.github.io/visiosoil-app/"
    external: true
  - label: "Repo"
    url: "https://github.com/LukeSantossz/visiosoil-app"
    external: true
whatNext: "The photo archive behind the dataset was not shot on a fixed rig, and the scale varied by 2.6x across images. A more controlled capture setup would make the photos more consistent. Records also stay on the device that made them, because sync is not implemented yet."
---
