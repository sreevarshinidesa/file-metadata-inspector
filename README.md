# 📁 File Metadata Inspector

A responsive frontend web application that extracts and displays metadata from uploaded images and PDF files using the Browser File API and EXIF.js.

---

## 📌 Overview

File Metadata Inspector allows users to upload image and PDF files and instantly view their metadata. For images, the application also extracts EXIF information such as camera details, capture date, and GPS coordinates (when available).

---

## ✨ Features

- 📤 Upload images and PDF files
- 📄 Display file name
- 📦 Display file size
- 🏷️ Display MIME type
- 📅 Display last modified date
- 🖼️ Display image dimensions (Width & Height)
- 📷 Extract EXIF camera information
  - Camera Make
  - Camera Model
  - Date Taken
  - GPS Coordinates (when available)
- 👀 Image preview
- 🖱️ Drag and Drop file upload
- 🌙 Dark Mode
- ⬇️ Download extracted metadata as a JSON file
- 📱 Responsive user interface

---

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Browser File API
- EXIF.js

---

## 📂 Project Structure

```
File-Metadata-Inspector/
│
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── screenshots/
```

---

## 🚀 Setup Instructions

1. Clone the repository

```bash
git clone https://github.com/sreevarshinidesa/file-metadata-inspector.git
```

2. Navigate to the project folder

```bash
cd file-metadata-inspector
```

3. Open `index.html` in your browser

or

Run the project using the **Live Server** extension in Visual Studio Code.

---

## 📸 Demo Screenshots
 1. Home Page


<img width="1401" height="902" alt="image" src="https://github.com/user-attachments/assets/dc1e65b6-378a-45ae-9547-90c4d0b2baa8" />



2. Image Metadata Inspection


<img width="1193" height="726" alt="image" src="https://github.com/user-attachments/assets/88050a63-7521-4b3e-966e-bf0e48848ada" />


3. PDF Metadata Inspection 



<img width="1448" height="898" alt="image" src="https://github.com/user-attachments/assets/f16dfc37-2371-4d77-ac78-90c00969d043" />



4. Dark Mode 

Application interface in dark mode.

<img width="1248" height="853" alt="image" src="https://github.com/user-attachments/assets/b18b42a5-e098-4f41-83f7-ce116634cdbe" />





```

```



---

## 📋 Supported File Types

- JPG
- JPEG
- PNG
- PDF

---

## 📌 Notes

- EXIF information depends on the uploaded image.
- Some images (such as screenshots or compressed images shared through messaging apps) may not contain camera or GPS metadata.
- GPS information is displayed only when available in the image.
