import { UseDeleteCategory } from "../hook/useDeleteCategory";

interface deleteCategoryModal {
    open: boolean;
    onClose: () => void;
    id: string;
}

export default function DeleteCategoryModal({ open, onClose, id }: deleteCategoryModal) {
    const { mutateAsync: DeleteCategory, isPending,error } = UseDeleteCategory()

  const handleDelete = async () => {
  await DeleteCategory(id);
  onClose();
};
   if(error){
    return <div>{error.message}</div>
   }
    return (
        <div
            className={`fixed inset-0 z-100 flex items-center justify-center transition-colors ${
                open ? "" : "pointer-events-none"
            }`}
            aria-hidden={!open}
        >
            <div
                onClick={onClose}
                className={`absolute inset-0 bg-[#0F172A]/40 backdrop-blur-xs transition-opacity ${
                    open ? "opacity-100" : "opacity-0"
                }`}
            />
            <div
                className={`relative mx-4 w-full max-w-sm transform rounded-2xl border border-[#E2E8F0] bg-[#F7FBFE] p-6 shadow-2xl transition-all duration-300 ease-out ${
                    open ? "scale-100 opacity-100" : "scale-95 opacity-0"
                }`}
            >
                <h3 className="font-serif text-2xl text-[#0F172A]">
                    Delete Category
                </h3>
                <p className="mt-2 text-sm text-filter">
                    Are you sure you want to delete this category? Books assigned to it may be affected.
                </p>

                <div className="mt-6 flex gap-4">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 cursor-pointer rounded-xl border border-[#E2E8F0] bg-white px-6 py-3 text-sm font-semibold text-filter transition-colors hover:bg-[#E2E8F0]/40 hover:text-[#0F172A]"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={handleDelete}
                        disabled={isPending}
                        className="flex-1 cursor-pointer rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-red-700 hover:shadow-lg active:scale-95 disabled:opacity-50"
                    >
                        {isPending ? "Deleting..." : "Delete"}
                    </button>
                </div>
            </div>
        </div>
    );
}