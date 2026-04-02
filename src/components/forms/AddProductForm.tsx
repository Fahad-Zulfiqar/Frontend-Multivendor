import React, { useEffect, useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import {
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductImageMutation,
} from "@/store/api/productApi";
import { useGetCategoriesQuery } from "@/store/api/categoryApi";
import { useProfileQuery } from "@/store/api/userApi";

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
import { Product, ProductFormValues } from "@/types/Products";
import { Textarea } from "../ui/textarea";
import ProductImageUpload from "../common/ProductImageUpload";
import {
  buildFormData,
  getDefaultValues,
  numberInputHandlers,
} from "@/utils/helper";
import { X } from "lucide-react";

type AddProductFormProps = {
  onClose: () => void;
  editingProduct?: Product;
};

const AddProductForm = ({ onClose, editingProduct }: AddProductFormProps) => {
  const { data: profileData } = useProfileQuery({});
  const shopId = profileData?.data?.shop?.id;

  const { data: categoryData } = useGetCategoriesQuery({});
  const categories = categoryData?.data || [];

  const [createProduct] = useCreateProductMutation();
  const [updateProduct] = useUpdateProductMutation();

  const isEditMode = !!editingProduct;

  const [files, setFiles] = useState<File[]>([]);
  const [removedImageIds, setRemovedImageIds] = useState<number[]>([]);
  const [deleteProductImage] = useDeleteProductImageMutation();

  const existingImages =
    editingProduct?.productImages?.filter(
      (img) => !removedImageIds.includes(img.id),
    ) || [];

  const form = useForm<ProductFormValues>({
    defaultValues: {
      productName: "",
      description: "",
      brand: "",
      originalPrice: "",
      salePrice: undefined,
      countInStock: "",
      onSale: false,
      categories: [],
    },
  });

  useEffect(() => {
    form.reset(getDefaultValues(editingProduct));
  }, [editingProduct, form]);

  const handleDeleteExistingImage = async (imageId: number) => {
    if (!editingProduct) return;

    try {
      // instant UI update first
      setRemovedImageIds((prev) => [...prev, imageId]);

      await deleteProductImage({
        id: editingProduct.id,
        imageId,
      }).unwrap();
    } catch (err) {
      console.error("Failed to delete image:", err);

      // rollback if failed
      setRemovedImageIds((prev) => prev.filter((id) => id !== imageId));
    }
  };

  const onSubmit: SubmitHandler<ProductFormValues> = async (data) => {
    if (!shopId) return;

    try {
      const formData = buildFormData(data);
      if (isEditMode && editingProduct) {
        await updateProduct({
          id: editingProduct.id,
          formData,
        }).unwrap();
      } else {
        await createProduct({
          shopId,
          formData,
        }).unwrap();
      }

      onClose();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="w-162.5 max-h-[90vh] overflow-y-auto p-6 bg-white rounded-xl shadow-lg custom-scroll">
      <div className="flex w-full justify-between">
        <h2 className="text-xl font-semibold mb-4">
          {isEditMode ? "Edit Product" : "Add Product"}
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
            name="productName"
            rules={{ required: "Required" }}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Product Name</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="Enter product name" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="brand"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Brand</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="Enter product brand" />
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="originalPrice"
            rules={{
              required: "Required",
            }}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Original Price</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    {...field}
                    placeholder="Enter product price"
                    className="remove-spinner"
                    onChange={(e) => {
                      const value = e.target.value;
                      if (value === "" || !value.startsWith("-")) {
                        field.onChange(value);
                      }
                    }}
                    {...numberInputHandlers}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="salePrice"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Sale Price</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    {...field}
                    placeholder="Enter product sale price "
                    className="remove-spinner"
                    onChange={(e) => {
                      const value = e.target.value;
                      if (value === "" || !value.startsWith("-")) {
                        field.onChange(value);
                      }
                    }}
                    {...numberInputHandlers}
                  />
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="countInStock"
            rules={{ required: "Required" }}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Stock</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    {...field}
                    placeholder="Enter product stock"
                    className="remove-spinner"
                    onChange={(e) => {
                      const value = e.target.value;
                      if (value === "" || !value.startsWith("-")) {
                        field.onChange(value);
                      }
                    }}
                    {...numberInputHandlers}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="onSale"
            render={({ field }) => (
              <FormItem>
                <div className="flex gap-2 items-center">
                  <input
                    type="checkbox"
                    checked={field.value}
                    onChange={(e) => field.onChange(e.target.checked)}
                  />
                  <FormLabel>On Sale</FormLabel>
                </div>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="categories"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Categories</FormLabel>
                <FormControl>
                  <select
                    // multiple
                    value={field.value.map(String)}
                    className="flex  w-full rounded-md border border-input px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                    onChange={(e) => {
                      const values = Array.from(
                        e.target.selectedOptions,
                        (opt) => Number(opt.value),
                      );
                      field.onChange(values);
                    }}
                  >
                    {categories.map((cat) => (
                      <option
                        key={cat.id}
                        value={cat.id}
                        // className="bg-black text-white"
                      >
                        {cat.categoryName}
                      </option>
                    ))}
                  </select>
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            rules={{ required: "Required" }}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea
                    {...field}
                    placeholder="Enter product description"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="productImages"
            render={({ field }) => (
              <ProductImageUpload
                files={files}
                setFiles={(newFiles) => {
                  setFiles(newFiles);
                  form.setValue("productImages", newFiles);
                }}
                existingImages={existingImages}
                onDeleteExistingImage={handleDeleteExistingImage}
                onChange={field.onChange}
              />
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

export default AddProductForm;
