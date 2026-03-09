import { useState, useEffect } from "react";
import { Upload, FileText, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";
import API from "../services/api";

import Button from "../components/common/Button";
import LoadingSpinner from "../components/common/LoadingSpinner";
import FileUploader from "../components/sop/FileUploader";
import SOPList from "../components/sop/SOPList";

const AdminDashboard = () => {
  const [sops, setSops] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    fetchSOPs();
  }, []);

  const fetchSOPs = async () => {
    try {
      setLoading(true);
      const { data } = await API.get("/sop/list");
      setSops(data);
    } catch (error) {
      console.error("Fetch error:", error);
      toast.error(error.response?.data?.message || "Failed to fetch SOPs");
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (file, setFileCallback) => {
    const formData = new FormData();
    formData.append("file", file);

    setUploading(true);
    try {
      const { data } = await API.post("/sop/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      toast.success(`✅ ${data.message} (${data.chunks} chunks created)`);
      setFileCallback(null);
      fetchSOPs();
    } catch (error) {
      console.error("Upload error:", error);
      toast.error(error.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (sourceName) => {
    if (!window.confirm(`Are you sure you want to delete "${sourceName}"?`)) {
      return;
    }

    setDeleting(sourceName);
    try {
      const encodedName = encodeURIComponent(sourceName);
      const { data } = await API.delete(`/sop/delete/${encodedName}`);
      toast.success(data.message);
      fetchSOPs();
    } catch (error) {
      console.error("Delete error:", error);
      toast.error(error.response?.data?.message || "Delete failed");
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600">Manage your SOP knowledge base</p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <Upload className="h-5 w-5 mr-2 text-blue-600" />
            Upload New SOP
          </h2>
          <FileUploader onUpload={handleUpload} uploading={uploading} />
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center">
              <FileText className="h-5 w-5 mr-2 text-blue-600 " />
              Existing SOPs
            </h2>
            <Button
              variant="ghost"
              onClick={fetchSOPs}
              disabled={loading}
              icon={RefreshCw}
            >
              {loading ? "Loading..." : "Refresh"}
            </Button>
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : (
            <SOPList
              sops={sops}
              onDelete={handleDelete}
              deleting={deleting}
              emptyMessage="No SOPs uploaded yet"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
