import React from "react";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import { useNavigate } from "react-router-dom";

function EditButton({id}) {
     const navigate = useNavigate();
  return (
    <IconButton
    className="action-button"
      aria-label="edit"
      color="primary"
      size="small"    // makes it a lil button
      onClick={() => navigate(`/blog/edit/${id}`)}
    >
      <EditIcon fontSize="small" />  {/* small icon */}
    </IconButton>
  );
}

export default EditButton;
