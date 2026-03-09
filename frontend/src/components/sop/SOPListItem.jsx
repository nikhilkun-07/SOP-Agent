import { FileText, Trash2, RefreshCw } from "lucide-react";

const SOPListItem = ({ sop, onDelete, isDeleting }) => {
  return (
    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
      <div className="flex items-center space-x-3 flex-1 min-w-0">
        <FileText className="h-5 w-5 text-gray-500 flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-900 truncate">
            {sop.name}
          </p>
          <p className="text-xs text-gray-500">
            {sop.chunkCount || 0} chunks • Uploaded{" "}
            {sop.uploadedAt
              ? new Date(sop.uploadedAt).toLocaleDateString()
              : "Recently"}
          </p>
        </div>
      </div>
      <button
        onClick={() => onDelete(sop.name)}
        disabled={isDeleting}
        className="text-red-600 hover:text-red-800 p-2 rounded-full hover:bg-red-50 transition-colors"
        title="Delete SOP"
      >
        {isDeleting ? (
          <RefreshCw className="h-5 w-5 animate-spin" />
        ) : (
          <Trash2 className="h-5 w-5" />
        )}
      </button>
    </div>
  );
};

export default SOPListItem;
