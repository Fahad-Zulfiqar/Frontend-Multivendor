import React, { useEffect } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";
import { Category, CategoryFormValues } from "@/types/Categories";
import {
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
} from "@/store/api/categoryApi";
import { CategoryFormData } from "@/utils/helper";

type AddCategoryFormProps = {
  onClose: () => void;
  editingCategory?: Category;
};

const AddCategoryForm = ({
  onClose,
  editingCategory,
}: AddCategoryFormProps) => {
  const [createCategory] = useCreateCategoryMutation();
  const [updateCategory] = useUpdateCategoryMutation();

  const isEditMode = !!editingCategory;

  const form = useForm<CategoryFormValues>({
    defaultValues: {
      categoryName: "",
    },
  });

  useEffect(() => {
    if (editingCategory) {
      form.reset({ categoryName: editingCategory.categoryName || "" });
    }
  }, [editingCategory, form]);

  const onSubmit: SubmitHandler<CategoryFormValues> = async (data) => {
    try {
      const formData = CategoryFormData(data);

      if (isEditMode && editingCategory) {
        await updateCategory({
          id: editingCategory.id,
          formData,
        }).unwrap();
      } else {
        await createCategory(formData).unwrap();

        onClose();
      }
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <div className="w-162.5 max-h-[90vh] overflow-y-auto p-6 bg-white rounded-xl shadow-lg custom-scroll">
      <div className="flex w-full justify-between">
        <h2 className="text-xl font-semibold mb-4">
          {isEditMode ? "Edit Category" : "Add Category"}
        </h2>

        <Button
          type="button"
          variant="outline"
          className="cursor-pointer shadow-none border-none"
          onClick={onClose}
        >
          <X />
        </Button>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="categoryName"
            rules={{ required: "Required" }}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category Name</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="Enter category name" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex justify-end gap-3">
            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              className=" cursor-pointer"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={form.formState.isSubmitting || !form.formState.isDirty}
              className="cursor-pointer"
            >
              {form.formState.isSubmitting
                ? "Saving..."
                : isEditMode
                  ? "Update"
                  : "Submit"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default AddCategoryForm;
