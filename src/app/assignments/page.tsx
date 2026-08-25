import React from "react";
import { AssignmentTable } from "@/components/assignments/AssignmentTable";
import { initialAssignments } from "@/data/assignments";

export default function AssignmentsPage() {
  return (
    <div className="animate-in fade-in duration-200">
      <AssignmentTable initialData={initialAssignments} />
    </div>
  );
}
