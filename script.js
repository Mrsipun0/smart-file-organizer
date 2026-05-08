const fileInput = document.getElementById("fileInput");
const dropArea = document.getElementById("dropArea");
const previewContainer = document.getElementById("previewContainer");
const progressBar = document.getElementById("progressBar");
const historyList = document.getElementById("historyList");
const status = document.getElementById("status");

let selectedFile = null;

// File type
function getFileType(name) {
  if (name.endsWith(".jpg") || name.endsWith(".png")) return "🖼 Image";
  if (name.endsWith(".pdf")) return "📄 PDF";
  return "📁 Document";
}

// Preview
function showPreview(file) {
  previewContainer.innerHTML = `
    <div class="file-item">
      <div>
        ${getFileType(file.name)}<br>
        ${file.name}
      </div>
      <div class="remove" onclick="removeFile()">❌</div>
    </div>
  `;
}

// Remove
function removeFile() {
  selectedFile = null;
  previewContainer.innerHTML = "";
}

// Input
fileInput.addEventListener("change", () => {
  selectedFile = fileInput.files[0];
  showPreview(selectedFile);
});

// Drag & Drop
dropArea.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropArea.classList.add("hover");
});

dropArea.addEventListener("dragleave", () => {
  dropArea.classList.remove("hover");
});

dropArea.addEventListener("drop", (e) => {
  e.preventDefault();
  dropArea.classList.remove("hover");
  selectedFile = e.dataTransfer.files[0];
  showPreview(selectedFile);
});

// 🔥 REAL AZURE UPLOAD
async function uploadFile() {
  if (!selectedFile) {
    status.innerText = "⚠ Select file first!";
    return;
  }

  const sasUrl = "PASTE_YOUR_SAS_URL_HERE"; // 🔥 IMPORTANT
  const uploadUrl = sasUrl + "/" + selectedFile.name;

  status.innerText = "Uploading...";

  try {
    const response = await fetch(uploadUrl, {
      method: "PUT",
      headers: {
        "x-ms-blob-type": "BlockBlob"
      },
      body: selectedFile
    });

    if (response.ok) {
      status.innerText = "✅ Uploaded to Azure!";
      addToHistory(selectedFile.name);
      progressBar.style.width = "100%";
    } else {
      status.innerText = "❌ Upload failed!";
    }

  } catch (error) {
    status.innerText = "❌ Error connecting to Azure";
  }
}

// History
function addToHistory(name) {
  let li = document.createElement("li");
  li.innerText = name;
  historyList.appendChild(li);
}