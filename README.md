# File Upload Server

A simple Express.js server that handles multiple file uploads using Multer middleware.

## Features

- Upload up to 5 files simultaneously
- Automatic file storage with unique filenames
- Static file serving for uploaded files
- Simple and clean Express.js implementation
- ES modules support

## Prerequisites

- Node.js (v14 or higher recommended)
- npm or yarn

## Installation

1. Clone the repository or download the files

2. Install dependencies:
```bash
npm install
```

3. Create required directories:
```bash
mkdir uploads public
```

## Project Structure

```
project-root/
├── server.js          # Main server file
├── public/            # Static files (HTML, CSS, JS)
│   └── index.html     # Upload form interface
├── uploads/           # Uploaded files storage
├── package.json
└── README.md
```

## Usage

1. Start the server:
```bash
node server.js
```

2. Open your browser and navigate to:
```
http://localhost:9000
```

3. Select files and upload them through the web interface

## API Endpoints

### GET `/`
Serves the main HTML upload interface

### POST `/upload`
Handles file uploads

- **Method:** POST
- **Content-Type:** multipart/form-data
- **Form field name:** `myFiles`
- **Max files:** 5 files per request
- **Response:** "Files uploaded successfully!"

### GET `/uploads/:filename`
Access uploaded files directly via their filename

## Configuration

You can customize the following settings in `server.js`:

- **Port:** Change `PORT` constant (default: 9000)
- **Max files:** Modify the second parameter in `upload.array('myFiles', 5)`
- **Upload directory:** Change the destination in multer configuration
- **File naming:** Modify the filename function in multer configuration

## Dependencies

- **express:** Web framework for Node.js
- **multer:** Middleware for handling multipart/form-data (file uploads)

## File Naming

Uploaded files are automatically renamed using the pattern:
```
timestamp-originalfilename
```
Example: `1699999999999-document.pdf`

## Notes

- Uploaded files are stored in the `uploads` directory
- Files are publicly accessible via `/uploads/:filename`
- The server logs uploaded file information to the console
- Make sure the `uploads` directory exists before starting the server

## Security Considerations

For production use, consider adding:
- File type validation
- File size limits
- Authentication/authorization
- Virus scanning
- Rate limiting
- Input sanitization


## Author

Your Name (optional)
