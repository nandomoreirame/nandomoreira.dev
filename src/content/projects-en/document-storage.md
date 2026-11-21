---
translationOf: document-storage
title: Document management platform
summary: "Internal platform for organizing documents by client and project, tracking file versions, and sharing files with access controls."
problem: |
  Teams and external partners need to access project documents without mixing
  up versions or gaining access to files from other clients.
decisions: |
  I organized navigation around clients, projects, and folders. The interface
  uses Next.js and React, with Firebase authentication, role-based and
  resource-level access controls, Firestore metadata, and Cloud Storage files.
outcome: |
  The platform brings together project navigation, version history, and file
  sharing in one interface. The source code and working documents are private.
imageAlts:
  - "Grid for a fictional project showing folders, documents, and items marked as favorites"
  - "Empty My Files view with options to upload a file or create a folder"
  - "List of fictional clients with actions to edit each record or open its projects"
  - "Projects for a fictional client in a list showing dates, sizes, and file counts"
---
