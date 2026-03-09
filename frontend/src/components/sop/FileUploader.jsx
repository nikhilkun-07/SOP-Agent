import { useState } from "react";
import { Upload } from "lucide-react";
import toast from "react-hot-toast";
import Button from "../common/Button";

const FileUploader = ({ onUpload, uploading }) => {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type !== "application/pdf") {
      toast.error("Please upload a PDF file");
      return;
    }
    setFile(selectedFile);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) {
      toast.error("Please select a file");
      return;
    }
    onUpload(file, setFile);
    document.getElementById("file-input").value = "";
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center justify-center w-full">
        <label className="w-full flex flex-col items-center px-4 py-6 bg-white text-blue-600 rounded-lg border-2 border-dashed border-gray-300 cursor-pointer hover:border-blue-500 transition-colors">
          <Upload className="h-8 w-8 mb-2" />
          <span className="text-sm font-medium">
            {file ? file.name : "Click to upload or drag and drop"}
          </span>
          <span className="text-xs text-gray-500 mt-1">
            PDF files only (max 10MB)
          </span>
          <input
            id="file-input"
            type="file"
            className="hidden"
            accept=".pdf"
            onChange={handleFileChange}
            disabled={uploading}
          />
        </label>
      </div>
      {file && (
        <div className="flex items-center justify-between bg-blue-50 p-3 rounded-lg">
          <span className="text-sm text-blue-700 truncate flex-1 mr-4">
            {file.name}
          </span>
          <Button
            type="submit"
            variant="primary"
            loading={uploading}
            disabled={uploading}
            size="sm"
          >
            {uploading ? "Uploading..." : "Upload"}
          </Button>
        </div>
      )}
    </form>
  );
};

export default FileUploader;
