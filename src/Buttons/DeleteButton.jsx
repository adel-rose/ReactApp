import React from "react";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import Swal from "sweetalert2";
import axios from "axios";



function DeleteButton({ id }) {

   const handleDelete = async () => {

    var result = await Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#d33",   // red
      cancelButtonColor: "#3085d6", // blue
      reverseButtons: true,         // makes "Cancel" appear on the left
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`https://localhost:44353/api/blog/delete/${id}`);

        result = await Swal.fire({
          title: "Deleted!",
          text: "The blog has been deleted.",
          icon: "success",
          confirmButtonText: "Ok",
        });

        if(result.isConfirmed){
            window.location.reload();
        }

      } catch (error) {
        console.error("Delete failed:", error);
        Swal.fire({
          title: "Error!",
          text: "Failed to delete the blog. Please try again.",
          icon: "error",
        });
      }
    }
  };

  return (
    <IconButton
      className="action-button"
      aria-label="delete"
      color="primary"
      size="small" // makes it a lil button
      onClick={handleDelete}
    >
      <DeleteIcon fontSize="small" /> {/* small icon */}
    </IconButton>
  );
}

export default DeleteButton;
