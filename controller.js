const fs = require('fs')
const path = require('path');
const { fetchCountries } = require('./countries-services')

const CONTENT_TYPE_HEADER = "Content-Type";

function handleRequest(req, res) {
    let filePath = "." + req.url
    if (filePath === './') {
        filePath = './index.html'
    } else if (filePath.startsWith('./details.html')) {
        filePath = './details.html'
    } else if (filePath === './countries') {
        fetchCountries().then(countries => {
            if (!countries) {
                res.writeHead(500, {[CONTENT_TYPE_HEADER]: "text/plain"})
                res.end("Response data is null")
            } else {
                res.writeHead(200, {[CONTENT_TYPE_HEADER]: "application/json"})
                res.end(JSON.stringify(countries))
            }
        }).catch(error => {
            console.error("Countries REST API Error:", error)
            res.writeHead(500, {[CONTENT_TYPE_HEADER]: "text/plain"})
            res.end("Failed to fetch data")
        })
        return
    }
    const extension =  path.extname(filePath)
    if (extension) {
        readAndServe(filePath, extension, res)
    } else {
        console.error("Unknown extension " + extension)
        res.writeHead(500, {[CONTENT_TYPE_HEADER]: "text/plain"});
        res.end(`Unknown extension: '${extension}'`);
    }
}

function getContentType(extension) {
    switch (extension) {
        case '.html':
            return 'text/html'
        case '.js':
            return 'text/javascript'
        case '.css':
            return 'text/css'
        case '.png':
            return 'image/png'
        case '.svg':
            return 'image/svg+xml'
        case '.json':
            return 'application/json'
    }
}

function readAndServe(filePath, extension, res) {
    console.log("extension", extension)
    filePath = decodeURIComponent(filePath)

    if (!fs.existsSync(filePath)) {
        res.writeHead(404, {[CONTENT_TYPE_HEADER]: "text/plain"});
        res.end("File not found");
    }

    fs.readFile(filePath, function (error, content) {
        if (error) {
            console.error(`Server Error: ${error}`);
            res.writeHead(500, {[CONTENT_TYPE_HEADER]: "text/plain"});
            res.end("Server error: " + error.code);
        } else {
            let contentType = getContentType(extension);
            res.writeHead(200, {[CONTENT_TYPE_HEADER]: contentType});
            res.end(content, "utf-8");
        }
    });
}

module.exports = {handleRequest};