import { FileText } from "lucide-react";
import SOPListItem from "./SOPListItem";

const SOPList = ({
  sops,
  onDelete,
  deleting,
  emptyMessage = "No SOPs uploaded yet",
}) => {
  if (sops.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <FileText className="h-12 w-12 mx-auto mb-3 text-gray-400" />
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {sops.map((sop) => (
        <SOPListItem
          key={sop.name}
          sop={sop}
          onDelete={onDelete}
          isDeleting={deleting === sop.name}
        />
      ))}
    </div>
  );
};

export default SOPList;
