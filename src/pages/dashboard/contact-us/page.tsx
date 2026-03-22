import { useState } from "react";
import Dialog from "../../../shared/dialog";

function ContactUsDashboardPage() {
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);

  return (
    <div className="">
      <button
        onClick={() => setIsDialogOpen(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        Open Dialog
      </button>

      <Dialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        title="Welcome Dialog"
      >
        <p>Welcome haidara</p>
        <p>This is a simple reusable Dialog component in React + TypeScript.</p>
        <button
          onClick={() => setIsDialogOpen(false)}
          className="mt-4 bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
        >
          Close
        </button>
      </Dialog>
    </div>
  );
}

export default ContactUsDashboardPage;
